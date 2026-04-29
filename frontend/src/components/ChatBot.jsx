import { useState } from "react";
import "./ChatBot.css";

export default function ChatBot() {

  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  const sendMessage = async () => {

    if (!message) return;

    const newChat = [...chat, { from: "user", text: message }];
    setChat(newChat);

    const res = await fetch("http://localhost:5000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message,
        userId: user?._id
      })
    });

    const data = await res.json();

    setChat([...newChat, { from: "bot", text: data.reply }]);
    setMessage("");
  };

  return (
    <>
      <button className="chat-toggle" onClick={() => setOpen(!open)}>
        🤖
      </button>

      {open && (
        <div className="chat-box">

          <div className="chat-header">
            Library AI Assistant
          </div>

          <div className="chat-body">
            {chat.map((c, i) => (
              <div key={i} className={c.from}>
                {c.text}
              </div>
            ))}
          </div>

          <div className="chat-input">
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask something..."
            />
            <button onClick={sendMessage}>Send</button>
          </div>

        </div>
      )}
    </>
  );
}
