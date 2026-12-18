import Texture from '../easel/Texture.js';
import { Rectangle, Circle, Point, Triangle } from '../easel/Shape.js';

const GRAPHICS = true;

// Assets
const bg = new Texture('./media/bg.png');
const fg = new Texture('./media/fg.png');

export default function render(tagManager, theatre) {

    const ctx = theatre.ctx;

    setupFrame(theatre, ctx);
    GRAPHICS && drawBackground(tagManager.camera, ctx);
    drawCars(tagManager.cars, tagManager.camera, tagManager.controls.drawShapes, ctx);
    GRAPHICS && drawForeground(tagManager.camera, ctx);
    tagManager.controls.drawShapes && drawDebugShapes(tagManager.shapes, tagManager.camera, ctx);
    drawUI(tagManager.chat, tagManager.mobileUI, theatre, ctx);
}

function setupFrame(theatre, ctx) {
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(-theatre.canvas.width/2, -theatre.canvas.height/2, theatre.canvas.width, theatre.canvas.height);
}

function drawBackground(camera, ctx) {

    bg.draw(Math.floor(-camera.x), Math.floor(-camera.y), 0, ctx);
}

function drawCars(cars, camera, drawShapes, ctx) {
    for (const car of cars) {
        car.active && drawCar(car, camera, drawShapes, ctx);
    }
}

function drawCar(car, camera, drawShapes, ctx) {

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

function drawForeground(camera, ctx) {
    fg.draw(Math.floor(-camera.x), Math.floor(-camera.y), 0, ctx);
}

function drawDebugShapes(shapes, camera, ctx) {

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

function drawUI(chat, mobileUI, theatre, ctx) {

    chat.draw(ctx, -theatre.canvas.width/2 + 10, -theatre.canvas.height/2 + 15);

    // Mobile UI
    const isPortraitMode = theatre.canvas.height * 0.75 > theatre.canvas.width;
    isPortraitMode && mobileUI.render(theatre.ctx);
}
