import { useState } from "react";
import ChannelList from "../components/ChannelList";
import ChatWindow from "../components/ChatWindow";

function ChatPage() {
  const [selectedChannel, setSelectedChannel] = useState(null);

  return (
    <div className="chat-layout">
      <ChannelList
        onSelectChannel={setSelectedChannel}
        activeChannel={selectedChannel}
      />

      <div className="chat-window">
        {selectedChannel ? (
          <ChatWindow channelId={selectedChannel} />
        ) : (
          <h2>Select a channel to start chatting</h2>
        )}
      </div>
    </div>
  );
}

export default ChatPage;   // <-- THE IMPORTANT LINE
