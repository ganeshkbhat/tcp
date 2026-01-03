const net = require('net');

/**
 * Starts a TCP client that connects to a specified server with lifecycle callbacks.
 * @param {string} host - The server hostname or IP address.
 * @param {number} port - The server port number.
 * @param {Object} callbacks - Lifecycle hooks for client and connection events.
 */
function startTcpClient(host, port, callbacks) {
    const client = new net.Socket();

    client.connect(port, host, () => {
        // Triggered when the connection is successfully established
        if (callbacks.onConnected) {
            callbacks.onConnected(client);
        }
    });

    client.on('data', (data) => {
        // Triggered when data is received from the server
        if (callbacks.onDataReceived) {
            callbacks.onDataReceived(client, data);
        }
    });

    client.on('close', (hadError) => {
        // Triggered when the connection is fully closed
        if (callbacks.onConnectionClosed) {
            callbacks.onConnectionClosed(hadError);
        }
    });

    client.on('error', (err) => {
        // Triggered when an error occurs (e.g., connection refused)
        if (callbacks.onClientError) {
            callbacks.onClientError(err);
        }
    });

    client.on('timeout', () => {
        // Triggered if the socket times out from inactivity
        if (callbacks.onTimeout) {
            callbacks.onTimeout(client);
        }
    });

    return client;
}


/**
 * Starts a TCP server with user-defined configuration and callbacks.
 * * @param {string} host - The hostname or IP address to bind to.
 * @param {number} port - The port number to listen on.
 * @param {Object} callbacks - Lifecycle hooks for server and socket events.
 */
function startTcpServer(host, port, callbacks) {
    const server = net.createServer((socket) => {
        // Triggered when a new client connects
        if (callbacks.onClientConnected) {
            callbacks.onClientConnected(socket);
        }

        socket.on('data', (data) => {
            // Triggered when data is received from a client
            if (callbacks.onDataReceived) {
                callbacks.onDataReceived(socket, data);
            }
        });

        socket.on('end', () => {
            // Triggered when a client disconnects
            if (callbacks.onClientDisconnected) {
                callbacks.onClientDisconnected(socket);
            }
        });

        socket.on('error', (err) => {
            // Triggered on socket-specific errors
            if (callbacks.onSocketError) {
                callbacks.onSocketError(socket, err);
            }
        });
    });

    server.on('error', (err) => {
        // Triggered on server-wide errors (e.g., port in use)
        if (callbacks.onServerError) {
            callbacks.onServerError(err);
        } else {
            console.error('Server Error:', err);
        }
    });

    server.listen(port, host, () => {
        // Triggered when the server starts listening
        if (callbacks.onServerStarted) {
            callbacks.onServerStarted(host, port);
        }
    });
}


module.exports = { startTcpServer, startTcpClient }

