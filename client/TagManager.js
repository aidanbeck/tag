import TagMessenger from './TagMessenger.js';
import { Car, Camera } from './Car.js';
import Chat from './Chat.js';
import getShapeMap from './shapeMap.js';

export default class TagManager {
    constructor() {
        this.messenger = new TagMessenger(
            //"http://127.0.0.1:8080/", "ws://127.0.0.1:8080/socket",
            "https://tag-h8cwaxarabbfh6au.westus3-01.azurewebsites.net/", "wss://tag-h8cwaxarabbfh6au.westus3-01.azurewebsites.net/",
            this // pass manager itself
        );
        this.chat = new Chat();
        this.cars = [],
        this.shapes = getShapeMap();
        this.camera = new Camera();
        this.playerId = null;
        this.playerCar = null;
        this.gameMode = null;
        this.controls = { 
            left: false,
            right: false,
            up: false,
            down: false,
            drawShapes: false,
            shift: false
        }
    }
    
    addCar(id, x, y) {
        const cars = this.cars;

        // Fill in empty slots with inactive cars. This feels like a bad solution
        while (cars.length < id) {
            cars.push(new Car(cars.length, 0, 0, this));
            cars[cars.length - 1].active = false;
        }
        
        cars[id] = new Car(id, x, y, this);
    }

    tagCar(oldId, newId) {
        this.messenger.sendTagCar(oldId, newId);
    }


    gameLoop() {
        if (!this.playerCar) { return; } // do not start until id is assigned by server
        const start = performance.now(); // performance monitoring
        
        this.playerCar.control(
            this.controls.left,
            this.controls.right,
            this.controls.up,
            this.controls.down
        );

        for (const car of this.cars) {
            car && car.active && car.applyPhysics(this.shapes, this.playerCar, this.messenger);
        }

        this.camera.applyPhysics(this.playerCar);

        this.messenger.sendUpdatePosition(this.playerId, this.playerCar.shape, this.playerCar.v, this.playerCar.angle);

        const performanceIsSlow = performance.now() - start > 10;
        performanceIsSlow && this.chat.addMessage(`Slow physics frame: ${performance.now() - start} milliseconds.`);
    }
}
