import { WebSocketServer } from 'ws';
import TagServer from './TagServer.js';

const port = process.env.PORT || 8080;
const wss = new WebSocketServer({ port });
const tagServer = new TagServer("Node Server");
wss.on("connection", (socket) => tagServer.switchboard.addSocket(socket) );