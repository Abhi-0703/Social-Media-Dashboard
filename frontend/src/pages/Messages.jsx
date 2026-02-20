import { useContext, useEffect, useState } from "react";
import { SocketContext } from "../context/SocketContext";

export default function Messages() {
  const { socket } = useContext(SocketContext);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (!socket) return;

    socket.on("chat:message:new", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => socket.off("chat:message:new");
  }, [socket]);

  const sendMessage = () => {
    socket.emit("chat:message:send", {
      conversationId: "global",
      content: message,
    });
    setMessage("");
  };

  return (
    <div>
      <div className="space-y-2">
        {messages.map((m, i) => (
          <div key={i} className="bg-[#1f2937] p-2 rounded">
            {m.content}
          </div>
        ))}
      </div>

      <div className="mt-4 flex">
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="flex-1 p-2 bg-gray-800"
        />
        <button
          onClick={sendMessage}
          className="bg-blue-600 px-4"
        >
          Send
        </button>
      </div>
    </div>
  );
}
