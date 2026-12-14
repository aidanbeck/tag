import Theatre from '../easel/Theatre.js';
import Keyboard from '../easel/Keyboard.js';
import { Deck, Card } from '../easel/Card.js';
import { mouseDown, mouseMove, mouseUp } from './layout.js'
import render from './render.js';
import { PLAYER, cars, shapes, chat } from './index.js';

// Theatre Setup
const canvasElement = document.getElementById("theatre");
const theatre = new Theatre(canvasElement, 400, 400);
const ctx = theatre.ctx;
theatre.origin = "CENTER";
theatre.makeFullScreen();
theatre.shorterDimensionConsistent = true;
theatre.redraw = () => {

    // UI Card Y adjustment
    const buttonY = theatre.canvas.height / 2 - 115;
    leftButton.y = buttonY;
    rightButton.y = buttonY;
    upButton.y = buttonY + 25;
    downButton.y = buttonY + 25 - 75 - 15;

    render(cars, shapes, PLAYER.camera, chat, controls.drawShapes);
};

// UI Deck
const buttons = new Deck();
const leftButton = new Card(-200 + 15, 0, 100, 100, null,
    (ctx) => { controls.left = !controls.left; }, // on click
    null, // on hover
    (ctx) => { // on render
        ctx.fillStyle = `rgba(255,255,255,0.3)`;
        if (controls.left) { ctx.fillStyle = `rgba(255,255,255,0.6)`; }
        ctx.fillRect(leftButton.x, leftButton.y, leftButton.w, leftButton.h);
    }
);
const rightButton = new Card(-100 + 30, 0, 100, 100, null,
    (ctx) => { controls.right = !controls.right; }, // on click
    null, // on hover
    (ctx) => { // on render
        ctx.fillStyle = `rgba(255,255,255,0.3)`;
        if (controls.right) { ctx.fillStyle = `rgba(255,255,255,0.6)`; }
        ctx.fillRect(rightButton.x, rightButton.y, rightButton.w, rightButton.h);
    }
);
const upButton = new Card(100 - 15, 0, 100, 75, null,
    (ctx) => { controls.up = !controls.up; }, // on click
    null, // on hover
    (ctx) => { // on render
        ctx.fillStyle = `rgba(255,255,255,0.3)`;
        if (controls.up) { ctx.fillStyle = `rgba(255,255,255,0.6)`; }
        ctx.fillRect(upButton.x, upButton.y, upButton.w, upButton.h);
    }
);
const downButton = new Card(100 - 15, 0, 100, 75, null,
    (ctx) => { controls.down = !controls.down; }, // on click
    null, // on hover
    (ctx) => { // on render
        ctx.fillStyle = `rgba(255,255,255,0.3)`;
        if (controls.down) { ctx.fillStyle = `rgba(255,255,255,0.6)`; }
        ctx.fillRect(downButton.x, downButton.y, downButton.w, downButton.h);
    }
);

buttons.cards = [leftButton, rightButton, upButton, downButton];


// Touch Listeners
// const enableMobileControls = theatre.canvas.height > theatre.canvas.width;
theatre.addEventListener("touchstart", (e) => {
    let {x, y} = theatre.getEventCoordinates(e.changedTouches[0]);
    buttons.click(x, y, theatre.ctx);
});
    theatre.addEventListener("touchend", (e) => {
    let {x, y} = theatre.getEventCoordinates(e.changedTouches[0]);
    buttons.click(x, y, theatre.ctx);
});
    theatre.addEventListener("touchmove", (e) => {
    let {x, y} = theatre.getEventCoordinates(e.changedTouches[0]);
    buttons.hover(x, y, theatre.ctx);
});


// Keyboard Controls
const keyboard = new Keyboard();
const controls = {
    left: false,
    right: false,
    up: false,
    down: false,
    drawShapes: false,
    shift: false
}
keyboard.bindValue('ArrowLeft', v => controls.left = v);
keyboard.bindValue('ArrowRight', v => controls.right = v);
keyboard.bindValue('ArrowUp', v => controls.up = v);
keyboard.bindValue('ArrowDown', v => controls.down = v);
keyboard.bindValue('Shift', v => controls.shift = v);
keyboard.bindLogic('Control', () => { controls.drawShapes = !controls.drawShapes });

// DEBUG LAYOUT CONTROLS
theatre.addEventListener("pointerdown", mouseDown);
theatre.addEventListener("pointermove", mouseMove);
theatre.addEventListener("pointerup", mouseUp);
theatre.addEventListener("contextmenu", (e) => e.preventDefault());

export { theatre, ctx, controls, buttons }
