// pages/home.page.ts (products/inventory page; verified against https://www.saucedemo.com)
import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';
import { actions } from '../support/actions';

export class HomePage extends BasePage {
  readonly path = '/inventory.html';

  readonly pageTitle: Locator;
  readonly menuButton: Locator;
  readonly cartLink: Locator;
  /** Side-menu links keyed by name (data-driven via test-data/navigation.json). */
  readonly menuLinks: Record<string, Locator>;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.getByTestId('title');
    this.menuButton = page.getByRole('button', { name: 'Open Menu' });
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.menuLinks = {
      allItems: page.getByTestId('inventory-sidebar-link'),
      about: page.getByTestId('about-sidebar-link'),
      logout: page.getByTestId('logout-sidebar-link'),
      reset: page.getByTestId('reset-sidebar-link'),
    };
  }

  async expectLoaded(): Promise<void> {
    await expect(this.pageTitle).toBeVisible();
  }

  async openMenu(): Promise<void> {
    await actions.click(this.page, this.menuButton, 'menu button');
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
