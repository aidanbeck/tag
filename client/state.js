// Models

const offroader = new StackModel(
    new Texture('./media/it_offroader.png', 32, -32/2, -64/1.4), // 32 wide, 64 tall, 1.4 to align towards back wheels
    32 // layers
);

const it_offroader = new StackModel(
    new Texture('./media/it_offroader.png', 32, -32/2, -64/1.4), // 32 wide, 64 tall, 1.4 to align towards back wheels
    32 // layers
);


// Game Objects

class Car {
    constructor(id, x, y) {
        this.id;
        this.shape = new Circle(x, y, 20);
        this.v = new Velocity(0,0);
        this.angle = id;
        this.model = offroader
        this.active = false;

        this.maxVelocity = 10;
	}

    giveGas(reverse = false) {
        const magnitude = this.v.getMagnitude();
        if (magnitude > this.maxVelocity) { return; }

        const gasForce = new Velocity(0, 1);
        gasForce.rotate(this.angle);
        reverse && gasForce.invert();
        this.v.addVelocity(gasForce);
    }

    applyPhysics(playerCar, shapes) {

        if (!this.active) { return; }
        
        const initialX = car.shape.x;
        const initialY = car.shape.y;

        this.v.moveObject(car.shape);
        this.v.applyFriction(0.9);

        // Car - PlayerCar Collisions (Each car only handles it's own direct collisions, at least for now)
        if (this.shape.overlaps(playerCar.shape)) {
            const collision = new Velocity(0, 5);
            collision.pointTowards(this.shape, playerCar.shape);
            playerCar.v.addVelocity(collision);
            collision.invert();
            this.v.addVelocity(collision);
        }

        // Car - World Collisions
        for (const shape of shapes) {
            if (shape.overlaps(this.shape)) {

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
}

const cars = [];
cars.push(new Car(cars.length, 0, 1500));

const shapes = [];
shapes.push(new Rectangle(1500, 1200, 200, 200));
shapes.push(new Triangle(1950, 1700, -825, 1250));

// Physics
function physics() {
    for (const car of cars) {
        car.applyPhisics(cars, shapes);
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