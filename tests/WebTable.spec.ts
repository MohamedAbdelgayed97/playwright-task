import { test, expect } from '../fixtures';
import { WebTablesPage } from '../pages/elements/webTablesPage';
import { WebTableData } from '../config/constants';

test.describe('Task 104 - Web Tables', () => {
  test.setTimeout(60_000);

  test('should add a record, capture screenshot, delete all rows, and leave an empty table', async ({
    page,
    sideNav,
  }, testInfo) => {
    // Arrange
    const webTablesPage = new WebTablesPage(page);
    await sideNav.openWebTables();

    // Act — order matches the exercise sheet
    await webTablesPage.openAddRecordModal();
    await webTablesPage.fillRegistrationForm(WebTableData);

    const formScreenshot = await webTablesPage.screenshotRegistrationForm();
    await testInfo.attach('registration-form-filled', {
      body: formScreenshot,
      contentType: 'image/png',
    });

    await webTablesPage.submitRegistration();
    await expect(webTablesPage.registrationModal).toBeHidden();

    await webTablesPage.deleteAllRecords();

    // Assert
    await expect(webTablesPage.tableBodyRows).toHaveCount(0);
  });
});
