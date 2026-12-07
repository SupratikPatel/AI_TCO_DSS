import { useState } from 'react';
import type { Scenario, Schema } from '../api/client';
import { useCalculation } from '../hooks/useCalculation';
import { money, number, type Currency } from '../lib/format';
import { Button } from './ui/button';

type Candidate = Schema['Recommendation']['rejected'][number];
type Pair = Pick<Schema['FleetOption'], 'hardware_id' | 'model_id' | 'nodes' | 'precision'>;

function CapPreview({ scenario, larger, capLabel }: { scenario: Scenario; larger: Candidate; capLabel: string }) {
  const preview = { ...scenario, financials: { ...scenario.financials, max_capex_budget_usd: larger.capex } };
  const result = useCalculation<Schema['Recommendation']>('/recommend', { scenario: preview });
  if (result.loading) return <p role="status">Recalculating ranks at the higher cap…</p>;
  if (result.error || result.data?.ranking_error) return <p role="alert">{result.error?.message ?? result.data?.ranking_error}</p>;
  const rank = result.data?.ranked.find(row => row.evaluation.candidate_id === larger.candidate_id)?.rank;
  return <p role="status">{rank != null ? `${larger.tco?.gpu_count} GPUs would rank ${rank} of ${result.data?.ranked.length} at a ${capLabel} purchase cap.` : 'The larger purchase still falls outside the ranking.'} Your applied budget stays the same.</p>;
}

export function PurchaseComparison({ base, rejected, scenario, currency, fx, onPlan }: {
  base: Candidate; rejected: Candidate[]; scenario: Scenario; currency: Currency; fx: number;
  onPlan: (pair: Pair) => void;
}) {
  const [previewing, setPreviewing] = useState(false);
  const cap = scenario.financials.max_capex_budget_usd;
  const { hardware_id, model_id, nodes, precision } = base;
  if (cap == null || !hardware_id || nodes == null || !precision || !base.tco) return null;
  const larger = rejected.filter(candidate =>
    candidate.kind === 'onprem' && candidate.hardware_id === hardware_id &&
    candidate.model_id === model_id && candidate.precision === precision && (candidate.nodes ?? 0) > nodes &&
    candidate.failures.length === 1 && candidate.failures[0].name === 'capex_budget' &&
    candidate.capex > cap && candidate.tco
  ).sort((a, b) => a.capex - b.capex)[0];
  if (!larger?.tco) return null;
  const cash = (usd: number | null) => usd === null ? 'Unknown' : money(usd, currency, fx);
  return <section className="purchase-comparison" aria-label="Larger GPU purchase">
    <h3>Why is the {larger.tco.gpu_count}-GPU option missing?</h3>
    <p>{larger.label} passes the other planning filters. Its upfront price exceeds the applied {cash(cap)} purchase cap by <strong>{cash(larger.capex - cap)}</strong>.</p>
    <div className="table-scroll" role="region" aria-label="GPU purchase costs and capacity" tabIndex={0}><table>
      <thead><tr><th scope="col">Configuration</th><th scope="col">{base.tco.gpu_count} GPUs</th><th scope="col">{larger.tco.gpu_count} GPUs</th></tr></thead>
      <tbody>{[
        ['Upfront purchase', cash(base.capex), cash(larger.capex)],
        ['5-year modeled cost', cash(base.cost_60m), cash(larger.cost_60m)],
        ['Usable memory (GB)', number(base.sizing?.usable_memory_gb), number(larger.sizing?.usable_memory_gb)],
        ['Modeled request slots', number(base.sizing?.max_concurrent_users, 0), number(larger.sizing?.max_concurrent_users, 0)],
        ['Estimated output (tokens/s)', number(base.tco.aggregate_tps?.value), number(larger.tco.aggregate_tps?.value)],
      ].map(([label, current, alternative]) => <tr key={label}><th scope="row">{label}</th><td>{current}</td><td>{alternative}</td></tr>)}</tbody>
    </table></div>
    <p>The upfront cap applies to purchases. Compare rentals using the 5-year cost. To split requests across independent copies of the {base.tco.gpu_count}-GPU configuration, use the fleet planner.</p>
    <div className="purchase-actions"><Button aria-expanded={previewing} onClick={() => setPreviewing(!previewing)}>{previewing ? 'Close preview' : 'Preview higher cap'}</Button>
      <Button onClick={() => onPlan({ hardware_id, model_id, nodes, precision })}>Plan separate replicas</Button></div>
    {previewing && <CapPreview scenario={scenario} larger={larger} capLabel={cash(larger.capex)} />}
  </section>;
}
