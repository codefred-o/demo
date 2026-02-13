import { test, expect } from '@playwright/test';

const GAME_URL = '/';

test.describe('Tic-Tac-Toe Game E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(GAME_URL);
  });

  test('should load the game page with correct initial state', async ({ page }) => {
    // Verify page title
    await expect(page).toHaveTitle('Tic-Tac-Toe');

    // Verify heading
    const heading = page.locator('h1');
    await expect(heading).toHaveText('Tic-Tac-Toe');

    // Verify current player display
    const currentPlayer = page.locator('#current-player');
    await expect(currentPlayer).toHaveText('X');
    await expect(currentPlayer).toHaveCSS('color', 'rgb(231, 76, 60)');

    // Verify all cells are empty
    const cells = page.locator('.cell');
    await expect(cells).toHaveCount(9);
    for (let i = 0; i < 9; i++) {
      await expect(cells.nth(i)).toHaveText('');
      await expect(cells.nth(i)).not.toHaveClass(/cell-x|cell-o/);
    }

    // Verify reset button exists
    const resetButton = page.locator('#reset-btn');
    await expect(resetButton).toBeVisible();
    await expect(resetButton).toHaveText('Reset Game');

    // Verify status is empty
    const status = page.locator('#status');
    await expect(status).toHaveText('');
  });

  test('should allow Player X to make the first move', async ({ page }) => {
    const cells = page.locator('.cell');
    
    // Click on cell 0
    await cells.nth(0).click();
    
    // Verify X is placed
    await expect(cells.nth(0)).toHaveText('X');
    await expect(cells.nth(0)).toHaveClass(/cell-x/);
    
    // Verify player switched to O
    await expect(page.locator('#current-player')).toHaveText('O');
  });

  test('should alternate turns between X and O', async ({ page }) => {
    const cells = page.locator('.cell');
    const currentPlayer = page.locator('#current-player');
    
    // X plays
    await cells.nth(0).click();
    await expect(cells.nth(0)).toHaveText('X');
    await expect(currentPlayer).toHaveText('O');
    
    // O plays
    await cells.nth(1).click();
    await expect(cells.nth(1)).toHaveText('O');
    await expect(currentPlayer).toHaveText('X');
    
    // X plays again
    await cells.nth(2).click();
    await expect(cells.nth(2)).toHaveText('X');
    await expect(currentPlayer).toHaveText('O');
  });

  test('should declare Player X as winner with horizontal win (top row)', async ({ page }) => {
    const cells = page.locator('.cell');
    const status = page.locator('#status');
    
    // X plays: cell 0
    await cells.nth(0).click();
    // O plays: cell 3
    await cells.nth(3).click();
    // X plays: cell 1
    await cells.nth(1).click();
    // O plays: cell 4
    await cells.nth(4).click();
    // X plays: cell 2 (wins)
    await cells.nth(2).click();
    
    // Verify winner message (contains emoji, so use containsText)
    await expect(status).toContainText('Player X wins!');
    
    // Verify winning cells are highlighted
    await expect(cells.nth(0)).toHaveClass(/winner/);
    await expect(cells.nth(1)).toHaveClass(/winner/);
    await expect(cells.nth(2)).toHaveClass(/winner/);
    
    // Verify other cells are not marked as winner
    await expect(cells.nth(3)).not.toHaveClass(/winner/);
    await expect(cells.nth(4)).not.toHaveClass(/winner/);
  });

  test('should declare Player X as winner with vertical win (left column)', async ({ page }) => {
    const cells = page.locator('.cell');
    const status = page.locator('#status');
    
    // X: cell 0
    await cells.nth(0).click();
    // O: cell 1
    await cells.nth(1).click();
    // X: cell 3
    await cells.nth(3).click();
    // O: cell 2
    await cells.nth(2).click();
    // X: cell 6 (wins)
    await cells.nth(6).click();
    
    await expect(status).toContainText('Player X wins!');
    await expect(cells.nth(0)).toHaveClass(/winner/);
    await expect(cells.nth(3)).toHaveClass(/winner/);
    await expect(cells.nth(6)).toHaveClass(/winner/);
  });

  test('should declare Player X as winner with diagonal win', async ({ page }) => {
    const cells = page.locator('.cell');
    const status = page.locator('#status');
    
    // X: cell 0
    await cells.nth(0).click();
    // O: cell 1
    await cells.nth(1).click();
    // X: cell 4
    await cells.nth(4).click();
    // O: cell 2
    await cells.nth(2).click();
    // X: cell 8 (wins diagonal)
    await cells.nth(8).click();
    
    await expect(status).toContainText('Player X wins!');
    await expect(cells.nth(0)).toHaveClass(/winner/);
    await expect(cells.nth(4)).toHaveClass(/winner/);
    await expect(cells.nth(8)).toHaveClass(/winner/);
  });

  test('should declare Player O as winner', async ({ page }) => {
    const cells = page.locator('.cell');
    const status = page.locator('#status');
    
    // X: cell 0
    await cells.nth(0).click();
    // O: cell 3
    await cells.nth(3).click();
    // X: cell 1
    await cells.nth(1).click();
    // O: cell 4
    await cells.nth(4).click();
    // X: cell 6
    await cells.nth(6).click();
    // O: cell 5 (wins middle row)
    await cells.nth(5).click();
    
    await expect(status).toContainText('Player O wins!');
    await expect(cells.nth(3)).toHaveClass(/winner/);
    await expect(cells.nth(4)).toHaveClass(/winner/);
    await expect(cells.nth(5)).toHaveClass(/winner/);
  });

  test('should declare a draw when all cells are filled with no winner', async ({ page }) => {
    const cells = page.locator('.cell');
    const status = page.locator('#status');
    
    // X: 0, O: 1, X: 2
    await cells.nth(0).click();
    await cells.nth(1).click();
    await cells.nth(2).click();
    
    // O: 4, X: 3, O: 5
    await cells.nth(4).click();
    await cells.nth(3).click();
    await cells.nth(5).click();
    
    // X: 7, O: 6, X: 8 (draw)
    await cells.nth(7).click();
    await cells.nth(6).click();
    await cells.nth(8).click();
    
    await expect(status).toContainText("It's a draw!");
    
    // Verify no cells are marked as winner
    for (let i = 0; i < 9; i++) {
      await expect(cells.nth(i)).not.toHaveClass(/winner/);
    }
  });

  test('should prevent moves on already occupied cells', async ({ page }) => {
    const cells = page.locator('.cell');
    const currentPlayer = page.locator('#current-player');
    
    // X plays on cell 0
    await cells.nth(0).click();
    await expect(cells.nth(0)).toHaveText('X');
    
    // Try to play on same cell (should be O's turn still)
    await cells.nth(0).click();
    
    // Cell should still contain X, not O
    await expect(cells.nth(0)).toHaveText('X');
    await expect(currentPlayer).toHaveText('O');
  });

  test('should prevent moves after game is won', async ({ page }) => {
    const cells = page.locator('.cell');
    const status = page.locator('#status');
    
    // Play until X wins
    await cells.nth(0).click();
    await cells.nth(3).click();
    await cells.nth(1).click();
    await cells.nth(4).click();
    await cells.nth(2).click();
    
    // Game is over
    await expect(status).toContainText('Player X wins!');
    
    // Try to click on an empty cell
    await cells.nth(5).click();
    
    // Cell should remain empty
    await expect(cells.nth(5)).toHaveText('');
  });

  test('should reset the game when reset button is clicked', async ({ page }) => {
    const cells = page.locator('.cell');
    const resetButton = page.locator('#reset-btn');
    const currentPlayer = page.locator('#current-player');
    const status = page.locator('#status');
    
    // Make some moves
    await cells.nth(0).click();
    await cells.nth(1).click();
    await cells.nth(2).click();
    
    // Verify moves were made
    await expect(cells.nth(0)).toHaveText('X');
    await expect(cells.nth(1)).toHaveText('O');
    await expect(cells.nth(2)).toHaveText('X');
    await expect(currentPlayer).toHaveText('O');
    
    // Click reset
    await resetButton.click();
    
    // Verify game is reset
    await expect(currentPlayer).toHaveText('X');
    await expect(status).toHaveText('');
    
    // All cells should be empty
    for (let i = 0; i < 9; i++) {
      await expect(cells.nth(i)).toHaveText('');
      await expect(cells.nth(i)).not.toHaveClass(/cell-x|cell-o|winner/);
    }
  });

  test('should reset game after a win and allow new game', async ({ page }) => {
    const cells = page.locator('.cell');
    const resetButton = page.locator('#reset-btn');
    const status = page.locator('#status');
    
    // Play until X wins
    await cells.nth(0).click();
    await cells.nth(3).click();
    await cells.nth(1).click();
    await cells.nth(4).click();
    await cells.nth(2).click();
    
    await expect(status).toContainText('Player X wins!');
    
    // Reset the game
    await resetButton.click();
    
    // Start a new game
    await cells.nth(4).click();
    await expect(cells.nth(4)).toHaveText('X');
    await expect(status).toHaveText('');
  });

  test('should support keyboard navigation and interaction', async ({ page }) => {
    const cells = page.locator('.cell');
    const currentPlayer = page.locator('#current-player');
    
    // First cell should be focusable
    await cells.nth(0).focus();
    await expect(cells.nth(0)).toBeFocused();
    
    // Press Enter to select
    await cells.nth(0).press('Enter');
    await expect(cells.nth(0)).toHaveText('X');
    await expect(currentPlayer).toHaveText('O');
    
    // Focus another cell and use Space
    await cells.nth(4).focus();
    await cells.nth(4).press('Space');
    await expect(cells.nth(4)).toHaveText('O');
    await expect(currentPlayer).toHaveText('X');
  });

  test('should maintain correct ARIA labels throughout gameplay', async ({ page }) => {
    const cells = page.locator('.cell');
    
    // Check initial ARIA label (set during initialization)
    await expect(cells.nth(0)).toHaveAttribute('aria-label', 'Game cell');
    
    // After X plays
    await cells.nth(0).click();
    await expect(cells.nth(0)).toHaveAttribute('aria-label', 'Cell 0, X');
    
    // After O plays
    await cells.nth(1).click();
    await expect(cells.nth(1)).toHaveAttribute('aria-label', 'Cell 1, O');
  });

  test('should complete a full game flow with multiple rounds', async ({ page }) => {
    const cells = page.locator('.cell');
    const resetButton = page.locator('#reset-btn');
    const status = page.locator('#status');
    const currentPlayer = page.locator('#current-player');
    
    // Round 1: X wins
    await cells.nth(4).click(); // X center
    await cells.nth(0).click(); // O corner
    await cells.nth(2).click(); // X corner
    await cells.nth(1).click(); // O edge
    await cells.nth(6).click(); // X corner (wins diagonal 2-4-6)
    
    await expect(status).toContainText('Player X wins!');
    
    // Reset and play Round 2: Draw
    await resetButton.click();
    
    await cells.nth(4).click(); // X center
    await cells.nth(0).click(); // O corner
    await cells.nth(8).click(); // X opposite corner
    await cells.nth(2).click(); // O corner
    await cells.nth(6).click(); // X corner
    await cells.nth(7).click(); // O edge
    await cells.nth(1).click(); // X edge
    await cells.nth(5).click(); // O edge
    await cells.nth(3).click(); // X edge (draw)
    
    await expect(status).toContainText("It's a draw!");
    
    // Reset and verify fresh state
    await resetButton.click();
    await expect(currentPlayer).toHaveText('X');
    await expect(status).toHaveText('');
    for (let i = 0; i < 9; i++) {
      await expect(cells.nth(i)).toHaveText('');
    }
  });
});
