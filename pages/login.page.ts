// pages/login.page.ts (verified against https://www.saucedemo.com)
import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';
import { actions } from '../support/actions';

export class LoginPage extends BasePage {
  readonly path = '/';

  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.submitButton = page.getByRole('button', { name: 'Login' });
    this.errorMessage = page.getByTestId('error');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.submitButton).toBeVisible();
  }

  async login(username: string, password: string): Promise<void> {
    await actions.fill(this.page, this.usernameInput, username, 'username');
    await actions.fill(this.page, this.passwordInput, password, 'password');
    await actions.click(this.page, this.submitButton, 'Login button');
  }
}
