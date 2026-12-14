import { Rectangle, Triangle } from '../easel/Shape.js';
import { Car, Camera } from './Car.js';
import Chat from './Chat.js';

import render from './render.js';
import { sendPosition } from './api.js';
import { controls } from './ui.js';

import map from './shapeMap.js';
import { loadShapeMap } from './layout.js';


// State
const cars = [new Car(0, 0, 1500)];
const shapes = [];
const PLAYER = {
    id: null,
    camera: new Camera(),
    car: null
}
const chat = new Chat();

// Game Loop
setInterval(() => {
    const start = performance.now(); 
    if (!PLAYER.id) { return; }
    PLAYER.car = cars[PLAYER.id];

    PLAYER.car.control(controls)
    for (const car of cars) {
        if (!car.active) { continue; }
        car.applyPhysics(shapes, PLAYER.car);
    }
    PLAYER.camera.applyPhysics(PLAYER.car);
    
    sendPosition(PLAYER.id, PLAYER.car);
    if (performance.now() - start > 2) { chat.addMessage(`Slow physics frame: ${performance.now() - start} milliseconds.`); } // For testing slow performance physics issues
}, 20);

function renderLoop() {
    render(cars, shapes, PLAYER.camera, chat, controls.drawShapes);
    requestAnimationFrame(renderLoop);
}
renderLoop();
loadShapeMap(map);

export { PLAYER, cars, shapes, chat }
