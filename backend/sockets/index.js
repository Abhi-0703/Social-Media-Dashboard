const chatSocket = require("./chat.socket");
const notificationSocket = require("./notification.socket");
const presenceSocket = require("./presence.socket");

module.exports = (io) => {
  io.on("connection", (socket) => {
    presenceSocket(io, socket);
    chatSocket(io, socket);
    notificationSocket(io, socket);
  });
};
