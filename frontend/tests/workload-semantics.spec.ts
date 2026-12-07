import { expect, test } from '@playwright/test';

test('P3-5 explicit pilot workload, unknown arrivals and independent topology', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Expert', exact: true }).click();
  await page.getByText('Deployment & workload semantics', { exact: true }).click();
  await expect(page.getByLabel('Deployment topology', { exact: true })).toHaveValue('legacy-catalog');
  await expect(page.getByLabel('Arrival rate (requests/s)', { exact: true })).toHaveValue('');
  await page.getByLabel('Active users', { exact: true }).fill('4');
  await page.getByLabel('Peak concurrent requests', { exact: true }).fill('4');
  await page.getByLabel('Retained overlap with active requests', { exact: true }).fill('4');
  await page.getByLabel('Occupied effective prompt (tokens)', { exact: true }).fill('120000');
  await page.getByLabel('Prompt-cache hit rate', { exact: true }).fill('0.25');
  await page.getByLabel('Deployment topology', { exact: true }).selectOption('shared-server');
  const evaluated = page.waitForResponse(r => r.url().endsWith('/evaluate'));
  await page.getByRole('button', { name: 'Apply scenario', exact: true }).click();
  const result = await (await evaluated).json();
  expect(result.scenario.schema_version).toBe(2);
  expect(result.scenario.workload).toMatchObject({ active_users: 4, peak_concurrent_requests: 4,
    retained_active_overlap: 4, occupied_prompt_tokens: 120000, prompt_cache_hit_rate: .25 });
  expect(result.scenario.deployment.topology).toBe('shared-server');
  expect(result.scenario.workload.arrival.requests_per_second).toBeNull();
  await expect(page.getByTestId('ranking-result')).toBeVisible();
  await page.getByLabel('Arrival rate (requests/s)', { exact: true }).fill('0.5');
  await page.getByLabel('Burst requests', { exact: true }).fill('4');
  await page.getByLabel('Burst window (s)', { exact: true }).fill('2');
  await page.getByLabel('Occupied input token quantiles p50', { exact: true }).fill('12000');
  await page.getByLabel('Occupied input token quantiles p99', { exact: true }).fill('120000');
  await page.getByLabel('Generated output token quantiles p90', { exact: true }).fill('4000');
  await page.getByLabel('TTFT target statistic', { exact: true }).selectOption('p95');
  const percentile = page.waitForResponse(r => r.url().endsWith('/evaluate'));
  await page.getByRole('button', { name: 'Apply scenario', exact: true }).click();
  const percentileResult = await (await percentile).json();
  expect(percentileResult.recommendation.ranked).toHaveLength(0);
  expect(percentileResult.scenario.workload).toMatchObject({
    arrival: { requests_per_second: .5, burst_requests: 4, burst_window_seconds: 2 },
    input_token_quantiles: { p50: 12000, p90: null, p99: 120000 },
    output_token_quantiles: { p50: null, p90: 4000, p99: null },
  });
  await expect(page.getByTestId('ranking-result')).toContainText('p95');
  await page.getByRole('button', { name: 'Normal', exact: true }).click();
  await page.getByRole('button', { name: 'Expert', exact: true }).click();
  await page.getByText('Deployment & workload semantics', { exact: true }).click();
  await expect(page.getByLabel('Deployment topology', { exact: true })).toHaveValue('legacy-catalog');
  await expect(page.getByLabel('Occupied effective prompt (tokens)', { exact: true })).toHaveValue('');
});

for (const width of [1280, 390]) for (const theme of ['light', 'dark']) {
  test(`P3-5 workload controls visual review ${theme} ${width}`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 1100 });
    await page.goto('/');
    await page.getByRole('button', { name: 'Expert', exact: true }).click();
    if (theme === 'dark') await page.getByRole('button', { name: 'Dark theme' }).click();
    const summary = page.getByText('Deployment & workload semantics', { exact: true });
    await summary.click();
    await summary.scrollIntoViewIfNeeded();
    await expect(page.getByLabel('Deployment topology', { exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await testInfo.attach('topology-controls', { body: await page.screenshot(), contentType: 'image/png' });
    await page.getByLabel('Generated output token quantiles p99', { exact: true }).scrollIntoViewIfNeeded();
    await expect(page.getByLabel('Generated output token quantiles p99', { exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await testInfo.attach('quantile-controls', { body: await page.screenshot(), contentType: 'image/png' });
  });
}

test('P3-5 saved dedicated intent reports unavailable calculations', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Expert', exact: true }).click();
  await page.getByText('Deployment & workload semantics', { exact: true }).click();
  await page.getByLabel('Deployment topology', { exact: true }).selectOption('dedicated-per-employee');
  await expect(page.getByText(/Dedicated and fleet calculations require/)).toBeVisible();
  await page.getByRole('button', { name: 'Apply scenario', exact: true }).click();
  await expect(page.getByRole('alert').filter({ hasText: /deployment.topology/ }).first()).toBeVisible();
  await expect(page.getByTestId('ranking-result')).not.toBeVisible();
});
