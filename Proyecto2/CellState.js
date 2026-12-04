export class CellState {
    reveal(cell, game) {}
    toggleFlag(cell, game) {}
    getStatus() {
        return '';
    }
}

export class HiddenState extends CellState {
    reveal(cell, game){
        game.revealCell(cell.row, cell.col);
    }

    toggleFlag(cell, game){
        if(game.flagsUsed < game.totalMines){
            cell.setState(new FlaggedState());
            game.flagsUsed++;
        }
    }
    
    getStatus() {
        return 'hidden';
    }
}

export class FlaggedState extends CellState {
    reveal(cell, game){
    }

    toggleFlag(cell, game){
        cell.setState(new HiddenState());
        game.flagsUsed--;
    }

    getStatus() {
        return 'flagged';
    }
}

export class RevealedState extends CellState {
    reveal(cell, game) {
    }
    toggleFlag(cell, game) {
        // No se puede colocar bandera sobre una casilla ya descubierta
    }

    getStatus() {
        return 'revealed';
    }
}
export class Cell {
    constructor(row, col) {
        this.row = row;
        this.col = col;
        this.isMine = false;
        this.adjacentMines = 0;
        this.state = new HiddenState();
    }

    setState(newState) {
        this.state = newState;
    }

    getStatus() {
        return this.state.getStatus();
    }
    
    reveal(game) {
        this.state.reveal(this, game);
    }
    toggleFlag(game) {
        this.state.toggleFlag(this, game);
    }
}
