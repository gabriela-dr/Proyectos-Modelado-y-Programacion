import {
    BoardDirector,
    EasyBoardBuilder,
    IntermediateBoardBuilder,
    HardBoardBuilder
} from './BoardBuilder.js';
import { RevealedState } from './CellState.js';

export class GameModel {
    constructor() {
        this.board = null;
        this.levelKey = 'easy';
        this.totalMines = 0;
        this.flagsUsed = 0;
        this.revealedCount = 0;
        this.status = 'playing'; 
        this.hasStarted = false; 
        this.explodedCell = null; 

        this.directions = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
    }

    initGame(levelKey = 'easy', fixedMines = null) {
        this.levelKey = levelKey;
        const builder = this.getBuilderForLevel(levelKey);
        const director = new BoardDirector(builder);

        director.constructBoard(fixedMines);
        this.board = director.getBoard();

        this.totalMines = this.board.mines;
        this.flagsUsed = 0;
        this.revealedCount = 0;
        this.status = 'playing';
        this.hasStarted = false;
        this.explodedCell = null;
    }

    getBuilderForLevel(levelKey) {
        switch (levelKey) {
            case 'intermediate':
                return new IntermediateBoardBuilder();
            case 'hard':
                return new HardBoardBuilder();
            case 'easy':
            default:
                return new EasyBoardBuilder();
        }
    }

    openCell(row, col) {
        if (this.status !== 'playing') return;
        const cell = this.getCell(row, col);
        if (!cell) return;

        if (!this.hasStarted && cell.getStatus() === 'hidden') {
            this.hasStarted = true;
        }

        cell.reveal(this);
    }

    toggleFlag(row, col) {
        if (this.status !== 'playing') return;
        const cell = this.getCell(row, col);
        if (!cell) return;

        cell.toggleFlag(this);
    }

    revealCell(row, col) {
        const cell = this.getCell(row, col);
        if (!cell || cell.getStatus() !== 'hidden') return;

        if (cell.isMine) {
            this.status = 'lost';
            this.explodedCell = { row, col };
            this.revealAllMines();
            return;
        }

        cell.setState(new RevealedState());
        this.revealedCount++;

        if (cell.adjacentMines === 0) {
            this.expandEmptyNeighbors(row, col);
        }

        this.checkWin();
    }

    expandEmptyNeighbors(row, col) {
        for (const [dRow, dCol] of this.directions) {
            const newRow = row + dRow;
            const newCol = col + dCol;
            const neighbor = this.getCell(newRow, newCol);

            if (neighbor && neighbor.getStatus() === 'hidden' && !neighbor.isMine) {
                this.revealCell(newRow, newCol);
            }
        }
    }

    revealAllMines() {
        for (let r = 0; r < this.board.rows; r++) {
            for (let c = 0; c < this.board.cols; c++) {
                const cell = this.board.grid[r][c];
                if (cell.isMine) {
                    cell.setState(new RevealedState());
                }
            }
        }
    }

    checkWin() {
        const totalSafeCells = (this.board.rows * this.board.cols) - this.totalMines;
        if (this.revealedCount === totalSafeCells) {
            this.status = 'won';
        }
    }

    getCell(row, col) {
        if (
            !this.board ||
            row < 0 || col < 0 ||
            row >= this.board.rows || col >= this.board.cols
        ) {
            return null;
        }
        return this.board.grid[row][col];
    }

    getFlagsLeft() {
        return this.totalMines - this.flagsUsed;
    }

    isGameOver() {
        return this.status === 'won' || this.status === 'lost';
    }
}
