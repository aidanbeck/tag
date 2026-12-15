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

    setGameMode = (data) => {
        this.switchboard.sendMessageToAll({
            type: "setGameMode",
            gameMode: data.gameMode
        });

        this.gameMode = data.gameMode;
    }
}
