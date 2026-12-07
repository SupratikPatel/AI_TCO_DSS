import type { ReactNode } from 'react';
import type { Schema, SizeResult } from '../api/client';
import { number } from '../lib/format';
import { OKABE_ITO as colors } from '../lib/theme';

type Segment = { name: string; gb: number; color: string };
const gb = (value: number) => `${number(value, 3)} GB`;
const scaleTicks = [0, 0.25, 0.5, 0.75, 1];

function Pool({ title, segments, budget, budgetText }: {
  title: string; segments: Segment[]; budget?: number; budgetText: string;
}) {
  const total = segments.reduce((sum, segment) => sum + segment.gb, 0);
  const scale = Math.max(total, budget ?? 0, 1);
  return <section className={budget == null ? 'memory-pool' : 'memory-pool memory-pool-primary'} aria-label={title}>
    <div className="memory-pool-heading"><h3>{title}</h3><p><strong>{gb(total)}</strong> · {budgetText}</p></div>
    {budget != null && <div className="memory-pool-chart" aria-hidden="true">
      <div className="memory-pool-plot">
        <div className="memory-pool-track">
          {segments.map(segment => <span key={segment.name} title={`${segment.name} · ${gb(segment.gb)}`}
            style={{ width: `${segment.gb / scale * 100}%`, background: segment.color }} />)}
        </div>
        <span className="memory-pool-limit" style={{ left: `${budget / scale * 100}%` }} />
      </div>
      <div className="memory-pool-axis">
        {scaleTicks.map(tick => <span key={tick} style={{ left: `${tick * 100}%` }}>
          {tick === 1 ? `${number(scale, 3)} GB` : number(scale * tick)}
        </span>)}
      </div>
    </div>}
    <ul className="memory-pool-legend">{segments.map(segment => <li key={segment.name}>
      <span aria-hidden="true" style={{ background: segment.color }} />{segment.name} {gb(segment.gb)}
    </li>)}{budget != null && <li><span className="memory-pool-limit-key" aria-hidden="true" />Usable limit</li>}</ul>
  </section>;
}

function MemoryPools({ result }: { result: SizeResult }) {
  const { sizing, memory_fit: fit } = result;
  const breakdown = Object.fromEntries(sizing.memory_breakdown);
  const vram = fit.memory_pool === 'vram';
  const joint = sizing.joint_memory;
  const reserved = joint?.system_reserve_gb ?? breakdown.os_reserved;
  const usable = joint?.available_gb ?? sizing.usable_memory_gb;
  const activeSegments: Segment[] = [
    { name: 'Weights', gb: joint?.weights_gb ?? fit.device_weights_gb, color: colors.blue },
    { name: `Active KV · ${joint?.active_requests ?? fit.plotted_active_requests} requests`, gb: joint?.active_kv_gb ?? breakdown.kv_cache_active, color: colors.skyBlue },
    { name: 'Runtime overhead', gb: joint?.runtime_overhead_gb ?? breakdown.runtime_overhead, color: colors.purple },
  ];
  if (joint) activeSegments.push(
    { name: `Parked KV · ${joint.parked_sessions} sessions`, gb: joint.parked_kv_gb, color: colors.green },
    { name: 'Workspaces', gb: joint.workspace_gb, color: colors.yellow },
    { name: 'Additional headroom', gb: joint.additional_headroom_gb, color: colors.orange },
  );
  const retainedBudget = fit.host_ram_budget_gb;
  const retainedStatus = vram ? retainedBudget == null ? 'Host RAM budget unknown'
    : `${gb(retainedBudget)} remaining before host overhead · ${breakdown.agent_state_parked > retainedBudget ? 'retained state exceeds budget' : 'retained state within budget'}`
    : 'Shared-pool placement undeclared';
  return <div className="chart-frame memory-chart" role="group" aria-label={joint ? 'Declared joint memory pools' : 'Configured memory pools'}>
    <Pool title={joint ? 'One shared memory pool' : vram ? 'Active GPU VRAM' : 'Active unified memory'}
      segments={activeSegments} budget={usable} budgetText={joint ? `Shared pool budget ${gb(usable)}` : `${gb(usable)} usable`} />
    {fit.weight_offload_budget_gb != null && <Pool title="Host RAM for offloaded weights"
      segments={[{ name: 'Offloaded weights', gb: fit.offloaded_weights_gb, color: colors.blue }]}
      budgetText={`${gb(fit.weight_offload_budget_gb)} offload budget`} />}
    {!joint && <Pool title={vram ? 'Host RAM for retained state' : 'Retained state placement'}
      segments={[{ name: `Full-context KV and workspace · ${fit.retained_sessions} sessions`, gb: breakdown.agent_state_parked, color: colors.green }]}
      budgetText={retainedStatus} />}
    <Pool title={vram ? 'Reserved VRAM' : 'Reserved unified memory'}
      segments={[{ name: 'Set aside', gb: reserved, color: colors.yellow }]}
      budgetText={`of ${gb(usable + reserved)} total`} />
  </div>;
}

