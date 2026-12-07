import { useState } from 'react';
import { ListOrdered, TrendingUp, TriangleAlert } from 'lucide-react';
import type { Scenario, Schema } from '../api/client';
import { PurchaseComparison } from './PurchaseComparison';
import { money, number, type Currency } from '../lib/format';
import { Button } from './ui/button';

const label = (value: string) => value.replaceAll('_', ' ').replaceAll('-', ' ');
const kinds = { onprem: 'On-premise', api: 'Cloud API', rental: 'EU rental', hybrid: 'Hybrid' };

type CapacityInputs = Pick<Schema['SizingOptions'], 'target_context_length'> &
  Pick<Schema['WorkloadProfile'], 'peak_concurrent_requests'>;

type PlanPair = Pick<Schema['FleetOption'], 'hardware_id' | 'model_id' | 'nodes' | 'precision'>;

function CandidateCapacity({ candidate, inputs, onPlan }: {
  candidate: Schema['Recommendation']['ranked'][number]['evaluation']; inputs: CapacityInputs;
  onPlan?: (pair: PlanPair) => void;
}) {
  const { sizing, tco, workload, hardware_id, model_id, nodes, precision } = candidate;
  if (!sizing || (candidate.kind !== 'onprem' && candidate.kind !== 'rental')) return null;
  const gpuCount = tco?.gpu_count;
  const capacity = tco?.capacity_tokens_month;
  return <section aria-label="Selected candidate capacity">
    <h3>Capacity at the applied workload</h3>
    <p>{gpuCount != null && `${number(gpuCount, 0)} ${gpuCount === 1 ? 'GPU' : 'GPUs'} · `}
      {number(inputs.target_context_length, 0)} tokens per request · {number(inputs.peak_concurrent_requests, 0)} peak simultaneous requests</p>
    <p>{number(sizing.max_concurrent_users, 0)} modeled resident request slots · {number(sizing.m_kv_single_gb, 6)} GB of KV cache per request · {number(sizing.kv_pool_gb, 2)} GB available for cache</p>
    {workload && <p>Demand is {number(workload.monthly_output_demand, 0)} output tokens/month.
      {capacity != null && ` Capacity is ${number(capacity, 0)} output tokens/month (${tco?.aggregate_tps?.origin.origin ?? 'unknown origin'}).`}</p>}
    {onPlan && candidate.kind === 'onprem' && hardware_id && nodes != null && precision &&
      <Button onClick={() => onPlan({ hardware_id, model_id, nodes, precision })}>Plan independent replicas</Button>}
  </section>;
}

