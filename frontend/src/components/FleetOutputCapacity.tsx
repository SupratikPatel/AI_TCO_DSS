import type { Schema } from '../api/client';
import { number } from '../lib/format';

export function FleetOutputCapacity({ plan }: { plan: Schema['FleetPlanResult'] }) {
  const estimate = plan.modeled_output;
  if (!estimate) return null;
  const low = estimate.requests_per_replica_floor;
  const high = estimate.requests_per_replica_ceil;
  return <div aria-label="Modeled output capacity">
    <p>One shared replica at the declared peak models {number(estimate.single_replica_output_tps, 0)} output tokens/s.</p>
    {estimate.minimum_active_replicas == null
      ? <p>At this peak, adding replicas can supply at most {number(estimate.peak_limited_max_output_tps, 0)} modeled output tokens/s. Monthly demand exceeds that ceiling.</p>
      : <p>The output formula requires at least {number(estimate.minimum_active_replicas, 0)} active replicas. At {number(estimate.evaluated_active_replicas, 0)} active, splitting the peak into {low === high ? low : `${low}–${high}`} requests per replica gives {number(estimate.fleet_output_tps, 0)} modeled output tokens/s.</p>}
    <small>Assumes ideal balancing and sustained batching during the active hours. Validate successful output and client latency under load.</small>
  </div>;
}
