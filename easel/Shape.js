// this handles overlaps specifically

class Shape {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }

    overlaps(otherShape) {}

    pointsOverlap(pointA, pointB) {
        return pointA.x == pointB.x && pointA.y == pointB.y;
    }

    circlesOverlap(circleA, circleB) {
        const distance = this.distance(circleA, circleB);
        return distance <= circleA.r + circleB.r;
    }

    pointCircleOverlap(point, circle) {
        const distance = this.distance(point, circle);
        return distance <= circle.r;
    }

    rectanglesOverlap(rectangleA, rectangleB) {
        
        let leftRectangle;
        let rightRectangle;
        let topRectangle;
        let bottomRectangle;

        if (rectangleA.x > rectangleB.x) {
            leftRectangle = rectangleB;
            rightRectangle = rectangleA;
        } else {
            leftRectangle = rectangleA;
            rightRectangle = rectangleB;
        }

        if (rectangleA.y > rectangleB.y) {
            topRectangle = rectangleB;
            bottomRectangle = rectangleA;
        } else {
            topRectangle = rectangleA;
            bottomRectangle = rectangleB;
        }

        const horizontalOverlap = leftRectangle.x + leftRectangle.w >= rightRectangle.x;
        const verticalOverlap = topRectangle.y + topRectangle.h >= bottomRectangle.y;

        return horizontalOverlap && verticalOverlap;
    }

    pointRectangleOverlap(point, rectangle) {

        const horizontalOverlap = point.x >= rectangle.x && point.x <= rectangle.x + rectangle.w;
        const verticalOverlap = point.y >= rectangle.y && point.y <= rectangle.y + rectangle.h;

        return horizontalOverlap && verticalOverlap;
    }

    circleRectangleOverlap(circle, rectangle) {
        
        const pointHorizontalOverlap = circle.x >= rectangle.x && circle.x <= rectangle.x + rectangle.w;
        const pointVerticalOverlap = circle.y >= rectangle.y && circle.y <= rectangle.y + rectangle.h;

        // circle center inside rectangle
        if (pointHorizontalOverlap && pointVerticalOverlap) { return true; }

        // circle above/below
        if (pointHorizontalOverlap) {
            if (circle.y < rectangle.y) {
                if (circle.y + circle.r > rectangle.y) {
                    return true;
                }
            }
            if (circle.y > rectangle.y) {
                if (circle.y - circle.r < rectangle.y + rectangle.h) {
                    return true;
                }
            }
        }

        // circle left/right
        if (pointVerticalOverlap) {
            if (circle.x < rectangle.x) {
                if (circle.x + circle.r > rectangle.x) {
                    return true;
                }
            }
            if (circle.x > rectangle.x) {
                if (circle.x - circle.r < rectangle.x + rectangle.w) {
                    return true;
                }
            }
        }

        // corner testing
        if (this.pointCircleOverlap(rectangle, circle)) { return true; } // top left corner
        if (this.pointCircleOverlap({x: rectangle.x + rectangle.w, y: rectangle.y}, circle)) { return true; } // top right corner
        if (this.pointCircleOverlap({x: rectangle.x, y: rectangle.y + rectangle.h}, circle)) { return true; } // bottom left corner
        if (this.pointCircleOverlap({x: rectangle.x + rectangle.w, y: rectangle.y + rectangle.h}, circle)) { return true; } // bottom left corner

        return false;
    }

    pointTriangleOverlap(point, triangle) {

        // I allow triangles to have negative widths and heights to represent rotations.
        // Because of this, the bounding box collision has to be more complicated than a rectangle's, which I normalize to always have positive dimensions.
        // In the future, it might make sense to allow rectangles to have negative dimensions as well.
        
        let horizontalOverlap;
        let verticalOverlap;

        if (triangle.w > 0) {
            horizontalOverlap = point.x >= triangle.x && point.x <= triangle.x + triangle.w;
        } else {
            horizontalOverlap = point.x <= triangle.x && point.x >= triangle.x + triangle.w;
        }
        
        if (triangle.h > 0) {
            verticalOverlap = point.y >= triangle.y && point.y <= triangle.y + triangle.h;
        } else {
            verticalOverlap = point.y <= triangle.y && point.y >= triangle.y + triangle.h;
        }

        // If beyond rectangular bounds, it can't be a collision.
        if (!horizontalOverlap || !verticalOverlap) { return false; }

        const relativePointX = point.x - triangle.x;
        const relativePointY = point.y - triangle.y;
        const slope = triangle.h / triangle.w;

        const hypotenusePointY = slope * relativePointX + 0;

        if (hypotenusePointY >= relativePointY && triangle.h > 0) { return true;}
        if (hypotenusePointY <= relativePointY && triangle.h < 0) { return true;}

        return false;
    }

    circleTriangleOverlap(circle, triangle) {
        // Check if circle even collides with rectangular boundary
        if (!this.circleRectangleOverlap(circle, triangle.getRectangularBoundary())) { return false; }

        const negativeNegative = triangle.w < 0 && triangle.h < 0; //  |_  \
        const positiveNegative = triangle.w > 0 && triangle.h < 0; //  _|  /
        const negativePositive = triangle.w < 0 && triangle.h > 0; //  |‾  /
        const positivePositive = triangle.w > 0 && triangle.h > 0; //  ‾|  \

        const circleAbove = circle.y > triangle.y;
        const circleBelow = circle.y < triangle.y;
        const circleLeft = circle.x < triangle.x + triangle.w;
        const circleRight = circle.x > triangle.x + triangle.w;

        // Collides with flat edges
        if (negativeNegative && (circleAbove || circleLeft)) { return true; }
        if (positiveNegative && (circleAbove || circleRight)) { return true; }
        if (negativePositive && (circleBelow || circleLeft)) { return true; }
        if (positivePositive && (circleBelow || circleRight)) { return true; }

        // Collides with corners
        if (
            this.pointCircleOverlap(triangle, circle) ||
            this.pointCircleOverlap({ x: triangle.x + triangle.w, y: triangle.y}, circle) ||
            this.pointCircleOverlap({ x: triangle.x + triangle.w, y: triangle.y + triangle.h}, circle)
        ) {
            return true;
        }

        //  |\
        // o| \r
        //  |__\x,y
        //    a

        // our hypotenuse will equal the circle's radius
        // get angle of perpendicular slope
        // get A and O from angle and radius
        // circle.x + A, circle.y + O is the point closest to the triangle
        // check that point to determine the collision

        const perpendicularSlope = -triangle.w / triangle.h;
        let angle = Math.atan(perpendicularSlope);
        if (triangle.w < 0) { angle += Math.PI } // invert if width is negative, and therefore the slope is to the left of the circle  |_\  |‾/  
        const a = Math.cos(angle) * circle.r;
        const o = Math.sin(angle) * circle.r;

        const point = { x: circle.x + a, y: circle.y + o};
        const pointCollides = this.pointTriangleOverlap(point, triangle);
        if (!pointCollides) { return false; }


        // return safe location for circle to be

        const slope = triangle.h / triangle.w;

        const hypotenusePointY = slope * (point.x - triangle.x) + 0;

        return {x: point.x - (a*1.2), y: triangle.y + hypotenusePointY - (o*1.5) } // HACK: returns x,y for eligable circle. This can be used to avoid collision jitter.
    }

    distance(pointA, pointB) {
        const distanceX = pointA.x - pointB.x;
        const distanceY = pointA.y - pointB.y;
        return Math.sqrt(distanceX * distanceX + distanceY * distanceY);
    }
}

