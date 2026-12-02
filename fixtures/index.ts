// fixtures/index.ts  (common fixtures shared by every application)
import { test as base, expect } from '@playwright/test';
import { getCredentials } from '../support/env-guard';
import { Logger, logger } from '../support/logger';
import { loadData } from '../support/data-loader';

export type Credentials = { username: string; password: string };

type Fixtures = {
  /** Test-user credentials for the active APP/ENV from environment variables only. Never hardcode. */
  credentials: Credentials;
  log: Logger;
  /** Typed JSON loader: data<T>('file.json') reads the active app's test-data folder. */
  data: <T>(file: string) => T;
};

export const test = base.extend<Fixtures>({
  credentials: async ({}, use) => {
    await use(getCredentials());
  },
  log: async ({}, use, testInfo) => {
    await use(logger.child(testInfo.title.slice(0, 30)));
  },
  data: async ({}, use) => {
    await use(<T>(file: string) => loadData<T>(file));
  },
});

export { expect };
