import { Locator, Page } from '@playwright/test';

/**
 * Browser Windows page — actions and locators only (no assertions).
 * SRP: describes HOW to interact with this page, not WHAT to verify.
 */
export class BrowserWindows {
  readonly page: Page;
  readonly newTabButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newTabButton = page.getByRole('button', { name: 'New Tab', exact: true });
  }

  /** Clicks "New Tab", waits for the browser to open it, and returns the new Page. */
  async openNewTab(): Promise<Page> {
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.newTabButton.click(),
    ]);
    await newPage.waitForLoadState('load');
    return newPage;
  }

  /** Locator for the primary content heading on the new-tab page. */
  newTabHeading(newPage: Page): Locator {
    return newPage.getByRole('heading', { name: 'New Tab', exact: true });
  }
}
