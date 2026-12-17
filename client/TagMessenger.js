import Messenger from '../easel/Messenger.js'

export default class TagMessenger extends Messenger {
    constructor(http, ws, manager) {

        super(http, ws);
        this.manager = manager;

        this.addHandler("connect", this.receiveConnect);
        this.addHandler("playerJoin", this.receivePlayerJoin);
        this.addHandler("updatePosition", this.receiveUpdatePosition);
        this.addHandler("tagCar", this.receiveTagCar);
        this.addHandler("setGameMode", this.receiveSetGameMode);
    }
    
    receiveConnect = (data) => {
        this.manager.connect(
            data.id,
            data.x,
            data.y,
            data.gameMode
        );
    }

    // TODO Server sends connect, then player sends "sendPlayerJoin", which server sends back.
    // Right now, server just sends connect and join at the same time
    receivePlayerJoin = (data) => {
        this.manager.playerJoin(
            data.id,
            data.x,
            data.y
        );
    }

    receivePlayerLeave = (data) => {}
    // TODO server track id associated to socket, socket closing, and send event on socket closing
    // TODO create manager playerLeave method

    receiveUpdatePosition = (data) => {
        this.manager.updatePosition(
            data.id,
            data.shape.x,
            data.shape.y,
            data.v.x,
            data.v.y,
            data.angle
        );
    }
    sendUpdatePosition(id, shape, v, angle) {
        this.sendMessage({
            type: "updatePosition",
            id: id,
            shape: shape,
            v: v,
            angle: angle
        });
    }

    receiveTagCar = (data) => {
        this.manager.tagCar(
            data.oldId,
            data.newId,
            true
        );
    }
    sendTagCar(oldId, newId) {
        this.sendMessage({
            type: "tagCar",
            oldId: oldId,
            newId: newId
        });
    }


    receiveSetGameMode = (data) => {
        this.manager.setGameMode(data.gameMode);
    }
    sendSetGameMode(gameMode) {
        this.sendMessage({
            type: "setGameMode",
            gameMode: gameMode
        });
    }
}
