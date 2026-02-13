/**
 * Unit tests for TicTacToeGameLogic
 * 
 * These tests cover:
 * - Game initialization
 * - Move validation and execution
 * - Win detection (all 8 winning combinations)
 * - Draw detection
 * - Player switching
 * - Game reset
 */

const TicTacToeGameLogic = require('./gameLogic');

describe('TicTacToeGameLogic', () => {
    let game;

    beforeEach(() => {
        game = new TicTacToeGameLogic();
    });

    describe('Initialization', () => {
        test('should initialize with correct default state', () => {
            const state = game.getGameState();
            
            expect(state.currentPlayer).toBe('X');
            expect(state.gameActive).toBe(true);
            expect(state.gameBoard).toEqual(['', '', '', '', '', '', '', '', '']);
        });

        test('should have 8 winning conditions defined', () => {
            expect(game.winningConditions).toHaveLength(8);
        });

        test('should define correct winning combinations', () => {
            const expectedWinningConditions = [
                [0, 1, 2], // Top row
                [3, 4, 5], // Middle row
                [6, 7, 8], // Bottom row
                [0, 3, 6], // Left column
                [1, 4, 7], // Middle column
                [2, 5, 8], // Right column
                [0, 4, 8], // Main diagonal
                [2, 4, 6]  // Anti-diagonal
            ];
            
            expect(game.winningConditions).toEqual(expectedWinningConditions);
        });
    });

    describe('Move Validation', () => {
        test('should allow a move on an empty cell', () => {
            const result = game.makeMove(0);
            
            expect(result.success).toBe(true);
            expect(result.player).toBe('X');
            expect(result.cellIndex).toBe(0);
        });

        test('should reject a move on an occupied cell', () => {
            game.makeMove(0); // X plays at 0
            
            const result = game.makeMove(0); // Try to play at 0 again
            
            expect(result.success).toBe(false);
            expect(result.error).toBe('Cell is already occupied');
        });

        test('should reject a move with negative index', () => {
            const result = game.makeMove(-1);
            
            expect(result.success).toBe(false);
            expect(result.error).toBe('Invalid cell index');
        });

        test('should reject a move with index > 8', () => {
            const result = game.makeMove(9);
            
            expect(result.success).toBe(false);
            expect(result.error).toBe('Invalid cell index');
        });

        test('should reject moves when game is not active (win)', () => {
            // X wins: positions 0, 1, 2
            game.makeMove(0); // X
            game.makeMove(3); // O
            game.makeMove(1); // X
            game.makeMove(4); // O
            game.makeMove(2); // X wins
            
            const result = game.makeMove(5);
            
            expect(result.success).toBe(false);
            expect(result.error).toBe('Game is not active');
        });

        test('should reject moves when game is not active (draw)', () => {
            // Create a draw scenario
            // X O X
            // X X O
            // O X O
            const moves = [0, 1, 2, 4, 3, 6, 5, 8, 7];
            moves.forEach((cellIndex, i) => {
                game.makeMove(cellIndex);
                if (i < moves.length - 1) game.switchPlayer();
            });
            
            const result = game.makeMove(0);
            
            expect(result.success).toBe(false);
            expect(result.error).toBe('Game is not active');
        });
    });

    describe('Win Detection - Rows', () => {
        test('should detect win on top row (0, 1, 2)', () => {
            game.makeMove(0); // X
            game.switchPlayer();
            game.makeMove(3); // O
            game.switchPlayer();
            game.makeMove(1); // X
            game.switchPlayer();
            game.makeMove(4); // O
            game.switchPlayer();
            
            const result = game.makeMove(2); // X wins
            
            expect(result.gameState.status).toBe('win');
            expect(result.gameState.winner).toBe('X');
            expect(result.gameState.winningCombination).toEqual([0, 1, 2]);
            expect(game.getGameState().gameActive).toBe(false);
        });

        test('should detect win on middle row (3, 4, 5)', () => {
            game.makeMove(3); // X
            game.switchPlayer();
            game.makeMove(0); // O
            game.switchPlayer();
            game.makeMove(4); // X
            game.switchPlayer();
            game.makeMove(1); // O
            game.switchPlayer();
            
            const result = game.makeMove(5); // X wins
            
            expect(result.gameState.status).toBe('win');
            expect(result.gameState.winner).toBe('X');
            expect(result.gameState.winningCombination).toEqual([3, 4, 5]);
        });

        test('should detect win on bottom row (6, 7, 8)', () => {
            game.makeMove(6); // X
            game.switchPlayer();
            game.makeMove(0); // O
            game.switchPlayer();
            game.makeMove(7); // X
            game.switchPlayer();
            game.makeMove(1); // O
            game.switchPlayer();
            
            const result = game.makeMove(8); // X wins
            
            expect(result.gameState.status).toBe('win');
            expect(result.gameState.winner).toBe('X');
            expect(result.gameState.winningCombination).toEqual([6, 7, 8]);
        });
    });

    describe('Win Detection - Columns', () => {
        test('should detect win on left column (0, 3, 6)', () => {
            game.makeMove(0); // X
            game.switchPlayer();
            game.makeMove(1); // O
            game.switchPlayer();
            game.makeMove(3); // X
            game.switchPlayer();
            game.makeMove(4); // O
            game.switchPlayer();
            
            const result = game.makeMove(6); // X wins
            
            expect(result.gameState.status).toBe('win');
            expect(result.gameState.winner).toBe('X');
            expect(result.gameState.winningCombination).toEqual([0, 3, 6]);
        });

        test('should detect win on middle column (1, 4, 7)', () => {
            game.makeMove(1); // X
            game.switchPlayer();
            game.makeMove(0); // O
            game.switchPlayer();
            game.makeMove(4); // X
            game.switchPlayer();
            game.makeMove(2); // O
            game.switchPlayer();
            
            const result = game.makeMove(7); // X wins
            
            expect(result.gameState.status).toBe('win');
            expect(result.gameState.winner).toBe('X');
            expect(result.gameState.winningCombination).toEqual([1, 4, 7]);
        });

        test('should detect win on right column (2, 5, 8)', () => {
            game.makeMove(2); // X
            game.switchPlayer();
            game.makeMove(0); // O
            game.switchPlayer();
            game.makeMove(5); // X
            game.switchPlayer();
            game.makeMove(1); // O
            game.switchPlayer();
            
            const result = game.makeMove(8); // X wins
            
            expect(result.gameState.status).toBe('win');
            expect(result.gameState.winner).toBe('X');
            expect(result.gameState.winningCombination).toEqual([2, 5, 8]);
        });
    });

    describe('Win Detection - Diagonals', () => {
        test('should detect win on main diagonal (0, 4, 8)', () => {
            game.makeMove(0); // X
            game.switchPlayer();
            game.makeMove(1); // O
            game.switchPlayer();
            game.makeMove(4); // X
            game.switchPlayer();
            game.makeMove(2); // O
            game.switchPlayer();
            
            const result = game.makeMove(8); // X wins
            
            expect(result.gameState.status).toBe('win');
            expect(result.gameState.winner).toBe('X');
            expect(result.gameState.winningCombination).toEqual([0, 4, 8]);
        });

        test('should detect win on anti-diagonal (2, 4, 6)', () => {
            game.makeMove(2); // X
            game.switchPlayer();
            game.makeMove(0); // O
            game.switchPlayer();
            game.makeMove(4); // X
            game.switchPlayer();
            game.makeMove(1); // O
            game.switchPlayer();
            
            const result = game.makeMove(6); // X wins
            
            expect(result.gameState.status).toBe('win');
            expect(result.gameState.winner).toBe('X');
            expect(result.gameState.winningCombination).toEqual([2, 4, 6]);
        });
    });

    describe('Win Detection - Player O', () => {
        test('should detect win for player O', () => {
            game.makeMove(0); // X
            game.switchPlayer();
            game.makeMove(3); // O
            game.switchPlayer();
            game.makeMove(1); // X
            game.switchPlayer();
            game.makeMove(4); // O
            game.switchPlayer();
            game.makeMove(6); // X
            game.switchPlayer();
            
            const result = game.makeMove(5); // O wins on middle row
            
            expect(result.gameState.status).toBe('win');
            expect(result.gameState.winner).toBe('O');
            expect(result.gameState.winningCombination).toEqual([3, 4, 5]);
        });
    });

    describe('Draw Detection', () => {
        test('should detect a draw when all cells are filled with no winner', () => {
            // X O X
            // X X O
            // O X O
            const moves = [
                { cell: 0, player: 'X' },
                { cell: 1, player: 'O' },
                { cell: 2, player: 'X' },
                { cell: 4, player: 'O' },
                { cell: 3, player: 'X' },
                { cell: 6, player: 'O' },
                { cell: 5, player: 'X' },
                { cell: 8, player: 'O' },
                { cell: 7, player: 'X' }
            ];
            
            moves.forEach((move, index) => {
                const result = game.makeMove(move.cell);
                if (index < moves.length - 1) {
                    expect(result.gameState.status).toBe('ongoing');
                    game.switchPlayer();
                } else {
                    expect(result.gameState.status).toBe('draw');
                }
            });
            
            expect(game.getGameState().gameActive).toBe(false);
        });

        test('should detect draw with alternative board configuration', () => {
            // X O X
            // X O O
            // O X X
            const moves = [0, 1, 2, 4, 3, 5, 7, 6, 8];
            
            moves.forEach((cell, index) => {
                const result = game.makeMove(cell);
                if (index === moves.length - 1) {
                    expect(result.gameState.status).toBe('draw');
                }
                if (index < moves.length - 1) {
                    game.switchPlayer();
                }
            });
        });
    });

    describe('Ongoing Game State', () => {
        test('should return ongoing status after a non-winning move', () => {
            const result = game.makeMove(0);
            
            expect(result.gameState.status).toBe('ongoing');
            expect(result.gameState.winner).toBeUndefined();
        });

        test('should allow game to continue until someone wins', () => {
            game.makeMove(0);
            game.switchPlayer();
            expect(game.getGameState().gameActive).toBe(true);
            
            game.makeMove(3);
            game.switchPlayer();
            expect(game.getGameState().gameActive).toBe(true);
            
            game.makeMove(1);
            game.switchPlayer();
            expect(game.getGameState().gameActive).toBe(true);
            
            game.makeMove(4);
            game.switchPlayer();
            expect(game.getGameState().gameActive).toBe(true);
            
            game.makeMove(2);
            expect(game.getGameState().gameActive).toBe(false);
        });
    });

    describe('Player Switching', () => {
        test('should switch from X to O', () => {
            expect(game.getGameState().currentPlayer).toBe('X');
            
            game.switchPlayer();
            
            expect(game.getGameState().currentPlayer).toBe('O');
        });

        test('should switch from O to X', () => {
            game.switchPlayer(); // X -> O
            expect(game.getGameState().currentPlayer).toBe('O');
            
            game.switchPlayer(); // O -> X
            
            expect(game.getGameState().currentPlayer).toBe('X');
        });

        test('should alternate players correctly through multiple switches', () => {
            const expectedSequence = ['O', 'X', 'O', 'X', 'O'];
            
            expectedSequence.forEach(expectedPlayer => {
                game.switchPlayer();
                expect(game.getGameState().currentPlayer).toBe(expectedPlayer);
            });
        });
    });

    describe('Game Reset', () => {
        test('should reset game to initial state after moves', () => {
            game.makeMove(0);
            game.switchPlayer();
            game.makeMove(1);
            
            game.resetGame();
            
            const state = game.getGameState();
            expect(state.currentPlayer).toBe('X');
            expect(state.gameActive).toBe(true);
            expect(state.gameBoard).toEqual(['', '', '', '', '', '', '', '', '']);
        });

        test('should reset game after a win', () => {
            game.makeMove(0);
            game.switchPlayer();
            game.makeMove(3);
            game.switchPlayer();
            game.makeMove(1);
            game.switchPlayer();
            game.makeMove(4);
            game.switchPlayer();
            game.makeMove(2); // X wins
            
            expect(game.getGameState().gameActive).toBe(false);
            
            game.resetGame();
            
            const state = game.getGameState();
            expect(state.gameActive).toBe(true);
            expect(state.currentPlayer).toBe('X');
        });

        test('should reset game after a draw', () => {
            const moves = [0, 1, 2, 4, 3, 6, 5, 8, 7];
            moves.forEach((cell, index) => {
                game.makeMove(cell);
                if (index < moves.length - 1) game.switchPlayer();
            });
            
            expect(game.getGameState().gameActive).toBe(false);
            
            game.resetGame();
            
            const state = game.getGameState();
            expect(state.gameActive).toBe(true);
            expect(state.currentPlayer).toBe('X');
        });
    });

    describe('hasPlayerWon Helper Method', () => {
        test('should return true when player X has won', () => {
            game.gameBoard = ['X', 'X', 'X', '', '', '', '', '', ''];
            
            expect(game.hasPlayerWon('X')).toBe(true);
            expect(game.hasPlayerWon('O')).toBe(false);
        });

        test('should return true when player O has won', () => {
            game.gameBoard = ['O', '', '', 'O', '', '', 'O', '', ''];
            
            expect(game.hasPlayerWon('O')).toBe(true);
            expect(game.hasPlayerWon('X')).toBe(false);
        });

        test('should return false when no player has won', () => {
            game.gameBoard = ['X', 'O', 'X', '', '', '', '', '', ''];
            
            expect(game.hasPlayerWon('X')).toBe(false);
            expect(game.hasPlayerWon('O')).toBe(false);
        });
    });

    describe('isDraw Helper Method', () => {
        test('should return true for a draw game', () => {
            game.gameActive = false;
            game.gameBoard = ['X', 'O', 'X', 'X', 'X', 'O', 'O', 'X', 'O'];
            
            expect(game.isDraw()).toBe(true);
        });

        test('should return false when game is still active', () => {
            game.gameActive = true;
            game.gameBoard = ['X', 'O', 'X', '', '', '', '', '', ''];
            
            expect(game.isDraw()).toBe(false);
        });

        test('should return false when there is a winner', () => {
            game.gameActive = false;
            game.gameBoard = ['X', 'X', 'X', 'O', 'O', '', '', '', ''];
            
            expect(game.isDraw()).toBe(false);
        });
    });

    describe('Game State Immutability', () => {
        test('getGameState should return a copy of the board', () => {
            game.makeMove(0);
            const state = game.getGameState();
            
            // Modify the returned board
            state.gameBoard[1] = 'X';
            
            // Original game board should be unchanged
            expect(game.getGameState().gameBoard[1]).toBe('');
        });
    });

    describe('Edge Cases', () => {
        test('should handle making moves on all cells to fill the board', () => {
            // Use a sequence that fills the board (results in a draw)
            // X O X
            // O O X  
            // X X O
            const moves = [0, 1, 2, 3, 5, 4, 6, 8, 7];
            
            moves.forEach((cell, index) => {
                const result = game.makeMove(cell);
                expect(result.success).toBe(true);
                
                if (index < moves.length - 1 && result.gameState.status === 'ongoing') {
                    game.switchPlayer();
                }
            });
            
            // All cells should be filled
            expect(game.getGameState().gameBoard.every(cell => cell !== '')).toBe(true);
            expect(game.getGameState().gameActive).toBe(false);
        });

        test('should not allow moves after game ends by win', () => {
            // X wins
            game.makeMove(0);
            game.switchPlayer();
            game.makeMove(3);
            game.switchPlayer();
            game.makeMove(1);
            game.switchPlayer();
            game.makeMove(4);
            game.switchPlayer();
            game.makeMove(2); // Win
            
            // Try to make another move
            const result = game.makeMove(5);
            expect(result.success).toBe(false);
        });

        test('should track winning combination correctly for all win types', () => {
            const testCases = [
                { moves: [[0, 1, 2], [3, 4, 5]], expected: [0, 1, 2], description: 'top row' },
                { moves: [[3, 4, 5], [0, 1]], expected: [3, 4, 5], description: 'middle row' },
                { moves: [[6, 7, 8], [0, 1]], expected: [6, 7, 8], description: 'bottom row' },
                { moves: [[0, 3, 6], [1, 4]], expected: [0, 3, 6], description: 'left column' },
                { moves: [[1, 4, 7], [0, 2]], expected: [1, 4, 7], description: 'middle column' },
                { moves: [[2, 5, 8], [0, 1]], expected: [2, 5, 8], description: 'right column' },
                { moves: [[0, 4, 8], [1, 2]], expected: [0, 4, 8], description: 'main diagonal' },
                { moves: [[2, 4, 6], [0, 1]], expected: [2, 4, 6], description: 'anti-diagonal' }
            ];
            
            testCases.forEach(({ moves, expected, description }) => {
                const testGame = new TicTacToeGameLogic();
                
                // Play moves alternating with blocking moves
                const [winningMoves, blockingMoves] = moves;
                winningMoves.forEach((cell, index) => {
                    testGame.makeMove(cell);
                    if (index < winningMoves.length - 1) {
                        testGame.switchPlayer();
                        if (blockingMoves[index] !== undefined) {
                            testGame.makeMove(blockingMoves[index]);
                            testGame.switchPlayer();
                        }
                    }
                });
                
                const result = testGame.checkResult();
                expect(result.winningCombination).toEqual(expected);
            });
        });
    });
});
