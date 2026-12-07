"""Match an observed successful output rate at a complete replica's own load."""

from fractions import Fraction

from ai_tco_dss.domain import BenchmarkMetric, PerformanceInput, WorkloadProfile
from ai_tco_dss.domain.fleet import FleetOutputObservation, FleetSizingInput
from ai_tco_dss.engines.fleet import plan_fleet
from ai_tco_dss.engines.performance import match_loaded_service


def _replica_profile(profile: WorkloadProfile, count: int) -> WorkloadProfile | None:
    if count == 1:
        return profile
    arrival = profile.arrival
    # Unequal loads require separate operating points. A fleet trace cannot be
    # partitioned without the routed events for each replica.
    if (
        profile.peak_concurrent_requests % count
        or arrival.trace_reference
        or (arrival.burst_requests is not None and arrival.burst_requests % count)
    ):
        return None
    rps = arrival.requests_per_second
    burst = arrival.burst_requests
    return profile.model_copy(
        update={
            "peak_concurrent_requests": profile.peak_concurrent_requests // count,
            "arrival": arrival.model_copy(
                update={
                    "requests_per_second": float(Fraction(str(rps)) / count) if rps else None,
                    "burst_requests": burst // count if burst else None,
                }
            ),
        }
    )


def with_matched_output(
    sizing: FleetSizingInput,
    perf: PerformanceInput,
    explicit_count: int | None,
) -> tuple[FleetSizingInput, FleetOutputObservation | None]:
    declared = perf.options.benchmark_conditions
    if declared is None or declared.output_tokens != round(perf.workload.out_think):
        return sizing, None
    peak = sizing.peak_concurrent_requests
    counts = (
        [explicit_count]
        if explicit_count is not None
        else sorted(
            {
                peak // record.conditions.concurrency
                for record in perf.benchmarks.records
                if record.metric == BenchmarkMetric.SUCCESSFUL_OUTPUT_TPS
                and record.conditions
                and record.conditions.concurrency
                and peak
                and peak % record.conditions.concurrency == 0
            }
        )
    )
    for count in counts:
        profile = _replica_profile(perf.profile, count)
        if profile is None:
            continue
        observation = match_loaded_service(perf.model_copy(update={"profile": profile}))
        if observation is None or observation.loaded_service is None:
            continue
        capacity = sizing.capacity
        measured = sizing.model_copy(
            update={
                "capacity": capacity.model_copy(
                    update={
                        "aggregate_output_tps": observation.value,
                        "capacity_basis": (
                            f"{capacity.capacity_basis}. Measured successful output at "
                            f"{profile.peak_concurrent_requests} requests per active replica "
                            f"under ideal balance ({count} active)."
                        ),
                        "source_ids": tuple(
                            dict.fromkeys((*capacity.source_ids, observation.source_id))
                        ),
                    }
                )
            }
        )
        bounds = plan_fleet(measured)
        check = FleetOutputObservation(
            active_replicas=count,
            successful_output_tps_per_replica=observation.value,
            source_id=observation.source_id,
            run_id=observation.loaded_service.run_id,
            meets_monthly_demand=(
                bounds.replicas_for_output is not None and bounds.replicas_for_output <= count
            ),
        )
        if bounds.minimum_active_replicas_lower_bound == count:
            return measured, check
        # Changing the number of active replicas changes the load seen by each.
        # A passing observation supports this count, with the resized bound unknown.
        # For a caller-selected count, return the observation even when it fails.
        if explicit_count is not None or (
            check.meets_monthly_demand
            and bounds.minimum_active_replicas_lower_bound is not None
            and bounds.minimum_active_replicas_lower_bound < count
        ):
            return sizing, check
    return sizing, None
