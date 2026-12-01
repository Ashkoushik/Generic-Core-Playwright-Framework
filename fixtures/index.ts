// fixtures/index.ts
import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { HomePage } from '../pages/home.page';
import { requireEnv } from '../support/env-guard';
import { Logger, logger } from '../support/logger';
import { loadData } from '../support/data-loader';

type Credentials = { username: string; password: string };

type Fixtures = {
  loginPage: LoginPage;
  homePage: HomePage;
  /** Test-user credentials from environment variables only. Never hardcode. */
  credentials: Credentials;
  /** A HomePage for a user already signed in (independent per test). */
  loggedInHome: HomePage;
  log: Logger;
  /** Typed JSON loader: data<T>('file.json') reads test-data/. */
  data: <T>(file: string) => T;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  credentials: async ({}, use) => {
    await use({
      username: requireEnv('QA_USER'),
      password: requireEnv('QA_USER_PASSWORD'),
    });
  },
  loggedInHome: async ({ loginPage, homePage, credentials }, use) => {
    await loginPage.goto();
    await loginPage.login(credentials.username, credentials.password);
    await homePage.expectLoaded();
    await use(homePage);
  },
  log: async ({}, use, testInfo) => {
    await use(logger.child(testInfo.title.slice(0, 30)));
  },
  data: async ({}, use) => {
    await use(<T>(file: string) => loadData<T>(file));
  },
});

export { expect };
