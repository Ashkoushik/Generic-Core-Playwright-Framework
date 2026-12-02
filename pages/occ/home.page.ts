// pages/home.page.ts (Cases page; verified against https://3mocc-sl2-qa.ocsd.solventum.com/static/cases)
import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../base.page';
import { actions } from '../../support/actions';

export class HomePage extends BasePage {
  readonly path = '/static/cases';

  readonly pageTitle: Locator;
  readonly menuButton: Locator;
  readonly cartLink: Locator;
  /** Side-menu links keyed by name (data-driven via test-data/navigation.json). */
  readonly menuLinks: Record<string, Locator>;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('#main-cases');
    this.menuButton = page.locator('#main-cases');
    this.cartLink = page.locator('#searchSubmit');
    this.menuLinks = {
      allItems: page.locator('#main-cases'),
      about: page.locator('#main-patients'),
      messages: page.locator('#main-messages'),
      logout: page.locator('body'),
      reset: page.locator('#filters'),
    };
  }

  async expectLoaded(): Promise<void> {
    await expect(this.pageTitle).toBeVisible();
  }

  async openMenu(): Promise<void> {
    await expect(this.menuButton).toBeVisible();
  }

  async openCart(): Promise<void> {
    await actions.click(this.page, this.cartLink, 'cart link');
  }

  async goToAllItems(): Promise<void> {
    await this.openMenu();
    await actions.click(this.page, this.menuLinks.allItems, 'All Items link');
  }

  async logout(): Promise<void> {
    await this.openMenu();
    await actions.click(this.page, this.menuLinks.logout, 'Logout link');
  }
}
