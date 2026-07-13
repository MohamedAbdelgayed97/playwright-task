import { test, expect } from '../fixtures';
import { PracticeFormPage } from '../pages/forms/practiceFormPage';
import { PracticeFormData, TestFiles } from '../config/constants';

test.describe('Task 109 - Practice Form', () => {
  test('should fill the form, upload picture, and capture screenshot', async ({ page, sideNav }, testInfo) => {
    // Arrange
    const practiceFormPage = new PracticeFormPage(page);
    await sideNav.openPracticeForm();

    // Act
    await practiceFormPage.fillForm(PracticeFormData);
    await practiceFormPage.uploadPicture(TestFiles.samplePicture);

    // Assert
    await expect(practiceFormPage.nameInput).toHaveValue(PracticeFormData.name);
    await expect(practiceFormPage.pictureInput).toHaveValue(/sample-upload\.txt$/);

    const screenshot = await practiceFormPage.screenshotForm();
    await testInfo.attach('practice-form-filled', {
      body: screenshot,
      contentType: 'image/png',
    });
  });
});
