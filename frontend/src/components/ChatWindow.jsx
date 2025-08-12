import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import Picker from "emoji-picker-react";

export default function WhatsAppChat({ chatName = "John Doe", avatarUrl, wa_id }) {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const API_URL = process.env.REACT_APP_API_URL || "http://localhost:4000";

  // Fetch messages from backend on mount or wa_id change
  useEffect(() => {
    if (!wa_id) return;
    axios
      .get(`${API_URL}/chats/${wa_id}`)
      .then((res) => setMessages(res.data))
      .catch((e) => console.warn("Fetch messages error:", e));
  }, [wa_id, API_URL]);

  // Scroll to bottom on messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Simulate other user typing (for demo only)
  useEffect(() => {
    if (!wa_id) return;
    let typingTimeout;
    // Simulate other user starts typing randomly after 5 seconds
    const simulateTyping = () => {
      setIsTyping(true);
      typingTimeout = setTimeout(() => setIsTyping(false), 3000);
    };
    const timer = setTimeout(simulateTyping, 5000);
    return () => {
      clearTimeout(timer);
      clearTimeout(typingTimeout);
    };
  }, [wa_id]);

  // Handle send message
  const handleSend = async () => {
    const trimmed = newMessage.trim();
    if (!trimmed) return;

    // Prepare message object with status "sent"
    const messagePayload = {
      wa_id,
      from: "me",
      to: wa_id,
      text: trimmed,
      timestamp: new Date().toISOString(),
      status: "sent", // initial status
    };

    try {
      // Post message to backend
      const res = await axios.post(`${API_URL}/send`, messagePayload);
      setMessages((prev) => [...prev, res.data]);
      setNewMessage("");
      setShowEmojiPicker(false);
    } catch (err) {
      console.error("Send message error:", err);
    }
  };

  // Handle emoji click
  const onEmojiClick = (event, emojiObject) => {
    setNewMessage((msg) => msg + emojiObject.emoji);
  };

  // Format timestamp to HH:MM
  const formatTime = (ts) => {
    const d = new Date(ts);
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  // Render status ticks
  const renderStatus = (status) => {
    // WhatsApp style:
    // sent = single gray tick
    // delivered = double gray ticks
    // read = double blue ticks
    switch (status) {
      case "sent":
        return (
          <svg
            className="inline w-4 h-4 text-gray-500"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        );
      case "delivered":
        return (
          <>
            <svg
              className="inline w-4 h-4 text-gray-500 mr-[-4px]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <svg
              className="inline w-4 h-4 text-gray-500"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </>
        );
      case "read":
        return (
          <>
            <svg
              className="inline w-4 h-4 text-[#4fc3f7] mr-[-4px]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <svg
              className="inline w-4 h-4 text-[#4fc3f7]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div
      className="flex flex-col h-full max-w-md border rounded-lg shadow-lg relative"
      style={{ height: "600px", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}
    >
      {/* Header */}
    <header className="flex items-center bg-[#075E54] p-4 text-white">
  <img
    src={avatarUrl || "https://i.pravatar.cc/40"}
    alt="avatar"
    className="w-10 h-10 rounded-full mr-3"
  />
  <h2 className="font-semibold text-lg">{wa_id || "Unknown Number"}</h2>
</header>


      {/* Messages */}
      <main
        className="flex-1 overflow-y-auto p-4 bg-[#ECE5DD] flex flex-col gap-2"
        role="log"
        aria-live="polite"
      >
        {messages.map(({ _id, id, text, from, fromMe, timestamp, status }) => {
          const key = _id || id || Math.random().toString(36);
          const sentByMe = from === "me" || fromMe;
          return (
            <div
              key={key}
              className={`max-w-[70%] px-4 py-2 rounded-lg break-words self-${sentByMe ? "end" : "start"} ${
                sentByMe ? "bg-[#DCF8C6]" : "bg-white"
              } shadow-sm`}
              style={{ boxShadow: "0 1px 0.5px rgba(0,0,0,0.13)" }}
            >
              <div>{text}</div>
              <div className="text-xs text-gray-500 text-right mt-1 select-none opacity-70 flex items-center justify-end gap-1">
                {formatTime(timestamp)}
                {sentByMe && renderStatus(status)}
              </div>
            </div>
          );
        })}
        {isTyping && (
          <div className="text-sm italic text-gray-600 self-start">Typing...</div>
        )}
        <div ref={messagesEndRef} />
      </main>

      {/* Input Area */}
      <footer className="flex items-center p-3 bg-white border-t border-gray-300 relative">
        {/* Emoji picker toggle button */}
        <button
          type="button"
          onClick={() => setShowEmojiPicker((v) => !v)}
          className="mr-2 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 transition"
          aria-label="Toggle emoji picker"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            className="w-6 h-6 text-gray-600"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M14.828 14.828a4 4 0 01-5.656 0M9 9h.01M15 9h.01"
            />
            <circle cx={12} cy={12} r={9} stroke="currentColor" strokeWidth={2} />
          </svg>
        </button>

        {/* Input */}
        <input
          type="text"
          placeholder="Type a message"
          className="flex-1 px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#25D366]"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          aria-label="Type your message"
        />

        {/* Send button */}
        <button
          type="button"
          onClick={handleSend}
          className="ml-3 w-10 h-10 bg-[#25D366] rounded-full flex items-center justify-center hover:bg-[#128C4A] transition"
          aria-label="Send message"
        >
          <svg
            className="w-6 h-6 rotate-45"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>

        {/* Emoji picker popup */}
        {showEmojiPicker && (
          <div className="absolute bottom-14 left-3 z-50">
            <Picker onEmojiClick={onEmojiClick} />
          </div>
        )}
      </footer>
    </div>
  );
}
