"""Aggregate output at the actual stream allocation of independent machines."""

import math

import pytest

from ai_tco_dss.api.app import default_scenario
from ai_tco_dss.catalog import get_default_repository
from ai_tco_dss.domain import BenchmarkSet, PerformanceInput
from ai_tco_dss.domain.fleet import FleetPlanRequest
from ai_tco_dss.services.scenario_service import plan_enterprise_fleet, size
from ai_tco_dss.settings import load_engine_parameters


@pytest.fixture(scope="module")
def mac():
    scenario = default_scenario()
    scenario = scenario.model_copy(
        update={
            "workload": scenario.workload.model_copy(
                update={"active_users": 2000, "peak_concurrent_requests": 500}
            )
        }
    )
    request = FleetPlanRequest(
        scenario=scenario,
        hardware_id="mac-studio-m5-ultra-256gb",
        model_id="glm-5-3-flash",
        precision="INT2",
        nodes=1,
    )
    return request


@pytest.mark.parametrize(
    "active,expected,meets", [(1, 1446.03256, False), (7, None, False), (8, 11475.65356, True)]
)
def test_shared_mac_output_uses_split_peak_and_actual_count(mac, active, expected, meets):
    result = plan_enterprise_fleet(mac.model_copy(update={"active_replicas": active}))
    estimate = result.modeled_output
    assert estimate.minimum_active_replicas == 8
    assert estimate.evaluated_active_replicas == active
    assert estimate.single_replica_output_tps == pytest.approx(1446.03256)
    assert estimate.meets_monthly_demand is meets
    if expected is not None:
        assert estimate.fleet_output_tps == pytest.approx(expected, abs=0.01)
    assert estimate.requests_per_replica_floor == 500 // active
    assert estimate.requests_per_replica_ceil == math.ceil(500 / active)


def test_automatic_mac_count_and_peak_limited_shortfall(mac):
    result = plan_enterprise_fleet(mac)
    assert result.modeled_output.minimum_active_replicas == 8
    assert result.planning_active_replicas == 8
    profile = mac.scenario.workload.model_copy(update={"peak_concurrent_requests": 5})
    scenario = mac.scenario.model_copy(update={"workload": profile})
    estimate = plan_enterprise_fleet(mac.model_copy(update={"scenario": scenario})).modeled_output
    assert estimate.minimum_active_replicas is None
    assert estimate.evaluated_active_replicas == 5
    assert estimate.fleet_output_tps == estimate.peak_limited_max_output_tps
    assert not estimate.meets_monthly_demand


@pytest.mark.parametrize("contention", [0, 0.03, 1, 2])
def test_balanced_integer_search_matches_exhaustive_per_machine_sum(mac, contention):
    from ai_tco_dss.services.fleet_model import estimate_fleet_output

    plan = plan_enterprise_fleet(mac)
    catalog = get_default_repository().catalog()
    hw = next(h for h in catalog.hardware if h.id == mac.hardware_id)
    model = next(m for m in catalog.models if m.id == mac.model_id)
    simulation = size(mac)
    perf = PerformanceInput(
        hardware=hw,
        model=model,
        precision=mac.precision,
        sizing=simulation.sizing,
        profile=mac.scenario.workload,
        options=mac.scenario.sizing,
        workload=plan.workload,
        benchmarks=BenchmarkSet(records=()),
    )
    decode = simulation.performance.decode_tps.value
    params = load_engine_parameters().model_copy(
        update={"batching_contention": contention, "batch_streams_cap_per_node": 4}
    )
    peak = 17
    capacity = plan.sizing_input.capacity.model_copy(update={"request_slots": 3})

    def machine(requests):
        streams = min(requests, 3, 4)
        return (
            min(
                decode * streams / (1 + contention * (streams - 1)),
                hw.base_prefill_tps_at_32k.value,
            )
            if streams
            else 0
        )

    rates = [
        sum(machine(peak // count + (idx < peak % count)) for idx in range(count))
        for count in range(1, peak + 1)
    ]
    for demand in [0.0, *(rate * 1.00001 for rate in rates)]:
        inp = plan.sizing_input.model_copy(
            update={
                "capacity": capacity,
                "peak_concurrent_requests": peak,
                "required_output_tps": demand,
            }
        )
        estimate = estimate_fleet_output(inp, perf, params)
        expected = (
            0
            if demand == 0
            else next((r for r, rate in enumerate(rates, 1) if rate >= demand), None)
        )
        assert estimate.minimum_active_replicas == expected
        assert estimate.peak_limited_max_output_tps == pytest.approx(rates[-1])
        # Surplus replicas beyond the available requests add no serving streams.
        explicit = estimate_fleet_output(inp, perf, params, peak + 3)
        assert explicit.fleet_output_tps == pytest.approx(rates[-1])
