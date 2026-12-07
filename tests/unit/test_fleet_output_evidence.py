"""Exact per-replica output measurements under ideal workload distribution."""

import pytest

from ai_tco_dss.api.app import default_scenario
from ai_tco_dss.catalog import get_default_repository
from ai_tco_dss.catalog.memory_repository import InMemoryCatalogRepository
from ai_tco_dss.domain import BenchmarkRecord, Scenario
from ai_tco_dss.domain.fleet import FleetPlanRequest
from ai_tco_dss.services.scenario_service import plan_enterprise_fleet
from benchmark_fixtures import conditions

PAIR = {"hardware_id": "dgx-spark-128gb", "model_id": "qwen-3-8-flash-next", "precision": "INT2"}


def fleet_plan(
    active,
    *,
    peak=10,
    measured_peak=5,
    measured_rate=1,
    spares=0,
    trace=None,
    tokens=3750,
    output_tps=100,
    seats=25,
):
    execution = conditions(
        accelerator_memory_gb=128,
        artifact_id="test-flash",
        artifact_revision="v1",
        quantization="test-INT2",
        quantization_pack="test-pack",
        pack_revision="v1",
        occupied_context_tokens=48_000,
        output_tokens=tokens,
    ).model_dump()
    scenario = default_scenario().model_dump()
    arrival = {"requests_per_second": 2, "trace_reference": trace}
    scenario["workload"].update(
        active_users=seats,
        occupied_prompt_tokens=48_000,
        peak_concurrent_requests=peak,
        arrival=arrival,
        prompt_cache_hit_rate=0.5,
    )
    scenario["sizing"]["benchmark_conditions"] = execution
    scenario = Scenario.model_validate(scenario)
    record = BenchmarkRecord.model_validate(
        {
            **PAIR,
            "metric": "successful_output_tps",
            "value": output_tps,
            "source_id": "SYNTHETIC-FLEET",
            "tier": "community",
            "accessed": "2026-11-26",
            "prompt_tokens": 48_000,
            "configured_context_tokens": 128_000,
            "conditions": {
                **execution,
                "concurrency": measured_peak,
                "arrival": {"requests_per_second": measured_rate, "trace_reference": trace},
            },
            "loaded_service": {
                "run_id": "synthetic",
                "duration_seconds": 20,
                "successful_output_tokens": 20 * output_tps,
                "attempt_count": 5,
                "completion_count": 5,
                "error_count": 0,
            },
        }
    )
    catalog = get_default_repository().catalog()
    repo = InMemoryCatalogRepository(
        catalog.model_copy(update={"benchmarks": (record,)}),
        scenario.workload,
    )
    return plan_enterprise_fleet(
        FleetPlanRequest(scenario=scenario, **PAIR, active_replicas=active, spare_replicas=spares),
        repo=repo,
    )


@pytest.mark.parametrize("active", [None, 2])
def test_monthly_output_controls_at_matched_per_replica_load(active):
    plan = fleet_plan(active, spares=1)
    assert plan.sizing_input.required_output_tps == pytest.approx(130.20833)
    assert plan.sizing_input.capacity.aggregate_output_tps == 100
    assert plan.sizing.replicas_for_output == 2
    assert plan.sizing.replicas_for_peak == 1
    assert plan.sizing.minimum_active_replicas_lower_bound == 2
    assert plan.sizing.total_gpus_lower_bound == 3
    assert plan.ideal_peak_requests_per_active_replica == 5
    assert "SYNTHETIC-FLEET" in plan.sizing.source_ids


@pytest.mark.parametrize(
    "mismatch",
    [
        {"measured_peak": 10},
        {"measured_rate": 2},
        {"trace": "unsplit-fleet-trace"},
        {"peak": 9},
        {"tokens": 100},
    ],
)
def test_fleet_wide_observations_do_not_establish_per_replica_rate(mismatch):
    plan = fleet_plan(2, **mismatch)
    assert plan.sizing_input.capacity.aggregate_output_tps is None
    assert "aggregate_output_tps" in plan.sizing.unresolved


def test_automatic_count_cannot_reuse_output_measured_before_resizing():
    plan = fleet_plan(None, measured_peak=10, measured_rate=2)
    assert plan.sizing.replicas_for_peak == 1
    assert plan.sizing.replicas_for_output is None


def test_observed_shortfall_at_formula_proposal_does_not_publish_a_serving_count():
    plan = fleet_plan(None, measured_peak=10, measured_rate=2, output_tps=5)
    assert plan.output_at_selected_count.active_replicas == 1
    assert plan.output_at_selected_count.meets_monthly_demand is False
    assert plan.modeled_output is None
    assert plan.planning_active_replicas is None


def test_automatic_count_cannot_reuse_output_measured_only_after_oversizing():
    plan = fleet_plan(None, seats=5)
    assert plan.sizing.replicas_for_peak == 1
    assert plan.sizing.replicas_for_output is None


def test_automatic_plan_uses_a_sufficient_measured_count_without_extrapolating():
    plan = fleet_plan(None, seats=2_000, output_tps=20_000)
    evidence = plan.output_at_selected_count
    assert evidence is not None
    assert evidence.active_replicas == 2
    assert evidence.meets_monthly_demand
    assert plan.planning_active_replicas == 2
    assert plan.sizing.replicas_for_output is None
    assert plan.modeled_output is None


@pytest.mark.parametrize(("tps", "sufficient"), [(0, False), (50, False), (200, True)])
def test_explicit_load_evidence_describes_only_the_count_observed(tps, sufficient):
    plan = fleet_plan(2, output_tps=tps)
    evidence = plan.output_at_selected_count
    assert evidence is not None
    assert evidence.active_replicas == 2
    assert evidence.successful_output_tps_per_replica == tps
    assert evidence.source_id == "SYNTHETIC-FLEET"
    assert evidence.meets_monthly_demand is sufficient
    assert plan.sizing.replicas_for_output is None
    assert not plan.sizing.impossible
