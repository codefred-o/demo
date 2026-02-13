// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('Tic-Tac-Toe Game E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test.describe('Game Initialization', () => {
    test('should display the game title', async ({ page }) => {
      await expect(page.locator('h1')).toHaveText('Tic-Tac-Toe');
    });

    test('should display current player as X initially', async ({ page }) => {
      await expect(page.locator('#current-player')).toHaveText('X');
    });

    test('should render all 9 game cells', async ({ page }) => {
      const cells = page.locator('.cell');
      await expect(cells).toHaveCount(9);
    });

    test('should render all cells empty initially', async ({ page }) => {
      const cells = page.locator('.cell');
      for (let i = 0; i < 9; i++) {
        await expect(cells.nth(i)).toHaveText('');
      }
    });

    test('should render the reset button', async ({ page }) => {
      await expect(page.locator('#reset-btn')).toBeVisible();
      await expect(page.locator('#reset-btn')).toHaveText('Reset Game');
    });

    test('should have proper accessibility attributes', async ({ page }) => {
      // Check game board has role and aria-label
      await expect(page.locator('.game-board')).toHaveAttribute('role', 'grid');
      await expect(page.locator('.game-board')).toHaveAttribute('aria-label', 'Tic-Tac-Toe game board');
      
      // Check cells have proper attributes
      const firstCell = page.locator('.cell').first();
      await expect(firstCell).toHaveAttribute('role', 'gridcell');
      await expect(firstCell).toHaveAttribute('data-cell', '0');
    });
  });

  test.describe('Player Moves and Switching', () => {
    test('should place X in cell when clicked', async ({ page }) => {
      const cell = page.locator('.cell').nth(0);
      await cell.click();
      await expect(cell).toHaveText('X');
      await expect(cell).toHaveClass(/cell-x/);
    });

    test('should switch to player O after X moves', async ({ page }) => {
      await page.locator('.cell').nth(0).click();
      await expect(page.locator('#current-player')).toHaveText('O');
    });

    test('should place O in cell when clicked after X', async ({ page }) => {
      await page.locator('.cell').nth(0).click();
      const cell = page.locator('.cell').nth(1);
      await cell.click();
      await expect(cell).toHaveText('O');
      await expect(cell).toHaveClass(/cell-o/);
    });

    test('should switch back to player X after O moves', async ({ page }) => {
      await page.locator('.cell').nth(0).click();
      await page.locator('.cell').nth(1).click();
      await expect(page.locator('#current-player')).toHaveText('X');
    });

    test('should not allow clicking on occupied cell', async ({ page }) => {
      const cell = page.locator('.cell').nth(0);
      await cell.click();
      await expect(cell).toHaveText('X');
      
      // Click the same cell again
      await cell.click();
      // Should still be X, not O
      await expect(cell).toHaveText('X');
      // Current player should still be O (waiting for valid move)
      await expect(page.locator('#current-player')).toHaveText('O');
    });
  });

  test.describe('Winning Scenarios', () => {
    test('should declare Player X as winner for top row win', async ({ page }) => {
      // X plays 0, O plays 3, X plays 1, O plays 4, X plays 2 (wins)
      await page.locator('.cell').nth(0).click(); // X
      await page.locator('.cell').nth(3).click(); // O
      await page.locator('.cell').nth(1).click(); // X
      await page.locator('.cell').nth(4).click(); // O
      await page.locator('.cell').nth(2).click(); // X - wins

      await expect(page.locator('#status')).toContainText('Player X wins!');
    });

    test('should declare Player X as winner for middle row win', async ({ page }) => {
      await page.locator('.cell').nth(3).click(); // X
      await page.locator('.cell').nth(0).click(); // O
      await page.locator('.cell').nth(4).click(); // X
      await page.locator('.cell').nth(1).click(); // O
      await page.locator('.cell').nth(5).click(); // X - wins

      await expect(page.locator('#status')).toContainText('Player X wins!');
    });

    test('should declare Player X as winner for bottom row win', async ({ page }) => {
      await page.locator('.cell').nth(6).click(); // X
      await page.locator('.cell').nth(0).click(); // O
      await page.locator('.cell').nth(7).click(); // X
      await page.locator('.cell').nth(1).click(); // O
      await page.locator('.cell').nth(8).click(); // X - wins

      await expect(page.locator('#status')).toContainText('Player X wins!');
    });

    test('should declare Player X as winner for left column win', async ({ page }) => {
      await page.locator('.cell').nth(0).click(); // X
      await page.locator('.cell').nth(1).click(); // O
      await page.locator('.cell').nth(3).click(); // X
      await page.locator('.cell').nth(2).click(); // O
      await page.locator('.cell').nth(6).click(); // X - wins

      await expect(page.locator('#status')).toContainText('Player X wins!');
    });

    test('should declare Player X as winner for middle column win', async ({ page }) => {
      await page.locator('.cell').nth(1).click(); // X
      await page.locator('.cell').nth(0).click(); // O
      await page.locator('.cell').nth(4).click(); // X
      await page.locator('.cell').nth(2).click(); // O
      await page.locator('.cell').nth(7).click(); // X - wins

      await expect(page.locator('#status')).toContainText('Player X wins!');
    });

    test('should declare Player X as winner for right column win', async ({ page }) => {
      await page.locator('.cell').nth(2).click(); // X
      await page.locator('.cell').nth(0).click(); // O
      await page.locator('.cell').nth(5).click(); // X
      await page.locator('.cell').nth(1).click(); // O
      await page.locator('.cell').nth(8).click(); // X - wins

      await expect(page.locator('#status')).toContainText('Player X wins!');
    });

    test('should declare Player X as winner for diagonal (0-4-8) win', async ({ page }) => {
      await page.locator('.cell').nth(0).click(); // X
      await page.locator('.cell').nth(1).click(); // O
      await page.locator('.cell').nth(4).click(); // X
      await page.locator('.cell').nth(2).click(); // O
      await page.locator('.cell').nth(8).click(); // X - wins

      await expect(page.locator('#status')).toContainText('Player X wins!');
    });

    test('should declare Player X as winner for diagonal (2-4-6) win', async ({ page }) => {
      await page.locator('.cell').nth(2).click(); // X
      await page.locator('.cell').nth(0).click(); // O
      await page.locator('.cell').nth(4).click(); // X
      await page.locator('.cell').nth(1).click(); // O
      await page.locator('.cell').nth(6).click(); // X - wins

      await expect(page.locator('#status')).toContainText('Player X wins!');
    });

    test('should declare Player O as winner', async ({ page }) => {
      // X plays 0, O plays 3, X plays 1, O plays 4, X plays 6, O plays 5 (wins middle row)
      await page.locator('.cell').nth(0).click(); // X
      await page.locator('.cell').nth(3).click(); // O
      await page.locator('.cell').nth(1).click(); // X
      await page.locator('.cell').nth(4).click(); // O
      await page.locator('.cell').nth(6).click(); // X
      await page.locator('.cell').nth(5).click(); // O - wins

      await expect(page.locator('#status')).toContainText('Player O wins!');
    });

    test('should highlight winning cells', async ({ page }) => {
      await page.locator('.cell').nth(0).click(); // X
      await page.locator('.cell').nth(3).click(); // O
      await page.locator('.cell').nth(1).click(); // X
      await page.locator('.cell').nth(4).click(); // O
      await page.locator('.cell').nth(2).click(); // X - wins

      // Check winning cells have winner class
      await expect(page.locator('.cell').nth(0)).toHaveClass(/winner/);
      await expect(page.locator('.cell').nth(1)).toHaveClass(/winner/);
      await expect(page.locator('.cell').nth(2)).toHaveClass(/winner/);
    });

    test('should not allow moves after game is won', async ({ page }) => {
      await page.locator('.cell').nth(0).click(); // X
      await page.locator('.cell').nth(3).click(); // O
      await page.locator('.cell').nth(1).click(); // X
      await page.locator('.cell').nth(4).click(); // O
      await page.locator('.cell').nth(2).click(); // X - wins

      // Try to click an empty cell
      const emptyCell = page.locator('.cell').nth(5);
      await emptyCell.click();
      // Should still be empty
      await expect(emptyCell).toHaveText('');
    });
  });

  test.describe('Draw Scenario', () => {
    test('should declare draw when all cells filled with no winner', async ({ page }) => {
      // Play pattern that results in a draw:
      // X O X
      // X X O
      // O X O
      await page.locator('.cell').nth(0).click(); // X
      await page.locator('.cell').nth(1).click(); // O
      await page.locator('.cell').nth(2).click(); // X
      await page.locator('.cell').nth(5).click(); // O
      await page.locator('.cell').nth(3).click(); // X
      await page.locator('.cell').nth(6).click(); // O
      await page.locator('.cell').nth(4).click(); // X
      await page.locator('.cell').nth(8).click(); // O
      await page.locator('.cell').nth(7).click(); // X - draw

      await expect(page.locator('#status')).toContainText("It's a draw!");
    });

    test('should not allow moves after draw', async ({ page }) => {
      // Fill the board to draw
      await page.locator('.cell').nth(0).click(); // X
      await page.locator('.cell').nth(1).click(); // O
      await page.locator('.cell').nth(2).click(); // X
      await page.locator('.cell').nth(5).click(); // O
      await page.locator('.cell').nth(3).click(); // X
      await page.locator('.cell').nth(6).click(); // O
      await page.locator('.cell').nth(4).click(); // X
      await page.locator('.cell').nth(8).click(); // O
      await page.locator('.cell').nth(7).click(); // X - draw

      // Try to click any cell
      for (let i = 0; i < 9; i++) {
        await page.locator('.cell').nth(i).click();
      }
      // Status should still be draw
      await expect(page.locator('#status')).toContainText("It's a draw!");
    });
  });

  test.describe('Reset Game Functionality', () => {
    test('should reset the game when reset button is clicked', async ({ page }) => {
      // Make some moves
      await page.locator('.cell').nth(0).click();
      await page.locator('.cell').nth(1).click();
      await page.locator('.cell').nth(4).click();

      // Click reset
      await page.locator('#reset-btn').click();

      // Check all cells are empty
      const cells = page.locator('.cell');
      for (let i = 0; i < 9; i++) {
        await expect(cells.nth(i)).toHaveText('');
        await expect(cells.nth(i)).not.toHaveClass(/cell-x/);
        await expect(cells.nth(i)).not.toHaveClass(/cell-o/);
      }
    });

    test('should reset current player to X', async ({ page }) => {
      await page.locator('.cell').nth(0).click();
      await expect(page.locator('#current-player')).toHaveText('O');

      await page.locator('#reset-btn').click();
      await expect(page.locator('#current-player')).toHaveText('X');
    });

    test('should clear status message after reset', async ({ page }) => {
      // Play a winning game
      await page.locator('.cell').nth(0).click(); // X
      await page.locator('.cell').nth(3).click(); // O
      await page.locator('.cell').nth(1).click(); // X
      await page.locator('.cell').nth(4).click(); // O
      await page.locator('.cell').nth(2).click(); // X - wins

      await expect(page.locator('#status')).not.toHaveText('');

      await page.locator('#reset-btn').click();
      await expect(page.locator('#status')).toHaveText('');
    });

    test('should allow playing again after reset', async ({ page }) => {
      // Play a winning game
      await page.locator('.cell').nth(0).click(); // X
      await page.locator('.cell').nth(3).click(); // O
      await page.locator('.cell').nth(1).click(); // X
      await page.locator('.cell').nth(4).click(); // O
      await page.locator('.cell').nth(2).click(); // X - wins

      // Reset
      await page.locator('#reset-btn').click();

      // Play again - should start with X
      const cell = page.locator('.cell').nth(4);
      await cell.click();
      await expect(cell).toHaveText('X');
    });

    test('should remove winner highlighting after reset', async ({ page }) => {
      // Play a winning game
      await page.locator('.cell').nth(0).click(); // X
      await page.locator('.cell').nth(3).click(); // O
      await page.locator('.cell').nth(1).click(); // X
      await page.locator('.cell').nth(4).click(); // O
      await page.locator('.cell').nth(2).click(); // X - wins

      // Check winner class exists
      await expect(page.locator('.cell').nth(0)).toHaveClass(/winner/);

      // Reset
      await page.locator('#reset-btn').click();

      // Check winner class is removed
      await expect(page.locator('.cell').nth(0)).not.toHaveClass(/winner/);
    });
  });

  test.describe('Keyboard Accessibility', () => {
    test('should allow playing with Enter key', async ({ page }) => {
      const cell = page.locator('.cell').nth(0);
      await cell.focus();
      await cell.press('Enter');
      await expect(cell).toHaveText('X');
    });

    test('should allow playing with Space key', async ({ page }) => {
      const cell = page.locator('.cell').nth(0);
      await cell.focus();
      await cell.press('Space');
      await expect(cell).toHaveText('X');
    });

    test('should allow resetting with Enter key', async ({ page }) => {
      await page.locator('.cell').nth(0).click();
      const resetBtn = page.locator('#reset-btn');
      await resetBtn.focus();
      await resetBtn.press('Enter');
      await expect(page.locator('.cell').nth(0)).toHaveText('');
    });
  });

  test.describe('Complete Game Flow', () => {
    test('full game: X wins, reset, then O wins', async ({ page }) => {
      // First game - X wins with top row
      await page.locator('.cell').nth(0).click(); // X
      await page.locator('.cell').nth(3).click(); // O
      await page.locator('.cell').nth(1).click(); // X
      await page.locator('.cell').nth(4).click(); // O
      await page.locator('.cell').nth(2).click(); // X - wins

      await expect(page.locator('#status')).toContainText('Player X wins!');

      // Reset
      await page.locator('#reset-btn').click();

      // Second game - O wins
      await page.locator('.cell').nth(0).click(); // X
      await page.locator('.cell').nth(2).click(); // O
      await page.locator('.cell').nth(1).click(); // X
      await page.locator('.cell').nth(4).click(); // O
      await page.locator('.cell').nth(3).click(); // X
      await page.locator('.cell').nth(6).click(); // O - wins diagonal

      await expect(page.locator('#status')).toContainText('Player O wins!');
    });

    test('full game: draw, reset, play again to win', async ({ page }) => {
      // Draw game
      await page.locator('.cell').nth(0).click(); // X
      await page.locator('.cell').nth(1).click(); // O
      await page.locator('.cell').nth(2).click(); // X
      await page.locator('.cell').nth(5).click(); // O
      await page.locator('.cell').nth(3).click(); // X
      await page.locator('.cell').nth(6).click(); // O
      await page.locator('.cell').nth(4).click(); // X
      await page.locator('.cell').nth(8).click(); // O
      await page.locator('.cell').nth(7).click(); // X - draw

      await expect(page.locator('#status')).toContainText("It's a draw!");

      // Reset
      await page.locator('#reset-btn').click();

      // Play winning game
      await page.locator('.cell').nth(4).click(); // X center
      await page.locator('.cell').nth(0).click(); // O corner
      await page.locator('.cell').nth(6).click(); // X corner
      await page.locator('.cell').nth(2).click(); // O corner
      await page.locator('.cell').nth(8).click(); // X - wins diagonal

      await expect(page.locator('#status')).toContainText('Player X wins!');
    });
  });
});
