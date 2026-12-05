
import Texture from '../easel/Texture.js';
import Velocity from '../easel/Velocity.js';
import StackModel from '../easel/StackModel.js';
import { Rectangle, Circle, Point, Triangle } from '../easel/Shape.js'
import { tagCar } from './api.js'

const offroader = new StackModel(
    new Texture('./media/offroader.png', 32, -32/2, -64/1.4), // 32 wide, 64 tall, 1.4 to align towards back wheels
    32 // layers
);

const it_offroader = new StackModel(
    new Texture('./media/it_offroader.png', 32, -32/2, -64/1.4), // 32 wide, 64 tall, 1.4 to align towards back wheels
    32 // layers
);

const tempUsernames = ["Katniss", "Peeta", "Haymitch", "Coriolanus", "Gale", "Effie", "Cinna", "Lucy Gray", "Maysilee", "Tigris", "Lenore", "Plutarch", "Caesar Flickerman", "Cato", "Foxface", "Thresh", "Rue", "Finnick", "Beetee", "Coin", "Reaper", "Panache", "Sejanus", "Greasey Sae"];

class Car {
    constructor(id, x, y) {
        this.id = id;
        this.shape = new Circle(x, y, 20);
        this.v = new Velocity(0,0);
        this.angle = id;
        this.model = offroader
        this.active = false;
        this.username = tempUsernames[id % tempUsernames.length];
        this.maxVelocity = 10;
        this.isIt = false;
	}

    control(controls) {
        if (controls.left) { this.angle += this.v.getMagnitude()/3; }
        if (controls.right) { this.angle -= this.v.getMagnitude()/3;}
        controls.up && this.giveGas();
        controls.down && this.giveGas(true);
    }

    giveGas(reverse = false) {
        const magnitude = this.v.getMagnitude();
        if (magnitude > this.maxVelocity) { return; }

        const gasForce = new Velocity(0, 1);
        gasForce.rotate(this.angle);
        reverse && gasForce.invert();
        this.v.addVelocity(gasForce);
    }

    applyPhysics(shapes, player) {

        if (this.isIt && this.model != it_offroader) {
            this.model = it_offroader;
        } else if (!this.isIt && this.model != offroader) {
            this.model = offroader;
        }

        const lastX = this.shape.x;
        const lastY = this.shape.y;

        this.v.moveObject(this.shape);
        this.v.applyFriction(0.9);

        // Collide with Main Player. Other player's collisions are NOT PREDICTED!
        if (this.shape.overlaps(player.shape) && this != player) {
            this.collideWithPlayer(player);
        }

        // Collide Main Player with Shapes. 
        if (this == player) {
            if (this.shape.y < 0) { tagCar(null, this.id); }
            if (this.shape.y > 4096) { tagCar(this.id, null); }

            this.collideWithShapes(shapes, lastX, lastY);
        }
    }

    collideWithPlayer(player) {
        const collision = new Velocity(0, 5);
        collision.pointTowards(this.shape, player.shape);
        player.v.addVelocity(collision);
        collision.invert();
        this.v.addVelocity(collision);

        if (player.isIt) {
            this.isIt = true;
            player.isIt = false;
            tagCar(player.id, this.id);
        }
    }

    collideWithShapes(shapes, lastX, lastY) {

        let frameVX = this.v.x;
        let frameVY = this.v.y;
        
        for (const shape of shapes) {
            if (!shape.overlaps(this.shape)) { continue; }

            const collidingX = this.shape.x;
            const collidingY = this.shape.y;
            let safeX = lastX;
            let safeY = lastY; 
            
            while (shape.overlaps(this.shape)) {
                this.shape.x = lastX;
                this.shape.y = lastY;
                if (Math.abs(frameVX) < 1) {
                    break;
                }
                frameVX *= 0.8;
                this.shape.x += frameVX;
            }
            
            this.shape.y = collidingY;

            while (shape.overlaps(this.shape)) {
                this.shape.y = lastY;
                if (Math.abs(frameVY) < 1) {
                    break;
                }
                frameVY *= 0.8;
                this.shape.y += frameVY;
            }
        }
    }
}

class Camera {
    constructor() {
        this.x = 0;
        this.y = 0;
        this.relativeX = 0;
        this.relativeY = 0;
        this.vx = 0;
        this.vy = 0;

        this.slowness = 7;
        this.lookAhead = 7;
    }
    
    applyPhysics(player) {
        const horizontalDifference = this.relativeX - (player.v.x * this.lookAhead);
        const verticalDifference = this.relativeY - (player.v.y * this.lookAhead);

        this.relativeX -= horizontalDifference / this.slowness;
        this.relativeY -= verticalDifference / this.slowness;

        this.x = player.shape.x + this.relativeX;
        this.y = player.shape.y + this.relativeY;
    } 
}

export { Car, Camera }
