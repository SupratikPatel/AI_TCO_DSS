import { useState } from 'react';
import type { Schema } from '../api/client';
import { money, number, type Currency } from '../lib/format';
import { Button } from './ui/button';
import { FleetOutputCapacity } from './FleetOutputCapacity';
import { FleetMemoryComparison } from './FleetMemoryComparison';

type FleetOption = Schema['FleetOption'];
type Props = {
  data: Schema['Recommendation'];
  onPlan: (option: FleetOption) => void;
  currency: Currency;
  fx: number;
};

const statuses = {
  budget_exceeded: 'Budget exceeded',
  insufficient_capacity: 'Insufficient capacity',
  provisional: 'Provisional',
};
const count = (value: number | null | undefined) => number(value, 0);
const priceName = (key: string) => key.replaceAll('_', ' ');
const isRental = (option: FleetOption) => option.candidate_id.startsWith('rental:');

export function FleetOptions({ data, onPlan, currency, fx }: Props) {
  const [selection, setSelection] = useState('');
  if (!data.fleet_evaluated) return null;
  const options = data.fleet_options;
  const selected = options.find(option => option.candidate_id === selection) ?? options[0];
  const totals = { provisional: 0, budget_exceeded: 0, insufficient_capacity: 0 };
  for (const option of options) totals[option.status] += 1;
  return <section aria-label="Fleet options" className="fleet-options">
    <h2>Fleet options</h2>
    {selected ? <>
      <p aria-label="Fleet configuration statuses">
        <strong>{count(options.length)} {options.length === 1 ? 'configuration' : 'configurations'} by reported status</strong>
        {' · '}{count(totals.provisional)} provisional pending evidence
        {' · '}{count(totals.budget_exceeded)} budget exceeded
        {' · '}{count(totals.insufficient_capacity)} insufficient capacity
      </p>
      <label className="field">
        <span>Fleet configuration</span>
        <select aria-label="Fleet configuration" value={selected.candidate_id} onChange={event => setSelection(event.target.value)}>
          {options.map(option => <option key={option.candidate_id} value={option.candidate_id}>{option.label} per replica · {statuses[option.status]}{option.plan.planning_active_replicas != null && ` · ${count(option.plan.planning_active_replicas)} active ${option.plan.planning_active_replicas === 1 ? 'replica' : 'replicas'}`}</option>)}
        </select>
      </label>
      <FleetOptionDetails option={selected} currency={currency} fx={fx} />
      {!isRental(selected) && <Button onClick={() => onPlan(selected)}>Adjust this fleet in planner</Button>}
    </> : <>
      <p>No configuration meets the requirements for fleet evaluation.</p>
      <ul>{data.fleet_blockers.map(reason => <li key={reason}>{reason}</li>)}</ul>
    </>}
  </section>;
}

