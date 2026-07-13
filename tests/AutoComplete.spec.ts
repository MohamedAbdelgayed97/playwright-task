import { test, expect } from '../fixtures';
import { AutoCompletePage } from '../pages/widgets/autoCompletePage';

test.describe('Task 114 - Auto Complete', () => {
  test('should type a and select Haskell from suggestions', async ({ page, sideNav }) => {
    // Arrange
    const autoCompletePage = new AutoCompletePage(page);
    await sideNav.openAutoComplete();

    // Act
    await autoCompletePage.selectHaskellFromSuggestions();

    // Assert
    await expect(autoCompletePage.tagsInput).toHaveValue('Haskell');
  });
});
