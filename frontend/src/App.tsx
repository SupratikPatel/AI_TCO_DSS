import { lazy, Suspense, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { ChartNoAxesCombined, CircleHelp, Cpu, ListOrdered, MemoryStick, Moon, Server, ShieldCheck, Sun, TriangleAlert } from 'lucide-react';
import { ApiFailure, request, type Schema, type Scenario, type SizeResult, type TcoProjection } from './api/client';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Ranking } from './components/Ranking';
import { ExpertControls } from './components/ExpertControls';
import { TcoAccounting } from './components/TcoAccounting';
import { AuditDrawer } from './components/AuditDrawer';
import { FleetPlanner } from './components/FleetPlanner';
import { FleetOptions } from './components/FleetOptions';
import { MemoryFit } from './components/MemoryFit';
import { expertScenario, normalScenario, restoredSettings, validFx, validPeak, validUsers, validWeights } from './lib/scenario';
import { Plot } from './components/Plot';
import { useCalculation } from './hooks/useCalculation';
import { availableSeries, seriesNote, seriesStatus, tcoChart } from './lib/charts';
import { money, number, type Currency } from './lib/format';

const KpiRibbon = lazy(() => import('./components/KpiRibbon').then(module => ({ default: module.KpiRibbon })));

type Boot = { catalog: Schema['CatalogOverview']; scenario: Scenario; options: Schema['SimulationOptions'] };
type Pair = { hardware_id: string; model_id: string; nodes: number; precision: Schema['PrecisionFormat']; context: number; override: boolean };
const initialPair: Pair = { hardware_id: 'rtx-pro-6000-96gb', model_id: 'gpt-oss-120b', nodes: 4, precision: 'INT4', context: 128000, override: false };
const precisions: Schema['PrecisionFormat'][] = ['INT2', 'INT3', 'INT4', 'INT8', 'FP16'];
const label = (value: string) => value.replaceAll('_', ' ').replaceAll('-', ' ');
const analysisTabs = [
  ['ranking', 'Ranking', ListOrdered],
  ['memory', 'View 1: Memory fit', MemoryStick],
  ['tco', 'View 2: 60-month TCO', ChartNoAxesCombined],
  ['fleet', 'Enterprise fleet', Server],
] as const;

function Field({ name, children }: { name: string; children: ReactNode }) {
  return <div className="field"><span>{name}</span>{children}</div>;
}
function Message({ error }: { error?: Error }) {
  if (!error) return null;
  return <div className="notice error" role="alert"><TriangleAlert size={17} /><div>{error.message}{error instanceof ApiFailure && <small>{error.fields.join(', ')}</small>}</div></div>;
}
function PairControls({ boot, pair, setPair, prefix }: { boot: Boot; pair: Pair; setPair: (pair: Pair) => void; prefix: string }) {
  const hardware = boot.options.hardware.filter(item => prefix === 'Memory' || !item.memory_only);
  const selected = hardware.find(item => item.id === pair.hardware_id)!;
  const unitLabel = `${selected.unit} ${prefix === 'Fleet' ? 'per replica' : 'in deployment'}`;
  return <>
    <Field name="Hardware tier"><select aria-label={`${prefix} hardware`} value={pair.hardware_id} onChange={e => {
      const next = hardware.find(item => item.id === e.target.value)!;
      setPair({ ...pair, hardware_id: next.id, override: false, nodes: next.node_counts.includes(pair.nodes) ? pair.nodes : next.node_counts[0] });
    }}>{hardware.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}</select></Field>
    <Field name={unitLabel}><select aria-label={`${prefix} ${unitLabel}`} value={pair.nodes} onChange={e => setPair({ ...pair, nodes: Number(e.target.value) })}>{selected.node_counts.map(n => <option key={n} value={n}>{n}</option>)}</select></Field>
    <Field name="Model architecture"><select aria-label={`${prefix} model`} value={pair.model_id} onChange={e => setPair({ ...pair, model_id: e.target.value })}>{boot.catalog.models.filter(item => boot.options.open_model_ids.includes(item.id)).map(item => <option key={item.id} value={item.id}>{item.label}</option>)}</select></Field>
    <Field name="Precision"><select aria-label={`${prefix} precision`} value={pair.precision} onChange={e => setPair({ ...pair, precision: e.target.value as Pair['precision'] })}>{precisions.map(p => <option key={p}>{p}</option>)}</select></Field>
  </>;
}

