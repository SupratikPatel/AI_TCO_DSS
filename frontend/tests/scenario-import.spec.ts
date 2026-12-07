import { expect, test } from '@playwright/test';

const sample = {
  schema_version: 2,
  workload: { active_users: 913, peak_concurrent_requests: 11, concurrent_agent_instances: 17,
    occupied_prompt_tokens: null, avg_output_tokens: 777, daily_requests_per_user: 23 },
  sizing: { target_context_length: 96000 },
  financials: { currency: 'EUR', max_capex_budget_usd: null, max_tco_budget_usd: null, local_offload_ratio: 0.41, include_resale_value: true },
  fx_override: 1.15,
  decision: { method: 'topsis' },
};

test('a local workload is validated, applied and retained until a confirmed Normal reset', async ({ page }) => {
  await page.goto('/');
  const file = page.getByLabel('Load local scenario');
  await expect(file).toBeAttached();
  const evaluation = page.waitForRequest(r => r.url().endsWith('/evaluate'));
  await file.setInputFiles({ name: 'synthetic.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(sample)) });
  const applied = (await evaluation).postDataJSON().scenario;
  expect(applied).toMatchObject(sample);
  await expect(page.getByRole('button', { name: 'Expert', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('button', { name: 'EUR', exact: true })).toHaveAttribute('aria-pressed', 'true');
  const ranking = page.getByRole('tabpanel', { name: 'Ranking' });
  await expect(ranking).toContainText('913 employee seats');
  await expect(ranking).toContainText('96,000 configured context tokens');
  await expect(ranking).toContainText('Occupied prompt unknown');
  await expect(page.getByLabel('TCO context (tokens)', { exact: true })).toHaveValue('96000');
  await expect(page.getByLabel('Local token share', { exact: true })).toHaveValue('0.41');
  await page.getByRole('tab', { name: 'Enterprise fleet' }).click();
  const fleet = page.getByLabel('Applied fleet workload');
  for (const [label, value] of [['Employee seats', '913'], ['Peak inference requests', '11'], ['Fleet-wide retained sessions', '17']]) {
    await expect(fleet.getByText(label, { exact: true }).locator('..')).toContainText(value);
  }
  const bounds = page.waitForRequest(r => r.url().endsWith('/fleet'));
  await page.getByRole('button', { name: 'Calculate fleet bounds' }).click();
  expect((await bounds).postDataJSON().scenario).toEqual(applied);
  await page.getByLabel('Average output tokens', { exact: true }).fill('778');
  const revised = page.waitForRequest(r => r.url().endsWith('/evaluate'));
  await page.getByRole('button', { name: 'Apply scenario', exact: true }).click();
  expect((await revised).postDataJSON().scenario).toEqual({ ...applied, workload: { ...applied.workload, avg_output_tokens: 778 } });
  await expect(page.getByRole('region', { name: 'Modeled fleet lower bounds' })).toBeHidden();
  page.once('dialog', dialog => dialog.dismiss());
  const normal = page.getByRole('button', { name: 'Normal', exact: true });
  await normal.click();
  await expect(page.getByLabel('Average output tokens', { exact: true })).toHaveValue('778');
  page.once('dialog', dialog => dialog.accept());
  const reset = page.waitForRequest(r => r.url().endsWith('/evaluate'));
  await normal.click();
  const defaults = await (await page.request.get('/api/v1/scenario/default')).json();
  expect((await reset).postDataJSON().scenario.workload).toEqual({
    ...defaults.workload, active_users: 913, peak_concurrent_requests: 11,
  });
});

test('an invalid local scenario leaves the editable and applied scenario intact', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Apply scenario', exact: true }).click();
  await expect(page.getByTestId('ranking-result')).toBeVisible();
  const file = page.getByLabel('Load local scenario');
  for (const [content, message] of [['{', 'valid scenario JSON'], [JSON.stringify({ ...sample, schema_version: 99 }), 'schema_version']]) {
    await file.setInputFiles({ name: 'invalid.json', mimeType: 'application/json', buffer: Buffer.from(content) });
    await expect(page.getByRole('alert')).toContainText(message);
    await expect(page.getByRole('button', { name: 'Normal', exact: true })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByTestId('ranking-result')).toBeVisible();
    await expect(page.getByLabel('Active users', { exact: true })).toHaveValue('25');
  }
});

test('a late import validation cannot replace a newer applied file', async ({ page }) => {
  await page.goto('/');
  let release!: () => void;
  const delayed = new Promise<void>(resolve => { release = resolve; });
  let finish!: () => void;
  const finished = new Promise<void>(resolve => { finish = resolve; });
  await page.route('**/scenario/validate', async route => {
    if (route.request().postDataJSON().workload.active_users !== 327) return route.continue();
    try {
      const response = await route.fetch();
      await delayed;
      await route.fulfill({ response });
    } finally { finish(); }
  });
  const file = page.getByLabel('Load local scenario');
  const first = page.waitForRequest(r => r.url().endsWith('/scenario/validate'));
  const older = { ...sample, workload: { ...sample.workload, active_users: 327 } };
  await file.setInputFiles({ name: 'first.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(older)) });
  await first;
  try {
    await file.setInputFiles({ name: 'second.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(sample)) });
    await expect(page.getByRole('tabpanel', { name: 'Ranking' })).toContainText('913 employee seats');
  } finally { release(); }
  await finished;
  await expect(page.getByLabel('Active users', { exact: true })).toHaveValue('913');
  await expect(page.getByRole('tabpanel', { name: 'Ranking' })).toContainText('913 employee seats');
});
