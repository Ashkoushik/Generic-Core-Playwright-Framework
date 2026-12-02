// playwright.config.ts
import './support/env'; // must be first: loads ENV-specific config
import { defineConfig, devices } from '@playwright/test';
import { assertSafeTarget } from './support/env-guard';

const baseURL = assertSafeTarget(process.env.BASE_URL);
const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './tests',
  outputDir: 'test-results/artifacts',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 1 : 0, // retries expose flakiness; report retried passes as "flaky"
  workers: isCI ? 2 : undefined,
  timeout: 30_000,
  expect: { timeout: 5_000 },
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
    ['json', { outputFile: 'test-results/results.json' }],
  ],
  use: {
    baseURL,
    // Headless by default (headed Chrome cannot launch on this machine). Override with HEADLESS=false.
    headless: process.env.HEADLESS ? process.env.HEADLESS === 'false' : false,
    testIdAttribute: process.env.TEST_ID_ATTRIBUTE ?? 'data-test', // app-specific; override per project
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10_000,
    navigationTimeout: 15_000,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    // firefox excluded: firefox.exe fails to launch on this machine (side-by-side error); re-add with: { name: 'firefox', use: { ...devices['Desktop Firefox'] } }
    // webkit intentionally excluded (browser not installed); re-add with: { name: 'webkit', use: { ...devices['Desktop Safari'] } }
  ],
});
