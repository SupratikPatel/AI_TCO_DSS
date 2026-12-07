import { expect, test, type Page } from '@playwright/test';

const referenceId = 'onprem:rtx-pro-6000-96gb:4x:qwen-3-8-flash-next:INT2';
const macId = 'onprem:mac-studio-m5-ultra-256gb:1x:glm-5-3-flash:INT2';
const fleetRegion = (page: Page) => page.getByRole('tabpanel', { name: 'Ranking' })
  .getByRole('region', { name: 'Fleet options', exact: true });

async function selectReference(page: Page) {
  const region = fleetRegion(page);
  await expect(region.getByRole('article')).toBeVisible();
  await region.getByLabel('Fleet configuration', { exact: true }).selectOption(referenceId);
  return region.getByTestId(`fleet-option-${referenceId}`);
}

const apply = (page: Page) => page.getByRole('button', { name: 'Apply scenario', exact: true }).click();

test('a ranked H100 rental does not hide Blackwell fleet sizing at 84 requests', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Active users', { exact: true }).fill('500');
  const peak = page.getByLabel('Peak concurrent requests', { exact: true });
  const ranking = page.getByRole('region', { name: 'Scrollable candidate ranking' });
  await peak.fill('83');
  await apply(page);
  await expect(ranking.locator('tbody tr').first()).toContainText('Blackwell');
  await peak.fill('84');
  await expect(ranking.locator('tbody tr').first()).toContainText('Nebius HGX H100');
  const option = await selectReference(page);
  await expect(option).toContainText('2 active replicas');
  await expect(option).toContainText('$142,912.00');
  await expect(option).toContainText('Budget exceeded');
  await peak.fill('83');
  await expect(ranking.locator('tbody tr').first()).toContainText('Blackwell');
  await expect(fleetRegion(page)).toBeHidden();
});

test('ranking exposes the memory and output assumptions behind 500-seat coding capacity', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Active users', { exact: true }).fill('500');
  const peak = page.getByLabel('Peak concurrent requests', { exact: true });
  await peak.fill('83');
  await apply(page);
  const evidence = page.getByText('Selected candidate evidence', { exact: true });
  await evidence.click();
  const capacity = page.getByRole('region', { name: 'Selected candidate capacity' });
  await expect(capacity).toContainText('128,000 tokens per request');
  await expect(capacity).toContainText('83 modeled resident request slots');
  await expect(capacity).toContainText('1,650,000,000 output tokens/month');
  await expect(capacity).toContainText('4 GPUs');
  await expect(capacity).toContainText('GB of KV cache per request');
  await expect(page.getByRole('list', { name: 'Selected candidate evidence' })).toContainText('loaded service: unknown');

  await peak.fill('84');
  await expect(page.getByRole('region', { name: 'Scrollable candidate ranking' }).locator('tbody tr').first()).toContainText('Nebius');
  await evidence.click();
  await expect(capacity).toContainText('8 GPUs');
  await expect(capacity).toContainText('modeled resident request slots');

  await page.getByRole('button', { name: 'Expert', exact: true }).click();
  await peak.fill('83');
  const context = page.getByLabel('Target context (tokens)', { exact: true });
  await context.fill('256000');
  await apply(page);
  const option = await selectReference(page);
  await expect(option).toContainText('41 modeled resident request slots per replica');
  await expect(option).toContainText('3 active replicas');

  await context.fill('380000');
  const afterContextChange = page.waitForResponse(response => response.url().endsWith('/evaluate')
    && response.ok() && response.request().postDataJSON().scenario.sizing.target_context_length === 380000);
  await apply(page);
  const { recommendation } = await (await afterContextChange).json();
  const rejected = recommendation.rejected.find((row: { candidate_id: string }) => row.candidate_id === referenceId);
  expect(rejected.failures).toContainEqual(expect.objectContaining({
    name: 'requested_context', measured: '262144', threshold: '>= 380000 tokens',
  }));
  await expect(fleetRegion(page).getByLabel('Fleet configuration').locator(`option[value="${referenceId}"]`)).toHaveCount(0);
});

