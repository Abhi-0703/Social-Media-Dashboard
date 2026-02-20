import { io } from "socket.io-client";

export const createSocket = (token) =>
  io("http://localhost:5000", {
    auth: { token },
  });
