import type { Schema } from '../api/client';
import { number } from '../lib/format';

export function FleetMemoryComparison({ comparison }: { comparison?: Schema['FleetMemoryComparison'] | null }) {
  if (!comparison) return null;
  const { hardware, maximum_request_slots: slots, minimum_replicas_for_peak: minimum } = comparison;
  const offer = hardware.purchase_offer;
  const price = new Intl.NumberFormat('en-US', {style:'currency', currency:offer.currency}).format(offer.value);
  return <aside aria-label="Larger memory comparison">
    <h3>Memory comparison · {hardware.name}</h3>
    {slots == null ? <p>The per-request cache footprint is unknown.</p> : slots === 0
      ? <p>Even the advertised memory cannot fit a request with the selected model and context.</p>
      : <p>After loading the model weights, the advertised memory could hold at most {number(slots, 0)} request caches per machine. The peak requires at least {number(minimum, 0)} machines on memory alone.</p>}
    <p>This best case excludes OS and runtime memory, additional model state and allocator overhead. Serving throughput for this configuration is unknown.</p>
    <p>Archived offer for one machine in {hardware.purchase_market}: {price} ({offer.currency}), {offer.accessed}. <a href={hardware.product_url}>Apple configuration</a></p>
  </aside>;
}
