import { useEffect, useState } from "react";
import axios from "axios";

function ChannelList({ onSelectChannel, activeChannel }) {
  const [channels, setChannels] = useState([]);
  const [newChannel, setNewChannel] = useState("");

  // Load channels from backend
  useEffect(() => {
    axios
      .get("http://localhost:4000/channels", {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token"),
        },
      })
      .then((res) => setChannels(res.data))
      .catch((err) => console.log("Channel load error:", err));
  }, []);

  // Create new channel
  const createChannel = () => {
    if (!newChannel.trim()) return;

    axios
      .post(
        "http://localhost:4000/channels/create",
        { name: newChannel },
        {
          headers: { Authorization: "Bearer " + localStorage.getItem("token") },
        }
      )
      .then((res) => {
        setChannels((prev) => [...prev, res.data]);
        setNewChannel("");
      })
      .catch((err) => console.log("Channel create error:", err));
  };

  // JOIN CHANNEL before opening it (important for realtime!)
  const handleChannelClick = async (channelId) => {
    try {
      await axios.post(
        `http://localhost:4000/channels/${channelId}/join`,
        {},
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        }
      );

      onSelectChannel(channelId); // Open channel in UI
    } catch (err) {
      console.log("Join channel error:", err);
    }
  };

  return (
    <div className="sidebar">
      <h2>Team Chat</h2>

      {/* Create new channel */}
      <input
        placeholder="New channel..."
        value={newChannel}
        onChange={(e) => setNewChannel(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: "8px",
          border: "none",
          marginBottom: "10px",
        }}
      />

      <button
        onClick={createChannel}
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: "8px",
          border: "none",
          background: "#89b4fa",
          color: "white",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        Create Channel
      </button>

      {/* Channel List */}
      <div className="channel-list">
        {channels.map((channel) => (
          <div
            key={channel._id}
            className={`channel-item ${
              activeChannel === channel._id ? "active" : ""
            }`}
            onClick={() => handleChannelClick(channel._id)}
          >
            # {channel.name}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ChannelList;
