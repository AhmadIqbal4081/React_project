import React from "react";

function Slidbar({ onNewConversation }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="logo">G</div>
        <div>
          <h1>Gemini Chat</h1>
          <div className="intro">A simple demo using Gemini API — prototype only</div>
        </div>
      </div>

      <div className="conversations">
        <div className="conv active" onClick={onNewConversation}>
          New conversation
        </div>
      </div>
    </aside>
  );
}

export default Slidbar;