function FleetOptionDetails({ option, currency, fx }: { option: FleetOption } & Pick<Props, 'currency' | 'fx'>) {
  const { plan } = option;
  const { sizing, sizing_input: input, deployment, cost, output_at_selected_count: observed } = plan;
  const cash = (amount: number | null | undefined) => amount == null ? 'Unknown' : money(amount, currency, fx);
  const bounds = [
    { label: 'peak request memory', value: sizing.replicas_for_peak },
    { label: 'measured output bound', value: sizing.replicas_for_output },
    { label: 'retained sessions', value: sizing.replicas_for_retention },
  ];
  const minimum = sizing.minimum_active_replicas_lower_bound;
  const controlling = bounds.filter(bound => bound.value != null && bound.value === minimum).map(bound => bound.label);
  const memoryOnly = sizing.replicas_for_peak != null && sizing.replicas_for_output == null && sizing.replicas_for_retention == null;
  const hardwarePrice = plan.catalog_hardware_unit_price;
  const rental = isRental(option);
  const setup = cost?.components.find(row => row.name === 'replica_purchase')?.unit_cost;
  return <article data-testid={`fleet-option-${option.candidate_id}`}>
    <div className="fleet-option-title"><h3>{option.label}</h3><span className="badge warning">{statuses[option.status]}</span></div>
    <p>{count(plan.employee_seats)} employee seats · {count(input.peak_concurrent_requests)} peak simultaneous requests · {count(input.retained_sessions)} fleet-wide retained sessions</p>
    <div className="fleet-option-grid">
      <div>
        <h3>Capacity</h3>
        {deployment && <p><strong>{plan.planning_active_replicas == null ? 'Cost at the known lower bound' : 'Fleet evaluated'} · {count(deployment.active_replicas)} active {deployment.active_replicas === 1 ? 'replica' : 'replicas'} · {count(deployment.spare_replicas)} spare · {count(plan.deployment_gpu_count)} {plan.deployment_gpu_count === 1 ? 'GPU' : 'GPUs'}</strong></p>}
        <p>{minimum == null ? (sizing.impossible.length ? 'No finite count satisfies the known resource constraints.' : 'Resource lower bound unknown.') : <>{memoryOnly ? 'Memory-only' : 'Active replica'} lower bound of {count(minimum)} from {controlling.join(' and ')}.</>}</p>
        {input.capacity.request_slots == null ? <p>Resident request slots unknown.</p> : <p>Up to {count(input.capacity.request_slots)} modeled resident request slots per replica.</p>}
        <p>{number(plan.weights_gb, 2)} GB of weights per replica · {number(plan.kv_pool_gb, 2)} GB available for cache. {plan.kv_gb_per_request != null && <>{number(plan.kv_gb_per_request, 6)} GB per request in the cache calculation.</>}</p>
        <small>{sizing.capacity_basis}</small>
        <p>{count(plan.workload.monthly_output_demand)} output tokens/month require {number(input.required_output_tps)} output tokens/s over the active hours.</p>
        <FleetOutputCapacity plan={plan} />
        <dl>{bounds.map(bound => <div key={bound.label}><dt>{bound.label}</dt><dd>{bound.value == null ? 'Unknown' : `${count(bound.value)} active`}</dd></div>)}</dl>
        {observed && <p>At {count(observed.active_replicas)} active replicas, the measured {number(observed.successful_output_tps_per_replica)} successful output tokens/s per replica {observed.meets_monthly_demand ? 'cover' : 'fall short of'} monthly demand. Run {observed.run_id} · {observed.source_id}.</p>}
      </div>
      <div>
        <h3>Cost and budget</h3>
        {plan.catalog_hardware_subtotal_usd != null && <p><strong>{cash(plan.catalog_hardware_subtotal_usd)} hardware estimate</strong> at {cash(hardwarePrice.value)} per node. <small>{hardwarePrice.source_id} · {hardwarePrice.tier} · {hardwarePrice.accessed}</small></p>}
        {rental && plan.known_60_month_usd != null && <p><strong>{cash(plan.known_60_month_usd)} in catalog rent and setup over 60 months</strong>. {setup && <small>{setup.source_id} · {setup.tier} · {setup.accessed}</small>}</p>}
        {plan.budget_checks.map(check => <p key={check.period}>
          {check.period === 'one_time' ? 'One-time' : '60-month'} budget of {cash(check.limit_usd)} <strong>{check.status === 'exceeded' ? 'exceeded' : check.status === 'within_budget' ? 'met' : 'pending missing prices'}</strong>.
        </p>)}
        <dl>
          <div><dt>One-time total</dt><dd>{cash(cost?.one_time_usd)}</dd></div>
          <div><dt>Monthly total</dt><dd>{cash(cost?.monthly_usd)}</dd></div>
          <div><dt>60-month total</dt><dd>{cash(cost?.cost_60m_usd)}</dd></div>
        </dl>
        {!!cost?.unresolved.length && <p>Missing prices include {cost.unresolved.map(priceName).join(', ')}.</p>}
        {cost && <details><summary>Price quantities and known subtotals</summary>
          <dl>{cost.components.map(row => <div key={row.name}><dt>{rental && row.name === 'replica_purchase' ? 'rental setup per replica' : priceName(row.name)} × {count(row.quantity)}</dt><dd>{cash(row.total_usd)}{row.unit_cost && <small>{row.unit_cost.source_id} · {row.unit_cost.tier} · {row.unit_cost.accessed}</small>}</dd></div>)}</dl>
          <p>Known one-time estimate {cash(plan.known_one_time_usd)} · known monthly subtotal {cash(plan.known_monthly_usd)}.</p>
        </details>}
      </div>
    </div>
    <FleetMemoryComparison comparison={plan.memory_comparison} />
    <details className="fleet-evidence" open><summary>Requirements before ranking</summary>
      <ul>{option.blockers.map(reason => <li key={reason}>{reason}</li>)}</ul>
    </details>
  </article>;
}
