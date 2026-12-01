// pages/base.page.ts
import { expect, type Page } from '@playwright/test';

export abstract class BasePage {
  /** Path relative to baseURL, e.g. '/login'. */
  abstract readonly path: string;

  constructor(protected readonly page: Page) {}

  async goto(): Promise<void> {
    await this.page.goto(this.path);
    await this.expectLoaded();
  }

  /** Readiness check only; business assertions belong in specs. */
  abstract expectLoaded(): Promise<void>;

  async expectUrlContains(fragment: string | RegExp): Promise<void> {
    await expect(this.page).toHaveURL(
      typeof fragment === 'string' ? new RegExp(fragment) : fragment,
    );
  }
}
