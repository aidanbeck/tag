export default class Messenger {
	constructor(httpURL, socketURL) {
		
		this.httpURL = httpURL;
        this.socketURL = socketURL;
		this.connectSocket(socketURL);

		this.connectionHandler = (e) =>    {console.log(e)};
		this.errorHandler = (e) => 		   {console.log(e)};
		this.disconnectionHandler = (e) => {
            console.log(e);
            setTimeout(this.reconnect.bind(this), 2000);
        };

		this.messageHandlers = {};

		this.sessionId = "";
		this.addHandler("sessionId", (data) => { // Default sessionId Handler, always the first socket recieved from server.
			this.sessionId = data.sessionId; // Save sessionId
			this.connectionHandler(); // Trigger Connection Handler
		});
	}
    
    connectSocket(url) {
        this.socket = new WebSocket(url);
		this.socket.addEventListener("error",   (e) => {this.errorHandler(e)});
		this.socket.addEventListener("close",   (e) => {this.disconnectionHandler(e)});
		this.socket.addEventListener("message", (e) => {this.recieveMessage(e)});
    }

    reconnect() {
        console.log("Reconnecting...");
        this.connectSocket(this.socketURL);
    }

	async fetch(method, body) {
		const response = await fetch(this.serverURL, {
			method: method,
			body: JSON.stringify(body)
		});
		
		return await response.json();
	}

	sendMessage(data) {
		data.sessionId = this.sessionId;
		const message = JSON.stringify(data);
		this.socket.send(message);
	}

	recieveMessage(event) {
		const data = JSON.parse(event.data);
		const type = data.type;
		this.messageHandlers[type](data);
	}

	addHandler(type, logic) {
		this.messageHandlers[type] = logic;
	}
}
