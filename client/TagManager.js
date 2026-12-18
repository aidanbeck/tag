import TagMessenger from './TagMessenger.js';
import { Car, Camera } from './Car.js';
import Chat from './Chat.js';
import getShapeMap from './shapeMap.js';

export default class TagManager {
    constructor(mobileUI) {
        this.mobileUI = mobileUI; // eventually will also intake a keyboard controls module

        this.cars = [],
        this.shapes = getShapeMap();
        this.chat = new Chat();
        this.camera = new Camera();

        this.messenger = new TagMessenger(
            //"http://127.0.0.1:8080/", "ws://127.0.0.1:8080/socket",
            "https://tag-h8cwaxarabbfh6au.westus3-01.azurewebsites.net/", "wss://tag-h8cwaxarabbfh6au.westus3-01.azurewebsites.net/",
            this // pass manager itself
        );
        this.addCar(0, 1500, 1500);
        this.cars[0].username = "Starting Server...";

        this.gameMode = null;
        this.playerId = 0;
        this.playerCar = this.cars[0];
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

    connect(id, x, y, gameMode) {
        this.cars = []; // reset temporary connecting car;
        // TODO: Server should send all active ids and positions
        this.playerId = id;
        this.gameMode = gameMode;
        this.addCar(id, x, y);
        this.playerCar = this.cars[id];
        this.chat.addMessage(`Welcome to Car Tag, ${this.cars[id].username}!`);
    }

    playerJoin(id, x, y) {
        if (id == this.playerId) { return; } // connect() already handles creating your own car
        this.addCar(id, x, y);
        this.chat.addMessage(`${this.cars[id].username} joined the ruckus!`);
    }

    updatePosition(id, shapeX, shapeY, vX, vY, angle) {
        if (id == this.playerId) { return; } // don't respond to own packets
        
        this.cars[id].updatePosition(
            shapeX,
            shapeY,
            vX,
            vY,
            angle
        );
    }
    
    tagCar(oldId, newId, fromServer = false) {

        const oldCar = oldId ? this.cars[oldId] : null;
        const newCar = newId ? this.cars[newId] : null;
        const isZombieMode = this.gameMode == "zombie";
        
        if (oldCar && newCar) {
            if (newCar.isIt) { return; } // state already matches

            const taggedForHalfSecond = Date.now() - oldCar.momentTagged > 500;
            if (!taggedForHalfSecond) { return; } // wait for tag cooldown 

            !isZombieMode && oldCar.unTag();
            newCar.tag();
            this.chat.addMessage(`${oldCar.username} tagged ${newCar.username}.`);
        }
        else if (oldCar) {
            if (!oldCar.isIt) { return; } // state already matches
            oldCar.unTag();
            this.chat.addMessage(`${oldCar.username} is no longer it.`);
        }
        else if (newCar) {
            if (newCar.isIt) { return; } // state already matches
            newCar.tag();
            this.chat.addMessage(`Beware! ${newCar.username} is it`);
        }

        !fromServer && this.messenger.sendTagCar(oldId, newId);
    }

    setGameMode(gameMode, fromServer = false) {
        if (gameMode == this.gameMode) { return; }
        this.gameMode = gameMode;
        this.chat.addMessage(`Gamemode set to: "${gameMode}".`);

        !fromServer && this.messenger.sendSetGameMode(gameMode);
    }

    gameLoop() {
        const startTime = performance.now();

        const mobileControls = this.mobileUI.getControls();
        this.playerCar.control(
            this.controls.left || mobileControls.left,
            this.controls.right || mobileControls.right,
            this.controls.up || mobileControls.up,
            this.controls.down || mobileControls.down
        );

        for (const car of this.cars) {
            car && car.active && car.applyPhysics(this.shapes, this.playerCar);
        }

        this.camera.applyPhysics(this.playerCar);

        this.messenger.sendUpdatePosition(this.playerId, this.playerCar.shape, this.playerCar.v, this.playerCar.angle);
        
        let tickDuration = performance.now() - startTime;
        tickDuration > 20 && this.chat.addMessage(`If you see this, tell Aidan! tickDuration: ${tickDuration}`);
    }
}
