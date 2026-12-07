// Read-only visual QA against the isolated verification server; no baseline updates.
const { chromium } = require('playwright');
const path = require('node:path');

(async () => {
  const browser = await chromium.launch();
  try {
    for (const width of [1280, 390]) for (const theme of ['light', 'dark']) {
      const page = await browser.newPage({ viewport: { width, height: 1100 } });
      await page.goto('http://127.0.0.1:8011');
      await page.getByRole('button', { name: 'Expert', exact: true }).click();
      if (theme === 'dark') await page.getByRole('button', { name: 'Dark theme' }).click();
      const summary = page.getByText('Deployment & workload semantics', { exact: true });
      await summary.click();
      await summary.evaluate(el => el.scrollIntoView({ block: 'start' }));
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: path.join(__dirname, `controls-${theme}-${width}-top.png`) });
      await page.getByLabel('Generated output token quantiles p99', { exact: true }).evaluate(el => el.scrollIntoView({ block: 'end' }));
      if (!await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)) throw new Error('Horizontal overflow');
      await page.screenshot({ path: path.join(__dirname, `controls-${theme}-${width}-bottom.png`) });
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
