"""Resource bounds and explicit accounting for complete serving replicas (U-07)."""

import builtins
import socket
from pathlib import Path

import pytest
from pydantic import ValidationError

from ai_tco_dss.domain.base import Money, SourceTier
from ai_tco_dss.domain.fleet import (
    FleetCostInput,
    FleetCostResult,
    FleetDeployment,
    FleetSizingInput,
    ReplicaCapacity,
)
from ai_tco_dss.engines.fleet import cost_fleet, plan_fleet


def capacity(**changes: object) -> ReplicaCapacity:
    return ReplicaCapacity.model_validate(
        dict(
            gpus_per_replica=8,
            request_slots=16,
            retained_session_slots=40,
            aggregate_output_tps=400.0,
            capacity_basis="Synthetic joint-deployment resource ceilings; not an observed run",
            source_ids=("synthetic-test",),
        )
        | changes
    )


def demand(**changes: object) -> FleetSizingInput:
    return FleetSizingInput.model_validate(
        dict(
            capacity=capacity(),
            peak_concurrent_requests=33,
            retained_sessions=80,
            required_output_tps=800.0,
            spare_replicas=1,
        )
        | changes
    )


def test_independent_replicas_do_not_snap_three_to_four_or_multiply_capacity_by_gpus() -> None:
    result = plan_fleet(demand())
    assert result.replicas_for_peak == 3
    assert result.replicas_for_retention == 2
    assert result.replicas_for_output == 2
    assert result.minimum_active_replicas_lower_bound == 3
    assert result.total_replicas_lower_bound == 4
    assert result.total_gpus_lower_bound == 32
    assert result.unresolved == ()
    assert result.source_ids == ("synthetic-test",)
    assert "necessary" in result.limitation


@pytest.mark.parametrize(("peak", "expected"), [(0, 0), (16, 1), (17, 2), (48, 3)])
def test_integer_capacity_boundaries(peak: int, expected: int) -> None:
    result = plan_fleet(
        demand(
            peak_concurrent_requests=peak,
            retained_sessions=0,
            required_output_tps=0,
            spare_replicas=0,
        )
    )
    assert result.minimum_active_replicas_lower_bound == expected


def test_retained_sessions_and_output_demand_can_independently_dominate() -> None:
    assert plan_fleet(demand(retained_sessions=201)).minimum_active_replicas_lower_bound == 6
    assert plan_fleet(demand(required_output_tps=2000.1)).minimum_active_replicas_lower_bound == 6


def test_decimal_output_capacity_does_not_create_an_extra_replica() -> None:
    result = plan_fleet(
        demand(capacity=capacity(aggregate_output_tps=0.01), required_output_tps=0.14)
    )
    assert result.replicas_for_output == 14


def test_finite_extreme_output_ratio_does_not_overflow() -> None:
    result = plan_fleet(
        demand(capacity=capacity(aggregate_output_tps=1e-300), required_output_tps=1e300)
    )
    assert result.replicas_for_output == 10**600


def test_unknown_capacity_preserves_known_lower_bounds_and_reports_gaps() -> None:
    result = plan_fleet(demand(capacity=capacity(request_slots=None, aggregate_output_tps=None)))
    assert result.replicas_for_peak is None
    assert result.replicas_for_output is None
    assert result.minimum_active_replicas_lower_bound == 2
    assert result.unresolved == ("request_slots", "aggregate_output_tps")


def test_unknown_output_demand_is_not_replaced_with_employee_seats_or_zero() -> None:
    result = plan_fleet(demand(required_output_tps=None))
    assert result.replicas_for_output is None
    assert result.unresolved == ("required_output_tps",)


@pytest.mark.parametrize(
    "field", ["request_slots", "retained_session_slots", "aggregate_output_tps"]
)
def test_positive_demand_with_zero_capacity_has_no_finite_fleet(field: str) -> None:
    result = plan_fleet(demand(capacity=capacity(**{field: 0})))
    assert result.minimum_active_replicas_lower_bound is None
    assert result.total_replicas_lower_bound is None
    assert result.total_gpus_lower_bound is None
    assert result.impossible == (field,)


def test_zero_demand_needs_no_capacity_and_spares_are_explicit() -> None:
    result = plan_fleet(
        demand(
            capacity=capacity(
                request_slots=None, retained_session_slots=0, aggregate_output_tps=None
            ),
            peak_concurrent_requests=0,
            retained_sessions=0,
            required_output_tps=0,
            spare_replicas=2,
        )
    )
    assert result.minimum_active_replicas_lower_bound == 0
    assert result.total_replicas_lower_bound == 2
    assert result.total_gpus_lower_bound == 16
    assert result.unresolved == ()


@pytest.mark.parametrize(
    "changes",
    [
        {"gpus_per_replica": 0},
        {"request_slots": -1},
        {"request_slots": 1.5},
        {"aggregate_output_tps": float("nan")},
        {"aggregate_output_tps": float("inf")},
        {"source_ids": ()},
        {"capacity_basis": ""},
    ],
)
def test_invalid_capacity_rejected(changes: dict[str, object]) -> None:
    with pytest.raises(ValidationError):
        capacity(**changes)


def test_spares_must_be_supplied_and_results_are_immutable_and_deterministic() -> None:
    payload = demand().model_dump()
    payload.pop("spare_replicas")
    with pytest.raises(ValidationError):
        FleetSizingInput.model_validate(payload)
    result = plan_fleet(demand())
    assert plan_fleet(demand()) == result
    with pytest.raises(ValidationError):
        result.total_gpus_lower_bound = 0


