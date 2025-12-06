import { useState, useEffect } from "react";
import { socket } from "../socket";
import axios from "axios";

function ChatWindow({ channelId }) {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  // Join channel room when selected
  useEffect(() => {
    if (!channelId) return;
    socket.emit("join_channel", channelId);
  }, [channelId]);

  // Fetch message history
  useEffect(() => {
    if (!channelId) return;

    axios
      .get(`http://localhost:4000/messages/${channelId}`, {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token"),
        },
      })
      .then((res) => {
        // Ensure it's an array, reverse for oldest -> newest
        setMessages(Array.isArray(res.data) ? res.data.reverse() : []);
      })
      .catch((err) => console.log("Message load error:", err));
  }, [channelId]);

  // Listen for realtime messages
  useEffect(() => {
    socket.on("receive_message", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => socket.off("receive_message");
  }, []);

  // Send message
  const sendMessage = () => {
    if (!newMessage.trim()) return;

    socket.emit("send_message", {
      channelId,
      message: newMessage,
    });

    setNewMessage("");
  };

  return (
    <div className="chat-window">
      {/* CHAT HEADER */}
      <div className="chat-header"># {channelId}</div>

      {/* MESSAGES BOX */}
      <div className="messages-box">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`message ${
              msg.sender?._id === "YOU" ? "me" : ""
            }`}
          >
            <div className="message-user">
              {msg.sender?.username || "User"}
            </div>

            <div className="message-bubble">
              {msg.message || msg.content}
            </div>
          </div>
        ))}
      </div>

      {/* INPUT BAR */}
      <div className="input-bar">
        <input
          value={newMessage}
          placeholder="Type a message..."
          onChange={(e) => setNewMessage(e.target.value)}
        />

        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default ChatWindow;