test('Ranking compares an eight-GPU purchase with repeated Hetzner rental packages', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Active users', { exact: true }).fill('500');
  await page.getByLabel('Peak concurrent requests', { exact: true }).fill('84');
  await apply(page);
  const region = fleetRegion(page);
  const configurations = region.getByLabel('Fleet configuration', { exact: true });
  const purchase = referenceId.replace(':4x:', ':8x:');
  await configurations.selectOption(purchase);
  const purchased = region.getByTestId(`fleet-option-${purchase}`);
  await expect(purchased).toContainText('1 active replica');
  await expect(purchased).toContainText('$142,912.00');
  const rental = 'rental:hetzner-gex430:qwen-3-8-flash-next';
  await configurations.selectOption(rental);
  const rented = region.getByTestId(`fleet-option-${rental}`);
  await expect(rented).toContainText('2 active replicas');
  await expect(rented).toContainText('8 GPUs');
  await expect(rented).toContainText('$490,230.59 in catalog rent and setup over 60 months');
  await expect(rented.getByText('60-month total').locator('..')).toContainText('Unknown');
});

test('the shared Mac fleet is sized for independent contexts and monthly output', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Active users', {exact:true}).fill('2000');
  await page.getByLabel('Peak concurrent requests', {exact:true}).fill('500');
  await apply(page);
  const region = fleetRegion(page);
  const configurations = region.getByLabel('Fleet configuration', { exact: true });
  await configurations.selectOption(macId);
  const option = region.getByTestId(`fleet-option-${macId}`);
  await expect(option).toContainText('8 active replicas');
  await expect(option).toContainText('Budget exceeded');
  await expect(option).toContainText('1.441792 GB');
  await expect(option).toContainText('11,476');
  await expect(option).toContainText('512 GB');
  const comparison = option.getByRole('complementary', { name: 'Larger memory comparison' });
  await expect(comparison).toContainText('279 request caches');
  await expect(comparison).toContainText('at least 2 machines on memory alone');
  await expect(comparison).toContainText('$22,299.00');
  await region.getByRole('button', {name: 'Adjust this fleet in planner'}).click();
  const planner = page.getByRole('tabpanel', {name:'Enterprise fleet'});
  await planner.getByRole('button', {name:'Calculate fleet bounds'}).click();
  const active = planner.getByLabel('Active replicas to cost', {exact:true});
  await expect(active).toHaveValue('8');
  const cost = planner.getByRole('region', {name:'Fleet cost estimate'});
  for (const [replicas, rate, purchase] of [
    ['1', '1,446', '$13,876.98'], ['7', '10,122', '$97,138.85'], ['8', '11,476', '$111,015.83'],
  ]) {
    await active.fill(replicas);
    await cost.getByRole('button', {name:'Calculate fleet cost'}).click();
    await expect(cost).toContainText(purchase);
    await expect(cost.getByLabel('Modeled output capacity')).toContainText(`gives ${rate} modeled output tokens/s`);
    await expect(cost.getByText('The selected active count falls short of the capacity requirement.')).toHaveCount(replicas === '8' ? 0 : 1);
  }
  await page.getByRole('button', {name:'Expert',exact:true}).click();
  await page.getByLabel('CapEx budget (USD)', {exact:true}).fill('120000');
  await apply(page);
  await page.getByRole('tab', {name:'Ranking',exact:true}).click();
  await expect(configurations.locator(`option[value="${macId}"]`)).toContainText('Provisional');
  await configurations.selectOption(macId);
  await expect(option).toContainText('Provisional');
  await page.getByLabel('Peak concurrent requests', {exact:true}).fill('5');
  await apply(page);
  await expect(region.getByRole('article').first()).toContainText('5 peak simultaneous requests');
  await configurations.selectOption(macId);
  await expect(option).toContainText('Insufficient capacity');
  await expect(option).toContainText('326 modeled output tokens/s');
});

