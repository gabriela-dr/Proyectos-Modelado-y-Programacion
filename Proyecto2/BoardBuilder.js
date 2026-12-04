import {Cell} from './CellState.js';
export class Board {
    constructor() {
        this.rows = 0;
        this.cols = 0;
        this.mines = 0;
        this.grid = [];
    }
}

export class BoardBuilder {
    constructor() {
        this.reset();
    }
    reset(){
        this.board = new Board();
    }
    
    buildDimensions() {}
    buildCells() {
        this.board.grid = [];
        for (let row = 0; row < this.board.rows; row++) {
            const rowArray = [];
            for (let col = 0; col < this.board.cols; col++) {
                rowArray.push(new Cell(row, col));
            }
            this.board.grid.push(rowArray);
        }
    }

    buildMines(fixedMines = null) {
        if (Array.isArray(fixedMines)){
            this.board.mines = fixedMines.length;
            for(const [row, col] of fixedMines) {
                if (row >= 0 && col >= 0 && row < this.board.rows && col < this.board.cols) {
                    this.board.grid[row][col].isMine = true;
                }
            }
            return;
        }
        
        let minesPlaced = 0;
        while (minesPlaced < this.board.mines) {
            const row = Math.floor(Math.random() * this.board.rows);
            const col = Math.floor(Math.random() * this.board.cols);
            if (!this.board.grid[row][col].isMine) {
                this.board.grid[row][col].isMine = true;
                minesPlaced++;
            }
        }
    }
    

    buildCounts() {
        const directions = [ [-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
        for (let row = 0; row < this.board.rows; row++) {
            for (let col = 0; col < this.board.cols; col++) {
                if(this.board.grid[row][col].isMine) continue;
                let count = 0;
                for (let i = 0; i < directions.length; i++) {
                    const newRow = row + directions[i][0];
                    const newCol = col + directions[i][1];
                    if (newRow >= 0 && newCol >= 0 && newRow < this.board.rows && newCol < this.board.cols) {
                        if (this.board.grid[newRow][newCol].isMine) {
                            count++;
                        }
                    }
                }
                this.board.grid[row][col].adjacentMines = count;
            }
        }
    }

    getBoard() {
        return this.board;
    }
}

export class EasyBoardBuilder extends BoardBuilder {
    buildDimensions() {
        this.board.rows = 9;
        this.board.cols = 9;
        this.board.mines = 10;
    }
}

export class IntermediateBoardBuilder extends BoardBuilder {
    buildDimensions() {
        this.board.rows = 16;
        this.board.cols = 16;
        this.board.mines = 40;
    }
}

export class HardBoardBuilder extends BoardBuilder {
    buildDimensions() {
        this.board.rows = 16;
        this.board.cols = 30;
        this.board.mines = 99;
    }
}

export class BoardDirector {
    constructor(builder) {
        this.builder = builder;
    }
    
    constructBoard(fixedMines = null) {
        this.builder.reset();
        this.builder.buildDimensions();
        this.builder.buildCells();
        this.builder.buildMines(fixedMines);
        this.builder.buildCounts();
    }

    getBoard() {
        return this.builder.getBoard();
    }
}


