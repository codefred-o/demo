/**
 * TicTacToe - Main game controller that handles DOM interactions
 * Uses GameLogic for all game state and logic
 */

class TicTacToe {
    constructor() {
        this.gameLogic = new GameLogic();
        this.cells = document.querySelectorAll('.cell');
        this.currentPlayerElement = document.getElementById('current-player');
        this.statusElement = document.getElementById('status');
        this.resetButton = document.getElementById('reset-btn');
        
        if (!this.cells.length || !this.currentPlayerElement || !this.statusElement || !this.resetButton) {
            console.error('Required DOM elements not found');
            return;
        }
        
        this.initializeGame();
    }
    
    initializeGame() {
        this.cells.forEach((cell, index) => {
            cell.setAttribute('tabindex', '0');
            cell.setAttribute('role', 'button');
            cell.setAttribute('aria-label', `Cell ${index}, empty`);
            cell.addEventListener('click', this.handleCellClick.bind(this));
            cell.addEventListener('keydown', this.handleKeyDown.bind(this));
        });
        
        this.resetButton.addEventListener('click', this.resetGame.bind(this));
        this.updateDisplay();
    }
    
    handleKeyDown(event) {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            this.handleCellClick(event);
        }
    }
    
    handleCellClick(event) {
        const cell = event.target;
        const cellIndex = parseInt(cell.getAttribute('data-cell'), 10);
        
        if (isNaN(cellIndex)) {
            return;
        }
        
        const result = this.gameLogic.makeMove(cellIndex);
        
        if (result.success) {
            this.updateCellDisplay(cell, cellIndex, result.player);
            this.handleGameResult(result);
        }
    }
    
    updateCellDisplay(cell, cellIndex, player) {
        cell.textContent = player;
        cell.classList.add(`cell-${player.toLowerCase()}`);
        cell.setAttribute('aria-label', `Cell ${cellIndex}, ${player}`);
    }
    
    handleGameResult(result) {
        if (result.gameOver) {
            if (result.winner) {
                this.statusElement.textContent = `Player ${result.winner} wins! 🎉`;
                this.statusElement.setAttribute('aria-live', 'polite');
                
                result.winningCombination.forEach(index => {
                    this.cells[index].classList.add('winner');
                    this.cells[index].setAttribute('aria-label', `Cell ${index}, winner`);
                });
            } else if (result.isDraw) {
                this.statusElement.textContent = "It's a draw! 🤝";
            }
        } else {
            this.updateCurrentPlayerDisplay();
        }
    }
    
    updateCurrentPlayerDisplay() {
        const state = this.gameLogic.getGameState();
        this.currentPlayerElement.textContent = state.currentPlayer;
        this.currentPlayerElement.style.color = state.currentPlayer === 'X' ? '#e74c3c' : '#3498db';
    }
    
    updateDisplay() {
        this.updateCurrentPlayerDisplay();
    }
    
    resetGame() {
        this.gameLogic.reset();
        
        this.statusElement.textContent = '';
        
        this.cells.forEach((cell, index) => {
            cell.textContent = '';
            cell.classList.remove('cell-x', 'cell-o', 'winner');
            cell.setAttribute('aria-label', `Cell ${index}, empty`);
        });
        
        this.updateDisplay();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new TicTacToe();
});

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TicTacToe;
}
