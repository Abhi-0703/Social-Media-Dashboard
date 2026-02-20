module.exports = (io, socket) => {
  socket.user.isOnline = true;
  socket.user.save();

  socket.join(`user:${socket.user._id}`);

  io.emit("presence:online", socket.user._id);

  socket.on("disconnect", async () => {
    socket.user.isOnline = false;
    await socket.user.save();
    io.emit("presence:offline", socket.user._id);
  });
};
