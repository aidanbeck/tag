import { Point, Circle, Rectangle, Triangle } from '../easel/Shape.js';
import { theatre } from './render.js';

const controls = TAG.controls; // Jank!

// State
let selectedShape = null;
let tracedShape = null;

function mouseDown(event) {

    if (!controls.drawShapes) { return; }

    let {x, y} = theatre.getEventCoordinates(event);
    x += TAG.camera.x;
    y += TAG.camera.y;
    x = Math.floor(x);
    y = Math.floor(y);

    // Select Shape
    const mousePoint = new Point(Math.floor(x), Math.floor(y));
    for (let shape of TAG.shapes) {
        if (shape.overlaps(mousePoint)) { selectedShape = shape; }
    }

    if (selectedShape) { 
        // shapes.push(selectedShape); // move to top
        mouseMove(event); // move shape to mouse
        return;
    }

    // Create New Shape
    if (event.button === 0) { // left click
        tracedShape = new Rectangle(x, y, 0, 0);
    } else if (event.button === 1) { // middle click
        tracedShape = new Triangle(x, y, 0, 0);
    } else { // right click;
        tracedShape = new Circle(x, y, 0);
    }
    TAG.shapes.push(tracedShape);
}

function mouseMove(event) {
    if (!controls.drawShapes) { return; }


    let {x, y} = theatre.getEventCoordinates(event);
    x += TAG.camera.x;
    y += TAG.camera.y;
    x = Math.floor(x);
    y = Math.floor(y);
    
    selectedShape && moveSelectedShape(x, y);
    tracedShape && moveTracedShape(x, y);
}

function mouseUp() {
    //if (!controls.drawShapes) { return; }


    if (tracedShape instanceof Rectangle) { tracedShape.normalizeDimensions(); }
    // tracedShape && shapes.push(tracedShape);

    tracedShape = null;
    selectedShape = null;
}

function moveSelectedShape(x, y) {

    if (controls.shift) {
        if (selectedShape instanceof Circle) {
            selectedShape.r = selectedShape.distance(selectedShape, {x: x, y: y});
        }

        if (selectedShape instanceof Rectangle || selectedShape instanceof Triangle) {
            selectedShape.w = x - selectedShape.x;
            selectedShape.h = y - selectedShape.y;
        }
        return;
    }

    selectedShape.x = x;
    selectedShape.y = y;

    // Center Rectangle and Triangle Around XY
    if (selectedShape instanceof Rectangle || selectedShape instanceof Triangle) {
        selectedShape.x -= selectedShape.w / 2;
        selectedShape.y -= selectedShape.h / 2;
    }
}

function moveTracedShape(x, y) {
    
    if (tracedShape instanceof Circle) {
        tracedShape.r = Math.floor(tracedShape.distance(tracedShape, {x: x, y: y}));
    }

    if (tracedShape instanceof Rectangle || tracedShape instanceof Triangle) {
        tracedShape.w = x - tracedShape.x;
        tracedShape.h = y - tracedShape.y;
    }
}

function getShapeMap() {
    const shapeMap = []
    for (let shape of TAG.shapes) {
        shape.class = shape.constructor.name;
        shapeMap.push(shape);
    }
    return JSON.stringify(shapeMap);
}

// DEBUG LAYOUT CONTROLS
theatre.addEventListener("pointerdown", mouseDown);
theatre.addEventListener("pointermove", mouseMove);
theatre.addEventListener("pointerup", mouseUp);
theatre.addEventListener("contextmenu", (e) => e.preventDefault());

globalThis.getShapeMap = getShapeMap;
