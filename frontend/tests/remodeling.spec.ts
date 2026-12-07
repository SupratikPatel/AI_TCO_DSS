import { expect, test } from '@playwright/test';

for (const width of [1280, 1440, 768, 390]) for (const theme of ['light', 'dark']) {
  test(`Milestone A saved Spark disclosure ${theme} ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1100 });
    await page.goto('/');
    await page.getByRole('button', { name: 'Apply scenario', exact: true }).click();
    await expect(page.getByTestId('ranking-result')).toBeVisible();
    await page.getByRole('button', { name: 'cheapest', exact: true }).click();
    await expect(page.locator('.recommendation-card')).toContainText('DGX Spark');
    if (theme === 'dark') await page.getByRole('button', { name: 'Dark theme' }).click();
    const kpis = page.getByLabel('Executive metrics');
    await expect(kpis).toContainText('Modeled monthly token load');
    await expect(kpis).toContainText('37.1%');
    await expect(kpis).toContainText('82,500,000 / 222,336,131');
    await expect(kpis).toContainText('10 formula streams/unit');
    await expect(kpis).toContainText('5 declared peak');
    await expect(kpis).not.toContainText('Viable');
    await expect(page.getByLabel('Workload assumptions')).toContainText('25 employees');
    await expect(page.getByLabel('Workload assumptions')).toContainText('8 retained agents fleet-wide');
    await expect(page.getByLabel('Workload assumptions')).toContainText('48,000');
    await expect(page.locator('.recommendation-card')).toContainText('Provisional modeled candidate');
    await expect(page.locator('.recommendation-card')).toContainText('task quality: unknown');
    await expect(page.locator('.recommendation-card')).toContainText('loaded service: unknown');
    await expect(page.locator('.recommendation-card')).not.toContainText('Recommended by DSS');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `docs/verification/remodeling_a_2026-11-17/spark-${theme}-${width}.png`, fullPage: true });
  });
}
