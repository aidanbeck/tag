import Theatre from '../easel/Theatre.js';
import Texture from '../easel/Texture.js';
import { Rectangle, Circle, Point, Triangle } from '../easel/Shape.js';

// Assets
const bg = new Texture('./media/bg.png');
const fg = new Texture('./media/fg.png');

// Theatre Setup
const canvasElement = document.getElementById("theatre");
const theatre = new Theatre(canvasElement, 400, 400);
const ctx = theatre.ctx;
theatre.origin = "CENTER";
theatre.makeFullScreen();
theatre.shorterDimensionConsistent = true;
theatre.redraw = () => {};

const GRAPHICS = true;

export default function render(tagManager) {
    setupFrame();

    GRAPHICS && drawBackground(tagManager.camera);
    drawCars(tagManager.cars, tagManager.camera, tagManager.controls.drawShapes);
    GRAPHICS && drawForeground(tagManager.camera);
    tagManager.controls.drawShapes || !GRAPHICS && drawDebugShapes(tagManager.shapes, tagManager.camera);
    drawUI(tagManager.chat);
}

function setupFrame() {
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(-theatre.canvas.width/2, -theatre.canvas.height/2, theatre.canvas.width, theatre.canvas.height);
}

function drawBackground(camera) {

    bg.draw(Math.floor(-camera.x), Math.floor(-camera.y), 0, ctx);

    // Out of bounds written game settings
    // ctx.fillStyle = "black";
    // ctx.fillText("Gamemode Tag", 2400 - camera.x, -250 - camera.y);
    // ctx.fillText("Gamemode CTF", 2600 - camera.x, -250 - camera.y);
    // ctx.fillText("Gamemode Zombie", 2800 - camera.x, -250 - camera.y);
    // ctx.fillText("Tag Self", 3000 - camera.x, -250 - camera.y);
    // ctx.fillText("Untag self", 3200 - camera.x, -250 - camera.y);
    // ctx.fillText("Tag Random", 3400 - camera.x, -250 - camera.y);
    // ctx.fillText("Untag All", 3600 - camera.x, -250 - camera.y);
}

function drawCars(cars, camera, drawShapes) {
    for (const car of cars) {
        car.active && drawCar(car, camera, drawShapes);
    }
}

function drawCar(car, camera, drawShapes) {

    const x = car.shape.x - camera.x;
    const y = car.shape.y - camera.y;
    const r = car.shape.r;
    const angle = 180 - car.angle;

    GRAPHICS && car.model.draw(x, y, angle, ctx);
    
    // username
    ctx.fillStyle = "rgba(255,255,255,0.8)";
    ctx.font = "bold 8pt Arial";
    ctx.fillText(car.username, x - ctx.measureText(car.username).width / 2, y - 40);

    if (!drawShapes) { return; }

    // car hitbox
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 2 * Math.PI);
    ctx.stroke();

    // velocity indicator
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + car.v.x, y + car.v.y);
    ctx.stroke();
}

function drawForeground(camera) {
    fg.draw(Math.floor(-camera.x), Math.floor(-camera.y), 0, ctx);
}

function drawDebugShapes(shapes, camera) {

    ctx.fillStyle = `rgba(255, 50, 50, 0.4)`;

    for (const shape of shapes) {

        const x = shape.x - camera.x;
        const y = shape.y - camera.y;
        ctx.beginPath();

        if (shape instanceof Circle) {
            ctx.moveTo(x, y);
            ctx.arc(x, y, shape.r, 0, Math.PI * 2);
            ctx.fill();
        }
        if (shape instanceof Rectangle) {
            ctx.fillRect(x, y, shape.w, shape.h);
        }
        if (shape instanceof Triangle) {
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + shape.w, y);
            ctx.lineTo(x + shape.w, y + shape.h);
            ctx.lineTo(x, y);
            ctx.fill();
        }
        ctx.closePath();
    }
}

function drawUI(chat) {

    chat.draw(ctx, -theatre.canvas.width/2 + 10, -theatre.canvas.height/2 + 15);

    // Mobile UI Buttons
    ctx.fillStyle = `rgba(50, 50, 255, 0.4)`;
    //theatre.canvas.height > theatre.canvas.width && buttons.render(ctx);    
}

export { theatre }
