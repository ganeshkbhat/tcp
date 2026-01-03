const net = require('net');
const {startTcpServer} = require("../index")



// --- User Configuration and Usage ---

const SERVER_HOST = '127.0.0.1';
const SERVER_PORT = 8080;

const lifecycleCallbacks = {
    onServerStarted: (host, port) => {
        console.log(`TCP Server is running at ${host}:${port}`);
    },
    onClientConnected: (socket) => {
        const remoteAddress = `${socket.remoteAddress}:${socket.remotePort}`;
        console.log(`New connection from: ${remoteAddress}`);
        socket.write('Welcome to the TCP Server!\n');
    },
    onDataReceived: (socket, data) => {
        console.log(`Data from ${socket.remoteAddress}: ${data.toString().trim()}`);
        // Echo the data back to the client
        socket.write(`You sent: ${data}`);
    },
    onClientDisconnected: (socket) => {
        console.log(`Client ${socket.remoteAddress} disconnected.`);
    },
    onSocketError: (socket, err) => {
        console.error(`Socket error from ${socket.remoteAddress}:`, err.message);
    },
    onServerError: (err) => {
        console.error('The server encountered an error:', err.message);
    }
};

// // Initialize the server
let serverTCP = startTcpServer(SERVER_HOST, SERVER_PORT, lifecycleCallbacks);