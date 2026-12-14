import Messenger from '../easel/Messenger.js'

import { Car } from './Car.js';
import { PLAYER, cars, chat } from './index.js';

const messenger = new Messenger("https://tag-h8cwaxarabbfh6au.westus3-01.azurewebsites.net/", "wss://tag-h8cwaxarabbfh6au.westus3-01.azurewebsites.net/");
// const messenger = new Messenger("http://127.0.0.1:8080/", "ws://127.0.0.1:8080/socket");

messenger.addHandler("playerJoin", (data) => {
    PLAYER.id = data.id;
    while (data.id >= cars.length) { cars.push(new Car(cars.length, 1000 + Math.random() * 500, 1000 + Math.random() * 500)); }
    cars[data.id].active = true;
    chat.addMessage(`Welcome to Car Tag, ${cars[data.id].username}!`);
});

messenger.addHandler("position", (data) => {
    if (data.id == PLAYER.id) { return; } // don't update own position
    if (data.id >= cars.length  && cars[PLAYER.id].isIt) {
        tagCar(null, PLAYER.id); // tell new players if you are it.
    }
    while (data.id >= cars.length) { cars.push(new Car(cars.length, 1500, 1500)); }
    cars[data.id].shape.x = data.shape.x;
    cars[data.id].shape.y = data.shape.y;
    cars[data.id].angle = data.angle;
    cars[data.id].v.x = data.v.x;
    cars[data.id].v.y = data.v.y;

    if (!cars[data.id].active) {
        cars[data.id].active = true;
        chat.addMessage(`${cars[data.id].username} joined the ruckus!`);
    }
});

messenger.addHandler("tagCar", (data) => {
    if (data.oldId) { cars[data.oldId].isIt = false; }
    if (data.newId) { cars[data.newId].isIt = true; cars[data.newId].momentTagged = Date.now(); }
    
    data.oldId && data.newId && chat.addMessage(`${cars[data.oldId].username} tagged ${cars[data.newId].username}.`);
    !data.oldId && data.newId && chat.addMessage(`Beware: ${cars[data.newId].username} is it!`);
    data.oldId && !data.newId && chat.addMessage(`${cars[data.oldId].username} is no longer it. Phew!`);
});

function sendPosition(id, car) {
    messenger.sendMessage({
        type: "position",
        id: id,
        v: car.v,
        shape: car.shape,
        angle: car.angle
    });
}

function tagCar(oldId, newId) {
    messenger.sendMessage({
        type: "tagCar",
        oldId: oldId,
        newId: newId
    });
}

export { sendPosition, tagCar }
