import React, { useState, useEffect, useRef } from "react";
import "./Main.css";
import { assets } from "../../assets/assets";
import { useGemini } from "../../context/context";

const Main = () => {
  const [input, setInput] = useState("");
  const { sendPrompt, loading, messages, clearChat } = useGemini();
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendPrompt = async () => {
    if (input.trim()) {
      await sendPrompt(input);
      setInput("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendPrompt();
    }
  };

  const handleCardClick = (cardText) => {
    setInput(cardText);
  };

  return (
    <div className="main">
      {/* Navbar */}
      <div className="nav">
        <p>GeminiX</p>
        <img src={assets.user_icon} alt="user" />
      </div>

      {/* Main Content */}
      <div className="main-container">
        {messages.length === 0 ? (
          <>
            <div className="greet">
              <p><span>Hello, Dev.</span></p>
              <p>How can I help you today?</p>
            </div>

            {/* Cards Section */}
            <div className="cards">
              <div className="card" onClick={() => handleCardClick("Suggest beautiful places to see on an upcoming road trip")} style={{ cursor: "pointer" }}>
                <p>Suggest beautiful places to see on an upcoming road trip</p>
                <img src={assets.compass_icon} alt="compass" />
              </div>

              <div className="card" onClick={() => handleCardClick("Briefly summarize this concept: urban planning")} style={{ cursor: "pointer" }}>
                <p>Briefly summarize this concept: urban planning</p>
                <img src={assets.bulb_icon} alt="bulb" />
              </div>

              <div className="card" onClick={() => handleCardClick("Brainstorm team bonding activities for our work retreat")} style={{ cursor: "pointer" }}>
                <p>Brainstorm team bonding activities for our work retreat</p>
                <img src={assets.message_icon} alt="message" />
              </div>

              <div className="card" onClick={() => handleCardClick("Improve the readability of the following code")} style={{ cursor: "pointer" }}>
                <p>Improve the readability of the following code</p>
                <img src={assets.code_icon} alt="code" />
              </div>
            </div>
          </>
        ) : (
          <div style={{ 
            flex: 1, 
            overflowY: "auto", 
            padding: "20px", 
            marginBottom: "20px",
            display: "flex",
            flexDirection: "column"
          }}>
            {messages.map((msg, index) => (
              <div 
                key={index} 
                style={{
                  marginBottom: "15px",
                  display: "flex",
                  justifyContent: msg.type === "user" ? "flex-end" : "flex-start"
                }}
              >
                <div 
                  style={{
                    maxWidth: "70%",
                    padding: "12px 16px",
                    borderRadius: "8px",
                    backgroundColor: msg.type === "user" ? "#007bff" : "#f0f0f0",
                    color: msg.type === "user" ? "white" : "black",
                    wordWrap: "break-word"
                  }}
                >
                  <p style={{ margin: 0 }}>{msg.text}</p>
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ marginBottom: "15px", display: "flex", justifyContent: "flex-start" }}>
                <div style={{
                  padding: "12px 16px",
                  borderRadius: "8px",
                  backgroundColor: "#f0f0f0",
                }}>
                  <p style={{ margin: 0 }}>Typing...</p>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}

        <div className="main-bottom">
          <div className="search-box">
            <input 
              type="text" 
              placeholder="Enter a prompt here"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={loading}
            />
            <div>
              <img src={assets.gallery_icon} alt="gallery" />
              <img src={assets.mic_icon} alt="mic" />
              <img 
                src={assets.send_icon}
                alt="send"
                onClick={handleSendPrompt}
                style={{ cursor: loading ? "not-allowed" : "pointer" }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Main;
