import { useState } from "react";


function Input({ onSendMessage }) {
  const [inputText, setInputText] = useState("");

  const handleSend = () => {
   
    if (inputText.trim() !== "" && typeof onSendMessage === "function") {
      onSendMessage(inputText);
      setInputText("");}
  };

  return (
    <div className="input-container">
      <input 
        type="text" 
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
       
        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        placeholder="Ask Ashoka anything..." 
      />
      <button onClick={handleSend} className="send-btn">
        Send
      </button>
    </div>
  );
}

export default Input;