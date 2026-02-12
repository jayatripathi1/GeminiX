import React, { useState } from "react";
import "./Sidebar.css";
import { assets } from "../../assets/assets";
import { useGemini } from "../../context/context";

export default function Sidebar() {
  const [extended, setExtended] = useState(false);
  const [showActivityModal, setShowActivityModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const { clearChat, chatHistory } = useGemini();

  const handleNewChat = () => {
    clearChat();
    alert("Chat cleared! Start a new conversation.");
  };

  const handleHelp = () => {
    setShowHelpModal(true);
  };

  const handleActivity = () => {
    setShowActivityModal(true);
  };

  const handleSettings = () => {
    setShowSettingsModal(true);
  };

  return (
    <div className="sidebar">
      {/* Top Section */}
      <div className="top">
        {/* Menu Icon */}
        <img
          className="menu"
          src={assets.menu_icon}
          alt="menu"
          onClick={() => setExtended(!extended)}
        />

        {/* New Chat Button */}
        <div className="new-chat" onClick={handleNewChat} style={{ cursor: "pointer" }}>
          <img src={assets.plus_icon} alt="new" />
          {extended ? <p>New Chat</p> : null}
        </div>

        {/* Recent Section */}
        {extended ? (
          <div className="recent">
            <p className="recent-title">Recent</p>

            <div className="recent-entry">
              <img src={assets.message_icon} alt="msg" />
              <p>What is React ...</p>
            </div>
          </div>
        ) : null}
      </div>

      {/* Bottom Section */}
      <div className="bottom">
        <div 
          className="bottom-item recent-entry"
          onClick={handleHelp}
          style={{ cursor: "pointer" }}
        >
          <img src={assets.question_icon} alt="help" />
          {extended ? <p>Help</p> : null}
        </div>

        <div 
          className="bottom-item recent-entry"
          onClick={handleActivity}
          style={{ cursor: "pointer" }}
        >
          <img src={assets.history_icon} alt="activity" />
          {extended ? <p>Activity</p> : null}
        </div>

        <div 
          className="bottom-item recent-entry"
          onClick={handleSettings}
          style={{ cursor: "pointer" }}
        >
          <img src={assets.setting_icon} alt="settings" />
          {extended ? <p>Settings</p> : null}
        </div>
      </div>

      {/* Activity Modal */}
      {showActivityModal && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: "white",
            padding: "30px",
            borderRadius: "10px",
            maxWidth: "500px",
            width: "90%",
            maxHeight: "600px",
            overflowY: "auto"
          }}>
            <h2>Chat History</h2>
            {chatHistory.length === 0 ? (
              <p>No chat history yet. Start a conversation!</p>
            ) : (
              <div>
                {chatHistory.map((chat, index) => (
                  <div key={index} style={{ marginBottom: "15px", paddingBottom: "15px", borderBottom: "1px solid #eee" }}>
                    <p><strong>Q:</strong> {chat.prompt}</p>
                    <p><strong>A:</strong> {chat.response.substring(0, 100)}...</p>
                    <small>{new Date(chat.timestamp).toLocaleString()}</small>
                  </div>
                ))}
              </div>
            )}
            <button onClick={() => setShowActivityModal(false)} style={{
              marginTop: "20px",
              padding: "10px 20px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer"
            }}>Close</button>
          </div>
        </div>
      )}

      {/* Help Modal */}
      {showHelpModal && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: "white",
            padding: "30px",
            borderRadius: "10px",
            maxWidth: "500px",
            width: "90%"
          }}>
            <h2>Help</h2>
            <p><strong>GeminiX</strong> is an AI-powered chatbot that helps you with various tasks.</p>
            <ul>
              <li><strong>New Chat:</strong> Start a fresh conversation</li>
              <li><strong>Activity:</strong> View your chat history</li>
              <li><strong>Settings:</strong> Customize your preferences</li>
              <li><strong>Send Button:</strong> Click the send icon or press Enter to send prompts</li>
            </ul>
            <p>For more support, contact our team.</p>
            <button onClick={() => setShowHelpModal(false)} style={{
              marginTop: "20px",
              padding: "10px 20px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer"
            }}>Close</button>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {showSettingsModal && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: "white",
            padding: "30px",
            borderRadius: "10px",
            maxWidth: "500px",
            width: "90%"
          }}>
            <h2>Settings</h2>
            <div style={{ marginBottom: "15px" }}>
              <label>
                <input type="checkbox" defaultChecked /> Enable notifications
              </label>
            </div>
            <div style={{ marginBottom: "15px" }}>
              <label>
                <input type="checkbox" defaultChecked /> Dark mode
              </label>
            </div>
            <div style={{ marginBottom: "15px" }}>
              <label>
                Theme:
                <select style={{ marginLeft: "10px", padding: "5px" }}>
                  <option>Light</option>
                  <option>Dark</option>
                  <option>Auto</option>
                </select>
              </label>
            </div>
            <button onClick={() => setShowSettingsModal(false)} style={{
              marginTop: "20px",
              padding: "10px 20px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer"
            }}>Save & Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