test('Normal shows fleet sizing for 2,000 seats with five peak requests', async ({ page }, testInfo) => {
  await page.goto('/');
  await page.getByLabel('Active users', { exact: true }).fill('2000');
  await expect(page.getByLabel('Peak concurrent requests', { exact: true })).toHaveValue('5');
  await apply(page);
  const option = await selectReference(page);
  await expect(option).toBeVisible();
  const region = fleetRegion(page);
  const configurations = await region.getByLabel('Fleet configuration', { exact: true }).locator('option').count();
  const summary = region.getByLabel('Fleet configuration statuses');
  await expect(summary).toContainText(`${configurations} configurations`);
  await expect(summary).toContainText(/provisional pending evidence/i);
  await expect(summary).toContainText(/budget exceeded/i);
  await expect(summary).toContainText(/insufficient capacity/i);
  await expect(option).toContainText(/6,600,000,000|6\.6\s*(?:billion|B)\b/i);
  await expect(option).toContainText(/lower bound/i);
  await expect(option).toContainText(/output|throughput/i);
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 1100 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const path = testInfo.outputPath(`inline-fleet-${width}.png`);
    await fleetRegion(page).screenshot({ path, style: '.skip-link { visibility: hidden }' });
    await testInfo.attach(`inline-fleet-${width}`, { path, contentType: 'image/png' });
  }
  await fleetRegion(page).getByRole('button', { name: 'Adjust this fleet in planner' }).click();
  const planner = page.getByRole('tabpanel', { name: 'Enterprise fleet' });
  await expect(planner.getByLabel('Fleet hardware')).toHaveValue('rtx-pro-6000-96gb');
  await expect(planner.getByLabel('Fleet model')).toHaveValue('qwen-3-8-flash-next');
  await expect(planner.getByLabel('Fleet precision')).toHaveValue('INT2');
  await expect(planner.getByLabel('Fleet GPUs per replica')).toHaveValue('4');
});

test('Normal and Expert show the same fleet result for 2,000 seats and 500 peak requests', async ({ page, context }) => {
  const expert = await context.newPage();
  const results: string[] = [];
  for (const current of [page, expert]) {
    await current.goto('/');
    if (current === expert) await current.getByRole('button', { name: 'Expert', exact: true }).click();
    await current.getByLabel('Active users', { exact: true }).fill('2000');
    await current.getByLabel('Peak concurrent requests', { exact: true }).fill('500');
    await apply(current);
    const option = await selectReference(current);
    await expect(option).toBeVisible();
    await expect(option).toContainText(/\b83\b/);
    await expect(option).toContainText(/\b7\s+active replicas/i, { useInnerText: true });
    await expect(option).toContainText(/\b28\s+GPUs/i);
    await expect(option).toContainText(/\$500,192/);
    await expect(option).toContainText(/\$100,000/);
    for (const evidence of [/throughput/i, /latency/i, /quality/i, /failover/i]) {
      await expect(option).toContainText(evidence);
    }
    results.push(await option.innerText());
  }
  expect(results[1]).toBe(results[0]);
});

test('Normal keeps the single-deployment cutoff when fleet options appear', async ({ page }) => {
  await page.goto('/');
  const seats = page.getByLabel('Active users', { exact: true });
  await seats.fill('188');
  await apply(page);
  const ranking = page.getByRole('tabpanel', { name: 'Ranking' });
  await expect(ranking.getByRole('region', { name: 'Scrollable candidate ranking' }).locator('tbody tr')).toHaveCount(1);
  await seats.fill('189');
  await expect(await selectReference(page)).toBeVisible();
  await expect(ranking.getByRole('region', { name: 'Scrollable candidate ranking' })).toHaveCount(0);
});

