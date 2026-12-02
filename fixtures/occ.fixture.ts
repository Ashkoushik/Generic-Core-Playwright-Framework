// fixtures/occ.fixture.ts  (OCC application fixtures; extends the common fixtures)
import { test as base, expect } from './index';
import { LoginPage } from '../pages/occ/login.page';
import { HomePage } from '../pages/occ/home.page';

type OccFixtures = {
  loginPage: LoginPage;
  homePage: HomePage;
  /** A HomePage for a user already signed in (independent per test). */
  loggedInHome: HomePage;
};

export const test = base.extend<OccFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  loggedInHome: async ({ loginPage, homePage, credentials }, use) => {
    await loginPage.goto();
    await loginPage.login(credentials.username, credentials.password);
    await homePage.expectLoaded();
    await use(homePage);
  },
});

export { expect };