export function MemoryFit({ result, workload, context, pairing, stale, children }: {
  result: SizeResult; workload: Schema['WorkloadProfile']; context: number; pairing: string; stale: boolean; children?: ReactNode;
}) {
  const { sizing, memory_fit: fit, performance } = result;
  const metric = performance?.decode_tps;
  const checks = [
    [fit.within_model_context, fit.within_model_context ? 'Within model limit' : 'Exceeds model limit'],
    [fit.single_request_fits, fit.single_request_fits ? 'Single request fits in memory' : 'Single request falls short'],
    [fit.peak_requests_fit, fit.peak_requests_fit ? 'Peak fits in memory' : 'Peak memory falls short'],
  ] as const;
  return <div className="memory-body" data-testid="memory-result">
    {stale && <p className="notice" role="status">Previous simulation · results below use the last completed inputs.</p>}
    <div className="panel-heading"><div><h2>Memory Allocation vs. Usable Capacity</h2><p>{pairing}</p>
      <p>{number(workload.active_users, 0)} employee seats · {fit.usable_memory_basis}</p></div></div>
    <div className="memory-status">
      {checks.map(([pass, text]) => <span key={text} className={`badge ${pass ? 'success' : 'warning'}`}>{text}</span>)}
      <span className="badge">{sizing.eu_commercial_license_valid ? 'Compliant - EU commercial license' : 'Non-compliant - EU commercial license'}</span>
    </div>
    {!fit.within_model_context && <p className="notice warning">The configured context exceeds this model’s catalog limit. Memory figures show hypothetical allocations at the entered length. Performance is unavailable at this context.</p>}
    <MemoryPools result={result} />
    <div className="memory-details">
      <article><h3>Configured context and demand</h3><dl>
        <div><dt>Configured context per request</dt><dd>{number(context, 0)} tokens</dd></div>
        <div><dt>Model context limit</dt><dd>{number(fit.model_context_limit_tokens, 0)} tokens</dd></div>
        <div><dt>KV per request</dt><dd>{gb(sizing.m_kv_single_gb)}</dd></div>
        <div><dt>Declared peak requests</dt><dd>{number(fit.declared_peak_requests, 0)}</dd></div>
        <div><dt>Active requests plotted at configured context</dt><dd>{fit.plotted_active_requests} of {fit.declared_peak_requests}</dd></div>
        <div><dt>Unmet peak requests</dt><dd aria-label="Unmet peak requests">{number(fit.unmet_peak_requests, 0)}</dd></div>
        <div><dt>Retained sessions (fleet-wide)</dt><dd aria-label="Retained sessions">{number(fit.retained_sessions, 0)}</dd></div>
        <div><dt>Memory-only request slots</dt><dd aria-label="Memory-only request slots">{number(sizing.max_concurrent_users, 0)}</dd></div>
      </dl><p className="muted">The slot count assumes an independent KV cache per active request. Employee seats set workload volume. Serving capacity requires separate throughput and latency evidence.</p></article>
      <article><h3>Pairing performance</h3><dl>
        <div><dt>Decode</dt><dd>{metric ? `${number(metric.value)} tok/s` : 'Unavailable'}</dd></div>
        <div><dt>Effective speed</dt><dd>{performance?.effective_tps ? `${number(performance.effective_tps.value)} tok/s` : 'Unavailable'}</dd></div>
        <div><dt>TTFT</dt><dd>{performance?.ttft_s ? `${number(performance.ttft_s.value)} s` : 'Unavailable'}</dd></div>
        <div><dt>Token agreement</dt><dd>{sizing.token_agreement_rate == null ? 'Unavailable' : `${(sizing.token_agreement_rate * 100).toFixed(1)}%`}</dd></div>
        <div><dt>AA v5 quality</dt><dd>{number(result.aa_index_v5?.value)}</dd></div>
      </dl>
      <p className="muted">{performance?.loaded_service ? 'Matched loaded-service evidence available.' : 'Loaded service unknown.'}</p>
      {fit.memory_only_hardware && <p className="muted">Apple specifies 512 GB of unified memory. The tuned wired-memory limit is unknown.</p>}
      {metric && <span className="metric-origin"><span className="origin">{metric.origin.origin}</span><small>{metric.origin.source_ids.join(', ')}</small></span>}
      </article>
    </div>
    {children}
    {!sizing.is_feasible && <div className="notice warning"><div><strong>No feasible memory fit</strong><p>{sizing.oom_reason}</p><p>Performance is unavailable for this pairing.</p></div></div>}
    {sizing.warnings.map(warning => <p className="notice warning" key={warning}>{warning}</p>)}
  </div>;
}