def price(value: float, **changes: object) -> Money:
    return Money.model_validate(
        dict(
            value=value,
            currency="USD",
            source_id="synthetic-budget",
            tier=SourceTier.ASSUMPTION,
            accessed="2026-11-17",
        )
        | changes
    )


def budget(**changes: object) -> FleetCostInput:
    return FleetCostInput.model_validate(
        dict(
            deployment=FleetDeployment(
                active_replicas=3, spare_replicas=1, gpus_per_replica=8, employee_seats=100
            ),
            replica_purchase=price(10000),
            shared_setup=price(500),
            active_replica_monthly=price(1000),
            spare_replica_monthly=price(100),
            shared_monthly=price(2000),
            employee_monthly=price(5),
        )
        | changes
    )


def test_fleet_cost_uses_complete_replica_prices_and_counts_shared_costs_once() -> None:
    result = cost_fleet(budget())
    # Four complete replicas, not 32 independently priced GPUs or 100 workstations.
    assert result.one_time_usd == 40500
    assert result.monthly_usd == 5600
    assert result.cost_60m_usd == 376500
    assert result.unresolved == ()
    assert [c.quantity for c in result.components] == [4, 1, 3, 1, 1, 100]
    assert result.components[0].unit_cost == price(10000)
    assert "placement" in result.limitation


def test_seats_and_gpus_do_not_multiply_replica_costs() -> None:
    original = budget()
    deployment = original.deployment.model_copy(
        update={"gpus_per_replica": 1, "employee_seats": 200}
    )
    result = cost_fleet(original.model_copy(update={"deployment": deployment}))
    assert result.one_time_usd == 40500
    assert result.monthly_usd == 6100


@pytest.mark.parametrize(
    ("field", "one_time", "monthly"),
    [
        ("replica_purchase", None, 5600),
        ("shared_setup", None, 5600),
        ("active_replica_monthly", 40500, None),
        ("spare_replica_monthly", 40500, None),
        ("shared_monthly", 40500, None),
        ("employee_monthly", 40500, None),
    ],
)
def test_unknown_cost_preserves_components_without_returning_a_complete_total(
    field: str, one_time: float | None, monthly: float | None
) -> None:
    result = cost_fleet(budget(**{field: None}))
    assert result.one_time_usd == one_time
    assert result.monthly_usd == monthly
    assert result.cost_60m_usd is None
    assert result.unresolved == (field,)
    assert sum(c.total_usd is None for c in result.components) == 1


def test_zero_quantity_unknown_prices_are_zero_but_shared_costs_still_apply() -> None:
    deployment = FleetDeployment(
        active_replicas=0, spare_replicas=0, gpus_per_replica=8, employee_seats=0
    )
    result = cost_fleet(
        budget(
            deployment=deployment,
            replica_purchase=None,
            active_replica_monthly=None,
            spare_replica_monthly=None,
            employee_monthly=None,
        )
    )
    assert result.one_time_usd == 500
    assert result.monthly_usd == 2000
    assert result.cost_60m_usd == 120500
    assert result.unresolved == ()
    assert result.components[0].unit_cost is None
    assert result.components[0].total_usd == 0


def test_declared_zero_cost_and_provenance_are_preserved() -> None:
    result = cost_fleet(budget(spare_replica_monthly=price(0, source_id="explicit-exclusion")))
    assert result.monthly_usd == 5500
    assert result.components[3].unit_cost == price(0, source_id="explicit-exclusion")
    assert result.unresolved == ()


@pytest.mark.parametrize(
    "field",
    [
        "replica_purchase",
        "shared_setup",
        "active_replica_monthly",
        "spare_replica_monthly",
        "shared_monthly",
        "employee_monthly",
    ],
)
def test_cost_fields_are_mandatory_and_only_sourced_usd_is_accepted(field: str) -> None:
    payload = budget().model_dump()
    payload.pop(field)
    with pytest.raises(ValidationError, match=field):
        FleetCostInput.model_validate(payload)
    with pytest.raises(ValidationError, match=field):
        budget(**{field: price(1, currency="EUR")})
    with pytest.raises(ValidationError, match=field):
        budget(**{field: 42})


@pytest.mark.parametrize(
    "changes",
    [
        {"active_replicas": -1},
        {"spare_replicas": -1},
        {"active_replicas": 1.5},
        {"gpus_per_replica": 0},
        {"employee_seats": -1},
    ],
)
def test_invalid_fleet_deployment_counts_are_rejected(changes: dict[str, object]) -> None:
    with pytest.raises(ValidationError):
        FleetDeployment.model_validate(budget().deployment.model_dump() | changes)


def test_fleet_cost_is_pure_immutable_and_round_trips(monkeypatch: pytest.MonkeyPatch) -> None:
    inp = budget()
    result = cost_fleet(inp)

    def blocked(*args: object, **kwargs: object) -> None:
        raise AssertionError("I/O is not allowed inside an engine (Req 38.2)")

    with monkeypatch.context() as patcher:
        patcher.setattr(builtins, "open", blocked)
        patcher.setattr(Path, "open", blocked)
        patcher.setattr(Path, "read_text", blocked)
        patcher.setattr(socket, "socket", blocked)
        assert cost_fleet(inp) == result
    assert FleetCostResult.model_validate_json(result.model_dump_json()) == result
    with pytest.raises(ValidationError):
        result.monthly_usd = 0