class Point extends Shape {
    constructor(x, y) {
        super(x, y);
    }
    overlaps(otherShape) {
        if (this == otherShape) { return; }
        if (otherShape instanceof Point) { return this.pointCircleOverlap(this, otherShape); }
        if (otherShape instanceof Circle) { return this.pointCircleOverlap(this, otherShape); }
        if (otherShape instanceof Rectangle) { return this.pointRectangleOverlap(this, otherShape); }
        if (otherShape instanceof Triangle) { return this.pointTriangleOverlap(this, otherShape); }
    }
}

class Circle extends Shape {
    constructor(x, y, r) {
        super(x, y);
        this.r = r;
    }
    overlaps(otherShape) {
        if (this == otherShape) { return; }
        if (otherShape instanceof Point) { return this.pointCircleOverlap(otherShape, this); }
        if (otherShape instanceof Circle) { return this.circlesOverlap(this, otherShape); }
        if (otherShape instanceof Rectangle) { return this.circleRectangleOverlap(this, otherShape); }
        if (otherShape instanceof Circle) { return this.circleTriangleOverlap(this, otherShape); }
    }
}

class Rectangle extends Shape {
    constructor(x, y, w, h) {
        super(x, y);
        this.w = w;
        this.h = h;
    }

    // prevent dimensions from being negative by moving x,y to the top left corner.
    normalizeDimensions() {
        if (this.w < 0) {
            this.x += this.w;
            this.w = -this.w;
        }
        if (this.h < 0) {
            this.y += this.h;
            this.h = -this.h;
        }
    }

    overlaps(otherShape) {
        if (this == otherShape) { return; }
        if (otherShape instanceof Point) { return this.pointRectangleOverlap(otherShape, this); }
        if (otherShape instanceof Circle) { return this.circleRectangleOverlap(otherShape, this); }
        if (otherShape instanceof Rectangle) { return this.rectanglesOverlap(this, otherShape); }
        // TODO triangle support
    }
}

class Triangle extends Shape {
    constructor(x, y, w, h) {
        super(x, y);
        this.w = w;
        this.h = h;
    }

    getRectangularBoundary() {

        let x = this.x;
        let y = this.y;
        let w = this.w;
        let h = this.h;

        if (this.w < 0) {
            x += this.w;
            w = -this.w;
        }
        if (this.h < 0) {
            y += this.h;
            h = -this.h;
        }
        return { x, y, w, h}
    }


    overlaps(otherShape) {
        if (this == otherShape) { return; }
        if (otherShape instanceof Point) { return this.pointTriangleOverlap(otherShape, this); }
        if (otherShape instanceof Circle) { return this.circleTriangleOverlap(otherShape, this); }
        // TODO Rectangle Support
        // TODO Triangle Support
    }

}

export { Point, Circle, Rectangle, Triangle };