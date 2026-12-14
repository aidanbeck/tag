import TagManager from './TagManager.js';
import render from './render.js';

const tagManager = new TagManager();

setInterval(() => tagManager.gameLoop(), 20);

function renderLoop() {
    render(tagManager);
    requestAnimationFrame(renderLoop);
}
renderLoop();
