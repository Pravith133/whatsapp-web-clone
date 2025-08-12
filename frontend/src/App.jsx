import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import SendBox from "./components/SendBox";

export default function App() {
  const [selectedChat, setSelectedChat] = useState(null);

  return (
    <div className="flex h-screen">
      <div className="w-1/3 border-r">
        <Sidebar onSelectChat={setSelectedChat} />
      </div>
      <div className="flex flex-col flex-1">
        <ChatWindow wa_id={selectedChat} />
        <SendBox wa_id={selectedChat} onMessageSent={() => {}} />
      </div>
    </div>
  );
}
