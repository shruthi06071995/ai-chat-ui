import React from "react";

function Message({ text, sender }) {
  return (
    <div className={sender === "user" ? "user-msg" : "ai-msg"}>
      {text}
    </div>
  );
}

export default Message;