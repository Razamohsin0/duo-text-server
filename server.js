const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// This tells the brain to listen for a connection
io.on('connection', (socket) => {
  console.log('A user connected! ☺');

  // This listens for a message from one person
  socket.on('message', (data) => {
    console.log('Message received:', data);
    // This sends the message to the other person
    socket.broadcast.emit('message', data);
  });

  socket.on('disconnect', () => {
    console.log('User walked away... ☹');
  });
});

// The server is now "waiting" on port 3000
server.listen(3000, () => {
  console.log('Duo-Text Brain is running on http://localhost:3000');
});