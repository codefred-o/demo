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
        this.cells.forEach(gameCell => {
            gameCell.setAttribute('tabindex', '0');
            gameCell.setAttribute('role', 'button');
            gameCell.setAttribute('aria-label', 'Game cell');
            gameCell.addEventListener('click', this.handleCellClick.bind(this));
            gameCell.addEventListener('keydown', this.handleKeyDown.bind(this));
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
        const gameCell = event.target;
        const gameCellIndex = parseInt(gameCell.getAttribute('data-cell'), 10);
        
        if (isNaN(gameCellIndex) || this.gameBoard[gameCellIndex] !== '' || !this.gameActive) {
            return;
        }
        
        this.makeMove(gameCellIndex, gameCell);
    }
    
    makeMove(gameCellIndex, gameCell) {
        this.gameBoard[gameCellIndex] = this.currentPlayer;
        gameCell.textContent = this.currentPlayer;
        gameCell.classList.add(`cell-${this.currentPlayer.toLowerCase()}`);
        gameCell.setAttribute('aria-label', `Cell ${gameCellIndex}, ${this.currentPlayer}`);
        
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
        
        this.cells.forEach((gameCell, index) => {
            gameCell.textContent = '';
            gameCell.classList.remove('cell-x', 'cell-o', 'winner');
            gameCell.setAttribute('aria-label', `Cell ${index}, empty`);
        });
        
        this.updateCurrentPlayerDisplay();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new TicTacToe();
});