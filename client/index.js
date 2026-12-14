import TagManager from './TagManager.js';
import renderLoop from './render.js';

const tagManager = new TagManager();

setInterval(() => tagManager.gameLoop(), 20);
renderLoop(tagManager);
