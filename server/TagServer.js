import Switchboard from '../easel/Switchboard.js';

export default class TagServer {

    constructor() {
        
        this.playerCount = 0;
        this.itIds = [];
        this.gameMode = "tag"; // tag, zombie, ctf

        this.switchboard = new Switchboard();

        this.switchboard.connectionHandler = this.sendConnect;
        this.switchboard.addHandler("updatePosition", this.updatePosition);
        this.switchboard.addHandler("tagCar", this.tagCar);
        this.switchboard.addHandler("setGameMode", this.setGameMode);
        this.switchboard.addHandler("debug", this.debug);
    }

    debug = (data) => {
        this.switchboard.sendMessageToAll(data); // resend debug data to all clients. For testing without redeployment
    }

    sendConnect = (sessionId) => {
        
        const x = Math.random() * 500 + 1000;
        const y = Math.random() * 500 + 1000;

        this.switchboard.sendMessage(sessionId, {
            type: "connect",
            id: this.playerCount,
            x: x,
            y: y,
            itIds: this.itIds,
            gameMode: this.gameMode
        });

        this.switchboard.sendMessageToAll({
            type: "playerJoin",
            id: this.playerCount,
            x: x,
            y: y
        });

        this.playerCount++;
    }

    updatePosition = (data) => {
        this.switchboard.sendMessageToAll({
            type: "updatePosition",
            id: data.id,
            angle: data.angle,
            shape: data.shape,
            v: data.v,
            left: data.left,
            right: data.right,
            up: data.up,
            down: data.down
        });
    }

    tagCar = (data) => {
        this.switchboard.sendMessageToAll({
            type: "tagCar",
            oldId: data.oldId,
            newId: data.newId
        });
    }

    setGameMode = (data) => {
        this.switchboard.sendMessageToAll({
            type: "setGameMode",
            gameMode: data.gameMode
        });

        this.gameMode = data.gameMode;
    }
}
