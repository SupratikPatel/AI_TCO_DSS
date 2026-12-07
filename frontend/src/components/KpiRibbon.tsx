import { Activity, ChartNoAxesCombined, Cpu, Gauge, Info, TrendingDown } from 'lucide-react';
import type { Schema } from '../api/client';
import { money, number, type Currency } from '../lib/format';
import { KpiHelp } from './KpiHelp';
import { Button } from './ui/button';

export function KpiRibbon({ data, loading, error, currency, fx, onRejected }: {
  data?: Schema['ScenarioResult']; loading: boolean; error?: Error; currency: Currency; fx: number; onRejected: () => void;
}) {
  const candidate = !loading && !error && !data?.recommendation.ranking_error ? data?.recommendation.ranked[0]?.evaluation : undefined;
  const state = loading ? 'Calculating…' : error || data?.recommendation.ranking_error ? 'Unavailable' : data?.recommendation.evidence_status === 'insufficient_evidence' ? 'Insufficient evidence' : 'No feasible option';
  const missing = candidate ? 'Not applicable' : 'Not available';
  const cash = (value: number | null | undefined) => value == null ? missing : money(value, currency, fx);
  const metric = (value: number | null | undefined, unit: string) => value == null ? candidate ? 'Unknown' : 'Not available' : `${number(value)} ${unit}`;
  const perf = candidate?.performance;
  const utilization = candidate?.utilization;
  const profile = data?.scenario?.workload;
  const sizing = data?.scenario?.sizing;
  const local = candidate?.kind === 'hybrid' ? candidate.components[0] : candidate;
  const cost = local?.tco;
  const month = data?.timeline?.break_even_months.find(([key]) => key === 'baseline_c_eu_sovereign_api_cumulative')?.[1];
  const anchor = candidate && data?.timeline && candidate.candidate_id !== data.timeline.anchor_candidate_id;
  return <>
    <section className="kpi-grid" aria-label="Executive metrics" aria-busy={loading}>
      <article className="kpi"><div className="kpi-label">Provisional modeled candidate
        <span className="kpi-help-group">
          <KpiHelp label="About Provisional modeled candidate" icon={<Cpu size={17} aria-hidden />}>
            <p>The highest-ranked option after applying the configured planning filters and ranking weights.</p>
          </KpiHelp>
          {candidate && <KpiHelp label="Workload and evidence assumptions" icon={<Info size={17} aria-hidden />} wide>
            <p className="kpi-help-warning"><strong>No evidence-backed service recommendation.</strong> The comparison uses modeled estimates. Exact-artifact task quality, joint state placement and matched loaded performance remain unknown.</p>
            {profile && <>
              <section aria-label="Workload assumptions">
                <h3>Workload assumptions</h3>
                <p>{profile.active_users} employees &middot; {profile.peak_concurrent_requests} peak simultaneous requests &middot; {profile.concurrent_agent_instances} retained agents fleet-wide. {profile.daily_requests_per_user} requests/day/employee &times; {profile.working_days_per_month} working days/month.</p>
                <p>Target context capacity: {number(sizing?.target_context_length, 0)} tokens &middot; Modeled occupied prompt for TTFT: {number(profile.occupied_prompt_tokens ?? candidate.workload?.t_in_hat, 0)} tokens &middot; Prompt-cache assumption: {(profile.prompt_cache_hit_rate * 100).toFixed(0)}% &middot; Modeled output/request: {number(candidate.workload?.out_think, 0)} tokens including thinking.</p>
                <p>Memory-only request slot estimate: {local?.sizing?.max_concurrent_users ?? 'Not applicable'}. Joint active/retained state and supported developer count are unknown.</p>
              </section>
              <section>
                <h3>Deployment, overlap &amp; arrival assumptions</h3>
                <p>Topology: {data?.scenario?.deployment?.topology ?? 'legacy-catalog'} &middot; Retained/active overlap: {profile.retained_active_overlap ?? 'unknown'} sessions &middot; TTFT target statistic: {profile.ttft_statistic ?? 'unspecified'}. The optional Spark joint-memory check counts overlapping sessions once.</p>
                <p>Arrival rate: {profile.arrival?.requests_per_second ?? 'unknown'} requests/s &middot; Burst: {profile.arrival?.burst_requests ?? 'unknown'} requests in {profile.arrival?.burst_window_seconds ?? 'unknown'} s &middot; Trace: {profile.arrival?.trace_reference ?? 'unknown'}. Monthly totals leave arrival timing unknown.</p>
                {(['input_token_quantiles', 'output_token_quantiles'] as const).map(key =>
                  <p key={key}>{key === 'input_token_quantiles' ? 'Occupied input' : 'Generated output'}: {(['p50', 'p90', 'p99'] as const).map(q => `${q} ${profile[key]?.[q] ?? 'unknown'}`).join(' · ')} tokens (descriptive).</p>
                )}
              </section>
            </>}
          </KpiHelp>}
        </span></div><h3>{candidate?.label ?? state}</h3><p>{candidate ? `${candidate.kind} | ${data?.recommendation.method.toUpperCase()} rank 1` : 'Recommendation engine'}</p>{!candidate && !loading && !error && !data?.recommendation.ranking_error && <Button onClick={onRejected}>Review rejected candidates</Button>}<small>Planning filters applied before ranking</small></article>
      <article className="kpi"><div className="kpi-label">Break-even horizon
        <KpiHelp label="About Break-even horizon" icon={<ChartNoAxesCombined size={17} aria-hidden />}>
          <p>The first month when the modeled on-premise cumulative cost falls to or below the EU-pinned API baseline.</p>
        </KpiHelp></div><strong className={`metric${month == null ? ' metric-text' : ''}`}>{!candidate ? missing : !data?.timeline ? 'Not applicable' : month == null ? 'No break-even within 60 months' : `Month ${month}`}</strong><p>vs Baseline C (EU-pinned API)</p><small>{anchor ? `On-premise comparison anchor: ${data?.timeline?.anchor_candidate_id}` : 'Rank-one on-premise anchor · 60 months'}</small></article>
      <article className="kpi"><div className="kpi-label">Monthly staffing savings
        <KpiHelp label="About Monthly staffing savings" icon={<TrendingDown size={17} aria-hidden />}>
          <p>The estimated difference in monthly personnel cost between Munich and Romania. The compliance tax compares the two cloud baselines.</p>
        </KpiHelp></div><strong className="metric compact">{cash(candidate?.tco?.munich_vs_romania_personnel_savings_monthly)}</strong><p>Munich vs Romania staffing</p><small>Compliance tax delta: {cash(candidate ? data?.baselines.compliance_tax_delta_monthly : null)}<br />Baseline C − Baseline A / month</small></article>
      <article className="kpi"><div className="kpi-label">Performance estimates
        <KpiHelp label="About Performance estimates" icon={<Gauge size={17} aria-hidden />}>
          <p>Effective tokens per second include prefill and generation. Time to first token (TTFT) measures the wait before output begins.</p>
        </KpiHelp></div><strong className="metric compact">{metric(perf?.effective_tps?.value, 'tok/s')}</strong><p>TTFT: {metric(perf?.ttft_s?.value, 's')}</p><small>Effective: {perf?.effective_tps?.origin?.origin ?? 'unknown origin'} &middot; TTFT: {perf?.ttft_s?.origin?.origin ?? 'unknown origin'}<br />Decode: {metric(perf?.decode_tps?.value, 'tok/s')} ({perf?.decode_tps?.origin?.origin ?? 'unknown origin'})<br />Loaded service: unknown</small></article>
      <article className="kpi"><div className="kpi-label">Modeled monthly token load
        <KpiHelp label="About Modeled monthly token load" icon={<Activity size={17} aria-hidden />}>
          <p>Monthly output-token demand divided by estimated monthly output capacity. The estimate uses the active hours and modeled streams shown below.</p>
        </KpiHelp></div><strong className="metric">{utilization == null ? candidate?.kind === 'api' ? 'Not applicable' : candidate ? 'Unknown' : 'Not available' : `${(utilization * 100).toFixed(1)}%`}</strong><p>Output-token demand / estimated output capacity</p><small>{cost?.output_demand_tokens_month != null ? number(cost.output_demand_tokens_month, 0) : missing} / {cost?.capacity_tokens_month == null ? missing : number(cost.capacity_tokens_month, 0)} tokens/month<br />{profile?.active_hours_per_month ?? 'Unknown'} active hours &middot; {cost?.aggregate_tps?.origin?.origin ?? 'unknown'} aggregate origin<br />{cost?.capacity_formula_streams != null && <>{cost.capacity_formula_streams} formula streams/unit &middot; {profile?.peak_concurrent_requests ?? 'unknown'} declared peak<br /></>}{candidate?.kind === 'hybrid' && <>Local routed share only.<br /></>}This ratio does not measure RAM/GPU occupancy or verified spare service capacity.</small></article>
    </section>
    {(error || data?.recommendation.ranking_error) && !loading && <p role="alert" className="notice error">KPIs could not be computed. Check the scenario or retry the calculation.</p>}
  </>;
}
