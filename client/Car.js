import Texture from '../easel/Texture.js';
import Velocity from '../easel/Velocity.js';
import PhysicsBody from '../easel/PhysicsBody.js';
import StackModel from '../easel/StackModel.js';
import { Rectangle, Circle, Point, Triangle } from '../easel/Shape.js'

const offroader = new StackModel('./media/offroader.png', 32, -32/2, -64/1.4); // 32 wide, 64 tall, 1.4 to align towards back wheels
const it_offroader = new StackModel('./media/it_offroader.png', 32, -32/2, -64/1.4); // 32 wide, 64 tall, 1.4 to align towards back wheels

const tempUsernames = ["Katniss", "Peeta", "Haymitch", "Coriolanus", "Gale", "Effie", "Cinna", "Lucy Gray", "Maysilee", "Tigris", "Lenore", "Plutarch", "Caesar Flickerman", "Cato", "Foxface", "Thresh", "Rue", "Finnick", "Beetee", "Coin", "Reaper", "Panache", "Sejanus", "Greasey Sae"];

class Car extends PhysicsBody {
    constructor(id, x, y, manager) {
        
        super(
            new Circle(x, y, 20),
            new Velocity(0,0)
        );
        this.angle = 0;
        this.maxVelocity = 10;
        
        this.id = id;
        this.username = tempUsernames[id % tempUsernames.length];
        this.model = offroader; // should be a string, and render should store the stackModels
        
        this.isIt = false;
        this.momentTagged = null;

        this.manager = manager;        
        this.active = true;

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

        // !!! models should probably be stored in the car as strings or something, and get loaded by the renderer
        // at the very least, this should not be done here, and models should get switched in the tag api
        // OR, a tagCar/untagCar method should be exposed
        if (this.isIt && this.model != it_offroader) {
            this.model = it_offroader;
        } else if (!this.isIt && this.model != offroader) {
            this.model = offroader;
        }

        this.move(shapes);
        this.v.applyFriction(0.9);

        // Collide with Main Player. Other player's collisions are NOT PREDICTED!
        if (this.shape.overlaps(player.shape) && this != player) {
            this.collideWithPlayer(player);
        }

        // Config Zones
        if (this == player) {
            if (this.shape.y < 0 && !this.isIt) { this.manager.tagCar(null, this.id); }
            if (this.shape.y > 4096 && this.isIt) { this.manager.tagCar(this.id, null); }
            if (this.shape.x < 0) { this.manager.setGameMode("zombie"); }
            if (this.shape.x > 4096) { this.manager.setGameMode("tag"); }
        }
    }

    collideWithPlayer(player) {
        const collision = new Velocity(0, 5);
        collision.pointTowards(this.shape, player.shape);
        player.v.addVelocity(collision);
        collision.invert();
        this.v.addVelocity(collision);

        if (player.isIt) {
            const taggedForHalfSecond = Date.now() - player.momentTagged > 500;
            if (!taggedForHalfSecond) { return; } //prevent instant tagbacks;
            this.manager.tagCar(player.id, this.id);
        }
        else if (this.isIt) { // A bit hacky / violates DRY. Allows either car to report tag, increasing consitency. Sometimes leads to chat reporting tag twice
            const taggedForHalfSecond = Date.now() - this.momentTagged > 500;
            if (!taggedForHalfSecond) { return; } //prevent instant tagbacks;
            this.manager.tagCar(this.id, player.id);
        }
    }
    
    updatePosition(x, y, angle, vx, vy) {
        this.shape.x = x;
        this.shape.y = y;
        this.angle = angle;
        this.v.x = vx;
        this.v.y = vy;
    }

    tag() {
        this.momentTagged = Date.now();
        this.isIt = true;
        this.model = it_offroader;
    }

    unTag() {
        this.isIt = false;
        this.model = offroader;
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
