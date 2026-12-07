import { useEffect, useRef, useState, type ReactNode } from 'react';
import { request, type Scenario, type Schema } from '../api/client';
import { money, number } from '../lib/format';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { FleetMemoryComparison } from './FleetMemoryComparison';
import { FleetOutputCapacity } from './FleetOutputCapacity';

type PlanRequest = Schema['FleetPlanRequest'];
type Plan = Schema['FleetPlanResult'];
type PriceKey = Schema['FleetPriceKey'];
type Pair = Pick<PlanRequest, 'hardware_id' | 'model_id' | 'nodes' | 'precision'>;

const priceLabels: Record<PriceKey, string> = {
  replica_purchase: 'Complete replica purchase',
  shared_setup: 'Shared setup',
  active_replica_monthly: 'Active replica monthly',
  spare_replica_monthly: 'Spare replica monthly',
  shared_monthly: 'Shared monthly',
  employee_monthly: 'Employee monthly',
};
const priceKeys = Object.keys(priceLabels) as PriceKey[];
const count = (value: number | null | undefined) => number(value, 0);
const usd = (value: number | null | undefined) => money(value, 'USD', 1);
const spareCount = (value: number) => `${count(value)} ${value === 1 ? 'spare' : 'spares'}`;

export function FleetPlanner({ scenario, pair, children }: { scenario: Scenario; pair: Pair; children: ReactNode }) {
  const [spares, setSpares] = useState(String(scenario.deployment?.spare_replicas ?? 0));
  const [active, setActive] = useState<string | undefined>(scenario.deployment?.active_replicas?.toString());
  const [prices, setPrices] = useState<Partial<Record<PriceKey, string>>>({});
  const [source, setSource] = useState('');
  const [accessed, setAccessed] = useState(() => new Date().toISOString().slice(0, 10));
  const [bounds, setBounds] = useState<{ key: string; result: Plan }>();
  const [costed, setCosted] = useState<{ key: string; result: Plan }>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();
  const inFlight = useRef<AbortController | undefined>(undefined);
  useEffect(() => () => inFlight.current?.abort(), []);

  const base: PlanRequest = { ...pair, scenario, spare_replicas: Number(spares), active_replicas: scenario.deployment?.active_replicas ?? undefined };
  const baseKey = JSON.stringify(base);
  const result = bounds?.key === baseKey && spares !== '' ? bounds.result : undefined;
  const activeCount = active ?? result?.planning_active_replicas?.toString() ?? '';
  const suppliedPrices: NonNullable<PlanRequest['prices']> = {};
  for (const key of priceKeys) {
    const price = prices[key];
    if (price) suppliedPrices[key] = { value: Number(price), currency: 'USD', source_id: source.trim(), tier: 'assumption', accessed };
  }
  const hasPrices = Object.keys(suppliedPrices).length > 0;
  const costRequest = { ...base, active_replicas: Number(activeCount), prices: suppliedPrices };
  const costKey = JSON.stringify(costRequest);
  const cost = result && costed?.key === costKey ? costed.result : undefined;

  const calculate = async (input: PlanRequest, kind: 'bounds' | 'cost') => {
    inFlight.current?.abort();
    const controller = new AbortController();
    inFlight.current = controller;
    setLoading(true);
    setError(undefined);
    if (kind === 'bounds') setCosted(undefined);
    try {
      const result = await request<Plan>('/fleet', input, controller.signal);
      if (controller.signal.aborted) return;
      const completed = { key: JSON.stringify(input), result };
      if (kind === 'bounds') setBounds(completed);
      else setCosted(completed);
    } catch (error) {
      if (!controller.signal.aborted) setError((error as Error).message);
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  };

  return <>
    <div className="view-heading">
      <h1>Enterprise fleet planning</h1>
      <p>Size identical local replicas of the selected configuration using the applied scenario.</p>
    </div>
    <dl className="fleet-workload" aria-label="Applied fleet workload">
      <div><dt>Employee seats</dt><dd>{count(scenario.workload.active_users)}</dd></div>
      <div><dt>Peak inference requests</dt><dd>{count(scenario.workload.peak_concurrent_requests)}</dd></div>
      <div><dt>Fleet-wide retained sessions</dt><dd>{count(scenario.workload.concurrent_agent_instances)}</dd></div>
    </dl>
    <form className="toolbar" onSubmit={event => { event.preventDefault(); void calculate(base, 'bounds'); }}>
      <div className="pair-grid">{children}</div>
      <div className="toolbar-extra">
        <label className="field"><span>Spare replicas</span><Input type="number" min="0" step="1" required value={spares} onChange={event => setSpares(event.target.value)} /></label>
        <Button type="submit" variant="default" disabled={loading}>Calculate fleet bounds</Button>
      </div>
    </form>
    {loading && <p className="loading" role="status">Calculating fleet estimate…</p>}
    {error && <p className="notice error" role="alert">{error}</p>}
    {result && <div className="fleet-results">
      <section aria-label="Modeled fleet lower bounds">
        <h2>Modeled fleet lower bounds</h2>
        {result.replica_issue && <p className="notice warning">{result.replica_issue}</p>}
        <div className="memory-details fleet-bounds">
          <article>
            <h3>Request memory</h3>
            <p className="fleet-estimate">{result.sizing_input.capacity.request_slots == null ? 'Resident request slots unknown' : `Up to ${count(result.sizing_input.capacity.request_slots)} resident request slots per replica`}</p>
            <p>{count(scenario.sizing.target_context_length)} context tokens · {scenario.sizing.kv_precision} KV setting</p>
            <p>{count(result.sizing_input.capacity.gpus_per_replica)} GPUs per replica · {number(result.usable_memory_gb, 2)} GB usable memory</p>
            <p>{number(result.weights_gb, 2)} GB weights · {number(result.kv_pool_gb, 2)} GB KV pool{result.kv_gb_per_request != null && <> · {number(result.kv_gb_per_request, 6)} GB per request in the cache calculation</>}</p>
            <p className="muted">{result.sizing.capacity_basis}. Sources include {result.sizing.source_ids.join(', ')}.</p>
          </article>
          <article>
            <h3>Fleet capacity</h3>
            {result.sizing.minimum_active_replicas_lower_bound == null
              ? <p>{result.sizing.impossible.length ? 'No finite count meets the known resource requirement.' : 'The resource lower bound is unknown.'}</p>
              : <p className="fleet-estimate">Known resource lower bound of {count(result.sizing.minimum_active_replicas_lower_bound)} active replicas · {spareCount(result.sizing_input.spare_replicas)} · {count(result.sizing.total_gpus_lower_bound)} GPUs</p>}
            {result.planning_active_replicas != null && <p>{count(result.ideal_peak_requests_per_active_replica)} peak requests per active replica under ideal balance at {count(result.planning_active_replicas)} active replicas, rounded up. Spares provide no normal serving capacity.</p>}
            <p>Peak memory requires {result.sizing.replicas_for_peak == null ? 'an unknown number of' : `at least ${count(result.sizing.replicas_for_peak)}`} active replicas. {result.sizing.replicas_for_output == null ? 'The measured monthly output bound is unknown.' : `Measured output requires at least ${count(result.sizing.replicas_for_output)} active replicas.`}</p>
            <p>{count(result.workload.monthly_requests)} requests and {count(result.workload.monthly_output_demand)} output tokens per month.</p>
            <p>{number(result.sizing_input.required_output_tps)} output tokens/s on average over {count(scenario.workload.active_hours_per_month)} active hours/month.</p>
            <FleetOutputCapacity plan={result} />
          </article>
        </div>
        <FleetMemoryComparison comparison={result.memory_comparison} />
        <details className="fleet-evidence" open>
          <summary>Missing capacity and service evidence</summary>
          <ul>
            <li><strong>Retained-state placement.</strong> Per-replica retention and overlap with active KV are unknown.</li>
            <li><strong>Loaded throughput.</strong> <OutputEvidence plan={result} /></li>
            <li><strong>Loaded latency.</strong> Client latency at the declared load is unverified.</li>
            <li><strong>Task quality.</strong> Results for the exact artifact, runtime and task harness are unverified.</li>
            <li><strong>Failover.</strong> Spare readiness, state recovery and capacity after loss of a replica are unverified.</li>
          </ul>
        </details>
      </section>
      <section aria-label="Fleet cost estimate">
        <h2>Fleet cost estimate</h2>
        <p>Enter a budget for each applicable item. Blank prices stay unknown. Enter zero for excluded costs. Include all host and interconnect costs in the complete replica price and count shared costs once.</p>
        <form className="fleet-cost-form" onSubmit={event => { event.preventDefault(); void calculate(costRequest, 'cost'); }}>
          <div className="fleet-cost-grid">
            <label className="field"><span>Active replicas to cost</span><Input type="number" min="1" step="1" required value={activeCount} onChange={event => setActive(event.target.value)} /></label>
            {priceKeys.map(key => <label className="field" key={key}><span>{priceLabels[key]} (USD)</span><Input type="number" min="0" step="any" value={prices[key] ?? ''} onChange={event => setPrices({ ...prices, [key]: event.target.value })} /></label>)}
            {hasPrices && <>
              <label className="field"><span>Budget source</span><Input required pattern=".*\S.*" value={source} onChange={event => setSource(event.target.value)} /></label>
              <label className="field"><span>Budget source date</span><Input type="date" required value={accessed} onChange={event => setAccessed(event.target.value)} /></label>
            </>}
          </div>
          <Button type="submit" variant="default" disabled={loading}>Calculate fleet cost</Button>
        </form>
        {cost?.cost && cost.deployment && <>
          <p className="fleet-estimate">{count(cost.deployment.active_replicas)} active replicas · {spareCount(cost.deployment.spare_replicas)} · {count(cost.deployment_gpu_count)} GPUs</p>
          {cost.ideal_peak_requests_per_active_replica != null && <p>{count(cost.ideal_peak_requests_per_active_replica)} peak requests per active replica under ideal balance.</p>}
          {(cost.sizing.impossible.length > 0 || (cost.sizing.minimum_active_replicas_lower_bound != null && cost.deployment.active_replicas < cost.sizing.minimum_active_replicas_lower_bound) || cost.modeled_output?.meets_monthly_demand === false || cost.output_at_selected_count?.meets_monthly_demand === false) && <p className="notice warning">The selected active count falls short of the capacity requirement.</p>}
          <FleetOutputCapacity plan={cost} />
          <p><OutputEvidence plan={cost} /></p>
          <div className="table-scroll" role="region" tabIndex={0} aria-label="Scrollable fleet cost breakdown">
            <table className="fleet-cost-table">
              <caption>Cost breakdown in USD</caption>
              <thead><tr><th scope="col">Component</th><th scope="col">Quantity</th><th scope="col">Unit price and source</th><th scope="col">Subtotal</th></tr></thead>
              <tbody>{cost.cost.components.map(row => <tr key={row.name}>
                <th scope="row">{priceLabels[row.name as PriceKey]}</th><td>{count(row.quantity)}</td>
                <td>{row.unit_cost ? <>{usd(row.unit_cost.value)}<PriceSource price={row.unit_cost} /></> : row.quantity === 0 ? 'No units' : 'Price missing'}</td><td>{usd(row.total_usd)}</td>
              </tr>)}</tbody>
            </table>
          </div>
          {cost.catalog_hardware_subtotal_usd != null && <p>Catalog hardware estimate of <strong>{usd(cost.catalog_hardware_subtotal_usd)}</strong> at {usd(cost.catalog_hardware_unit_price.value)} per node. <PriceSource price={cost.catalog_hardware_unit_price} /></p>}
          <dl>
            <div><dt>One-time total</dt><dd>{usd(cost.cost.one_time_usd)}</dd></div>
            {cost.cost.one_time_usd == null && <div><dt>Known one-time estimate</dt><dd>{usd(cost.known_one_time_usd)}</dd></div>}
            <div><dt>Monthly total</dt><dd>{usd(cost.cost.monthly_usd)}</dd></div>
            {cost.cost.monthly_usd == null && <div><dt>Known monthly subtotal</dt><dd>{usd(cost.known_monthly_usd)}</dd></div>}
            <div><dt>60-month total</dt><dd>{usd(cost.cost.cost_60m_usd)}</dd></div>
          </dl>
          {cost.budget_checks.map(check => <p key={check.period} className={check.status === 'exceeded' ? 'notice warning' : undefined}>
            {check.period === 'one_time' ? 'One-time' : '60-month'} budget {check.status === 'exceeded' ? 'exceeded' : check.status === 'unknown' ? 'check pending missing prices' : 'met'} ({usd(check.limit_usd)}).
          </p>)}
          <p className="muted">Fixed-count budget over 60 months. Totals assume no resale, tax or discounting.</p>
        </>}
      </section>
    </div>}
  </>;
}

function PriceSource({ price }: { price: Schema['Money'] }) {
  return <small className="muted">{price.source_id} · {price.tier} · {price.accessed}{price.fx_source_id && ` · FX ${price.fx_source_id}`}</small>;
}

function OutputEvidence({ plan }: { plan: Plan }) {
  const run = plan.output_at_selected_count;
  if (!run) return <>Successful output throughput at this load is unknown.</>;
  return <>{number(run.successful_output_tps_per_replica)} successful output tokens/s per replica at {count(run.active_replicas)} active replicas under ideal balance. This {run.meets_monthly_demand ? 'meets' : 'falls short of'} monthly output demand. Source {run.source_id}, run {run.run_id}.</>;
}
