import Switchboard from '../easel/Switchboard.js';

export default class TagServer {

    constructor() {
        
        this.playerCount = 0;
        this.switchboard = new Switchboard();

        this.switchboard.connectionHandler = this.sendPlayerJoin;
        this.switchboard.addHandler("position", this.position);
        this.switchboard.addHandler("tagCar", this.tagCar);
    }

    sendPlayerJoin = (sessionId) => {
        this.switchboard.sendMessage(sessionId, {
            type: "playerJoin",
            id: this.playerCount
        });
        this.playerCount++;
    }

    position = (data) => {
        this.switchboard.sendMessageToAll({
            type: "position",
            id: data.id,
            shape: data.shape,
            angle: data.angle,
            v: data.v
        });
    }

    tagCar = (data) => {
        this.switchboard.sendMessageToAll({
            type: "tagCar",
            oldId: data.oldId,
            newId: data.newId
        });
    }
}
