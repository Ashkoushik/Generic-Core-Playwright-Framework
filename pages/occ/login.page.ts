// pages/login.page.ts (verified against https://3mocc-sl2-qa.ocsd.solventum.com/static/welcome)
import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../base.page';
import { actions } from '../../support/actions';

export class LoginPage extends BasePage {
  readonly path = '/static/welcome';

  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('input[name="identifier"]');
    this.passwordInput = page.locator('input[type="password"]');
    this.submitButton = page.locator('#sign-in-button');
    this.errorMessage = page.locator('body');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.submitButton).toBeVisible({ timeout: 15_000 });
  }

  async login(username: string, password: string): Promise<void> {
    await actions.click(this.page, this.submitButton, 'Sign in button');

    await expect(this.usernameInput).toBeVisible({ timeout: 15_000 });
    await actions.fill(this.page, this.usernameInput, username, 'username');
    await actions.click(this.page, this.page.locator('input[type="submit"]'), 'Continue');

    await expect(this.passwordInput).toBeVisible({ timeout: 15_000 });
    await actions.fill(this.page, this.passwordInput, password, 'password');
    await actions.click(this.page, this.page.locator('input[type="submit"]'), 'Submit password');
  }
}
