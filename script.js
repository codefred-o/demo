class TicTacToe {
    constructor() {
        this.currentPlayer = 'X';
        this.gameBoard = ['', '', '', '', '', '', '', '', ''];
        this.gameActive = true;
        this.cells = document.querySelectorAll('.cell');
        this.currentPlayerElement = document.getElementById('current-player');
        this.statusElement = document.getElementById('status');
        this.resetButton = document.getElementById('reset-btn');

        if (!this.cells.length || !this.currentPlayerElement || !this.statusElement || !this.resetButton) {
            console.error('Required DOM elements not found');
            return;
        }

        this.winningConditions = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6]
        ];

        this.initializeGame();
    }

    initializeGame() {
        this.cells.forEach((cell, index) => {
            // Set initial ARIA attributes
            this.updateCellAriaLabel(cell, index, '');
            cell.setAttribute('role', 'button');

            // Event listeners
            cell.addEventListener('click', this.handleCellClick.bind(this));
            cell.addEventListener('keydown', this.handleCellKeyDown.bind(this));
        });

        this.resetButton.addEventListener('click', this.resetGame.bind(this));

        // Global keyboard shortcuts
        document.addEventListener('keydown', this.handleGlobalKeyDown.bind(this));

        this.updateCurrentPlayerDisplay();
        this.announceToScreenReader('Game started. Player X goes first.');
    }

    /**
     * Get row and column numbers (1-indexed for human readability)
     */
    getRowCol(cellIndex) {
        const row = Math.floor(cellIndex / 3) + 1;
        const col = (cellIndex % 3) + 1;
        return { row, col };
    }

    /**
     * Update ARIA label for a cell with descriptive information
     */
    updateCellAriaLabel(cell, index, value) {
        const { row, col } = this.getRowCol(index);
        let label;

        if (value === '') {
            label = `Row ${row}, Column ${col}, empty. Press Enter or Space to place ${this.currentPlayer}.`;
        } else {
            label = `Row ${row}, Column ${col}, ${value}`;
        }

        cell.setAttribute('aria-label', label);
    }

    /**
     * Handle global keyboard shortcuts
     */
    handleGlobalKeyDown(event) {
        // Reset game with 'R' key (not when typing in input fields)
        if (event.key === 'r' || event.key === 'R') {
            const activeElement = document.activeElement;
            const isInputElement = activeElement.tagName === 'INPUT' ||
                                   activeElement.tagName === 'TEXTAREA';

            if (!isInputElement && !event.ctrlKey && !event.altKey && !event.metaKey) {
                event.preventDefault();
                this.resetGame();
                this.resetButton.focus();
            }
        }
    }

    /**
     * Handle keyboard navigation within cells
     */
    handleCellKeyDown(event) {
        const cell = event.target;
        const cellIndex = parseInt(cell.getAttribute('data-cell'), 10);
        const currentRow = parseInt(cell.getAttribute('data-row'), 10);
        const currentCol = parseInt(cell.getAttribute('data-col'), 10);

        let nextCell = null;

        switch (event.key) {
            case 'Enter':
            case ' ':
                event.preventDefault();
                this.handleCellClick(event);
                break;

            case 'ArrowUp':
                event.preventDefault();
                if (currentRow > 0) {
                    nextCell = this.getCellAtPosition(currentRow - 1, currentCol);
                }
                break;

            case 'ArrowDown':
                event.preventDefault();
                if (currentRow < 2) {
                    nextCell = this.getCellAtPosition(currentRow + 1, currentCol);
                }
                break;

            case 'ArrowLeft':
                event.preventDefault();
                if (currentCol > 0) {
                    nextCell = this.getCellAtPosition(currentRow, currentCol - 1);
                }
                break;

            case 'ArrowRight':
                event.preventDefault();
                if (currentCol < 2) {
                    nextCell = this.getCellAtPosition(currentRow, currentCol + 1);
                }
                break;

            case 'Home':
                event.preventDefault();
                // Move to first cell of current row
                nextCell = this.getCellAtPosition(currentRow, 0);
                break;

            case 'End':
                event.preventDefault();
                // Move to last cell of current row
                nextCell = this.getCellAtPosition(currentRow, 2);
                break;
        }

        if (nextCell) {
            nextCell.focus();
        }
    }

    /**
     * Get cell element at specific row and column
     */
    getCellAtPosition(row, col) {
        return document.querySelector(`.cell[data-row="${row}"][data-col="${col}"]`);
    }

    /**
     * Announce message to screen readers
     */
    announceToScreenReader(message) {
        // Create a temporary element for announcements
        let announcer = document.getElementById('sr-announcer');
        if (!announcer) {
            announcer = document.createElement('div');
            announcer.id = 'sr-announcer';
            announcer.setAttribute('role', 'status');
            announcer.setAttribute('aria-live', 'polite');
            announcer.setAttribute('aria-atomic', 'true');
            announcer.className = 'sr-only';
            document.body.appendChild(announcer);
        }

        // Clear and set new message to ensure announcement
        announcer.textContent = '';
        setTimeout(() => {
            announcer.textContent = message;
        }, 100);
    }

    handleCellClick(event) {
        const cell = event.target;
        const cellIndex = parseInt(cell.getAttribute('data-cell'), 10);

        if (isNaN(cellIndex) || this.gameBoard[cellIndex] !== '' || !this.gameActive) {
            return;
        }

        this.makeMove(cellIndex, cell);
    }

    makeMove(cellIndex, cell) {
        this.gameBoard[cellIndex] = this.currentPlayer;
        cell.textContent = this.currentPlayer;
        cell.classList.add(`cell-${this.currentPlayer.toLowerCase()}`);

        // Update ARIA label to reflect the move
        this.updateCellAriaLabel(cell, cellIndex, this.currentPlayer);

        // Mark cell as occupied for accessibility
        cell.setAttribute('aria-disabled', 'true');

        this.checkResult();
    }

    checkResult() {
        let roundWon = false;
        let winningCombination = [];

        for (let i = 0; i < this.winningConditions.length; i++) {
            const [a, b, c] = this.winningConditions[i];

            if (this.gameBoard[a] === '' || this.gameBoard[b] === '' || this.gameBoard[c] === '') {
                continue;
            }

            if (this.gameBoard[a] === this.gameBoard[b] && this.gameBoard[b] === this.gameBoard[c]) {
                roundWon = true;
                winningCombination = [a, b, c];
                break;
            }
        }

        if (roundWon) {
            this.handleWin(winningCombination);
            return;
        }

        if (!this.gameBoard.includes('')) {
            this.handleDraw();
            return;
        }

        this.switchPlayer();
    }

    handleWin(winningCombination) {
        const winMessage = `Player ${this.currentPlayer} wins!`;
        this.statusElement.textContent = winMessage;
        this.gameActive = false;

        this.announceToScreenReader(winMessage + ' Game over.');

        winningCombination.forEach(index => {
            this.cells[index].classList.add('winner');
            const { row, col } = this.getRowCol(index);
            this.cells[index].setAttribute('aria-label', `Row ${row}, Column ${col}, ${this.gameBoard[index]}, winning cell`);
        });
    }

    handleDraw() {
        const drawMessage = "It's a draw!";
        this.statusElement.textContent = drawMessage;
        this.gameActive = false;

        this.announceToScreenReader(drawMessage + ' Game over. Board is full.');
    }

    switchPlayer() {
        this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
        this.updateCurrentPlayerDisplay();

        // Update ARIA labels for empty cells to reflect new current player
        this.cells.forEach((cell, index) => {
            if (this.gameBoard[index] === '') {
                this.updateCellAriaLabel(cell, index, '');
            }
        });

        this.announceToScreenReader(`Player ${this.currentPlayer}'s turn`);
    }

    updateCurrentPlayerDisplay() {
        this.currentPlayerElement.textContent = this.currentPlayer;
        this.currentPlayerElement.style.color = this.currentPlayer === 'X' ? '#e74c3c' : '#3498db';
        this.currentPlayerElement.setAttribute('aria-label', `Current player is ${this.currentPlayer}`);
    }

    resetGame() {
        this.currentPlayer = 'X';
        this.gameBoard = ['', '', '', '', '', '', '', '', ''];
        this.gameActive = true;
        this.statusElement.textContent = '';

        this.cells.forEach((cell, index) => {
            cell.textContent = '';
            cell.classList.remove('cell-x', 'cell-o', 'winner');
            cell.removeAttribute('aria-disabled');
            this.updateCellAriaLabel(cell, index, '');
        });

        this.updateCurrentPlayerDisplay();
        this.announceToScreenReader('Game reset. Player X goes first.');

        // Focus first cell for keyboard users
        this.cells[0].focus();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new TicTacToe();
});
