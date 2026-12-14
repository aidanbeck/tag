import Texture from '../easel/Texture.js'
import { Rectangle, Circle, Point, Triangle } from '../easel/Shape.js'
import { theatre, ctx, buttons } from './ui.js';

const bg = new Texture('./media/bg.png');
const fg = new Texture('./media/fg.png');

function render(cars, shapes, camera, chat, drawShapes = false) {    

    ctx.imageSmoothingEnabled = false;

    ctx.clearRect(-theatre.canvas.width/2, -theatre.canvas.height/2, theatre.canvas.width, theatre.canvas.height);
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


    // draw cars
    for (const car of cars) {
        if (!car.active) { continue; }

        let x = car.shape.x - camera.x;
        let y = car.shape.y - camera.y;
        const r = car.shape.r
        const angle = 180 - car.angle;

        car.model.draw(x, y, angle, ctx);
        
        if (drawShapes) {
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
       
        // usernames
        ctx.fillStyle = "rgba(255,255,255,0.8)";
        ctx.font = "bold 8pt Arial";
        ctx.fillText(car.username, x - ctx.measureText(car.username).width / 2, y - 40);
    }

    fg.draw(Math.floor(-camera.x), Math.floor(-camera.y), 0, ctx);

    // Shape Outlines (Debug)
    for (const shape of shapes) {
        if (!drawShapes) { continue; }
        ctx.fillStyle = `rgba(255, 50, 50, 0.4)`;
        ctx.beginPath();
        const x = shape.x - camera.x;
        const y = shape.y - camera.y;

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

    chat.draw(ctx, -theatre.canvas.width/2 + 10, -theatre.canvas.height/2 + 15);
    
    // Mobile UI Buttons
    ctx.fillStyle = `rgba(50, 50, 255, 0.4)`;
    theatre.canvas.height > theatre.canvas.width && buttons.render(ctx);    
}

export default function renderLoop(tagManager) {
    //render(STATE.cars, STATE.shapes, STATE.camera, STATE.chat, STATE.controls.drawShapes);
    requestAnimationFrame(renderLoop);
}
