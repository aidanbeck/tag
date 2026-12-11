export default class PhysicsBody {
    constructor(shape, velocity, mass) {
        this.shape = shape;
        this.v = velocity;
        this.mass = mass; // todo
    }

    overlaps(otherShapeOrBody) {
        return this.shape.overlaps(otherShapeOrBody);
    }
    
    move(shapes) {
        const lastX = this.shape.x;
        const lastY = this.shape.y;
        let changeX = this.v.x;
        let changeY = this.v.y;

        this.v.moveObject(this.shape);
        
        let collidingShape = null;

        for (const shape of shapes) {
            if (!shape.overlaps(this.shape)) { continue; }

            const collidingX = this.shape.x;
            const collidingY = this.shape.y;
            let safeX = lastX;
            let safeY = lastY;

            // Resolve collision on X axis
            while (shape.overlaps(this.shape)) {

                collidingShape = shape;

                // Reset to original position
                this.shape.x = lastX;
                this.shape.y = lastY;

                if (Math.abs(changeX) < 1) { break; } // If moving less than a pixel, move on.

                changeX *= 0.8; // Set change in X to 80% of previous attempt
                this.shape.x += changeX; // Try with new changeX
            }

            // At this point the shape no longer collides
            // Move the Y back to the colliding Y, making it (likely) collide again
            // If it does collide, we will have to resolve on the Y axis 
            this.shape.y = collidingY;

            // Resolve collision on Y axis
            while (shape.overlaps(this.shape)) {

                collidingShape = shape;
                
                this.shape.y = lastY; // Reset to original Y position 
                
                if (Math.abs(changeY) < 1) { break; } // If moving less than a pixel, move on.

                changeY *= 0.8; // Set change in Y to 80% of previous attempt
                this.shape.y += changeY;
            }
        }

        return collidingShape;
    }
}
