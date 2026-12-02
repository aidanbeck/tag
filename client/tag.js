
import Texture from '../easel/Texture.js';
import Velocity from '../easel/Velocity.js';
import StackModel from '../easel/StackModel.js';

import { Rectangle, Circle, Point, Triangle } from '../easel/Shape.js'



// Assets
const bg = new Texture('./media/bg.png');
const offroader = new StackModel(
    new Texture('./media/it_offroader.png', 32, -32/2, -64/1.4), // 32 wide, 64 tall, 1.4 to align towards back wheels
    32 // layers
);

// State
class Car {
    constructor(id, x, y) {
        this.id;
        this.shape = new Circle(x, y, 20);
        this.v = new Velocity(0,0);
        this.angle = id;
        this.model = offroader
        this.active = false;
	}
}

const cars = [];
cars.push(new Car(cars.length, 0, 1500));

const shapes = [];
// shapes.push(new Rectangle(1500, 1200, 200, 200));
shapes.push(new Triangle(1950, 1700, -825, 1250));

function giveGas(car, reverse = false) {
    const magnitude = car.v.getMagnitude();
    if (magnitude > 10) { return; } // speed limit

    const gasForce = new Velocity(0, 1);
    gasForce.rotate(car.angle);
    reverse && gasForce.invert();
    car.v.addVelocity(gasForce);
}

// Physics
function physics() {
    for (const car of cars) {
        if (!car.active) { continue; }

        const initialX = car.shape.x;
        const initialY = car.shape.y;

        car.v.moveObject(car.shape);
        car.v.applyFriction(0.9);

        // Car - Car Collisions
        if (car.shape.overlaps(cars[id].shape)) {
            const collision = new Velocity(0, 5);
            collision.pointTowards(car.shape, cars[id].shape);
            cars[id].v.addVelocity(collision);
            collision.invert();
            car.v.addVelocity(collision);
        }

        // Car - World Collisions
        for (const shape of shapes) {
            if (shape.overlaps(car.shape)) {

                const newX = car.shape.x;
                const newY = car.shape.y;

                car.shape.x = initialX;
                car.shape.y = newY;
                if (!shape.overlaps(car.shape)) { continue; }

                car.shape.x = newX;
                car.shape.y = initialY;
                if (!shape.overlaps(car.shape)) { continue; }

                car.shape.y = initialY;
                car.shape.x = initialX;
            }
        }

    }
}

const camera = {
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
}
function cameraPhysics() {
    if (id == -1) { return; }

    const slowness = 7;
    const lookAhead = 7;

    const horizontalDifference = camera.x - (cars[id].v.x * lookAhead);
    const verticalDifference = camera.y - (cars[id].v.y * lookAhead);

    camera.x -= horizontalDifference / slowness;
    camera.y -= verticalDifference / slowness;
}

// Game Loop
setInterval(() => {
    if (id == -1) { return; }
    controller();
    physics();
    cameraPhysics();
    messenger.sendMessage({
        type: "position",
        id: id,
        v: cars[id].v,
        shape: cars[id].shape,
        angle: cars[id].angle
    });
}, 20);

render(true);