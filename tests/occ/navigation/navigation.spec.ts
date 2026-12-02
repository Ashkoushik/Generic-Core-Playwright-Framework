// tests/navigation/navigation.spec.ts (sample; TC-IDs are placeholders)
import { test } from '../../../fixtures/occ.fixture';
import { assertions } from '../../../support/assertions';

type Nav = { homeUrl: string; cartUrl: string; homeTitle: string; menuLinks: string[] };

test.describe('Navigation', () => {
  test(
    'TC-004 Verify side menu lists navigation links',
    { tag: ['@smoke', '@regression'] },
    async ({ page, loggedInHome, data }) => {
      const nav = data<Nav>('navigation.json');
      await loggedInHome.openMenu();
      for (const key of nav.menuLinks) {
        await assertions.visible(page, loggedInHome.menuLinks[key], `menu link ${key}`);
      }
    },
  );

  test(
    'TC-005 Verify cart opens and All Items returns to products',
    { tag: ['@regression'] },
    async ({ page, loggedInHome, data }) => {
      const nav = data<Nav>('navigation.json');
      await loggedInHome.openCart();
      await assertions.url(page, new RegExp(nav.cartUrl));
      await loggedInHome.goToAllItems();
      await assertions.url(page, new RegExp(nav.homeUrl));
      await assertions.text(page, loggedInHome.pageTitle, nav.homeTitle, 'page title');
    },
  );

  test(
    'TC-006 Verify logout returns to login page',
    { tag: ['@smoke', '@regression'] },
    async ({ page, loggedInHome, loginPage }) => {
      await loggedInHome.logout();
      await loginPage.expectLoaded();
      await assertions.url(page, /\/$/);
    },
  );
});
