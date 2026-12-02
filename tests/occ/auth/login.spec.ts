// tests/auth/login.spec.ts (sample; TC-IDs are placeholders until mapped to an approved test-case set)
import { test } from '../../../fixtures/occ.fixture';
import { assertions } from '../../../support/assertions';

type Users = { invalidLogin: { username: string; password: string } };

test.describe('Login', () => {
  test(
    'TC-001 Verify user logs in with valid credentials',
    { tag: ['@smoke', '@regression'] },
    async ({ page, loginPage, homePage, credentials }) => {
      await test.step('Open the login page', () => loginPage.goto());
      await test.step('Sign in with valid credentials', () =>
        loginPage.login(credentials.username, credentials.password));
      await test.step('Verify cases page is shown', async () => {
        await assertions.url(page, /\/static\/cases/);
        await assertions.text(page, homePage.pageTitle, 'Cases', 'navigation label');
      });
    },
  );

  test(
    'TC-002 Verify login is rejected with invalid credentials',
    { tag: ['@smoke', '@regression'] },
    async ({ page, loginPage, data }) => {
      const { invalidLogin } = data<Users>('users.json');
      await loginPage.goto();
      await loginPage.login(invalidLogin.username, invalidLogin.password);
      await assertions.visible(page, loginPage.errorMessage, 'error message');
      await assertions.url(page, /\/$/);
    },
  );

  test(
    'TC-003 Verify login is rejected when fields are empty',
    { tag: ['@regression'] },
    async ({ page, loginPage }) => {
      await loginPage.goto();
      await loginPage.submitButton.click();
      await assertions.visible(page, loginPage.errorMessage, 'error message');
    },
  );
});
