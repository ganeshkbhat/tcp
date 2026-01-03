const net = require('net');
const {startTcpClient} = require("../index")
// --- User Configuration and Usage ---

const TARGET_HOST = '127.0.0.1';
const TARGET_PORT = 8080;

const clientCallbacks = {
    onConnected: (socket) => {
        console.log(`Connected to server at ${TARGET_HOST}:${TARGET_PORT}`);
        
        // Send an initial message to the server
        const message = "Hello from the TCP Client!";
        socket.write(message);
    },
    onDataReceived: (socket, data) => {
        console.log(`Server says: ${data.toString()}`);
        
        // Example: Close the connection after receiving a response
        // socket.destroy(); 
    },
    onConnectionClosed: (hadError) => {
        console.log(`Connection closed. ${hadError ? 'Occurred due to a transmission error.' : ''}`);
    },
    onClientError: (err) => {
        console.error('Client Error:', err.message);
    },
    onTimeout: (socket) => {
        console.warn('Connection timed out.');
        socket.destroy();
    }
};

// Initialize the client
const clientTCP = startTcpClient(TARGET_HOST, TARGET_PORT, clientCallbacks);
