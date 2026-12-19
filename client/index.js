import Theatre from '../easel/Theatre.js';
import Keyboard from '../easel/Keyboard.js'; //!!!
import TagManager from './TagManager.js';
import MobileUI from './MobileUI.js';
import render from './render.js';

// Theatre Setup
const canvasElement = document.getElementById("theatre");
const theatre = new Theatre(canvasElement, 400, 400);
const ctx = theatre.ctx;
theatre.origin = "CENTER";
theatre.makeFullScreen();
theatre.shorterDimensionConsistent = true;
theatre.redraw = () => {
    mobileUI.setButtonDimensions(theatre);
    render(tagManager, theatre);
};

const mobileUI = new MobileUI(theatre);

const tagManager = new TagManager(mobileUI);

let lastFrameTime = performance.now();
let millisecondsBehind = 0;
function gameLoop() {
    
    const timeSinceLastFrame = performance.now() - lastFrameTime;
    millisecondsBehind += timeSinceLastFrame - 20;

    tagManager.gameLoop();

    if (millisecondsBehind >= 20) {
        millisecondsBehind -= 20;
        tagManager.gameLoop(); // leap tick
        tagManager.chat.addMessage("LEAP TICK");
    }
        
    lastFrameTime = performance.now();
}
setInterval(gameLoop, 20);

function renderLoop() {
    render(tagManager, theatre);
    requestAnimationFrame(renderLoop);
}
renderLoop();

// Keyboard Controls - !!! move to separate module
const keyboard = new Keyboard();
keyboard.bindValue('ArrowLeft', v => tagManager.controls.left = v);
keyboard.bindValue('ArrowRight', v => tagManager.controls.right = v);
keyboard.bindValue('ArrowUp', v => tagManager.controls.up = v);
keyboard.bindValue('ArrowDown', v => tagManager.controls.down = v);
keyboard.bindValue('Shift', v => tagManager.controls.shift = v);
keyboard.bindLogic('Control', () => { tagManager.controls.drawShapes = !tagManager.controls.drawShapes });

globalThis.TAG = tagManager;
