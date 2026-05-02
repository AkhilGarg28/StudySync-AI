module.exports = (io, socket) => {
  socket.on('notification_subscribe', ({ userId }) => {
    socket.join(`user:${userId}`);
  });

  socket.on('notification_unsubscribe', ({ userId }) => {
    socket.leave(`user:${userId}`);
  });
};
