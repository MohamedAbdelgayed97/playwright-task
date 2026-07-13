import { test, expect } from '../fixtures';
import { DynamicPropertiesPage } from '../pages/elements/dynamicPropertiesPage';
import { Messages } from '../config/constants';

test.describe('Task 108 - Dynamic Properties', () => {
  test('should reveal button after clicking Color Change and waiting 5 seconds', async ({ page, sideNav }) => {
    // Arrange
    const dynamicPage = new DynamicPropertiesPage(page);
    await sideNav.openDynamicProperties();

    // Act
    await expect(dynamicPage.visibleAfterButton).toBeHidden();
    await dynamicPage.clickColorChange();

    // Assert — site uses jQuery .delay(5000).fadeIn(), so allow headroom beyond 5 s
    await expect(dynamicPage.visibleAfterButton).toBeVisible({ timeout: 12_000 });
    await expect(dynamicPage.visibleAfterButton).toHaveText(
      Messages.dynamicProperties.visibleAfterButton,
    );
  });
});