export default function App() {
  const [boot, setBoot] = useState<Boot>();
  const [error, setError] = useState<Error>();
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setError(undefined);
    Promise.all([request<Boot['catalog']>('/catalog', undefined, controller.signal), request<Scenario>('/scenario/default', undefined, controller.signal), request<Boot['options']>('/options', undefined, controller.signal)]).then(([catalog, scenario, options]) => setBoot({ catalog, scenario, options })).catch(e => { if (!controller.signal.aborted) setError(e); });
    return () => controller.abort();
  }, [attempt]);
  return boot ? <Dashboard boot={boot} /> : <Startup error={error} retry={() => setAttempt(attempt + 1)} />;
}

function Startup({ error, retry }: { error?: Error; retry: () => void }) {
  return <div className="app-shell startup-shell">
    <aside className="sidebar"><div className="brand"><div className="brand-icon"><Cpu size={22} /></div><div><strong>AI TCO DSS</strong><small>Sovereign AI Cost Advisor</small></div></div><p className="muted">{error ? 'Scenario controls unavailable until the catalog loads.' : 'Loading scenario controls…'}</p><div className="catalog-meta">Catalog metadata {error ? 'unavailable' : 'loading'}</div></aside>
    <div className="workspace"><header className="project-header"><div><ShieldCheck size={20} /><strong>Project: Sovereign Inference</strong></div></header><main><section className="kpi-grid" aria-label="Executive metrics">{['Provisional modeled candidate', 'Break-even horizon', 'Monthly savings', 'Performance estimates', 'Modeled monthly token load'].map(name => <article className="kpi" key={name}><div className="kpi-label">{name}</div><strong className="metric">—</strong><small>{error ? 'Catalog required' : 'Awaiting calculation'}</small></article>)}</section><section className="analysis-panel"><div className="tabbar"><span className="startup-tab">Cost Decision Matrix</span></div><div className="empty-state">{error ? <><TriangleAlert size={32} /><h2>Catalog unavailable</h2><Message error={error} /><p>No results can be calculated. Retry after restoring the catalog or server connection.</p><Button variant="default" onClick={retry}>Retry catalog</Button></> : <><Cpu size={32} /><h2>Preparing your workspace</h2><p role="status">Loading catalog and scenario defaults…</p></>}</div></section></main></div>
  </div>;
}

