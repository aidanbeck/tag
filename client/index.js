import { Rectangle, Triangle } from '../easel/Shape.js';
import { Car, Camera } from './Car.js';

import render from './render.js';
import { sendPosition } from './api.js';
import { controls } from './ui.js';

// State
const cars = [new Car(0, 0, 1500)];
const shapes = [
    new Triangle(1950, 1700, -825, 1250),

    // new Rectangle(1500, 1200, 200, 200),
    // new Triangle(1400, 1400, 200, 600),
    // new Triangle(1400+300, 1400, 200, -600),
    // new Triangle(1400+800, 1400, -200, -600)
];
const PLAYER = {
    id: null,
    camera: new Camera(),
    car: null
}

// Game Loop
setInterval(() => {
    
    if (!PLAYER.id) { return; }
    PLAYER.car = cars[PLAYER.id];

    PLAYER.car.control(controls)
    for (const car of cars) {
        if (!car.active) { continue; }
        car.applyPhysics(shapes, PLAYER.car);
    }
    PLAYER.camera.applyPhysics(PLAYER.car);
    
    sendPosition(PLAYER.id, PLAYER.car);
}, 20);

function renderLoop() {
    render(cars, shapes, PLAYER.camera, controls.drawShapes);
    requestAnimationFrame(renderLoop);
}
renderLoop();

export { PLAYER, cars, shapes }