import { Locator, Page } from '@playwright/test';

/**
 * Reusable sidebar used across most exercises (Tasks 103–114).
 * One component, many tests — avoids duplicating nav locators.
 */
export class SideNavigation {
  readonly page: Page;
  readonly elementsSection: Locator;

  constructor(page: Page) {
    this.page = page;
    this.elementsSection = page.getByRole('heading', { name: 'Elements', exact: true });
  }

  /** Expands a collapsible nav section only if it is not already open. */
  private async ensureSectionExpanded(sectionButton: Locator): Promise<void> {
    if ((await sectionButton.getAttribute('aria-expanded')) !== 'true') {
      await sectionButton.click();
    }
  }

  async openRadioButton(): Promise<void> {
    await this.page.getByRole('link', { name: 'Radio Button' }).click();
  }

  async openWebTables(): Promise<void> {
    await this.page.getByRole('link', { name: 'Web Tables' }).click();
  }

  async openButtons(): Promise<void> {
    await this.page.getByRole('link', { name: 'Buttons' }).click();
  }

  async openLinks(): Promise<void> {
    await this.page.getByRole('link', { name: 'Links', exact: true }).click();
  }

  async openUploadAndDownload(): Promise<void> {
    await this.page.getByRole('link', { name: 'Upload and Download', exact: true }).click();
  }

  async openDynamicProperties(): Promise<void> {
    await this.page.getByRole('link', { name: 'Dynamic Properties', exact: true }).click();
  }

  async openPracticeForm(): Promise<void> {
    await this.ensureSectionExpanded(this.page.getByRole('button', { name: 'Forms' }));
    await this.page.getByRole('link', { name: 'Practice Form', exact: true }).click();
  }

  async openAlertsFramesAndWindows(): Promise<void> {
    await this.ensureSectionExpanded(
      this.page.getByRole('button', { name: 'Alerts, Frames & Windows' }),
    );
  }

  async openBrowserWindows(): Promise<void> {
    await this.page.getByRole('link', { name: 'Browser Windows', exact: true }).click();
  }

  async openWidgets(): Promise<void> {
    await this.ensureSectionExpanded(this.page.getByRole('button', { name: 'Widgets' }));
  }

  async openAutoComplete(): Promise<void> {
    await this.openWidgets();
    await this.page.getByRole('link', { name: 'Auto Complete', exact: true }).click();
  }
}
