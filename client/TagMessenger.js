import Messenger from '../easel/Messenger.js'
import { Car } from './Car.js';

export default class TagMessenger extends Messenger {
    constructor(http, ws, tagManager) {

        super(http, ws);
        this.tagManager = tagManager;

        this.addHandler("connect", this.connect);
        this.addHandler("playerJoin", this.playerJoin);
        this.addHandler("updatePosition", this.updatePosition);
        this.addHandler("tagCar", this.tagCar);
        this.addHandler("setGameMode", this.setGameMode);
    }
    
    connect = (data) => {
        // TODO Server send all active ids
        this.tagManager.addCar(data.id, data.x, data.y);
        this.tagManager.playerId = data.id;
        this.tagManager.playerCar = this.tagManager.cars[data.id];
        this.tagManager.chat.addMessage(`Welcome to Car Tag, ${this.tagManager.cars[data.id].username}!`);
        this.tagManager.gameMode = data.gameMode;
    }

    playerJoin = (data) => {
        if (this.tagManager.playerId == data.id || !this.tagManager.playerId) { return; } // do not add self
        this.tagManager.addCar(data.id, data.x, data.y);
        this.tagManager.chat.addMessage(`${this.tagManager.cars[data.id].username} joined the ruckus!`);
    }

    playerLeave = (data) => { // TODO Server track id associated to socket, track socket close, and send associated id with playerLeave
        this.tagManager.cars[data.id].active = false;
        this.tagManager.chat.addMessage(`${this.tagManager.cars[data.id].username} had something better to do.`);
    }

    updatePosition = (data) => {
        if (data.id == this.tagManager.playerId) { return; } // do not update own position 
        this.tagManager.cars[data.id].updatePosition(data.shape.x, data.shape.y, data.angle, data.v.x, data.v.y);
        this.tagManager.cars[data.id].active = true;
    }

    tagCar = (data) => {
        const oldCar = data.oldId ? this.tagManager.cars[data.oldId] : null;
        const newCar = data.newId ? this.tagManager.cars[data.newId] : null;
        const zombieMode = this.tagManager.gameMode == "zombie";

        if (oldCar && newCar) {
            !zombieMode && oldCar.unTag(); // This is bad practice. zombie mode logic should be held in Car or TagManager. I can send a "forced" paremeter for round resetting if needed.
            newCar.tag();
            this.tagManager.chat.addMessage(`${oldCar.username} tagged ${newCar.username}.`);
        }

        else if (oldCar) {
            oldCar.unTag();
            this.tagManager.chat.addMessage(`${oldCar.username} is no longer it. Phew!`);
        }

        else if (newCar) {
            newCar.tag();
            this.tagManager.chat.addMessage(`Beware: ${newCar.username} is it!`);
        }
    }

    setGameMode = (data) => {
        this.tagManager.gameMode = data.gameMode;
        this.tagManager.chat.addMessage(`Gamemode set to "${data.gameMode}".`);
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

    sendSetGameMode(gameMode) {
        this.sendMessage({
            type: "setGameMode",
            gameMode: gameMode
        });
    }
}
