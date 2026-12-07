import { expect, test } from '@playwright/test';

test('RTX screenshot replay separates context, peak, parked state and reserved VRAM', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('tab', { name: /Memory fit/ }).click();
  const result = page.getByTestId('memory-result');
  await page.getByLabel('Memory model').selectOption('qwen-3-8-27b');
  const gpuCount = page.getByLabel('Memory GPUs in deployment');
  const context = page.getByLabel('Memory context (tokens)');
  const run = page.getByRole('button', { name: 'Run memory simulation' });
  await gpuCount.selectOption('8');
  await context.fill('1000000');
  await run.click();
  await expect(result).toContainText('Exceeds model limit');
  await expect(result).toContainText('262,144 tokens');
  await expect(result).toContainText('5 of 5');
  await expect(result.getByLabel('Configured memory pools')).toContainText('347.28 GB');
  await expect(result.getByLabel('Configured memory pools')).toContainText('691.2 GB');
  await expect(result.getByLabel('Configured memory pools')).toContainText('556.288 GB');
  await expect(result.getByLabel('Configured memory pools')).toContainText('76.8 GB');
  await expect(result.getByLabel('Configured memory pools')).toContainText('Host RAM budget unknown');

  await gpuCount.selectOption('1');
  await expect(result).toContainText('Previous simulation');
  await run.click();
  await expect(result).toContainText('1 of 5');
  await expect(result.getByLabel('Unmet peak requests')).toHaveText('4');
  await expect(result).toContainText('Peak memory falls short');

  await context.fill('128000');
  await run.click();
  await expect(result).toContainText('Within model limit');
  await expect(result).toContainText('Peak fits in memory');
  await expect(result.getByLabel('Configured memory pools')).toContainText('61.543 GB');
  await expect(result.getByLabel('Memory-only request slots')).toHaveText('7');
  await expect(result.getByLabel('Retained sessions')).toHaveText('8');

  const bar = result.getByLabel('Active GPU VRAM').locator('.memory-pool-track');
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 1100 });
    await expect(bar).toBeVisible();
    expect((await bar.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    await expect(result.locator('.memory-pool-track')).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await expect(result.getByLabel('Host RAM for retained state')).toContainText('Host RAM budget unknown');
  await expect(result.getByLabel('Reserved VRAM')).toContainText('9.6 GB');

  await gpuCount.selectOption('6');
  await run.click();
  await expect(result.getByLabel('Configured memory pools')).toContainText('518.4 GB');
});

test('Mac tuning is scoped to the selected hardware and 512 GB is sizing only', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('tab', { name: /Memory fit/ }).click();
  const hardware = page.getByLabel('Memory hardware');
  const tuned = page.getByRole('checkbox', { name: 'Simulate tuned Mac wired-memory limit' });
  const result = page.getByTestId('memory-result');
  const run = page.getByRole('button', { name: 'Run memory simulation' });
  await expect(tuned).toHaveCount(0);
  await hardware.selectOption('mac-studio-m5-ultra-256gb');
  await run.click();
  await expect(result).toContainText('206.08 GB');
  await tuned.check();
  await run.click();
  await expect(result).toContainText('240 GB');
  await hardware.selectOption('mac-studio-m5-ultra-512gb');
  await expect(tuned).toHaveCount(0);
  await expect(result).toContainText('Previous simulation');
  await run.click();
  await expect(result).toContainText('412.16 GB');
  await expect(result).toContainText('19.5% modeled reserve');
  await expect(result).toContainText('Loaded service unknown');
  await hardware.selectOption('mac-studio-m5-ultra-256gb');
  await expect(tuned).not.toBeChecked();
});

test('discrete offload charges weights to host RAM before budgeting retained state', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('tab', { name: /Memory fit/ }).click();
  await page.getByLabel('Memory hardware').selectOption('rtx-5070-strata-64gb');
  await page.getByRole('button', { name: 'Run memory simulation' }).click();
  const result = page.getByTestId('memory-result');
  await expect(result.getByLabel('Active GPU VRAM')).toContainText('Weights 0 GB');
  await expect(result.getByLabel('Host RAM for offloaded weights')).toContainText('Offloaded weights 63 GB');
  await expect(result.getByLabel('Host RAM for retained state')).toContainText('1 GB remaining before host overhead');
});

test('Ranking searches intermediate RTX counts on request', async ({ page }) => {
  await page.goto('/');
  await page.getByText('RTX GPU count search', { exact: true }).click();
  await page.getByLabel('Maximum RTX PRO 6000 GPUs').selectOption('6');
  const evaluation = page.waitForResponse(response => response.url().endsWith('/evaluate'));
  await page.getByRole('button', { name: 'Apply scenario', exact: true }).click();
  const result = await (await evaluation).json();
  const candidates = [...result.recommendation.ranked.map((row: { evaluation: unknown }) => row.evaluation), ...result.recommendation.rejected];
  const counts = candidates.filter(candidate => candidate.kind === 'onprem' && candidate.hardware_id === 'rtx-pro-6000-96gb').map(candidate => candidate.nodes);
  expect([...new Set(counts)].sort()).toEqual([1, 2, 3, 4, 5, 6]);
});
