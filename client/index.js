import Keyboard from '../easel/Keyboard.js'; //!!!

import TagManager from './TagManager.js';
import render from './render.js';

const tagManager = new TagManager();
setInterval(() => tagManager.gameLoop(), 20);

function renderLoop() {
    render(tagManager);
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
