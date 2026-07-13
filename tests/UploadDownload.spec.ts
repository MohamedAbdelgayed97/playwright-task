import { test, expect } from '../fixtures';
import { UploadDownloadPage } from '../pages/elements/uploadDownloadPage';
import { TestFiles } from '../config/constants';

test.describe('Task 107 - Upload and Download', () => {
  test('should upload a file and capture screenshot', async ({ page, sideNav }, testInfo) => {
    // Arrange
    const uploadPage = new UploadDownloadPage(page);
    await sideNav.openUploadAndDownload();

    // Act
    await uploadPage.uploadFile(TestFiles.sampleUpload);

    // Assert
    await expect(uploadPage.fileInput).toHaveValue(/sample-upload\.txt$/);

    const screenshot = await uploadPage.screenshotUploadSection();
    await testInfo.attach('upload-section', {
      body: screenshot,
      contentType: 'image/png',
    });
  });
});
