import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Sidebar({ onSelectChat }) {
  const [chats, setChats] = useState([]);
  const API_URL = process.env.REACT_APP_API_URL || "http://localhost:4000";

  useEffect(() => {
    axios.get(`${API_URL}/chats`).then(res => setChats(res.data)).catch(err => console.warn(err));
  }, [API_URL]);

  return (
    <div className="h-full overflow-y-auto">
      <div className="p-4 border-b font-bold">WhatsApp Clone</div>
      {chats.map(chat => (
        <div
          key={chat._id}
          onClick={() => onSelectChat(chat._id)}
          className="p-4 border-b cursor-pointer hover:bg-gray-100"
        >
          <div className="font-medium">{chat._id}</div>
          <div className="text-sm text-gray-500">{chat.lastMessage}</div>
        </div>
      ))}
    </div>
  );
}
