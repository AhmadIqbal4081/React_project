import React, { useState } from "react";
import Message from "./Message";

const GEMINI_API_KEY = "AIzaSyBcaNcY9qGbsu3GFPeyMz0hcfuxRD_jbxU"; // Replace with your key
const MODEL = "gemini-2.5-flash";

function Chat({ resetKey }) {
  const [messages, setMessages] = useState([
    { who: "bot", meta: "Gemini", text: "Hello! I’m a demo Gemini-powered bot. Ask me anything." }
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  // reset when resetKey changes
  React.useEffect(() => {
    setMessages([
      { who: "bot", meta: "Gemini", text: "Hello! I’m a demo Gemini-powered bot. Ask me anything." }
    ]);
  }, [resetKey]);

  const appendMessage = (msg) => setMessages((prev) => [...prev, msg]);

  async function callGemini(promptText) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;
    const body = { contents: [{ parts: [{ text: promptText }] }] };

    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": GEMINI_API_KEY
      },
      body: JSON.stringify(body)
    });

    if (!res.ok) throw new Error(`API error: ${res.status}`);
    const data = await res.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response";
  }

  async function sendMessage() {
    if (!input.trim()) return;
    appendMessage({ who: "user", meta: "You :", text: input });
    const userInput = input;
    setInput("");
    setTyping(true);

    try {
      const reply = await callGemini(userInput);
      appendMessage({ who: "bot", meta: "Gemini :", text: reply });
    } catch (err) {
      appendMessage({ who: "bot", meta: "Gemini", text: "Error: " + err.message });
    }
    setTyping(false);
  }

  return (
    <main className="chat" aria-live="polite">
      <div className="messages">
        {messages.map((m, i) => (
          <Message key={i} {...m} />
        ))}
        {typing && (
          <div className="msg bot typingWrap">
            <div className="meta">Gemini</div>
            <div className="typing"><span></span><span></span><span></span></div>
          </div>
        )}
      </div>

      <div className="composer" role="form" aria-label="Message composer">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Type your message..."
        />
        <button className="btn" onClick={sendMessage}>Send</button>
      </div>
    </main>
  );
}

export default Chat;
