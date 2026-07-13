import { test, expect } from '../fixtures';
import { BrowserWindows } from '../pages/alerts frams and windows/BrowserWindows';
import { Messages } from '../config/constants';

test.describe('Task 110 - Browser Windows', () => {
  test('should open a new tab and display the correct page heading', async ({ page, sideNav }) => {
    // Arrange
    const browserWindows = new BrowserWindows(page);
    await sideNav.openAlertsFramesAndWindows();
    await sideNav.openBrowserWindows();

    // Act
    const newPage = await browserWindows.openNewTab();

    // Assert
    await expect(browserWindows.newTabHeading(newPage)).toHaveText(Messages.browserWindows.newTabHeading);
  });
});
