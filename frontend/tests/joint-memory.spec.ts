import { expect, test } from '@playwright/test';

test('Spark joint memory affects admission and shows the shared pool breakdown', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Expert', exact: true }).click();
  await page.getByText('Deployment & workload semantics', { exact: true }).click();
  await page.getByLabel('Retained overlap with active requests', { exact: true }).fill('5');
  await page.getByLabel('Check joint memory on a single DGX Spark').check();
  await expect(page.getByLabel('Occupied tokens per active request')).toHaveValue('128000');

  const evaluation = page.waitForResponse(r => r.url().endsWith('/evaluate'));
  await page.getByRole('button', { name: 'Apply scenario', exact: true }).click();
  const result = await (await evaluation).json();
  const sparkId = 'onprem:dgx-spark-128gb:1x:qwen-3-8-flash-next:INT2';
  const spark = result.recommendation.rejected.find((c: { candidate_id: string }) => c.candidate_id === sparkId);
  expect(spark.sizing.joint_memory).toMatchObject({ active_requests: 5, parked_sessions: 3, fits: false });
  expect(spark.failures).toEqual(expect.arrayContaining([expect.objectContaining({ name: 'joint_memory' })]));

  await page.getByRole('tab', { name: 'View 1: Memory fit' }).click();
  await page.getByLabel('Memory hardware').selectOption('dgx-spark-128gb');
  await page.getByLabel('Memory Systems in deployment').selectOption('1');
  await page.getByLabel('Memory model').selectOption('qwen-3-8-flash-next');
  await page.getByLabel('Memory precision').selectOption('INT2');
  await page.getByRole('button', { name: 'Run memory simulation' }).click();
  const summary = page.getByTestId('memory-result').getByLabel('Joint memory estimate');
  await expect(summary).toContainText('Exceeds the declared memory budget');
  await expect(summary).toContainText('138.77 GB required / 115.2 GB available');
  await expect(summary).toContainText('KV for 3 parked sessions');
  const pools = page.getByRole('group', { name: 'Declared joint memory pools' });
  await expect(pools.getByLabel('One shared memory pool')).toContainText('Shared pool budget 115.2 GB');
  await expect(pools.getByLabel('Retained state placement')).toHaveCount(0);

  await page.getByLabel('Workspace placement').selectOption('external');
  await page.getByRole('button', { name: 'Apply scenario', exact: true }).click();
  await page.getByRole('tab', { name: 'View 1: Memory fit' }).click();
  await expect(summary).toContainText('Fits under the declared placement');
  await expect(summary).toContainText('106.77 GB required / 115.2 GB available');
  await expect(summary).toContainText('Physical residency and loaded service remain unverified');
});
