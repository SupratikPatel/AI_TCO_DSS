import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Ranking } from '../src/components/Ranking';
import { normalScenario, validUsers } from '../src/lib/scenario';
import type { Schema, Scenario } from '../src/api/client';

afterEach(cleanup);
const fixture = {
  use_case: 'agentic-coding', method: 'saw', weights_normalised: null, ranked: [],
  rejected: [{ candidate_id: 'api:test', label: 'Fixture API', kind: 'api', eu_compliant: false,
    failures: [{ name: 'eu_sovereignty', measured: 'no EU-pinned endpoint', threshold: 'EU-pinned endpoint required' }], notes: [] }],
  explanation: null, ranking_error: null, warnings: [],
} as unknown as Schema['Recommendation'];

describe('Normal scenario and ranking states (33.1/2/7, 43.6/7)', () => {
  it('preserves Normal cost assumptions and ignores Expert values', () => {
    const defaults = { workload: { active_users: 25, peak_concurrent_requests: 5, min_acceptable_tps: 20 }, financials: { cooling_pue: 1.2 }, sizing: { target_context_length: 128000 }, decision: { method: 'saw', preset: 'best-fit', use_case: 'agentic-coding' }, fx_override: null } as Scenario;
    const draft = { ...defaults, financials: { ...defaults.financials, cost_model: 'self-managed', devops_fte_allocation: 9 }, workload: { ...defaults.workload, active_users: 70, peak_concurrent_requests: 500, min_acceptable_tps: 99 }, decision: { ...defaults.decision, preset: 'cheapest', method: 'topsis' }, fx_override: 1.5 } as Scenario;
    const normal = normalScenario(defaults, draft);
    expect(normal.workload.active_users).toBe(70);
    expect(normal.workload.peak_concurrent_requests).toBe(500);
    expect(normal.workload.min_acceptable_tps).toBe(20);
    expect(normal.decision.method).toBe('saw');
    expect(normal.decision.weights).toBeNull();
    expect(normal.fx_override).toBeNull();
    expect(normal.financials.cost_model).toBe('self-managed');
    expect(normal.financials.devops_fte_allocation).toBeUndefined();
    for (const value of [0, 100001, 1.5, NaN]) expect(validUsers(value)).toBe(false);
    expect(validUsers(100000)).toBe(true);
  });
  it('distinguishes loading, server error, empty ranking and rejection facts', () => {
    const { rerender } = render(<Ranking loading currency="USD" fx={1} />);
    expect(screen.getByRole('status').textContent).toContain('Calculating recommendations');
    rerender(<Ranking loading={false} error={new Error('Server failed')} currency="USD" fx={1} />);
    expect(screen.getByRole('alert').textContent).toContain('Server failed');
    expect(screen.queryByText('No feasible option')).toBeNull();
    rerender(<Ranking loading={false} data={fixture} currency="USD" fx={1} />);
    expect(screen.getByRole('heading', { name: 'No feasible option' })).toBeTruthy();
    fireEvent.click(screen.getByText(/Rejected candidates/));
    expect(screen.getByText('eu_sovereignty')).toBeTruthy();
    expect(screen.getByText('no EU-pinned endpoint')).toBeTruthy();
  });
});

it('A3 labels the top option provisional and exposes missing evidence prominently', () => {
  const data = { ...fixture, evidence_status: 'insufficient_evidence', ranked: [{ rank: 1, evaluation: { candidate_id: 'spark', label: 'Spark INT2', kind: 'onprem', cost_60m: 1, precision: 'INT2', notes: [], requirements: [{ name: 'task_quality', status: 'unknown', detail: 'model-level proxy; exact artifact task quality unknown' }, { name: 'loaded_service', status: 'unknown', detail: 'matched loaded latency unknown' }] }, criteria: [], saw_score: 1 }] } as unknown as Schema['Recommendation'];
  render(<Ranking data={data} loading={false} currency="USD" fx={1} />);
  expect(screen.getByText('Provisional modeled candidate')).toBeTruthy();
  expect(screen.getByText(/No evidence-backed service recommendation/)).toBeTruthy();
  expect(screen.getAllByText(/model-level proxy/).length).toBeGreaterThan(0);
  expect(screen.queryByText('Recommended by DSS')).toBeNull();
});
