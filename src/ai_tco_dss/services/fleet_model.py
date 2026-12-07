"""Conditional throughput estimate for a fixed peak distributed across complete replicas."""

from ai_tco_dss.domain import BenchmarkSet, EngineParameters, PerformanceInput
from ai_tco_dss.domain.fleet import FleetOutputEstimate, FleetSizingInput
from ai_tco_dss.engines.fleet import plan_fleet
from ai_tco_dss.engines.performance import compute_performance
from ai_tco_dss.engines.tco import batched_output_tps


def estimate_fleet_output(
    sizing: FleetSizingInput,
    perf: PerformanceInput,
    params: EngineParameters,
    explicit_count: int | None = None,
) -> FleetOutputEstimate | None:
    peak = sizing.peak_concurrent_requests
    demand = sizing.required_output_tps
    slots = sizing.capacity.request_slots
    if not peak or demand is None or slots == 0 or perf.model.active_parameters_billions is None:
        return None

    # An observed decode rate at one concurrency cannot define a curve across concurrencies.
    formula_input = perf.model_copy(
        update={"use_measured": False, "benchmarks": BenchmarkSet(records=())}
    )
    decode = compute_performance(formula_input, params).decode_tps
    if decode is None:
        return None
    nodes = perf.sizing.requested_nodes
    stream_cap = params.batch_streams_cap_per_node * nodes
    if slots is not None:
        stream_cap = min(stream_cap, slots)
    prefill = perf.hardware.base_prefill_tps_at_32k
    compute_cap = nodes * prefill.value if prefill is not None else None

    def one_replica(requests: int) -> float:
        return batched_output_tps(
            decode.value, min(requests, stream_cap), params.batching_contention, compute_cap
        )

    def fleet_rate(active: int) -> float:
        requests, extra = divmod(peak, active)
        return (active - extra) * one_replica(requests) + extra * one_replica(requests + 1)

    maximum = peak * one_replica(1)
    minimum: int | None = None
    if demand == 0:
        minimum = 0
    elif demand <= maximum:
        # Per-stream throughput does not increase with concurrency in the saturation formula.
        # The balanced total is therefore nondecreasing as concurrent streams are spread
        # across more machines. Beyond one machine per stream, further replicas stay idle.
        low, high = 1, peak
        while low < high:
            mid = (low + high) // 2
            if fleet_rate(mid) >= demand:
                high = mid
            else:
                low = mid + 1
        minimum = low
    known_bound = plan_fleet(sizing).minimum_active_replicas_lower_bound
    count = (
        explicit_count
        if explicit_count is not None
        else max(known_bound or 1, peak if minimum is None else minimum)
    )
    total = fleet_rate(count)
    floor, remainder = divmod(peak, count)
    sources = (*decode.origin.source_ids, *(sizing.capacity.source_ids), "ASSUMPTION-MVP")
    if prefill is not None:
        sources += (prefill.source_id,)
    return FleetOutputEstimate(
        minimum_active_replicas=minimum,
        evaluated_active_replicas=count,
        requests_per_replica_floor=floor,
        requests_per_replica_ceil=floor + bool(remainder),
        single_replica_output_tps=one_replica(peak),
        fleet_output_tps=total,
        peak_limited_max_output_tps=maximum,
        meets_monthly_demand=total >= demand,
        source_ids=tuple(dict.fromkeys(sources)),
    )
