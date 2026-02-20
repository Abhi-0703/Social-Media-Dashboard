const messageService = require("../services/message.service");

module.exports = (io, socket) => {
  socket.on("chat:join", (conversationId) => {
    socket.join(`conversation:${conversationId}`);
  });

  socket.on("chat:message:send", async (data) => {
    const message = await messageService.saveMessage(
      data.conversationId,
      socket.user._id,
      data.content
    );

    io.to(`conversation:${data.conversationId}`).emit(
      "chat:message:new",
      message
    );
  });

  socket.on("chat:typing", (conversationId) => {
    socket.to(`conversation:${conversationId}`).emit("chat:typing", {
      userId: socket.user._id,
    });
  });
};
