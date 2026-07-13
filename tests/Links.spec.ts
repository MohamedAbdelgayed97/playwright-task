import { test, expect } from '../fixtures';
import { LinksPage } from '../pages/elements/Links';
import { Messages } from '../config/constants';

test.describe('Task 106 - Links', () => {
  test('should click Not Found link and show not found message', async ({ page, sideNav }) => {
    // Arrange
    const linksPage = new LinksPage(page);
    await sideNav.openLinks();

    // Act
    await linksPage.clickNotFoundLink();

    // Assert
    await expect(linksPage.notFoundLinkMessage).toBeVisible();
    await expect(linksPage.notFoundLinkMessage).toHaveText(Messages.links.notFoundLink);
  });
});
