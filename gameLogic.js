/**
 * TicTacToeGameLogic - Pure game logic for Tic-Tac-Toe
 * 
 * This class encapsulates the core game rules and state management
 * without any DOM dependencies, making it fully testable.
 */
class TicTacToeGameLogic {
    constructor() {
        this.currentPlayer = 'X';
        this.gameBoard = ['', '', '', '', '', '', '', '', ''];
        this.gameActive = true;
        
        this.winningConditions = [
            [0, 1, 2], // Top row
            [3, 4, 5], // Middle row
            [6, 7, 8], // Bottom row
            [0, 3, 6], // Left column
            [1, 4, 7], // Middle column
            [2, 5, 8], // Right column
            [0, 4, 8], // Main diagonal
            [2, 4, 6]  // Anti-diagonal
        ];
    }
    
    /**
     * Attempt to make a move at the specified cell index
     * @param {number} cellIndex - The index (0-8) of the cell to play
     * @returns {Object} - Result object with success flag and game state
     */
    makeMove(cellIndex) {
        // Validate move
        if (cellIndex < 0 || cellIndex > 8) {
            return { success: false, error: 'Invalid cell index' };
        }
        
        if (!this.gameActive) {
            return { success: false, error: 'Game is not active' };
        }
        
        if (this.gameBoard[cellIndex] !== '') {
            return { success: false, error: 'Cell is already occupied' };
        }
        
        // Make the move
        this.gameBoard[cellIndex] = this.currentPlayer;
        
        // Check game result
        const result = this.checkResult();
        
        return {
            success: true,
            player: this.currentPlayer,
            cellIndex: cellIndex,
            gameState: result
        };
    }
    
    /**
     * Check the current game state for win, draw, or ongoing
     * @returns {Object} - Game state with status and details
     */
    checkResult() {
        // Check for winner
        for (let i = 0; i < this.winningConditions.length; i++) {
            const [a, b, c] = this.winningConditions[i];
            
            if (this.gameBoard[a] === '' || this.gameBoard[b] === '' || this.gameBoard[c] === '') {
                continue;
            }
            
            if (this.gameBoard[a] === this.gameBoard[b] && this.gameBoard[b] === this.gameBoard[c]) {
                this.gameActive = false;
                return {
                    status: 'win',
                    winner: this.currentPlayer,
                    winningCombination: [a, b, c]
                };
            }
        }
        
        // Check for draw
        if (!this.gameBoard.includes('')) {
            this.gameActive = false;
            return {
                status: 'draw'
            };
        }
        
        // Game continues
        return {
            status: 'ongoing'
        };
    }
    
    /**
     * Switch the current player
     */
    switchPlayer() {
        this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
    }
    
    /**
     * Reset the game to initial state
     */
    resetGame() {
        this.currentPlayer = 'X';
        this.gameBoard = ['', '', '', '', '', '', '', '', ''];
        this.gameActive = true;
    }
    
    /**
     * Get the current game state
     * @returns {Object} - Current game state
     */
    getGameState() {
        return {
            currentPlayer: this.currentPlayer,
            gameBoard: [...this.gameBoard],
            gameActive: this.gameActive
        };
    }
    
    /**
     * Check if a specific player has won
     * @param {string} player - The player to check ('X' or 'O')
     * @returns {boolean} - True if the player has won
     */
    hasPlayerWon(player) {
        for (let i = 0; i < this.winningConditions.length; i++) {
            const [a, b, c] = this.winningConditions[i];
            
            if (this.gameBoard[a] === player && 
                this.gameBoard[b] === player && 
                this.gameBoard[c] === player) {
                return true;
            }
        }
        return false;
    }
    
    /**
     * Check if the game is a draw
     * @returns {boolean} - True if the game is a draw
     */
    isDraw() {
        return !this.gameActive && !this.hasPlayerWon('X') && !this.hasPlayerWon('O');
    }
}

// Export for both CommonJS and ES modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TicTacToeGameLogic;
}