function Dashboard({ boot }: { boot: Boot }) {
  const [submitted, setSubmitted] = useState(false);
  const [scenario, setScenario] = useState(boot.scenario);
  const [draft, saveDraft] = useState(boot.scenario);
  const [fxText, saveFxText] = useState('');
  const validation = useRef<AbortController | null>(null);
  const cancelValidation = () => { validation.current?.abort(); setApplying(false); };
  const setDraft = (next: Scenario) => { cancelValidation(); saveDraft(next); setScenarioError(undefined); };
  const setFxText = (value: string) => { cancelValidation(); saveFxText(value); setScenarioError(undefined); };
  useEffect(() => () => validation.current?.abort(), []);
  const [expert, setExpert] = useState(false);
  const [imported, setImported] = useState(false);
  const [currency, setCurrency] = useState<Currency>('USD');
  const [dark, setDark] = useState(false);
  const [tab, setTab] = useState('ranking');
  const [fleetOpened, setFleetOpened] = useState(false);
  const [fleetPair, setFleetPair] = useState(initialPair);
  const [usersError, setUsersError] = useState<string>();
  const [restored, setRestored] = useState<string[]>([]);
  const [scenarioError, setScenarioError] = useState<Error>();
  const [applying, setApplying] = useState(false);
  const [memoryDraft, setMemoryDraft] = useState(initialPair);
  const [memoryPair, setMemoryPair] = useState(initialPair);
  const [tcoDraft, setTcoDraft] = useState(initialPair);
  const [tcoPair, setTcoPair] = useState(initialPair);
  const [resaleDraft, setResaleDraft] = useState(false);
  const [resale, setResale] = useState(false);
  const [ratioDraft, setRatioDraft] = useState(0.7);
  const [ratio, setRatio] = useState(0.7);
  const memoryScenario = { ...scenario, sizing: { ...scenario.sizing, target_context_length: memoryPair.context, apply_mac_wired_memory_override: memoryPair.override } };
  const tcoScenario = { ...scenario, sizing: { ...scenario.sizing, target_context_length: tcoPair.context }, financials: { ...scenario.financials, include_resale_value: resale, local_offload_ratio: ratio } };
  const fleetIntent = scenario.deployment?.topology === 'replica-fleet';
  const evaluation = useCalculation<Schema['ScenarioResult']>('/evaluate', { scenario }, submitted);
  const [selection, setSelection] = useState<{ result: Schema['ScenarioResult']; id: string }>();
  const appliedResult = evaluation.key === JSON.stringify({ scenario }) ? evaluation.data : undefined;
  const currentResult = !evaluation.loading && !evaluation.error && !appliedResult?.recommendation.ranking_error ? appliedResult : undefined;
  const emptyRecommendation = currentResult?.recommendation.ranked.length === 0;
  const fleetAvailable = imported || fleetOpened || fleetIntent || emptyRecommendation || currentResult?.recommendation.fleet_evaluated;
  const tabs = analysisTabs.filter(([id]) => id === 'fleet' ? fleetAvailable : id === 'ranking' || !fleetIntent);
  const chooseTab = (id: string) => {
    if (id === 'fleet') setFleetOpened(true);
    setTab(id);
  };
  const openFleet = () => {
    chooseTab('fleet');
    requestAnimationFrame(() => document.getElementById('fleet-tab')?.focus());
  };
  const openFleetOption = (option: Pick<Schema['FleetOption'], 'hardware_id' | 'model_id' | 'nodes' | 'precision'>) => {
    setFleetPair({ ...initialPair, hardware_id: option.hardware_id, model_id: option.model_id, precision: option.precision, nodes: option.nodes });
    openFleet();
  };
  const selected = selection?.result === currentResult ? selection?.id : currentResult?.recommendation.ranked[0]?.evaluation.candidate_id;
  const selectCandidate = (id: string) => { if (currentResult) setSelection({ result: currentResult, id }); };
  const memoryRequest = { scenario: memoryScenario, hardware_id: memoryPair.hardware_id, model_id: memoryPair.model_id, precision: memoryPair.precision, nodes: memoryPair.nodes };
  const memory = useCalculation<SizeResult>('/size', memoryRequest, !fleetIntent);
  const memoryStale = memory.key !== JSON.stringify(memoryRequest) || JSON.stringify(memoryDraft) !== JSON.stringify(memoryPair);
  const tco = useCalculation<TcoProjection>('/tco', { scenario: tcoScenario, candidate_id: `onprem:${tcoPair.hardware_id}:${tcoPair.nodes}x:${tcoPair.model_id}:${tcoPair.precision}` }, !fleetIntent);
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; }, [dark]);
  const fx = evaluation.data?.fx_rate ?? boot.catalog.fx.rate;
  const completedTco = tco.key ? JSON.parse(tco.key) as Schema['TcoRequest'] : undefined;
  const tcoFx = completedTco?.scenario.fx_override ?? boot.catalog.fx.rate;
  const tcoCash = (value: number | null | undefined) => money(value, currency, tcoFx);
  const completedMemory = memory.key ? JSON.parse(memory.key) as Schema['SizeRequest'] : undefined;
  const memoryHardware = boot.options.hardware.find(hardware => hardware.id === memoryDraft.hardware_id);
  const cost = tco.data?.candidate.tco;
  const syncSimulations = (next: Scenario) => {
    for (const update of [setMemoryPair, setMemoryDraft, setTcoPair, setTcoDraft]) {
      update(pair => ({ ...pair, context: next.sizing.target_context_length, override: next.sizing.apply_mac_wired_memory_override && !!boot.options.hardware.find(hardware => hardware.id === pair.hardware_id)?.has_mac_tuning }));
    }
    setRatio(next.financials.local_offload_ratio);
    setRatioDraft(next.financials.local_offload_ratio);
    setResale(next.financials.include_resale_value);
    setResaleDraft(next.financials.include_resale_value);
  };
  const validateAndApply = async (input: Scenario | File) => {
    setScenarioError(undefined);
    validation.current?.abort();
    const controller = new AbortController(); validation.current = controller; setApplying(true);
    try {
      const fromFile = input instanceof File;
      const body: unknown = fromFile ? JSON.parse(await input.text()) : input;
      if (controller.signal.aborted) return;
      const valid = await request<Scenario>('/scenario/validate', body, controller.signal);
      if (!controller.signal.aborted) {
        if (fromFile) {
          setExpert(true);
          setImported(true);
          saveDraft(valid);
          saveFxText(valid.fx_override?.toString() ?? '');
          setCurrency(valid.financials.currency);
          setUsersError(undefined);
          setRestored([]);
          setTab('ranking');
        }
        if (fromFile || imported) syncSimulations(valid);
        setScenario(valid);
        setSubmitted(true);
        if (valid.deployment?.topology === 'replica-fleet') setTab('ranking');
      }
    } catch (error) { if (!controller.signal.aborted) setScenarioError(error instanceof SyntaxError ? new Error('Choose a valid scenario JSON file.') : error as Error); }
    finally { if (!controller.signal.aborted) setApplying(false); }
  };
  const applyScenario = (event: FormEvent) => {
    event.preventDefault(); setScenarioError(undefined);
    if (!validUsers(draft.workload.active_users)) { setUsersError('Active users must be an integer from 1 to 100,000 (active_users).'); return; }
    if (!expert && !validPeak(draft.workload.peak_concurrent_requests)) return;
    if (expert && (!validFx(fxText) || (draft.decision.weights != null && !validWeights(draft.decision.weights)))) return;
    void validateAndApply(expert ? { ...draft, fx_override: fxText.trim() === '' ? null : Number(fxText) } : normalScenario(boot.scenario, draft));
  };
  const updateNormal = (next: Scenario) => {
    if (expert && next.decision.preset !== draft.decision.preset) {
      next = { ...next, decision: { ...next.decision, weights: { ...boot.options.preset_weights.find(([id]) => id === next.decision.preset)![1] } } };
    }
    setDraft(next);
    setRestored([]);
    if (validUsers(next.workload.active_users)) {
      setUsersError(undefined);
      if (!expert && submitted && validPeak(next.workload.peak_concurrent_requests)) setScenario(normalScenario(boot.scenario, next));
    } else setUsersError('Active users must be an integer from 1 to 100,000 (active_users).');
  };
  const switchMode = (next: boolean) => {
    if (next === expert) return;
    if (imported && !next && !window.confirm('Switch to Normal and apply defaults? This replaces the loaded workload and Expert settings. Employee seats, peak requests, use case, cost model, preset and RTX GPU search carry over.')) return;
    const shared = { ...draft, workload: { ...draft.workload,
      active_users: validUsers(draft.workload.active_users) ? draft.workload.active_users : scenario.workload.active_users,
      peak_concurrent_requests: validPeak(draft.workload.peak_concurrent_requests) ? draft.workload.peak_concurrent_requests : scenario.workload.peak_concurrent_requests,
    } };
    const normal = normalScenario(boot.scenario, shared);
    const presetDefaults = expertScenario(normal, boot.options.preset_weights);
    const resets = next ? [] : restoredSettings(draft, presetDefaults);
    if (!next && fxText.trim()) resets.push('FX override → catalog rate');
    setRestored(resets);
    setExpert(next); setUsersError(undefined); setScenarioError(undefined); setFxText('');
    setDraft(next ? presetDefaults : normal);
    if (!next) {
      if (imported) { syncSimulations(normal); setImported(false); }
      setScenario(normal);
    }
  };
  const pairingName = (pair: Pair) => `${boot.options.hardware.find(h => h.id === pair.hardware_id)?.label} × ${pair.nodes} + ${boot.catalog.models.find(m => m.id === pair.model_id)?.label} ${pair.precision}`;
  const reviewRejected = () => {
    setTab('ranking');
    requestAnimationFrame(() => {
      const details = document.getElementById('rejected-candidates');
      if (details instanceof HTMLDetailsElement) { details.open = true; details.querySelector('summary')?.focus(); }
    });
  };
  return <div className="app-shell">
    <a className="skip-link" href={`#${tab}-tab`} onClick={e => { e.preventDefault(); document.getElementById(`${tab}-tab`)?.focus(); }}>Skip to analysis</a>
    <aside className="sidebar">
      <div className="brand"><div className="brand-icon"><Cpu size={22} /></div><div><strong>AI TCO DSS</strong><small>Sovereign AI Cost Advisor</small></div></div>
      <div className="segmented mode"><Button aria-pressed={!expert} onClick={() => switchMode(false)}>Normal</Button><Button aria-pressed={expert} onClick={() => switchMode(true)}>Expert</Button></div>
      {restored.length > 0 && <details className="muted"><summary>Settings restored in Normal ({restored.length})</summary><ul>{restored.map(item => <li key={item}>{item}</li>)}</ul></details>}
      <form noValidate onSubmit={applyScenario} className="scenario-form">
        <Field name="Use case"><select aria-label="Use case" value={draft.decision.use_case} onChange={e => updateNormal({ ...draft, decision: { ...draft.decision, use_case: e.target.value as Scenario['decision']['use_case'] } })}>{boot.catalog.use_cases.map(u => <option key={u.id} value={u.id}>{u.label}</option>)}</select></Field>
        <div className={expert ? undefined : 'two-fields'}>
          <Field name={expert ? 'Active users' : 'Employee seats'}><Input aria-label="Active users" aria-invalid={!!usersError} aria-describedby={usersError ? "users-error" : undefined} type="number" value={draft.workload.active_users} onChange={e => updateNormal({ ...draft, workload: { ...draft.workload, active_users: Number(e.target.value) } })} />{usersError && <small id="users-error" role="alert">{usersError}</small>}</Field>
          {!expert && <Field name="Peak requests"><Input aria-label="Peak concurrent requests" title="Simultaneous inference requests at peak load" type="number" min={1} step={1}
            value={Number.isNaN(draft.workload.peak_concurrent_requests) ? '' : draft.workload.peak_concurrent_requests}
            aria-invalid={!validPeak(draft.workload.peak_concurrent_requests)} aria-describedby={!validPeak(draft.workload.peak_concurrent_requests) ? 'peak-error' : undefined}
            onChange={e => updateNormal({ ...draft, workload: { ...draft.workload, peak_concurrent_requests: e.target.valueAsNumber } })} />
            {!validPeak(draft.workload.peak_concurrent_requests) && <small id="peak-error" role="alert">Enter a positive whole number of peak concurrent requests.</small>}</Field>}
        </div>
        <Field name="Cost assumptions"><select aria-label="Cost assumptions" value={draft.financials.cost_model ?? 'enterprise'} onChange={e => updateNormal({ ...draft, financials: { ...draft.financials, cost_model: e.target.value as Scenario['financials']['cost_model'] } })}><option value="self-managed">Self-managed</option><option value="enterprise">Enterprise</option></select><small className="muted">{draft.financials.cost_model === 'self-managed' ? 'Purchase once + electricity. No paid operations staff, NIM, resale credit or priced waiting time. Capacity and quality requirements still apply.' : `Includes ${draft.financials.devops_fte_allocation} operations FTE over five years, even for one user. Expert mode adjusts staffing and workload.`}</small></Field>
        <Field name="Preset"><div className="preset-grid">{boot.catalog.presets.map(p => <Button key={p.id} aria-pressed={draft.decision.preset === p.id} onClick={() => updateNormal({ ...draft, decision: { ...draft.decision, preset: p.id as Scenario['decision']['preset'] } })}>{label(p.label)}</Button>)}</div></Field>
        <Field name="Display currency"><div className="segmented">{(['USD', 'EUR'] as const).map(c => <Button key={c} aria-pressed={currency === c} onClick={() => setCurrency(c)}>{c}</Button>)}</div></Field>
        {expert && <ExpertControls draft={draft} update={setDraft} catalog={boot.catalog} fxText={fxText} setFxText={setFxText} presetWeights={boot.options.preset_weights.find(([id]) => id === draft.decision.preset)?.[1]} />}
        <details className="muted"><summary>RTX GPU count search</summary><Field name="Maximum RTX PRO 6000 GPUs"><select aria-label="Maximum RTX PRO 6000 GPUs" value={draft.decision.max_rtx_pro_6000_gpus ?? ''} onChange={event => updateNormal({ ...draft, decision: { ...draft.decision, max_rtx_pro_6000_gpus: event.target.value ? Number(event.target.value) : null } })}>
          <option value="">Catalog set (1, 4, 8)</option>{boot.options.hardware.find(item => item.id === 'rtx-pro-6000-96gb')?.node_counts.map(count => <option key={count} value={count}>1 through {count}</option>)}
        </select><small>Evaluate each count as one sharded deployment. Purchase cap and serving requirements apply to each candidate.</small></Field></details>
        <Button type="submit" variant="default" disabled={applying}>{applying ? 'Validating…' : 'Apply scenario'}</Button><Message error={scenarioError} />
        <p className="muted helper">Cheapest uses cost only; Expert weights can override it. Quality and capacity filters still apply. Other presets balance six criteria. Popular weights OpenRouter model usage (40%). Coding quality cutoffs are 40 and 55. Apply your first scenario to begin. Normal controls then update results; Expert edits require Apply.</p>
      </form>
      <label className="field"><span>Load local scenario</span><input aria-label="Load local scenario" type="file" accept=".json,application/json" onChange={event => {
        const file = event.currentTarget.files?.[0];
        event.currentTarget.value = '';
        if (file) void validateAndApply(file);
      }} /><small className="muted">Validates the JSON file and applies it in Expert mode.</small></label>
      <footer className="catalog-meta"><span className="status-dot" />Python calculation engine<div>Catalog: {boot.catalog.counts.filter(([key]) => ['hardware', 'models', 'rentals'].includes(key)).map(([key, count]) => `${count} ${key}`).join(', ')}</div><div>FX {fx} USD/EUR{evaluation.data?.fx_is_override && ' (Expert override)'} · {boot.catalog.fx.source_id}<br />{boot.catalog.fx.rate_date}</div></footer>
    </aside>
    <div className="workspace">
      <header className="project-header"><div><ShieldCheck size={20} /><strong>Project: Sovereign Inference</strong><span className="header-divider" /><small>{tco.loading ? 'Calculating…' : tco.error ? 'Check calculation' : 'Calculated by Python'}</small></div><div className="segmented themes"><Button aria-label="Light theme" aria-pressed={!dark} onClick={() => setDark(false)}><Sun size={17} /></Button><Button aria-label="Dark theme" aria-pressed={dark} onClick={() => setDark(true)}><Moon size={17} /></Button></div></header>
      <main>
        {!submitted && <section className="notice"><div><h2>Set up your comparison</h2><p>Choose your use case, users and preferences, then Apply scenario. Recommendations reflect the workload and available evidence. Open Expert to set requests per day, token sizes, performance targets and a total budget.</p></div></section>}
        {submitted && !fleetIntent && <Suspense fallback={null}>
          <KpiRibbon data={appliedResult} loading={evaluation.loading || (!appliedResult && !evaluation.error)} error={evaluation.error} currency={currency} fx={fx} onRejected={reviewRejected} />
        </Suspense>}
        <section className="analysis-panel">
          <div className="tabbar" role="tablist" aria-label="Analysis views">{tabs.map(([id, title, Icon], index) => <button key={id} id={`${id}-tab`} role="tab" aria-selected={tab === id} aria-controls={`${id}-panel`} tabIndex={tab === id ? 0 : -1} onKeyDown={e => {
            const last = tabs.length - 1;
            const next = e.key === 'ArrowRight' ? (index + 1) % tabs.length : e.key === 'ArrowLeft' ? (index + last) % tabs.length : e.key === 'Home' ? 0 : e.key === 'End' ? last : null;
            if (next !== null) { e.preventDefault(); chooseTab(tabs[next][0]); document.getElementById(`${tabs[next][0]}-tab`)?.focus(); }
          }} onClick={() => chooseTab(id)}><Icon size={18} />{title}</button>)}<span className="tab-meta"><span className="status-dot" />USD calculation basis</span></div>
          <div id="tco-panel" role="tabpanel" aria-labelledby="tco-tab" hidden={tab !== 'tco'}>
            <form className="toolbar" onSubmit={e => { e.preventDefault(); setTcoPair(tcoDraft); setResale(resaleDraft); setRatio(ratioDraft); }}>
              <div className="pair-grid"><PairControls boot={boot} pair={tcoDraft} setPair={setTcoDraft} prefix="TCO" /></div>
              <div className="toolbar-extra"><Field name="TCO context (tokens)"><Input aria-label="TCO context (tokens)" type="number" value={tcoDraft.context} onChange={e => setTcoDraft({ ...tcoDraft, context: Number(e.target.value) })} /></Field><Field name="Local token share"><Input aria-label="Local token share" type="number" step="0.05" value={ratioDraft} onChange={e => setRatioDraft(Number(e.target.value))} /></Field><label className="checkbox"><input type="checkbox" checked={resaleDraft} onChange={e => setResaleDraft(e.target.checked)} />Include resale value</label><Button type="submit" variant="default">Run cost projection</Button></div>
            </form>
            {tco.loading && <p className="loading" role="status">Calculating TCO… {tco.data && 'Showing last valid projection.'}</p>}<Message error={tco.error} />
            {tco.error && tco.data && <p className="loading">Showing the previous valid projection.</p>}
            {tco.data && <div data-testid="tco-result"><div className="anchor-label"><strong>Selected anchor</strong><span>{tco.data.candidate.label}</span><span className="badge">{seriesStatus(tco.data, 'on_prem_cumulative')}</span></div><div className="tco-columns">
              <section className="chart-column"><div className="panel-heading"><div><h2>Cumulative Cost Trajectory (60 Months)</h2><p>CapEx, facility power, staffing and optional resale</p></div><small>Currency: <b>{currency}</b></small></div>
                <div className="chart-frame"><Plot {...tcoChart(tco.data, currency, tcoFx, dark)} label="60-month cumulative costs. Detailed values are available in the timeline table below." /></div>
                <ul className="chart-legend" aria-label="Timeline series and compliance">{availableSeries(tco.data).map(([key, name, color, dash]) => <li key={key}><svg className="legend-swatch" width="24" height="12" aria-hidden="true"><path d="M1 6H23" stroke={color} strokeWidth="3" strokeDasharray={dash === 'solid' ? undefined : dash === 'dash' ? '7 3' : dash === 'dashdot' ? '7 3 2 3' : '2 3'} /></svg><div>{name}<small>{seriesStatus(tco.data!, key)}</small><small>{seriesNote(tco.data!, key)}</small></div></li>)}</ul>
                <details className="data-table"><summary>Accessible timeline data · 60 months</summary><div className="table-scroll" role="region" tabIndex={0} aria-label="Scrollable timeline data"><table><caption>Monthly cumulative costs ({currency})</caption><thead><tr><th>Month</th>{availableSeries(tco.data).map(([key, name]) => <th key={key}>{name}<small>{seriesStatus(tco.data!, key)}</small></th>)}</tr></thead><tbody>{tco.data.timeline?.points.map(p => <tr key={p.month}><th>{p.month}</th>{availableSeries(tco.data).map(([key]) => <td key={key}>{tcoCash(p[key])}</td>)}</tr>)}</tbody></table></div></details>
              </section>
              <div>
                {tco.data.accounting ? <TcoAccounting data={tco.data.accounting} currency={currency} warnings={cost?.warnings ?? []} insufficient={cost?.capacity_insufficient ?? false} meetsThreshold={cost?.meets_70_percent_utilization_threshold ?? false} /> : <p>Detailed local accounting is unavailable for this deployment.</p>}
                <p className="muted">Rental: {tco.data.timeline?.rental_id}. Baseline D is output market value, not a deployment offer. Baseline A: {tco.data.baselines.baseline_a_eligible ? 'Compliant' : 'Non-compliant / BLOCKED'}.</p>
                {completedTco?.scenario.sizing.joint_memory && <JointMemory sizing={tco.data.candidate.sizing} />}
              </div>
            </div></div>}
          </div>
          <div id="memory-panel" role="tabpanel" aria-labelledby="memory-tab" hidden={tab !== 'memory'}>
            <div className="view-heading"><h1>Hardware VRAM & Unified Memory Allocation Matrix</h1><p>Memory sizing for LLM weights, KV cache and parked agent context</p></div>
            <form className="toolbar" onSubmit={event => { event.preventDefault(); setMemoryPair(memoryDraft); }}>
              <div className="pair-grid"><PairControls boot={boot} pair={memoryDraft} setPair={setMemoryDraft} prefix="Memory" /></div>
              <p className="muted memory-control-help">Counts are units in one deployment. Multiple units assume the model is sharded across compatible hardware and runtime. Use Enterprise fleet to split requests across independent replicas.</p>
              <div className="toolbar-extra">
                <Field name="Memory context (tokens)"><Input aria-label="Memory context (tokens)" type="number" min={1} required value={memoryDraft.context} onChange={event => setMemoryDraft({ ...memoryDraft, context: Number(event.target.value) })} /></Field>
                {memoryHardware?.has_mac_tuning && <div><label className="checkbox"><input type="checkbox" checked={memoryDraft.override} onChange={event => setMemoryDraft({ ...memoryDraft, override: event.target.checked })} />Simulate tuned Mac wired-memory limit</label><p className="muted">Applies the catalog limit to this simulation only.</p></div>}
                <Button type="submit" variant="default">Run memory simulation</Button>
              </div>
            </form>
            {memory.loading && <p className="loading" role="status">Calculating memory?</p>}<Message error={memory.error} />
            {memory.data && completedMemory && <MemoryFit result={memory.data} workload={completedMemory.scenario.workload}
              context={completedMemory.scenario.sizing.target_context_length} stale={memoryStale}
              pairing={pairingName({ ...memoryPair, hardware_id: memory.data.sizing.hardware_id, model_id: memory.data.sizing.model_id, precision: memory.data.sizing.precision, nodes: memory.data.sizing.nodes_required })}>
              {completedMemory.scenario.sizing.joint_memory && <JointMemory sizing={memory.data.sizing} />}
            </MemoryFit>}
          </div>
          <div id="ranking-panel" role="tabpanel" aria-labelledby="ranking-tab" hidden={tab !== 'ranking'}>
            {imported && appliedResult && <p className="anchor-label">Applied workload · {number(scenario.workload.active_users, 0)} employee seats · {number(scenario.workload.peak_concurrent_requests, 0)} peak requests · {number(scenario.workload.concurrent_agent_instances, 0)} retained sessions · {number(scenario.sizing.target_context_length, 0)} configured context tokens · {scenario.workload.occupied_prompt_tokens == null ? 'Occupied prompt unknown' : `${number(scenario.workload.occupied_prompt_tokens, 0)} occupied prompt tokens`}</p>}
            {currentResult?.recommendation.fleet_evaluated && <FleetOptions key={`fleet-${evaluation.key}`} data={currentResult.recommendation} onPlan={openFleetOption} currency={currency} fx={fx} />}
            {(!fleetIntent || !currentResult) && <Ranking key={evaluation.key} data={appliedResult?.recommendation}
              scenario={scenario} onPlanPair={openFleetOption}
              loading={submitted && (evaluation.loading || (!appliedResult && !evaluation.error))} error={evaluation.error}
              currency={currency} fx={fx} selectedId={selected} onSelect={selectCandidate} onPlanFleet={emptyRecommendation ? openFleet : undefined}
              capacityInputs={{ target_context_length: scenario.sizing.target_context_length, peak_concurrent_requests: scenario.workload.peak_concurrent_requests }}
              context={`${label(scenario.decision.use_case)} | ${scenario.workload.active_users} users | ${label(scenario.decision.preset)}`} />}
          </div>
          {fleetAvailable && <div id="fleet-panel" role="tabpanel" aria-labelledby="fleet-tab" hidden={tab !== 'fleet'}>
            <FleetPlanner key={JSON.stringify(scenario)} scenario={scenario} pair={{ hardware_id: fleetPair.hardware_id, model_id: fleetPair.model_id, nodes: fleetPair.nodes, precision: fleetPair.precision }}>
              <PairControls boot={boot} pair={fleetPair} setPair={setFleetPair} prefix="Fleet" />
            </FleetPlanner>
          </div>}
        </section>
        {!fleetIntent && <AuditDrawer result={currentResult} selected={selected} onSelect={selectCandidate} currency={currency} unavailable={!submitted ? 'Apply a scenario to enable downloads.' : currentResult ? undefined : evaluation.error || evaluation.data?.recommendation.ranking_error ? 'Current scenario calculation failed.' : 'Calculating current scenario.'} />}
        <p className="page-note"><CircleHelp size={14} />Estimates use the current catalog and engine assumptions. Calibration limitations remain recorded in the corrections ledger.</p>
      </main>
    </div>
  </div>;
}

