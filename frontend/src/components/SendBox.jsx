import React, { useState } from "react";
import axios from "axios";

export default function SendBox({ wa_id, onMessageSent }) {
  const [text, setText] = useState("");
  const API_URL = process.env.REACT_APP_API_URL || "http://localhost:4000";

  const sendMessage = () => {
    if (!text.trim() || !wa_id) return;
    axios.post(`${API_URL}/send`, {
      wa_id,
      from: "me",
      to: wa_id,
      text
    }).then(res => {
      onMessageSent && onMessageSent(res.data);
      setText("");
    }).catch(err => console.warn(err));
  };

  if (!wa_id) return null;

  return (
    <div className="p-2 border-t flex">
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        className="flex-1 border rounded p-2"
        placeholder="Type a message..."
      />
      <button onClick={sendMessage} className="ml-2 bg-green-500 text-white px-4 rounded">Send</button>
    </div>
  );
}