test('applied peak survives mode switches and a late fleet evaluation', async ({ page }) => {
  await page.goto('/');
  const peak = page.getByLabel('Peak concurrent requests', { exact: true });
  await page.getByLabel('Active users', { exact: true }).fill('2000');
  await peak.fill('500');
  await apply(page);
  const initial = await (await selectReference(page)).innerText();
  await page.getByRole('button', { name: 'Expert', exact: true }).click();
  await expect(peak).toHaveValue('500');
  await apply(page);
  await expect(await selectReference(page)).toHaveText(initial, { useInnerText: true });
  await page.getByRole('button', { name: 'Normal', exact: true }).click();
  await expect(peak).toHaveValue('500');

  let signalOlder!: () => void;
  let releaseOlder!: () => void;
  let finishOlder!: () => void;
  const olderStarted = new Promise<void>(resolve => { signalOlder = resolve; });
  const release = new Promise<void>(resolve => { releaseOlder = resolve; });
  const olderFinished = new Promise<void>(resolve => { finishOlder = resolve; });
  await page.route('**/api/v1/evaluate', async route => {
    if (route.request().postDataJSON().scenario.workload.peak_concurrent_requests !== 499) {
      await route.continue();
      return;
    }
    const response = await route.fetch();
    signalOlder();
    await release;
    try {
      await route.fulfill({ response });
    } finally {
      finishOlder();
    }
  });
  await peak.fill('499');
  await olderStarted;
  try {
    await expect(fleetRegion(page)).toBeHidden();
    await peak.fill('5');
    const updated = await selectReference(page);
    await expect(updated).toContainText('5 peak simultaneous requests');
    await expect(updated).toContainText('lower bound of 1');
  } finally {
    releaseOlder();
    await olderFinished;
  }
  await expect(fleetRegion(page).getByRole('article')).toContainText('5 peak simultaneous requests');
});

