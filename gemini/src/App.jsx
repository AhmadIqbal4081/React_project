import React, { useState } from "react";
import Slidbar from "./Slidbar";
import Chat from "./Chat";
import "./App.css";

function App() {
  const [resetKey, setResetKey] = useState(0);

  const handleNewConversation = () => {
    setResetKey((prev) => prev + 1); // trigger reset in Chat
  };

  return (
    <div className="app" role="application">
      <Slidbar onNewConversation={handleNewConversation} />
      <Chat resetKey={resetKey} />
    </div>
  );
}

export default App;
