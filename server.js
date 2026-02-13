const { createServer } = require('http');
const next = require('next');
const express = require('express');
const { Server } = require('socket.io');

const dev = process.env.NODE_ENV !== 'production';
const portArgIndex = process.argv.indexOf('--port');
const portFromArg = portArgIndex > -1 ? parseInt(process.argv[portArgIndex + 1], 10) : null;
const port = portFromArg || process.env.PORT || 3000;

const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
    const expressApp = express();
    const httpServer = createServer(expressApp);

    const io = new Server(httpServer, {
        cors: {
            origin: `http://localhost:${port}`,
            methods: ["GET", "POST"]
        }
    });

    let users = [];

    const addUser = (username, id) => {
        if (!users.some(user => user.username.toLowerCase() === username.toLowerCase())) {
            const user = { id, username };
            users.push(user);
            return user;
        }
        return null;
    };

    const removeUser = (id) => {
        const index = users.findIndex(user => user.id === id);
        if (index !== -1) {
            return users.splice(index, 1)[0];
        }
    };

    io.on('connection', (socket) => {
        console.log('A user connected:', socket.id);

        socket.on('join', (username) => {
            const user = addUser(username, socket.id);
            if (user) {
                socket.emit('user_joined', user);
                socket.broadcast.emit('notification', {
                    id: Date.now().toString(),
                    text: `${username} has joined the chat.`,
                    timestamp: Date.now(),
                    type: 'notification'
                });
                io.emit('active_users', users);
                console.log(`${username} joined.`);
            } else {
                socket.emit('join_error', 'Username is already taken.');
            }
        });

        socket.on('send_message', (message) => {
            socket.broadcast.emit('new_message', message);
        });

        socket.on('disconnect', () => {
            const user = removeUser(socket.id);
            if (user) {
                io.emit('notification', {
                    id: Date.now().toString(),
                    text: `${user.username} has left the chat.`,
                    timestamp: Date.now(),
                    type: 'notification'
                });
                io.emit('active_users', users);
                console.log(`${user.username} disconnected.`);
            }
        });
    });

    expressApp.all('*', (req, res) => {
        return handle(req, res);
    });

    httpServer.listen(port, (err) => {
        if (err) throw err;
        console.log(`> Ready on http://localhost:${port}`);
    });
});