test('an empty 2,000-seat recommendation carries the applied scenario into fleet planning', async ({ page }, testInfo) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Expert', exact: true }).click();
  await page.getByLabel('Active users', { exact: true }).fill('2000');
  await page.getByLabel('Peak concurrent requests', { exact: true }).fill('500');
  await page.getByRole('button', { name: 'Apply scenario', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Insufficient evidence', level: 2 })).toBeVisible();
  await page.getByLabel('Active users', { exact: true }).fill('1999');
  await page.getByRole('button', { name: 'Plan enterprise fleet', exact: true }).click();
  const fleet = page.getByRole('tabpanel', { name: 'Enterprise fleet' });
  const workload = fleet.getByLabel('Applied fleet workload');
  await expect(workload.getByText('2,000', { exact: true })).toBeVisible();
  await expect(workload.getByText('500', { exact: true })).toBeVisible();
  await expect(workload.getByText('8', { exact: true })).toBeVisible();
  await fleet.getByLabel('Fleet hardware').selectOption('rtx-pro-6000-96gb');
  await fleet.getByLabel('Fleet GPUs per replica').selectOption('4');
  await fleet.getByLabel('Fleet model').selectOption('qwen-3-8-flash-next');
  await fleet.getByLabel('Fleet precision').selectOption('INT2');
  await fleet.getByRole('button', { name: 'Calculate fleet bounds' }).click();
  const plan = fleet.getByRole('region', { name: 'Modeled fleet lower bounds' });
  await expect(plan).toContainText('83 resident request slots per replica');
  await expect(plan).toContainText('7 active replicas');
  await expect(plan).toContainText('28 GPUs');
  await expect(plan).toContainText('72 peak requests per active replica');
  await expect(plan).toContainText('Retained-state placement');
  await expect(plan).toContainText('Loaded latency');
  await expect(plan).toContainText('Task quality');
  await expect(plan).toContainText('Failover');

  await fleet.getByRole('button', { name: 'Calculate fleet cost' }).click();
  const costs = fleet.getByRole('region', { name: 'Fleet cost estimate' });
  await expect(costs).toContainText('$500,192.00');
  await expect(costs).toContainText('One-time budget exceeded');
  await expect(costs.getByText('Unavailable', { exact: true }).first()).toBeVisible();

  await fleet.getByLabel('Spare replicas', { exact: true }).fill('1');
  await fleet.getByRole('button', { name: 'Calculate fleet bounds' }).click();
  await expect(plan).toContainText('32 GPUs');
  await fleet.getByLabel('Complete replica purchase (USD)', { exact: true }).fill('90000');
  await fleet.getByLabel('Shared setup (USD)', { exact: true }).fill('10000');
  await fleet.getByLabel('Active replica monthly (USD)', { exact: true }).fill('100');
  await fleet.getByLabel('Spare replica monthly (USD)', { exact: true }).fill('20');
  await fleet.getByLabel('Shared monthly (USD)', { exact: true }).fill('200');
  await fleet.getByLabel('Employee monthly (USD)', { exact: true }).fill('0.5');
  await fleet.getByLabel('Budget source', { exact: true }).fill('Acceptance test budget');
  await fleet.getByRole('button', { name: 'Calculate fleet cost' }).click();
  await expect(costs).toContainText('$730,000.00');
  await expect(costs).toContainText('$1,920.00');
  await expect(costs).toContainText('$845,200.00');
  await expect(costs.getByText(/Acceptance test budget/).first()).toBeVisible();
  for (const width of [1280, 1440, 768, 390]) {
    await page.setViewportSize({ width, height: 1100 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const panelBox = (await fleet.boundingBox())!;
    const costBox = (await costs.getByRole('region', { name: 'Scrollable fleet cost breakdown' }).boundingBox())!;
    expect(costBox.x + costBox.width).toBeLessThanOrEqual(panelBox.x + panelBox.width);
    if (width === 1280 || width === 390) {
      await testInfo.attach(`fleet-${width}`, { body: await fleet.screenshot({ style: '.skip-link { visibility: hidden }' }), contentType: 'image/png' });
    }
  }
});

test('an explicit fleet topology carries the applied active and spare counts', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Expert', exact: true }).click();
  await page.getByText('Deployment & workload semantics', { exact: true }).click();
  await page.getByLabel('Deployment topology', { exact: true }).selectOption('replica-fleet');
  await page.getByLabel('Active complete replicas', { exact: true }).fill('3');
  await page.getByLabel('Spare complete replicas', { exact: true }).fill('2');
  await page.getByRole('button', { name: 'Apply scenario', exact: true }).click();
  await page.getByRole('tab', { name: 'Enterprise fleet', exact: true }).click();
  const fleet = page.getByRole('tabpanel', { name: 'Enterprise fleet' });
  await expect(fleet.getByLabel('Spare replicas', { exact: true })).toHaveValue('2');
  await fleet.getByRole('button', { name: 'Calculate fleet bounds' }).click();
  await expect(fleet.getByLabel('Active replicas to cost', { exact: true })).toHaveValue('3');
});

test('Expert fleet recommendation applies the declared spares and one-time budget', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Expert', exact: true }).click();
  await page.getByLabel('Active users', { exact: true }).fill('2000');
  await page.getByLabel('Peak concurrent requests', { exact: true }).fill('500');
  await page.getByLabel('CapEx budget (USD)', { exact: true }).fill('600000');
  await page.getByText('Deployment & workload semantics', { exact: true }).click();
  await page.getByLabel('Deployment topology', { exact: true }).selectOption('replica-fleet');
  await page.getByLabel('Active complete replicas', { exact: true }).fill('7');
  await page.getByLabel('Spare complete replicas', { exact: true }).fill('2');
  await apply(page);
  const option = await selectReference(page);
  await expect(option).toBeVisible();
  await expect(option).toContainText(/\b7\s+active replicas/i, { useInnerText: true });
  await expect(option).toContainText(/\b36\s+GPUs/i);
  await expect(option).toContainText(/\$643,104/);
  await expect(option).toContainText(/\$600,000/);
  await expect(option).toContainText(/exceed/i);
  await expect(option).toContainText(/missing|unknown|incomplete/i);
});
