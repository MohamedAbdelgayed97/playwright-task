import { test, expect } from '../fixtures';
import { RadioButtonPage } from '../pages/elements/radioButtonPage';
import { Messages } from '../config/constants';

test.describe('Task 103 - Radio Button', () => {
  test('should select Impressive and show confirmation message', async ({ page, sideNav }) => {
    // Arrange
    const radioButtonPage = new RadioButtonPage(page);
    await sideNav.openRadioButton();

    // Act
    await radioButtonPage.selectImpressive();

    // Assert
    await expect(radioButtonPage.resultMessage).toBeVisible();
    await expect(radioButtonPage.resultMessage).toHaveText(Messages.radioButton.impressiveChecked);
  });
});
