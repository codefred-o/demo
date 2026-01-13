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
        this.cells.forEach(cell => {
            cell.setAttribute('tabindex', '0');
            cell.setAttribute('role', 'button');
            cell.setAttribute('aria-label', 'Game cell');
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
        
        if (isNaN(cellIndex) || this.gameBoard[cellIndex] !== '' || !this.gameActive) {
            return;
        }
        
        this.makeMove(cellIndex, cell);
    }
    
    makeMove(cellIndex, cell) {
        this.gameBoard[cellIndex] = this.currentPlayer;
        cell.textContent = this.currentPlayer;
        cell.classList.add(`cell-${this.currentPlayer.toLowerCase()}`);
        cell.setAttribute('aria-label', `Cell ${cellIndex}, ${this.currentPlayer}`);
        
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
        this.statusElement.textContent = `Player ${this.currentPlayer} wins! 🎉`;
        this.statusElement.setAttribute('aria-live', 'polite');
        this.gameActive = false;
        
        winningCombination.forEach(index => {
            this.cells[index].classList.add('winner');
            this.cells[index].setAttribute('aria-label', `Cell ${index}, winner`);
        });
    }
    
    handleDraw() {
        this.statusElement.textContent = "It's a draw! 🤝";
        this.gameActive = false;
    }
    
    switchPlayer() {
        this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
        this.updateCurrentPlayerDisplay();
    }
    
    updateCurrentPlayerDisplay() {
        this.currentPlayerElement.textContent = this.currentPlayer;
        this.currentPlayerElement.style.color = this.currentPlayer === 'X' ? '#e74c3c' : '#3498db';
    }
    
    resetGame() {
        this.currentPlayer = 'X';
        this.gameBoard = ['', '', '', '', '', '', '', '', ''];
        this.gameActive = true;
        this.statusElement.textContent = '';
        
        this.cells.forEach((cell, index) => {
            cell.textContent = '';
            cell.classList.remove('cell-x', 'cell-o', 'winner');
            cell.setAttribute('aria-label', `Cell ${index}, empty`);
        });
        
        this.updateCurrentPlayerDisplay();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new TicTacToe();
});