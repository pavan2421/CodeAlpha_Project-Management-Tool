const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');

let io;

function initSocket(server) {
  io = new Server(server, {
    cors: {
      origin: process.env.CORS_ORIGIN || '*',
      methods: ['GET', 'POST'],
    }
  });

  io.use((socket, next) => {
    const token = socket.handshake.auth?.token;
    if (!token) return next();
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'devkey');
      socket.user = decoded;
    } catch (e) {}
    next();
  });

  io.on('connection', (socket) => {
    // client can join project rooms
    socket.on('join:project', (projectId) => {
      socket.join(`project:${projectId}`);
    });
  });
}

function emitToProject(projectId, event, payload) {
  if (!io) return;
  io.to(`project:${projectId}`).emit(event, payload);
}

module.exports = { initSocket, emitToProject };
