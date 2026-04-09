function Message({ msg }) {
 
  const isUser = msg.role.toLowerCase() === "user";

  return (
    <div className={`message-row ${isUser ? "user-row" : "ashoka-row"}`}>
      <div className="bubble">
        <div className="role-label">{msg.role}</div>
        <div className="text-content">{msg.text}</div>
      </div>
    </div>
  )
}

export default Message;