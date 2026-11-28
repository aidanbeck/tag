import Theatre from './easel/Theatre.js';
import Messenger from './easel/Messenger.js'
import Texture from './easel/Texture.js';
import Velocity from './easel/Velocity.js';
import Keyboard from './easel/Keyboard.js';
import StackModel from './easel/StackModel.js';
import { Rectangle, Circle, Point } from './easel/Shape.js'

// API
//const messenger = new Messenger("http://0.0.0.0:8000", "ws://0.0.0.0:8000");

//messenger.addHandler("playerJoin", (data) => {
//   cars.push(data.id, 0, 0);
//});

// Theatre Setup
const canvasElement = document.getElementById("theatre");
const theatre = new Theatre(canvasElement, 400, 400);
const ctx = theatre.ctx;
theatre.origin = "CENTER";
theatre.makeFullScreen();
theatre.shorterDimensionConsistent = true;
theatre.redraw = render;

// Models
const offroader = new StackModel(
    new Texture('./media/offroader.png', 32, -32/2, -64/1.4), // 32 wide, 64 tall, 1.4 to align towards back wheels
    32 // layers
);

// State
const cars = [];

class Car {
    constructor(id, x, y) {
        this.id;
        this.shape = new Circle(x, y, 8);
        this.v = new Velocity(0,0);
        this.angle = 0;
        this.model = offroader
	}
}

const center = 1024/2;
cars.push(new Car(cars.length, center, center));
cars.push(new Car(cars.length, center-50, center-50));


const bg = new Texture('./media/bg.png');

function render(callAnimationFrame = false) {
    
    const player = cars[0].shape;

    const offsetX = player.x;
    const offsetY = player.y;

    ctx.clearRect(-theatre.canvas.width/2, -theatre.canvas.height/2, theatre.canvas.width, theatre.canvas.height);
    bg.draw(Math.floor(-offsetX), Math.floor(-offsetY), 0, ctx);

    // draw cars
    for (const car of cars) {

        let x = car.shape.x - offsetX;
        let y = car.shape.y - offsetY;
        const angle = 180-car.angle;

        car.model.draw(x, y, angle, ctx);
    }

    callAnimationFrame && requestAnimationFrame(render);
}

function physics() {

    for (const car of cars) {

        car.v.moveObject(car.shape);
        car.v.applyFriction(0.9);
    }
}

function giveGas(car, reverse = false) {
    const gasForce = new Velocity(0, 1);
    gasForce.rotate(car.angle);
    reverse && gasForce.invert();
    car.v.addVelocity(gasForce);
}

function controller() {
    const car = cars[0];

    if (controls.left) {
        car.angle += car.v.getMagnitude()/2;
    }

    if (controls.right) {
        car.angle -= car.v.getMagnitude()/2;
    }

    controls.up && giveGas(car);
    controls.down && giveGas(car, true);
}


const controls = {
    left: false,
    right: false,
    up: false,
    down: false
}

const keyboard = new Keyboard();
keyboard.bindValue('ArrowLeft', v => controls.left = v);
keyboard.bindValue('ArrowRight', v => controls.right = v);
keyboard.bindValue('ArrowUp', v => controls.up = v);
keyboard.bindValue('ArrowDown', v => controls.down = v);

setInterval(() => {
    controller();
    physics();

    giveGas(cars[1]);
    cars[1].angle += cars[1].v.getMagnitude()/2;

//  messenger.sendMessage({
//      type: "move",
//      v: cars[0].v,
//      shape: cars[0].shape
//  })
}, 20);

render(true);

globalThis.CARS = cars;
