export class GameView {
    constructor() {
        this.grid = document.querySelector('.grid');
        this.flagsLeftEl = document.querySelector('#flags-left');
        this.levelSelect = document.querySelector('#level-select');
        this.resultGameEl = document.querySelector('#result-game');
        this.timerEl = document.querySelector('#timer');
        this.restartBtn = document.querySelector('#restart-btn');

        this.cellSizes = {
            easy: 40,
            intermediate: 34,
            hard: 30
        };
    }

    renderBoard(model, onLeftClick, onRightClick) {
        const { rows, cols, grid } = model.board;
        const cellSize = this.cellSizes[model.levelKey] || 34;

        this.grid.innerHTML = '';
        this.grid.style.width = `${cols * cellSize}px`;
        this.grid.style.height = `${rows * cellSize}px`;

        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < cols; col++) {
                const cell = grid[row][col];
                const square = document.createElement('div');
                square.classList.add('square');
                square.style.width = `${cellSize}px`;
                square.style.height = `${cellSize}px`;
                square.style.lineHeight = `${cellSize - 2}px`;

                const status = cell.getStatus();

                if (status === 'flagged') {
                    square.classList.add('flag');
                    square.textContent = '🚩';
                } else if (status === 'revealed') {
                    square.classList.add('checked');

                    if (cell.isMine) {
                        square.classList.add('reveal-mine');
                        square.textContent = '💣';
                        if (
                            model.explodedCell &&
                            model.explodedCell.row === row &&
                            model.explodedCell.col === col
                        ) {
                            square.style.backgroundColor = '#e05252';
                        }
                    } else if (cell.adjacentMines > 0) {
                        square.textContent = String(cell.adjacentMines);
                    }
                }

                square.addEventListener('click', () => onLeftClick(row, col));
                square.addEventListener('contextmenu', (e) => {
                    e.preventDefault();
                    onRightClick(row, col);
                });

                this.grid.appendChild(square);
            }
        }
    }

    updateFlagsLeft(flagsLeft) {
        if (this.flagsLeftEl) {
            this.flagsLeftEl.textContent = String(flagsLeft);
        }
    }

    updateTimer(seconds) {
        if (this.timerEl) {
            this.timerEl.textContent = String(seconds);
        }
    }

    updateResult(status) {
        if (!this.resultGameEl) return;

        if (status === 'won') {
            this.resultGameEl.textContent = '¡Ganaste la partida!';
        } else if (status === 'lost') {
            this.resultGameEl.textContent = '¡Perdiste! Tocaste una mina.';
        } else {
            this.resultGameEl.textContent = '';
        }
    }

    setSelectedLevel(levelKey) {
        if (this.levelSelect) {
            this.levelSelect.value = levelKey;
        }
    }

    bindLevelChange(handler) {
        if (this.levelSelect) {
            this.levelSelect.addEventListener('change', (e) => handler(e.target.value));
        }
    }

    bindRestart(handler) {
        if (this.restartBtn) {
            this.restartBtn.addEventListener('click', () => handler());
        }
    }
}
