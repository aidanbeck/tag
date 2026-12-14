import Messenger from '../easel/Messenger.js'
import { Car } from './Car.js';

export default class TagMessenger extends Messenger {
    constructor(http, ws, tagManager) {

        super(http, ws);
        this.tagManager = tagManager;

        this.addHandler("connect", this.connect);
        this.addHandler("playerJoin", this.playerJoin);
        this.addHandler("updatePosition", this.updatePositon);
        this.addHandler("tagCar", this.tagCar);
    }

    connect = (data) => {
        // todo: server should store the ids of "it" cars, and send that on connection with id
        // it should also be the one that creates the car position and sends corresponding information

        this.tagManager.cars[data.id] = new Car(data.id, 1000 * Math.random() * 500, 1000 + Math.random() * 500);
        this.tagManager.playerId = data.id;
        this.tagManager.playerCar = this.cars[data.id];
        this.tagManager.chat.addMessage(`Welcome to Car Tag, ${this.cars[data.id].username}!`);
        // should tagManager handle this, and the api just routes it?
    }

    playerJoin = (data) => { // todo send this from the server on player connection
        if (this.tagManager.playerId == data.id) { return; } // do not add self
        this.tagManager.cars[data.id] = new Car(data.id);
        this.tagManager.cars[data.id].updatePosition(data.shape.x, data.shape.y, data.angle, data.v.x, data.v.y);
        this.tagManager.chat.addMessage(`${this.tagManager.cars[data.id].username} joined the ruckus!`);
    }

    playerLeave = (data) => { // todo detect closing socket on server, associate id with socket, send playerLeave
        this.tagManager.cars[data.id].active = false;
        this.tagManager.chat.addMessage(`${this.tagManager.cars[data.id].username} had something better to do.`);
    }

    updatePosition = (data) => {
        if (data.id == this.player.id) { return; } // do not update own position 
        this.cars[data.id].updatePosition(data.shape.x, data.shape.y, data.angle, data.v.x, data.v.y);
    }

    tagCar = (data) => {

        const oldCar = this.cars[data.oldId];
        const newCar = this.cars[data.newId];

        if (oldCar && newCar) {
            oldCar.unTag();
            newCar.tag();
            this.chat.addMessage(`${oldCar.username} tagged ${newCar.username}.`);
        }

        else if (oldCar) {
            oldCar.unTag();
            chat.addMessage(`${oldCar.username} is no longer it. Phew!`);
        }

        else if (newCar) {
            newCar.tag();
            chat.addMessage(`Beware: ${newCar.username} is it!`);
        }
    }
    
    // --------

    sendUpdatePosition(id, shape, v, angle) {
        this.sendMessage({
            type: "updatePosition",
            id: id,
            shape: shape,
            v: v,
            angle: angle
        });
    }

    sendTagCar(oldId, newId) {
        this.sendMessage({
            type: "tagCar",
            oldId: oldId,
            newId: newId
        });
    }
}
