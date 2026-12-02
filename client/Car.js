
import Texture from '../easel/Texture.js';
import Velocity from '../easel/Velocity.js';
import StackModel from '../easel/StackModel.js';
import { Rectangle, Circle, Point, Triangle } from '../easel/Shape.js'

const offroader = new StackModel(
    new Texture('./media/it_offroader.png', 32, -32/2, -64/1.4), // 32 wide, 64 tall, 1.4 to align towards back wheels
    32 // layers
);

const it_offroader = new StackModel(
    new Texture('./media/it_offroader.png', 32, -32/2, -64/1.4), // 32 wide, 64 tall, 1.4 to align towards back wheels
    32 // layers
);

class Car {
    constructor(id, x, y) {
        this.id = id;
        this.shape = new Circle(x, y, 20);
        this.v = new Velocity(0,0);
        this.angle = id;
        this.model = offroader
        this.active = false;

        this.maxVelocity = 10;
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
        const initialX = this.shape.x;
        const initialY = this.shape.y;

        this.v.moveObject(this.shape);
        this.v.applyFriction(0.9);

        // Collide with Main Player. Other player's collisions are NOT PREDICTED!
        if (this.shape.overlaps(player.shape) && this != player) {
            this.collideWithPlayer(player);
        }

        // Collide Main Player with Shapes. 
        if (this == player) {
            this.collideWithShapes(shapes, initialX, initialY);
        }
    }

    collideWithPlayer(player) {
        const collision = new Velocity(0, 5);
        collision.pointTowards(this.shape, player.shape);
        player.v.addVelocity(collision);
        collision.invert();
        this.v.addVelocity(collision);
    }

    collideWithShapes(shapes, initialX, initialY) {
        for (const shape of shapes) {

            const overlap = shape.overlaps(this.shape);
            if (!overlap) { continue }

            // hacky hacky hacky- Shapes.js finds relatively safe place to put circle.
            // Shape does not do this for anything else. maybe it should.
            if (shape instanceof Triangle && overlap !== true) {
                this.shape.x = overlap.x;
                this.shape.y = overlap.y;
                continue;
            }

            const newX = this.shape.x;
            const newY = this.shape.y;

            this.shape.x = initialX;
            this.shape.y = newY;
            if (!shape.overlaps(this.shape)) { continue; }

            this.shape.x = newX;
            this.shape.y = initialY;
            if (!shape.overlaps(this.shape)) { continue; }

            this.shape.y = initialY;
            this.shape.x = initialX;
            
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