// support/error-handler.ts
// Wraps an action in a reported test.step; on failure logs context, attaches a screenshot, rethrows.
import { test, type Page } from '@playwright/test';
import { logger } from './logger';

export async function runStep<T>(page: Page, name: string, fn: () => Promise<T>): Promise<T> {
  return test.step(name, async () => {
    logger.debug(`step start: ${name}`);
    try {
      const result = await fn();
      logger.debug(`step ok: ${name}`);
      return result;
    } catch (err) {
      const message = err instanceof Error ? err.message.split('\n')[0] : String(err);
      logger.error(`step failed: ${name} | url=${page.url()} | ${message}`);
      try {
        await test.info().attach(`failure-${name}`.slice(0, 80), {
          body: await page.screenshot({ fullPage: true }),
          contentType: 'image/png',
        });
      } catch {
        // page may already be closed; keep the original error
      }
      throw err;
    }
  });
}
