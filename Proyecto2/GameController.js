import {GameModel} from './GameModel.js';
import {GameView} from './GameView.js';

export class GameController {
    constructor(model, view) {
        this.model = model;
        this.view = view;
        this.secondsPassed = 0;
        this.timerInterval = null;

        this.view.bindLevelChange((levelKey) => this.startNewGame(levelKey));
        this.view.bindRestart(() => this.startNewGame(this.model.levelKey));

        this.startNewGame('fácil');
    }

    startNewGame(levelKey) {
        this.stopTimer();
        this.secondsPassed = 0;

        this.model.initGame(levelKey);
        this.view.setSelectedLevel(levelKey);
        this.view.updateTimer(this.secondsPassed);
        this.updateView();
    }

    handleLeftClick(row, col) {
        if (this.model.isGameOver()) return;
        this.model.openCell(row, col);

        if (this.model.hasStarted && !this.timerInterval && !this.model.isGameOver()) {
            this.startTimer();
        }

        if (this.model.isGameOver()) {
            this.stopTimer();
        }

        this.updateView();
    }

    handleRightClick(row, col) {
        if (this.model.isGameOver()) return;

        this.model.toggleFlag(row, col);
        this.updateView();
    }

    startTimer() {
        this.stopTimer();
        this.timerInterval = setInterval(() => {
            if (this.model.isGameOver()) {
                this.stopTimer();
                return;
            }
            this.secondsPassed++;
            this.view.updateTimer(this.secondsPassed);
        }, 1000);
    }

    stopTimer() {
        if (this.timerInterval !== null) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    }

    updateView() {
        this.view.renderBoard(
            this.model,
            (row, col) => this.handleLeftClick(row, col),
            (row, col) => this.handleRightClick(row, col)
        );
        this.view.updateFlagsLeft(this.model.getFlagsLeft());
        this.view.updateResult(this.model.status);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const model = new GameModel();
    const view = new GameView();
    new GameController(model, view);
});
