import { Deck, Card } from '../easel/Card.js';
import { Point, Rectangle } from '../easel/Shape.js';

export default class MobileUI extends Deck {
    constructor(theatre) {
        super(null);
        this.renderBorders = true; // Temporary
        
        this.theatre = theatre;
        this.touchPoints = [];

        this.leftButton = new Card();
        this.rightButton = new Card();
        this.downButton = new Card();
        this.upButton = new Card();
        
        this.cards = [this.leftButton, this.rightButton, this.upButton, this.downButton];
        this.setButtonDimensions(theatre);

        theatre.addEventListener("touchstart", (e) => { this.updateTouchPoints(e); });
        theatre.addEventListener("touchend", (e) => { this.updateTouchPoints(e); });
        theatre.addEventListener("touchmove", (e) => { this.updateTouchPoints(e); });
    }

    setButtonDimensions(theatre) {

        // Responsive values 
        const leftX = -theatre.preferredWidth / 2;
        const bottomY = theatre.canvas.height / 2;
        const gap = 15;
        const size = Math.floor((theatre.preferredWidth - (gap * 5)) / 4); // 5 gaps, 4 buttons

        // Shared values
        for (const button of this.cards) {
            button.w = size;
            button.h = size;
            button.y = bottomY - size - gap;
        }

        // Calculate X coordinates
        this.leftButton.x = leftX + gap;
        this.rightButton.x = this.leftButton.x + size + gap;
        this.downButton.x = this.rightButton.x + size + gap;
        this.upButton.x = this.downButton.x + size + gap;
    }

    updateTouchPoints(e) {
        e.preventDefault();
        this.touchPoints = [];
        for (const touch of e.touches) {
            const {x, y} = this.theatre.getEventCoordinates(touch);
            const touchPoint = new Point(x, y);
            this.touchPoints.push(touchPoint);
        }
    }

    getControls() {

        const controls = { 
            left: false,
            right: false,
            up: false,
            down: false,
            drawShapes: false,
            shift: false
        }

        for (const point of this.touchPoints) {

            if (this.leftButton.overlaps(point)) { controls.left = true; }
            if (this.rightButton.overlaps(point)) { controls.right = true; }
            if (this.upButton.overlaps(point)) { controls.up = true; }
            if (this.downButton.overlaps(point)) { controls.down = true; }
        }

        return controls;
    }
}
