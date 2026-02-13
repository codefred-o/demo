/**
 * TicTacToe UI Controller
 * 
 * This class handles DOM manipulation and user interactions,
 * delegating game logic to the TicTacToeGameLogic class.
 */

// Import game logic (works in both browser and Node environments)
let TicTacToeGameLogic;
if (typeof require !== 'undefined') {
    TicTacToeGameLogic = require('./gameLogic');
} else {
    // In browser, TicTacToeGameLogic should be loaded via script tag
    TicTacToeGameLogic = window.TicTacToeGameLogic;
}

class TicTacToe {
    constructor() {
        this.gameLogic = new TicTacToeGameLogic();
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
        this.updateCurrentPlayerDisplay();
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
        
        if (!result.success) {
            return;
        }
        
        this.updateCellUI(cell, cellIndex, result.player);
        this.handleGameState(result.gameState);
    }
    
    updateCellUI(cell, cellIndex, player) {
        cell.textContent = player;
        cell.classList.add(`cell-${player.toLowerCase()}`);
        cell.setAttribute('aria-label', `Cell ${cellIndex}, ${player}`);
    }
    
    handleGameState(gameState) {
        if (gameState.status === 'win') {
            this.handleWin(gameState.winner, gameState.winningCombination);
        } else if (gameState.status === 'draw') {
            this.handleDraw();
        } else {
            this.gameLogic.switchPlayer();
            this.updateCurrentPlayerDisplay();
        }
    }
    
    handleWin(winner, winningCombination) {
        this.statusElement.textContent = `Player ${winner} wins! 🎉`;
        this.statusElement.setAttribute('aria-live', 'polite');
        
        winningCombination.forEach(index => {
            this.cells[index].classList.add('winner');
            this.cells[index].setAttribute('aria-label', `Cell ${index}, winner`);
        });
    }
    
    handleDraw() {
        this.statusElement.textContent = "It's a draw! 🤝";
        this.statusElement.setAttribute('aria-live', 'polite');
    }
    
    updateCurrentPlayerDisplay() {
        const currentPlayer = this.gameLogic.getGameState().currentPlayer;
        this.currentPlayerElement.textContent = currentPlayer;
        this.currentPlayerElement.style.color = currentPlayer === 'X' ? '#e74c3c' : '#3498db';
    }
    
    resetGame() {
        this.gameLogic.resetGame();
        
        this.statusElement.textContent = '';
        
        this.cells.forEach((cell, index) => {
            cell.textContent = '';
            cell.classList.remove('cell-x', 'cell-o', 'winner');
            cell.setAttribute('aria-label', `Cell ${index}, empty`);
        });
        
        this.updateCurrentPlayerDisplay();
    }
}

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TicTacToe;
}

document.addEventListener('DOMContentLoaded', () => {
    new TicTacToe();
});
