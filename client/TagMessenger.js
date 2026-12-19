import Messenger from '../easel/Messenger.js'

export default class TagMessenger extends Messenger {
    constructor(http, ws, manager) {

        super(http, ws);
        this.manager = manager;
        this.connected = false;

        this.connectionHandler = () => { 
            this.connected = true;
            // zzz: server's "connection" should send id and joining information along with sessionId.
            // Then, this should replace the "connect" protocol
            console.log("Websocket connection established!");
        }
        
        this.disconnectionHandler = (e) => {
            this.connected = false;
            console.log(e);
            this.manager.chat.addMessage("Reconnecting...");
            setTimeout(this.reconnect.bind(this), 2000);
        }
        this.errorHandler = (e) => {
            console.log(e);
        }

        this.addHandler("connect", this.receiveConnect)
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
            data.angle,
            data.controls
        );
    }
    sendUpdatePosition(id, shape, v, angle, controls) {
        this.connected &&
        this.sendMessage({
            type: "updatePosition",
            id: id,
            shape: shape,
            v: v,
            angle: angle,
            controls: controls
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
        this.connected &&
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
        this.connected &&
        this.sendMessage({
            type: "setGameMode",
            gameMode: gameMode
        });
    }
}
