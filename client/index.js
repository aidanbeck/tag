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

// Fake networking for testing
// TAG.messenger.connect({ id: 0, x: 1500, y: 1500, gameMode: "zombie"});
// TAG.messenger.playerJoin({ id: 1, x: 1450, y: 1450 });
// TAG.messenger.playerJoin({ id: 2, x: 1550, y: 1550 });
// TAG.messenger.playerLeave({ id: 2 });
// TAG.messenger.updatePosition({ id:1, shape: { x: 1450, y: 1450 }, v: { x: -5, y: 20 } });
// TAG.messenger.tagCar( { oldId: 2, newId: 1 });
// TAG.messenger.setGameMode({ gameMode: "ctf" });