function JointMemory({ sizing }: { sizing?: Schema['SizingResult'] | null }) {
  const estimate = sizing?.joint_memory;
  const gb = (value: number) => `${number(value, 2)} GB`;
  return <section className={`notice${estimate && !estimate.fits ? ' warning' : ''}`} aria-label="Joint memory estimate">
    <div><strong>{estimate ? estimate.fits ? 'Fits under the declared placement' : 'Exceeds the declared memory budget' : 'Joint memory estimate unavailable'}</strong>
      {estimate ? <>
        <p>{gb(estimate.required_gb)} required / {gb(estimate.available_gb)} available in one shared pool after reserving {gb(estimate.system_reserve_gb)} for the system.</p>
        <p>{gb(estimate.weights_gb)} weights · {gb(estimate.active_kv_gb)} KV for {estimate.active_requests} active requests · {gb(estimate.parked_kv_gb)} KV for {estimate.parked_sessions} parked sessions · {gb(estimate.workspace_gb)} workspaces · {gb(estimate.runtime_overhead_gb)} runtime · {gb(estimate.additional_headroom_gb)} additional headroom.</p>
        <p className="muted">This estimate uses declared occupancy and placement. The standard pairing figures use configured context. Physical residency and loaded service remain unverified.</p>
      </> : <p>The check requires an eligible single-device shared pool and a declared active/retained overlap.</p>}
    </div>
  </section>;
}
