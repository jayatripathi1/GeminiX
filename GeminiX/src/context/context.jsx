import React, { createContext, useContext, useState, useRef } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

// Create Context
const GeminiContext = createContext();

// Provider component
export const GeminiProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([]);
  const [chatHistory, setChatHistory] = useState([]);
  const genAIRef = useRef(null);

  // Initialize Gemini client with API key from env (only once)
  if (!genAIRef.current) {
    genAIRef.current = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
  }

  // Function to send a prompt
  const sendPrompt = async (prompt) => {
    try {
      setLoading(true);

      const model = genAIRef.current.getGenerativeModel({ model: "gemini-2.5-flash" });
      const result = await model.generateContent(prompt);
      const responseText = result.response.text();

      // Add to messages (conversation)
      setMessages(prev => [...prev, 
        { type: "user", text: prompt },
        { type: "bot", text: responseText }
      ]);
      
      // Add to chat history
      setChatHistory(prev => [...prev, { prompt, response: responseText, timestamp: new Date() }]);
      
      return responseText;
    } catch (err) {
      console.error("Gemini API Error:", err);
      setMessages(prev => [...prev, { type: "error", text: "⚠️ Error fetching response" }]);
    } finally {
      setLoading(false);
    }
  };

  // Clear chat
  const clearChat = () => {
    setMessages([]);
    setLoading(false);
  };

  return (
    <GeminiContext.Provider value={{ sendPrompt, loading, messages, chatHistory, clearChat }}>
      {children}
    </GeminiContext.Provider>
  );
};

// Custom hook for easier usage
export const useGemini = () => useContext(GeminiContext);
