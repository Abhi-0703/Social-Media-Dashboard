import { createContext, useEffect, useState } from "react";
import { createSocket } from "../sockets/socket";

export const SocketContext = createContext();

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      const s = createSocket(token);
      setSocket(s);
      return () => s.disconnect();
    }
  }, []);

  return (
    <SocketContext.Provider value={{ socket }}>
      {children}
    </SocketContext.Provider>
  );
};