export function Ranking({ data, loading, error, currency, fx, context, capacityInputs, selectedId, onSelect, onPlanFleet, scenario, onPlanPair }: {
  data?: Schema['Recommendation']; loading: boolean; error?: Error; currency: Currency; fx: number; context?: string; selectedId?: string; onSelect?: (id: string) => void; onPlanFleet?: () => void;
  capacityInputs?: CapacityInputs;
  scenario?: Scenario;
  onPlanPair?: (pair: PlanPair) => void;
}) {
  const [selected, setSelected] = useState<string>();
  const [page, setPage] = useState(0);
  const [rejectedPage, setRejectedPage] = useState(0);
  const cash = (value: number | null) => value === null ? 'Unknown' : money(value, currency, fx);
  const knownCosts = data?.ranked.flatMap(row => row.evaluation.cost_60m ?? []) ?? [];
  const row = data?.ranked.find(r => r.evaluation.candidate_id === (selectedId ?? selected)) ?? data?.ranked[0];
  const top = data?.ranked[0];
  const purchase = row?.evaluation.kind === 'onprem' ? row.evaluation : data?.ranked.find(r => r.evaluation.kind === 'onprem')?.evaluation;
  const topsis = data?.method === 'topsis';
  const currentPage = Math.min(page, Math.max(0, Math.ceil((data?.ranked.length ?? 0) / 8) - 1));
  const currentRejectedPage = Math.min(rejectedPage, Math.max(0, Math.ceil((data?.rejected.length ?? 0) / 10) - 1));
  return <div className="ranking-body" aria-busy={loading}>
    {loading && <p role="status" className="loading">Calculating recommendations… {data && 'Updating the current scenario.'}</p>}
    {error && <div role="alert" className="notice error"><TriangleAlert size={20} /><p>{error.message}</p></div>}
    {!loading && !error && data && <div data-testid="ranking-result">
      <div className="ranking-meta"><span><span className="status-dot" />{data.method.toUpperCase()} · {context}</span><span>{data.ranked.length} provisional · {data.rejected.length} rejected</span></div>
      {data.ranking_error ? <div role="alert" className="notice error">{data.ranking_error}</div> : top ? <article className="recommendation-card">
        <div className="recommendation-icon"><TrendingUp size={24} /></div>
        <div className="recommendation-copy"><h2>{top.evaluation.label} ranks first.</h2><span className="badge warning">Provisional modeled candidate</span>
          <p className="notice warning">No evidence-backed service recommendation. Missing evidence is not a measured pass or failure.</p>
          <ul>{top.evaluation.requirements?.filter(e => ['task_quality', 'loaded_service', 'joint_memory'].includes(e.name)).map((e, i) => <li key={`${e.name}-${i}`}><b>{label(e.name)}: unknown.</b> {e.detail}</li>)}</ul>
          <p>{data.explanation}</p>
          <div className="contribution-chips"><small>{topsis ? 'SAW contributions for comparison' : 'Largest contributions'}</small>{[...top.criteria].sort((a, b) => b.contribution - a.contribution).slice(0, 2).map(c => <span className="origin" key={c.criterion}>{label(c.criterion)}: {number(c.contribution, 3)}</span>)}</div>
        </div><div className="recommendation-score"><small>{topsis ? 'TOPSIS closeness' : 'Weighted SAW score'}</small><strong>{topsis ? top.topsis_closeness?.toFixed(3) : number(top.saw_score, 3)}</strong><span>/ 1.000</span>{topsis && <small>D+ {number(top.d_plus, 3)} · D− {number(top.d_minus, 3)}</small>}</div>
      </article> : <div className="empty-state"><ListOrdered size={32} /><h2>{data.evidence_status === 'insufficient_evidence' ? 'Insufficient evidence' : 'No feasible option'}</h2><p>{data.evidence_status === 'insufficient_evidence' ? 'Insufficient evidence: no candidate passes all configured planning filters with the available data. Missing measurements remain unknown.' : 'Every candidate has a known hard-filter failure under current assumptions.'} Review the values, evidence status and thresholds below. Changing ranking weights cannot remedy a hard-filter failure.</p><div className="empty-actions">{onPlanFleet && <Button variant="default" onClick={onPlanFleet}>Plan enterprise fleet</Button>}<a href="#rejected-candidates" onClick={() => { const details = document.getElementById('rejected-candidates'); if (details instanceof HTMLDetailsElement) details.open = true; }}>Review rejected candidates</a></div></div>}
      {top && <>
        <p className="notice">{data.weights_normalised?.tco_60m === 1 ? 'Cheapest uses cost only after hard filters.' : 'Weights balance cost and other criteria.'} The lowest modeled cost among provisional options is {cash(knownCosts.length ? Math.min(...knownCosts) : null)} over 60 months. Set a total-cost budget in Expert mode to exclude unaffordable alternatives.</p>
        {purchase && scenario && onPlanPair && <PurchaseComparison key={purchase.candidate_id} base={purchase} rejected={data.rejected} scenario={scenario} currency={currency} fx={fx} onPlan={onPlanPair} />}

        <div className={`table-scroll ranking-table${topsis ? " topsis-table" : ""}`} tabIndex={0} role="region" aria-label="Scrollable candidate ranking"><table><caption>Provisional candidates · {data.method.toUpperCase()} ranking · monetary values in {currency}</caption><thead><tr>{topsis ? <><th>SAW rank</th><th>TOPSIS rank</th><th>Closeness</th></> : <th>Rank</th>}<th>Candidate architecture & quantization</th><th>Type</th><th>60M TCO ({currency})</th><th>Model-level quality proxy</th><th>Speed tok/s</th><th>TTFT s</th><th>Risk</th><th>OpenRouter usage</th><th>SAW</th></tr></thead><tbody>{data.ranked.slice(currentPage * 8, currentPage * 8 + 8).map(r => {
          const c = r.evaluation;
          return <tr key={c.candidate_id} className={row?.evaluation.candidate_id === c.candidate_id ? 'selected' : ''}>{topsis ? <><td>{r.saw_rank}</td><td><span className="rank-number">{r.topsis_rank}</span></td><td>{r.topsis_closeness?.toFixed(3)}</td></> : <td><span className="rank-number">{r.rank}</span></td>}<td><Button variant="ghost" aria-pressed={row?.evaluation.candidate_id === c.candidate_id} onClick={() => { setSelected(c.candidate_id); onSelect?.(c.candidate_id); }}>{c.label}</Button><small>{c.eu_compliant ? 'Passes configured checks' : 'Fails configured checks'} · {c.precision ?? 'API'}{c.quality?.fallback_note && ' · Quality fallback'}</small></td><td><span className={`badge kind-${c.kind}`}>{kinds[c.kind]}</span></td><td>{cash(c.cost_60m)}</td><td>{number(c.quality?.value)}<small>{c.quality ? `${label(c.quality.benchmark)} / ${c.quality.origin?.origin ?? 'unknown origin'} reference/proxy` : 'No benchmark'}</small></td><td>{number(c.performance?.effective_tps?.value)}<small>{c.performance?.effective_tps?.origin?.origin}</small></td><td>{number(c.performance?.ttft_s?.value)}<small>{c.performance?.ttft_s?.origin?.origin}</small></td><td>{number(c.risk, 3)}</td><td>{number(c.popularity)}</td><td>{number(r.saw_score, 3)}</td></tr>;
        })}</tbody></table></div>
        <div className="ranking-pagination"><span>{topsis ? 'Closeness = D- / (D+ + D-)' : 'Score = Σ normalized weight × normalized criterion'} · {currentPage * 8 + 1}–{Math.min(currentPage * 8 + 8, data.ranked.length)} of {data.ranked.length}</span><div><Button disabled={currentPage === 0} onClick={() => setPage(currentPage - 1)}>Previous ranks</Button><Button disabled={(currentPage + 1) * 8 >= data.ranked.length} onClick={() => setPage(currentPage + 1)}>Next ranks</Button></div></div>
        {row && <details className="contribution-details" key={row.evaluation.candidate_id} open><summary>Selected candidate {topsis ? 'SAW ' : ''}contributions · rank {row.rank}</summary><p>{row.evaluation.label}</p>{row.evaluation.tco && <p className="muted" data-testid="ranking-cost-breakdown">One-time hardware: {cash(row.evaluation.tco.capex.value)} &middot; Monthly electricity: {cash(row.evaluation.tco.monthly_opex.find(([key]) => key === 'energy')?.[1] ?? 0)} &middot; Monthly staffing: {cash(row.evaluation.tco.monthly_opex.find(([key]) => key === 'personnel')?.[1] ?? 0)} &middot; Total monthly operating/economic costs: {cash(row.evaluation.tco.monthly_opex_total)}</p>}<div className="table-scroll" tabIndex={0} role="region" aria-label="Scrollable criterion contributions"><table aria-label="Selected candidate contributions"><thead><tr><th>Criterion</th><th>Raw value</th><th>Normalized</th><th>Weight</th><th>Contribution</th></tr></thead><tbody>{row.criteria.map(c => <tr key={c.criterion}><th>{label(c.criterion)}</th><td>{c.missing ? 'Not available' : c.criterion === 'tco_60m' ? cash(c.raw!) : number(c.raw, 3)}</td><td>{number(c.normalised, 3)}</td><td>{number(c.weight, 3)}</td><td>{number(c.contribution, 3)}</td></tr>)}</tbody></table></div><details><summary>Selected candidate evidence</summary>{capacityInputs && <CandidateCapacity candidate={row.evaluation} inputs={capacityInputs} onPlan={onPlanPair} />}<ul aria-label="Selected candidate evidence">{row.evaluation.requirements?.map((e, i) => <li key={`${e.name}-${i}`}><b>{label(e.name)}: {e.status}</b> ({e.origin?.origin ?? 'catalog / missing metric'}) {e.planning_status && <> &middot; Planning check: {e.planning_status}</>} &middot; {e.detail}</li>)}</ul></details>{row.evaluation.notes.map(n => <p className="muted" key={n}>{n}</p>)}</details>}
      </>}
      <details className="rejected-candidates" id="rejected-candidates"><summary>Rejected candidates <span className="badge">{data.rejected.length}</span><span className="muted">Unmet or unknown checks, values and thresholds</span></summary><div className="rejected-list">{data.rejected.slice(currentRejectedPage * 10, currentRejectedPage * 10 + 10).map(c => <article key={c.candidate_id}><div><h3>{c.label}</h3><small>{c.eu_compliant ? 'Passes configured checks' : 'Fails configured checks'}{c.failures.some(f => f.name === 'memory_fit') && ' · OOM'}</small></div><div className="failure-list">{c.failures.map(f => <span className="filter-failure" key={f.name}><b>{f.name}</b><small>{f.status ?? 'unmet'}</small><span>{f.measured}</span><small>Required: {f.threshold}</small></span>)}</div></article>)}<div className="ranking-pagination"><span>{data.rejected.length ? `${currentRejectedPage * 10 + 1}–${Math.min(currentRejectedPage * 10 + 10, data.rejected.length)} of ${data.rejected.length}` : 'No rejected candidates'}</span><div><Button disabled={currentRejectedPage === 0} onClick={() => setRejectedPage(currentRejectedPage - 1)}>Previous rejections</Button><Button disabled={(currentRejectedPage + 1) * 10 >= data.rejected.length} onClick={() => setRejectedPage(currentRejectedPage + 1)}>Next rejections</Button></div></div></div></details>
      {data.warnings.map(w => <p key={w} className="notice warning">{w}</p>)}
    </div>}
  </div>;
}
