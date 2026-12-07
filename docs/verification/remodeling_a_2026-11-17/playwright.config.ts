import { defineConfig } from '@playwright/test';

// Isolated production server: preserve the user's existing 5173/8000 dev session.
export default defineConfig({
  testDir: '../../../frontend/tests', testMatch: '**/*.spec.ts', workers: 1,
  outputDir: './browser-artifacts',
  use: { baseURL: 'http://127.0.0.1:8011', viewport: { width: 1280, height: 1100 }, trace: 'retain-on-failure' },
  webServer: {
    command: 'uv run uvicorn ai_tco_dss.api.production:create_app --factory --host 127.0.0.1 --port 8011',
    cwd: '../../..', url: 'http://127.0.0.1:8011/api/v1/health', reuseExistingServer: false, timeout: 30000,
  },
});
