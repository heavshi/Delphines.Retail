import React, { useState } from "react";
import ChatBot from "./ChatBot";  // Capital B here

function ChatbotWrapper() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleChat = () => setIsOpen(!isOpen);

  return (
    <div>
      {/* Floating Chat Button */}
      <button
        onClick={toggleChat}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          borderRadius: "50%",
          backgroundColor: "#007bff",
          color: "#fff",
          width: "60px",
          height: "60px",
          border: "none",
          fontSize: "24px",
          cursor: "pointer",
          zIndex: 1000,
        }}
      >
        💬
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div
          style={{
            position: "fixed",
            bottom: "90px",
            right: "20px",
            width: "400px",
            height: "500px",
            border: "1px solid #ccc",
            borderRadius: "10px",
            backgroundColor: "#fff",
            zIndex: 1000,
            boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
            overflow: "hidden",
          }}
        >
          <ChatBot />
        </div>
      )}
    </div>
  );
}

export default ChatbotWrapper;
