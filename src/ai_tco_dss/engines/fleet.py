"""Necessary fleet resource bounds under ideal balance; no scheduler or SLA prediction."""

import math
from fractions import Fraction

from ai_tco_dss.domain.catalog import HardwareSpec
from ai_tco_dss.domain.fleet import (
    FleetCostComponent,
    FleetCostInput,
    FleetCostResult,
    FleetMemoryComparison,
    FleetSizingInput,
    FleetSizingResult,
)


def compare_physical_memory(
    hardware: HardwareSpec, weights_gb: float, kv_gb_per_request: float | None, peak_requests: int
) -> FleetMemoryComparison | None:
    """Upper bound with identical artifact/cache layout and only weights and KV resident."""
    alternative = hardware.memory_alternative
    if alternative is None:
        return None
    remaining = Fraction(str(alternative.advertised_memory_gb.value)) - Fraction(str(weights_gb))
    slots = None
    if remaining <= 0:
        slots = 0
    elif kv_gb_per_request is not None and kv_gb_per_request > 0:
        slots = remaining // Fraction(str(kv_gb_per_request))
    minimum = None
    if peak_requests == 0:
        minimum = 0
    elif slots:
        minimum = math.ceil(Fraction(peak_requests, slots))
    return FleetMemoryComparison(
        hardware=alternative, maximum_request_slots=slots, minimum_replicas_for_peak=minimum
    )


def plan_fleet(inp: FleetSizingInput) -> FleetSizingResult:
    """Keep independent replicas distinct from GPUs used by each model replica.

    Independent resource ceilings do not establish joint placement feasibility.
    Unknown constraints stay visible even when another resource supplies a bound.
    A known zero capacity with positive demand has no finite solution.
    """
    unresolved: list[str] = []
    impossible: list[str] = []

    def bound(demand: float | None, capacity: float | None, name: str) -> int | None:
        if demand is None:
            unresolved.append("required_output_tps")
            return None
        if demand == 0:
            return 0
        if capacity is None:
            unresolved.append(name)
            return None
        if capacity == 0:
            impossible.append(name)
            return None
        # Preserve decimal input boundaries and avoid float-division overflow.
        return math.ceil(Fraction(str(demand)) / Fraction(str(capacity)))

    capacity = inp.capacity
    peak = bound(inp.peak_concurrent_requests, capacity.request_slots, "request_slots")
    retained = bound(
        inp.retained_sessions, capacity.retained_session_slots, "retained_session_slots"
    )
    output = bound(inp.required_output_tps, capacity.aggregate_output_tps, "aggregate_output_tps")
    known = [value for value in (peak, retained, output) if value is not None]
    active = None if impossible or not known else max(known)
    total = None if active is None else active + inp.spare_replicas
    return FleetSizingResult(
        replicas_for_peak=peak,
        replicas_for_retention=retained,
        replicas_for_output=output,
        minimum_active_replicas_lower_bound=active,
        total_replicas_lower_bound=total,
        total_gpus_lower_bound=None if total is None else total * capacity.gpus_per_replica,
        unresolved=tuple(unresolved),
        impossible=tuple(impossible),
        capacity_basis=capacity.capacity_basis,
        source_ids=capacity.source_ids,
        limitation=(
            "Independent resource bounds are necessary, not sufficient: ideal balance and "
            "additive output capacity do not validate joint memory placement, session affinity, "
            "arrival bursts, queueing, task quality or loaded latency."
        ),
    )


def cost_fleet(inp: FleetCostInput) -> FleetCostResult:
    """Undiscounted fixed-count budget; does not consume or validate sizing bounds."""
    deployment = inp.deployment
    quantities = (
        ("replica_purchase", deployment.active_replicas + deployment.spare_replicas),
        ("shared_setup", 1),
        ("active_replica_monthly", deployment.active_replicas),
        ("spare_replica_monthly", deployment.spare_replicas),
        ("shared_monthly", 1),
        ("employee_monthly", deployment.employee_seats),
    )
    prices = (
        inp.replica_purchase,
        inp.shared_setup,
        inp.active_replica_monthly,
        inp.spare_replica_monthly,
        inp.shared_monthly,
        inp.employee_monthly,
    )
    components = tuple(
        FleetCostComponent(
            name=name,
            quantity=quantity,
            unit_cost=price,
            total_usd=0 if quantity == 0 else None if price is None else quantity * price.value,
        )
        for (name, quantity), price in zip(quantities, prices, strict=True)
    )

    def subtotal(items: tuple[FleetCostComponent, ...]) -> float | None:
        values = [item.total_usd for item in items]
        return None if None in values else sum(value for value in values if value is not None)

    one_time = subtotal(components[:2])
    monthly = subtotal(components[2:])
    return FleetCostResult(
        components=components,
        one_time_usd=one_time,
        monthly_usd=monthly,
        cost_60m_usd=None if one_time is None or monthly is None else one_time + 60 * monthly,
        unresolved=tuple(item.name for item in components if item.total_usd is None),
        limitation=(
            "Caller-declared fixed-count budget; completeness and non-overlapping costs must "
            "be established by the caller. No resale, tax conversion or discounting is assumed. "
            "Costing does not establish joint state placement, loaded latency, task quality, "
            "spare readiness or deployment feasibility."
        ),
    )
