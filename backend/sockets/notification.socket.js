module.exports = (io, socket) => {
  socket.on("notification:send", (notification) => {
    io.to(`user:${notification.recipient}`).emit(
      "notification:new",
      notification
    );
  });
};
