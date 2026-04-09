import { useState, useEffect, useRef } from "react";
import axios from "axios";
import Message from "./Message";
import Input from "./Input";

function Chat({ user, onLogout }) {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    const fetchChats = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/messages/${user.email}`);
        const oldMessages = res.data.map(msg => ({
          role: msg.sender === 'user' ? 'user' : 'ASHOKA',
          text: msg.text
        }));
        // FIX: Correctly merge welcome message with history
        setMessages([
          { role: "ASHOKA", text: `Hi ${user.email.split('@')[0]}, how can I help you today?` },
          ...oldMessages
        ]);
      } catch (err) {
        console.error("History load error:", err);
      }
    };
    if (user?.email) fetchChats();
  }, [user.email]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const onSendMessage = async (userText) => {
    if (!userText.trim()) return;
    setMessages(prev => [...prev, { role: "user", text: userText }]);
    setIsTyping(true);

    try {
      const response = await axios.post("http://localhost:5000/api/messages", { email: user.email, text: userText });
      setMessages(prev => [...prev, { role: "ASHOKA", text: response.data.text }]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="app-container">
      <div className="app-header">
        <h1>ASHOKA AI</h1>
        <button onClick={onLogout} className="logout-btn">Logout</button>
      </div>
      <div className="chat-window">
        <div className="messages-list">
          {messages.map((msg, index) => <Message key={index} msg={msg} />)}
          {isTyping && <div className="typing">Ashoka thinking...</div>}
          <div ref={chatEndRef} />
        </div>
        <Input onSendMessage={onSendMessage} />
      </div>
    </div>
  );
}

export default Chat;