import { test as base } from '@playwright/test';
import { BasePage } from '../pages/basePage';
import { SideNavigation } from '../pages/components/sideNavigation';

type AppFixtures = {
  basePage: BasePage;
  sideNav: SideNavigation;
};

/**
 * Extended test object that wires up shared page infrastructure.
 *
 * basePage — navigates to the app entry point before every test (auto: true means
 * no test needs to destructure it; it always runs). This removes the open() call
 * from every single spec file.
 *
 * The code BEFORE use() is beforeEach.
 * The code AFTER  use() is afterEach — here we close the page and any extra
 * tabs opened during the test (e.g. new windows in BrowserWindows tests).
 *
 * sideNav — ready-to-use navigation component, destructured only by tests that need it.
 */
export const test = base.extend<AppFixtures>({
  basePage: [
    async ({ page }, use) => {
      const basePage = new BasePage(page);
      await basePage.open();

      await use(basePage); // ← test runs here

      // afterEach: close every page the test may have opened, then the main page
      for (const extraPage of page.context().pages().filter(p => p !== page)) {
        await extraPage.close();
      }
      await page.close();
    },
    { auto: true },
  ],

  sideNav: async ({ page }, use) => {
    await use(new SideNavigation(page));
  },
});

export { expect } from '@playwright/test';
