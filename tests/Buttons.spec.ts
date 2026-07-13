import { test, expect } from '../fixtures';
import { ButtonsPage } from '../pages/elements/buttonsPage';
import { Messages } from '../config/constants';

test.describe('Task 105 - Buttons', () => {
  test('should click "Click Me" and show dynamic click message', async ({ page, sideNav }) => {
    // Arrange
    const buttonsPage = new ButtonsPage(page);
    await sideNav.openButtons();

    // Act
    await buttonsPage.clickDynamicClickMe();

    // Assert
    await expect(buttonsPage.dynamicClickMessage).toBeVisible();
    await expect(buttonsPage.dynamicClickMessage).toHaveText(Messages.buttons.dynamicClickDone);
  });
});
