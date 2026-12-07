import type { ReactNode } from 'react';
import { Gauge } from 'lucide-react';
import type { Schema, Scenario } from '../api/client';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { validFx, validWeights } from '../lib/scenario';

const label = (value: string) => value.replaceAll('_', ' ').replaceAll('-', ' ');
function Field({ name, children }: { name: string; children: ReactNode }) {
  return <div className="field"><span>{name}</span>{children}</div>;
}

export function ExpertControls({ draft, update, catalog, fxText, setFxText, presetWeights }: {
  draft: Scenario; update: (scenario: Scenario) => void; catalog: Schema['CatalogOverview'];
  fxText: string; setFxText: (value: string) => void;
  presetWeights?: Schema['CriterionWeights'];
}) {
  const weights = draft.decision.weights ?? presetWeights;
  const workload = (values: Partial<Scenario['workload']>) => update({ ...draft, workload: { ...draft.workload, ...values } });
  const financials = (values: Partial<Scenario['financials']>) => update({ ...draft, financials: { ...draft.financials, ...values } });
  const sizing = (values: Partial<Scenario['sizing']>) => update({ ...draft, sizing: { ...draft.sizing, ...values } });
  const jointMemory = draft.sizing.joint_memory;
  const numeric = (name: string, value: number | null | undefined, onChange: (value: number | null) => void, optional = false) => <Field name={name}><Input aria-label={name} type="number" step="any" value={value == null || Number.isNaN(value) ? '' : value} onChange={e => onChange(optional && e.target.value === '' ? null : e.target.value === '' ? NaN : Number(e.target.value))} /></Field>;
  const flag = (name: string, key: keyof Scenario['financials']) => <label className="checkbox"><input type="checkbox" checked={!!draft.financials[key]} onChange={e => financials({ [key]: e.target.checked })} />{name}</label>;
  const quantiles = (key: 'input_token_quantiles' | 'output_token_quantiles', title: string) => <fieldset><legend>{title}</legend>{(['p50', 'p90', 'p99'] as const).map(q => <div key={q}>{numeric(`${title} ${q}`, draft.workload[key]?.[q], value => {
    const next = { p50: null, p90: null, p99: null, ...draft.workload[key], [q]: value };
    workload({ [key]: Object.values(next).every(v => v == null) ? null : next });
  }, true)}</div>)}</fieldset>;
  return <section className="expert-settings" aria-label="Expert settings"><h3><Gauge size={15} />Expert settings</h3>
    {draft.financials.cost_model === 'self-managed' && <p className="muted">Self-managed costs use purchase and electricity at PUE 1. Staffing, licensing, economic costs and resale settings below apply in Enterprise mode.</p>}
    <Field name="Staffing hub"><select aria-label="Staffing hub" value={draft.financials.engineering_hub_location} onChange={e => financials({ engineering_hub_location: e.target.value as Scenario['financials']['engineering_hub_location'] })}>{catalog.hubs.map(h => <option key={h.id} value={h.id}>{label(h.label)}</option>)}</select></Field>
    <Field name="Electricity tariff"><select aria-label="Electricity tariff" value={draft.financials.electricity_tariff_tier} onChange={e => financials({ electricity_tariff_tier: e.target.value as Scenario['financials']['electricity_tariff_tier'] })}>{catalog.tariffs.map(t => <option key={t.id} value={t.id}>{label(t.label)}</option>)}</select></Field>
    <div className="two-fields">{numeric('Facility PUE', draft.financials.cooling_pue, v => financials({ cooling_pue: v! }))}{numeric('MLOps FTE', draft.financials.devops_fte_allocation, v => financials({ devops_fte_allocation: v! }))}</div>
    <div className="expert-flags"><h4>Constraint toggles</h4>{flag('NVIDIA NIM licensing', 'enable_nvidia_nim_licensing')}{flag('Wait-time penalty', 'include_wait_time_penalty')}{flag('Strict EU sovereignty', 'strict_eu_sovereignty')}{flag('Require third-party harness', 'require_third_party_harness')}{flag('Expert include resale value', 'include_resale_value')}</div>
    {numeric('Expert local token share', draft.financials.local_offload_ratio, v => financials({ local_offload_ratio: v! }))}
    <Field name="FX override (USD/EUR)"><Input aria-label="FX override (USD/EUR)" aria-invalid={!validFx(fxText)} aria-describedby="fx-help" inputMode="decimal" value={fxText} placeholder={`File rate: ${catalog.fx.rate}`} onChange={e => setFxText(e.target.value)} />{!validFx(fxText) ? <small id="fx-help" role="alert">Enter a rate from 0.50 to 2.00 with at most 6 decimals.</small> : <small id="fx-help" className="muted">Blank uses the file rate. Applies on submission to EUR input costs and currency display.</small>}</Field>
    <details className="expert-group" open><summary>Workload & sizing</summary><div className="expert-group-fields">
      {numeric('Requests per user per day', draft.workload.daily_requests_per_user, v => workload({daily_requests_per_user:v!}))}
      {numeric('Average input tokens', draft.workload.avg_input_tokens, v => workload({avg_input_tokens:v!}))}
      {numeric('Average output tokens', draft.workload.avg_output_tokens, v => workload({avg_output_tokens:v!}))}
      {numeric('Active hours per month', draft.workload.active_hours_per_month, v => workload({active_hours_per_month:v!}))}
      <div className="two-fields">{numeric('Target TPS', draft.workload.min_acceptable_tps, v => workload({ min_acceptable_tps: v }), true)}{numeric('Target TTFT (s)', draft.workload.max_acceptable_ttft_seconds, v => workload({ max_acceptable_ttft_seconds: v }), true)}</div>
      <small className="muted">Blank TPS or TTFT skips that threshold.</small>
      {numeric('Retained sessions (fleet-wide)', draft.workload.concurrent_agent_instances, v => workload({ concurrent_agent_instances: v! }))}
      {numeric('Peak concurrent requests', draft.workload.peak_concurrent_requests, v => workload({ peak_concurrent_requests: v! }))}
      {numeric('Target context (tokens)', draft.sizing.target_context_length, v => sizing({ target_context_length: v! }))}
      <Field name="KV quantization precision"><select aria-label="KV quantization precision" value={draft.sizing.kv_precision} onChange={e => sizing({ kv_precision: e.target.value as Schema['PrecisionFormat'] })}>{(['INT2', 'INT3', 'INT4', 'INT8', 'FP8', 'FP16', 'BF16'] as const).map(p => <option key={p}>{p}</option>)}</select><small className="muted">Ranking compares all supported weight precisions. Simulator weight precision is selected in each panel.</small></Field>
      <Field name="Harness"><select aria-label="Harness" value={draft.workload.harness_type} onChange={e => workload({ harness_type: e.target.value as Schema['HarnessType'] })}>{(['claude-code', 'codex', 'opencode', 'deepseek-dsh', 'custom-lean'] as const).map(h => <option key={h} value={h}>{label(h)}</option>)}</select></Field>
      {draft.workload.harness_type === 'custom-lean' && numeric('Custom scaffolding tokens', draft.workload.custom_scaffolding_tokens, v => workload({ custom_scaffolding_tokens: v }), true)}
      <label className="checkbox"><input type="checkbox" checked={draft.workload.mcp_code_mode_pruning} onChange={e => workload({ mcp_code_mode_pruning: e.target.checked })} />MCP code mode pruning</label>
      <Field name="Thinking effort"><select aria-label="Thinking effort" value={draft.workload.thinking_effort_preset} onChange={e => workload({ thinking_effort_preset: e.target.value as Schema['ThinkingEffortPreset'] })}>{(['none', 'low', 'medium', 'extra-high'] as const).map(p => <option key={p} value={p}>{label(p)}</option>)}</select></Field>
      {numeric('60-month total budget (USD)', draft.financials.max_tco_budget_usd, v => financials({ max_tco_budget_usd: v }), true)}
      {numeric('CapEx budget (USD)', draft.financials.max_capex_budget_usd, v => financials({ max_capex_budget_usd: v }), true)}
    </div></details>
    <details className="expert-group"><summary>Deployment & workload semantics</summary><div className="expert-group-fields">
      <Field name="Deployment topology"><select aria-label="Deployment topology" value={draft.deployment?.topology ?? 'legacy-catalog'} onChange={e => update({ ...draft, deployment: { topology: e.target.value as Schema['DeploymentIntent']['topology'], active_replicas: e.target.value === 'replica-fleet' ? 1 : null, spare_replicas: 0 } })}>
        <option value="legacy-catalog">Legacy catalog topology</option><option value="shared-server">Shared server</option><option value="dedicated-per-employee">Dedicated per employee (intent only)</option><option value="replica-fleet">Complete-replica fleet</option>
      </select></Field>
      <small className="muted">Topology is independent of cost assumptions. Legacy mode preserves catalog-derived per-seat purchases. Shared mode costs the selected deployment once. Fleet mode opens modeled bounds and cost. Dedicated calculations require workload allocation and cost integration.</small>
      {draft.deployment?.topology === 'replica-fleet' && <>
        {numeric('Active complete replicas', draft.deployment.active_replicas, v => update({ ...draft, deployment: { ...draft.deployment!, active_replicas: v } }))}
        {numeric('Spare complete replicas', draft.deployment.spare_replicas, v => update({ ...draft, deployment: { ...draft.deployment!, spare_replicas: v! } }))}
      </>}
      <small className="muted">Active users are employee seats. Concurrent agents count retained sessions fleet-wide. Peak requests are independent of seats.</small>
      {numeric('Retained overlap with active requests', draft.workload.retained_active_overlap, v => workload({ retained_active_overlap: v }), true)}
      <label className="checkbox"><input type="checkbox" checked={!!jointMemory} onChange={e => sizing({ joint_memory: e.target.checked ? {
        active_context_tokens: draft.sizing.target_context_length,
        retained_context_tokens: draft.sizing.target_context_length,
        workspace_placement: 'shared-pool',
        additional_headroom_gb: 0,
      } : null })} />Check joint memory on a single DGX Spark</label>
      {jointMemory && <>
        <small className="muted">Declare overlap and peak resident tokens for this planning check. Context settings in each simulator must accommodate these token counts.</small>
        {numeric('Occupied tokens per active request', jointMemory.active_context_tokens, v => sizing({ joint_memory: { ...jointMemory, active_context_tokens: v! } }))}
        {numeric('Resident KV tokens per parked session', jointMemory.retained_context_tokens, v => sizing({ joint_memory: { ...jointMemory, retained_context_tokens: v! } }))}
        <small className="muted">Enter zero parked KV tokens when parked state is stored outside the pool and needs to be rebuilt.</small>
        <Field name="Workspace placement"><select aria-label="Workspace placement" value={jointMemory.workspace_placement} onChange={e => sizing({ joint_memory: { ...jointMemory, workspace_placement: e.target.value === 'external' ? 'external' : 'shared-pool' } })}><option value="shared-pool">In the Spark memory pool</option><option value="external">Outside the Spark memory pool</option></select></Field>
        {numeric('Additional memory headroom (GB)', jointMemory.additional_headroom_gb, v => sizing({ joint_memory: { ...jointMemory, additional_headroom_gb: v! } }))}
      </>}
      {numeric('Occupied effective prompt (tokens)', draft.workload.occupied_prompt_tokens, v => workload({ occupied_prompt_tokens: v }), true)}
      <small className="muted">Includes scaffolding and tokenizer effects. Blank uses the modeled input mean. Context capacity is a separate limit. Monthly demand still uses the input/output means above.</small>
      {numeric('Prompt-cache hit rate', draft.workload.prompt_cache_hit_rate, v => workload({ prompt_cache_hit_rate: v! }))}
      <Field name="TTFT target statistic"><select aria-label="TTFT target statistic" value={draft.workload.ttft_statistic ?? 'unspecified'} onChange={e => workload({ ttft_statistic: e.target.value as Scenario['workload']['ttft_statistic'] })}>{(['unspecified', 'p50', 'p95', 'p99'] as const).map(q => <option key={q}>{q}</option>)}</select><small className="muted">Current scalar timings cannot establish percentile targets; those checks remain unknown.</small></Field>
      {numeric('Arrival rate (requests/s)', draft.workload.arrival?.requests_per_second, v => workload({ arrival: { ...draft.workload.arrival, requests_per_second: v } }), true)}
      {numeric('Burst requests', draft.workload.arrival?.burst_requests, v => workload({ arrival: { ...draft.workload.arrival, burst_requests: v } }), true)}
      {numeric('Burst window (s)', draft.workload.arrival?.burst_window_seconds, v => workload({ arrival: { ...draft.workload.arrival, burst_window_seconds: v } }), true)}
      <Field name="Arrival trace reference"><Input aria-label="Arrival trace reference" value={draft.workload.arrival?.trace_reference ?? ''} onChange={e => workload({ arrival: { ...draft.workload.arrival, trace_reference: e.target.value || null } })} /></Field>
      <small className="muted">Blank arrival fields are unknown. Supply burst count and window together. A trace reference identifies your evidence; it does not import or verify it. These descriptors do not validate loaded capacity.</small>
      {quantiles('input_token_quantiles', 'Occupied input token quantiles')}
      {quantiles('output_token_quantiles', 'Generated output token quantiles')}
      <small className="muted">Optional descriptive quantiles, including scaffolding/thinking where applicable. Blank quantiles stay unknown; formulas continue to use means and the occupied prompt anchor.</small>
    </div></details>
    <details className="expert-group" open><summary>Ranking method & weights</summary><div className="expert-group-fields">
      <div className="segmented" role="group" aria-label="Ranking method">{(['saw', 'topsis'] as const).map(method => <Button key={method} aria-pressed={draft.decision.method === method} onClick={() => update({ ...draft, decision: { ...draft.decision, method } })}>{method.toUpperCase()}</Button>)}</div>
      <label className="checkbox"><input type="checkbox" checked={draft.decision.reward_excess_performance} onChange={e => update({...draft, decision:{...draft.decision, reward_excess_performance:e.target.checked}})} />Reward performance beyond targets</label>
      <p className="muted">By default, extra speed earns no additional score once targets are met.</p>
      <p className="muted">Weights are normalized in Python. Preset selection initializes all six weights; hard filters always apply first.</p>
      <div className="two-fields">{weights && Object.entries(weights).map(([key, value]) => <Field name={label(key)} key={key}><Input aria-label={`Weight: ${label(key)}`} aria-invalid={!Number.isFinite(value) || value < 0} type="number" step="any" value={Number.isNaN(value) ? '' : value} onChange={e => update({ ...draft, decision: { ...draft.decision, weights: { ...weights, [key]: e.target.value === '' ? NaN : Number(e.target.value) } } })} /></Field>)}</div>
      {!validWeights(weights) && <small role="alert">Weights must be finite, non-negative and have a positive sum.</small>}
    </div></details>
    <p className="muted">Apply scenario to validate these inputs and refresh results.</p>
  </section>;
}
