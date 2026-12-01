import Theatre from './easel/Theatre.js';
import Messenger from './easel/Messenger.js'
import Texture from './easel/Texture.js';
import Velocity from './easel/Velocity.js';
import Keyboard from './easel/Keyboard.js';
import StackModel from './easel/StackModel.js';
import { Deck, Card } from './easel/Card.js';
import { Rectangle, Circle, Point, Triangle } from './easel/Shape.js'

// API
// const messenger = new Messenger("http://127.0.0.1:8080", "ws://127.0.0.1:8080");
const messenger = new Messenger("https://tag-h8cwaxarabbfh6au.westus3-01.azurewebsites.net/", "wss://tag-h8cwaxarabbfh6au.westus3-01.azurewebsites.net/");
let id = -1;
messenger.addHandler("playerJoin", (data) => {
    id = data.id;
    while (data.id >= cars.length) { cars.push(new Car(cars.length, 1500 + Math.random() * 500, 1500 + Math.random() * 500)); }
    cars[id].active = true;
});

messenger.addHandler("position", (data) => {
    if (data.id == id) { return; } // don't update own position
    while (data.id >= cars.length) { cars.push(new Car(cars.length, 1500, 1500)); }
    cars[data.id].shape.x = data.shape.x;
    cars[data.id].shape.y = data.shape.y;
    cars[data.id].angle = data.angle;
    cars[data.id].v.x = data.v.x;
    cars[data.id].v.y = data.v.y;

    cars[data.id].active = true;
});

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
    downButton.y = buttonY + 25;
    upButton.y = buttonY + 25 - 75 - 15;

    render();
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
const downButton = new Card(100 - 15, 0, 100, 75, null,
    (ctx) => { controls.down = !controls.down; }, // on click
    null, // on hover
    (ctx) => { // on render
        ctx.fillStyle = `rgba(255,255,255,0.3)`;
        if (controls.down) { ctx.fillStyle = `rgba(255,255,255,0.6)`; }
        ctx.fillRect(downButton.x, downButton.y, downButton.w, downButton.h);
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

buttons.cards = [leftButton, rightButton, upButton, downButton];

// Pointer Listeners
theatre.addEventListener("pointerdown", (e) => {
    let {x, y} = theatre.getEventCoordinates(event);
    buttons.click(x, y, theatre.ctx);
});
theatre.addEventListener("pointerup", (e) => {
    let {x, y} = theatre.getEventCoordinates(event);
    buttons.click(x, y, theatre.ctx); // should handle upclicks
});
theatre.addEventListener("pointermove", (e) => {
    let {x, y} = theatre.getEventCoordinates(event);
    buttons.hover(x, y, theatre.ctx);
});

// Assets
const bg = new Texture('./media/bg.png');
const offroader = new StackModel(
    new Texture('./media/offroader.png', 32, -32/2, -64/1.4), // 32 wide, 64 tall, 1.4 to align towards back wheels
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

// Controls
const keyboard = new Keyboard();
const controls = {
    left: false,
    right: false,
    up: false,
    down: false,
    drawShapes: false
}
keyboard.bindValue('ArrowLeft', v => controls.left = v);
keyboard.bindValue('ArrowRight', v => controls.right = v);
keyboard.bindValue('ArrowUp', v => controls.up = v);
keyboard.bindValue('ArrowDown', v => controls.down = v);
keyboard.bindLogic('Control', () => { controls.drawShapes = !controls.drawShapes });

function controller() {
    const car = cars[id];

    if (controls.left) {
        car.angle += car.v.getMagnitude()/3;
    }

    if (controls.right) {
        car.angle -= car.v.getMagnitude()/3;
    }

    controls.up && giveGas(car);
    controls.down && giveGas(car, true);
}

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

// Render
function render(callAnimationFrame = false) {
    callAnimationFrame && requestAnimationFrame(render);
    if (id == -1) { return; }
    
    const offsetX = cars[id].shape.x + camera.x;
    const offsetY = cars[id].shape.y + camera.y;

    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(-theatre.canvas.width/2, -theatre.canvas.height/2, theatre.canvas.width, theatre.canvas.height);
    bg.draw(Math.floor(-offsetX), Math.floor(-offsetY), 0, ctx);

    // Shape Outlines (Debug)
    for (const shape of shapes) {
        if (!controls.drawShapes) { continue; }
        ctx.fillStyle = `rgba(255, 50, 50, 0.4)`;

         if (shape instanceof Circle) {
            ctx.arc(shape.x - offsetX, shape.y - offsetY, shape.r, 0, Math.PI * 2);
            ctx.fill();
        }
        if (shape instanceof Rectangle) {
            ctx.fillRect(shape.x - offsetX, shape.y - offsetY, shape.w, shape.h);
        }
        if (shape instanceof Triangle) {
            ctx.beginPath();
            const x = shape.x - offsetX;
            const y = shape.y - offsetY;
            ctx.moveTo(x, y);
            ctx.lineTo(x + shape.w, y);
            ctx.lineTo(x + shape.w, y + shape.h);
            ctx.lineTo(x, y);
            ctx.fill();
        }
    }

    // draw cars
    for (const car of cars) {
        if (!car.active) { continue; }

        let x = car.shape.x - offsetX;
        let y = car.shape.y - offsetY;
        const r = car.shape.r
        const angle = 180 - car.angle;

        car.model.draw(x, y, angle, ctx);
        
        if (controls.drawShapes) {
            ctx.beginPath();
            ctx.arc(x, y, r, 0, 2 * Math.PI);
            ctx.stroke();
        }
    }

    ctx.fillStyle = `rgba(50, 50, 255, 0.4)`;
    theatre.canvas.height > theatre.canvas.width && buttons.render(ctx);    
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