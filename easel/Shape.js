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

    trianglesOverlap(triangleA, triangleB) {

        const boundaryA = triangleA.getRectangularBoundary();
        const boundaryB = triangleB.getRectangularBoundary(); 
       
        if (!this.rectanglesOverlap(boundaryA, boundaryB)) { return false; } // boundaries do not collide

        if (this.pointTriangleOverlap(triangleA, triangleB) ||
            this.pointTriangleOverlap({ x: triangleA.x + triangleA.w, y: triangleA.y }, triangleB) ||
            this.pointTriangleOverlap({ x: triangleA.x + triangleA.w, y: triangleA.y + triangleA.h }, triangleB)
        ) { return true; } // Triangle A corner collides with Triangle B 
        
        if (this.pointTriangleOverlap(triangleB, triangleA) ||
            this.pointTriangleOverlap({ x: triangleB.x + triangleB.w, y: triangleB.y }, triangleA) ||
            this.pointTriangleOverlap({ x: triangleB.x + triangleB.w, y: triangleB.y + triangleB.h }, triangleA)
        ) { return true; } // Rectangle collides with a Triangle corner

        const aHorizontalEdgeY = triangleA.y;
        const aVerticalEdgeX = triangleA.x + triangleA.w;
        const bHorizontalEdgeY = triangleB.y;
        const bVerticalEdgeX = triangleB.x + triangleB.w;
        
        // TriangleA crosses TriangleB 
        if (aHorizontalEdgeY >= boundaryB.y && aHorizontalEdgeY <= boundaryB.y + boundaryB.h && boundaryA.x <= boundaryB.x && boundaryA.x + boundaryA.w >= boundaryB.x + boundaryB.w) { return true; }
        if (aVerticalEdgeX >= boundaryB.x && aVerticalEdgeX <= boundaryB.x + boundaryB.w && boundaryA.y <= boundaryB.y && boundaryA.y + boundaryA.h >= boundaryB.y + boundaryB.h) { return true; }
        
        // TriangleB crosses TriangleA
        if (bHorizontalEdgeY >= boundaryA.y && bHorizontalEdgeY <= boundaryA.y + boundaryA.h && boundaryB.x <= boundaryA.x && boundaryB.x + boundaryB.w >= boundaryA.x + boundaryA.w) { return true; }
        if (bVerticalEdgeX >= boundaryA.x && bVerticalEdgeX <= boundaryA.x + boundaryA.w && boundaryB.y <= boundaryA.y && boundaryB.y + boundaryB.h >= boundaryA.y + boundaryA.h) { return true; }
        
        return false;
    }

    pointTriangleOverlap(point, triangle) {

        if (!this.pointRectangleOverlap(point, triangle.getRectangularBoundary())) { return false; } // Point exists beyond rectangle boundary

        const relativePointX = point.x - triangle.x;
        const relativePointY = point.y - triangle.y;
        const slope = triangle.h / triangle.w;

        const hypotenusePointY = slope * relativePointX + 0;

        if (hypotenusePointY >= relativePointY && triangle.h > 0) { return true;}
        if (hypotenusePointY <= relativePointY && triangle.h < 0) { return true;}

        return false;
    }

    circleTriangleOverlap(circle, triangle) {

        const triangleRectangularBoundary = triangle.getRectangularBoundary();
        if (!this.circleRectangleOverlap(circle, triangleRectangularBoundary)) { return false; } // Circle exists beyond rectangle boundary
        if (this.pointTriangleOverlap(circle, triangle)) { return true; } // Circle center exists within rectangle 
        
        if (this.pointCircleOverlap(triangle, circle) ||
            this.pointCircleOverlap({ x: triangle.x + triangle.w, y: triangle.y }, circle) ||
            this.pointCircleOverlap({ x: triangle.x + triangle.w, y: triangle.y + triangle.h }, circle)
        ) { return true; } // Circle collides with a corner

        // Circle collides with a straight edge
        const negativeNegative = triangle.w < 0 && triangle.h < 0; //  |_  \
        const positiveNegative = triangle.w > 0 && triangle.h < 0; //  _|  /
        const negativePositive = triangle.w < 0 && triangle.h > 0; //  |‾  /
        const positivePositive = triangle.w > 0 && triangle.h > 0; //  ‾|  \

        const circleAbove = circle.y > triangle.y;
        const circleBelow = circle.y < triangle.y;
        const circleLeft = circle.x < triangle.x + triangle.w;
        const circleRight = circle.x > triangle.x + triangle.w;

        if (negativeNegative && (circleAbove || circleLeft)) { return true; }
        if (positiveNegative && (circleAbove || circleRight)) { return true; }
        if (negativePositive && (circleBelow || circleLeft)) { return true; }
        if (positivePositive && (circleBelow || circleRight)) { return true; }

        // Circle collides with the hypotenuse
        //  . <- Point on circle closest to hypotenuse
        //  |\
        // o| \h <- Circle radius
        //  |__\.<- Circle x,y
        //   a
        // Angle: from slope perpendicular to Triangle

        let angle = Math.atan(-triangle.w / triangle.h);
        if (triangle.w < 0) { angle += Math.PI } // invert angle if slope is to the left of circle
        const h = circle.r;
        const a = Math.cos(angle) * h;
        const o = Math.sin(angle) * h;
        
        const pointOnCircleClosestToTriangle = { x: circle.x + a, y: circle.y + o};

        const closestPointIntersectsTriangle = this.pointTriangleOverlap(pointOnCircleClosestToTriangle, triangle);
        const closestPointExceedsRectangularBoundary = !this.pointRectangleOverlap(pointOnCircleClosestToTriangle, triangleRectangularBoundary);
        const circleOriginWithinRectangularBoundary = this.pointRectangleOverlap(circle, triangleRectangularBoundary);

        return closestPointIntersectsTriangle || (closestPointExceedsRectangularBoundary && circleOriginWithinRectangularBoundary);
    }

    rectangleTriangleOverlap(rectangle, triangle) {

        const triangleRectangularBoundary = triangle.getRectangularBoundary();
        if (!this.rectanglesOverlap(rectangle, triangleRectangularBoundary)) { return false; } // Rectangle exists beyond rectangle boundary

        if (this.pointRectangleOverlap(triangle, rectangle) ||
            this.pointRectangleOverlap({ x: triangle.x + triangle.w, y: triangle.y }, rectangle) ||
            this.pointRectangleOverlap({ x: triangle.x + triangle.w, y: triangle.y + triangle.h }, rectangle)
        ) { return true; } // Rectangle collides with a Triangle corner

        if (this.pointTriangleOverlap(rectangle, triangle) || // top left
            this.pointTriangleOverlap({ x: rectangle.x + rectangle.w, y: rectangle.y }, triangle) || // top right
            this.pointTriangleOverlap({ x: rectangle.x + rectangle.w, y: rectangle.y + rectangle.h }, triangle) || // bottom right
            this.pointTriangleOverlap({ x: rectangle.x, y: rectangle.y + rectangle.h }, triangle) // bottom left
        ) { return true; } // Triangle collides with Rectangle corner

        // Rectangle entirely crosses rectangle on at least one dimension 
        if (rectangle.y <= triangleRectangularBoundary.y && rectangle.y + rectangle.h >= triangleRectangularBoundary.y + triangleRectangularBoundary.h) { return true; } // crosses vertically
        if (rectangle.x <= triangleRectangularBoundary.x && rectangle.x + rectangle.w >= triangleRectangularBoundary.x + triangleRectangularBoundary.w) { return true; } // crosses horizontally
       
        // Straight edge of triangle exists within boundaries of rectangle sides
        if (triangle.x + triangle.w >= rectangle.x && triangle.x + triangle.w <= rectangle.x + rectangle.w) { return true; } 
        if (triangle.y >= rectangle.y && triangle.y <= rectangle.y + rectangle.h) { return true; }
        
        return false;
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
    draw(ctx, fillShape = true) {
        ctx.beginPath();
        fillShape ? ctx.fillRect(this.x, this.y, 1, 1) : ctx.strokeRect(this.x - 2, this.y - 2, 4, 4);
        ctx.closePath();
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
        if (otherShape instanceof Triangle) { return this.circleTriangleOverlap(this, otherShape); }
    }
    draw(ctx, fillShape = true) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        fillShape ? ctx.fill() : ctx.stroke();
        ctx.closePath();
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
        if (otherShape instanceof Triangle) { return this.rectangleTriangleOverlap(this, otherShape); }
    }

    draw(ctx, fillShape = true) {
        ctx.beginPath();
        fillShape ? ctx.fillRect(this.x, this.y, this.w, this.h) : ctx.strokeRect(this.x, this.y, this.w, this.h);
        ctx.closePath();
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

    flip() { // Flips which side of the hypotenuse is solid
        this.x += this.w;
        this.y += this.h;
        this.w = -this.w;
        this.h = -this.h;
    }

    overlaps(otherShape) {
        if (this == otherShape) { return; }
        if (otherShape instanceof Point) { return this.pointTriangleOverlap(otherShape, this); }
        if (otherShape instanceof Circle) { return this.circleTriangleOverlap(otherShape, this); }
        if (otherShape instanceof Rectangle) { return this.rectangleTriangleOverlap(otherShape, this); }
        if (otherShape instanceof Triangle) { return this.trianglesOverlap(this, otherShape); }
    }

   draw(ctx, fillShape = true) {
       ctx.beginPath();
       ctx.moveTo(this.x, this.y);
       ctx.lineTo(this.x + this.w, this.y);
       ctx.lineTo(this.x + this.w, this.y + this.h);
       ctx.lineTo(this.x, this.y);
       fillShape ? ctx.fill() : ctx.stroke();
       ctx.closePath();
   }
}

export { Point, Circle, Rectangle, Triangle };
