import Messenger from '../easel/Messenger.js'

// const messenger = new Messenger("http://127.0.0.1:8080", "ws://127.0.0.1:8080");
const messenger = new Messenger("https://tag-h8cwaxarabbfh6au.westus3-01.azurewebsites.net/", "wss://tag-h8cwaxarabbfh6au.westus3-01.azurewebsites.net/");
let id = -1;
messenger.addHandler("playerJoin", (data) => {
    id = data.id;
    while (data.id >= cars.length) { cars.push(new Car(cars.length, 1500 + Math.random() * 500, 1500 + Math.random() * 500)); }
    cars[id].active = true;
});

messenger.addHandler("position", (data) => {
    if (data.id == id) { return; } // don't update own position
    while (data.id >= cars.length) { cars.push(new Car(cars.length, 1500, 1500)); }
    cars[data.id].shape.x = data.shape.x;
    cars[data.id].shape.y = data.shape.y;
    cars[data.id].angle = data.angle;
    cars[data.id].v.x = data.v.x;
    cars[data.id].v.y = data.v.y;

    cars[data.id].active = true;
});