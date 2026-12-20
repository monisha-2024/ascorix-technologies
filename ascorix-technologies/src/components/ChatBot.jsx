import { useState, useRef, useEffect } from "react";
import knowledgeBase from "../data/KnowledgeBase";

import {
  MessageCircle,
  X,
  Send,
  Bot,
  Sparkles,
  RefreshCcw
} from "lucide-react";

import "../styles/ChatBot.css";

function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hello! 👋 Welcome to Ascorix Technologies. I'm your AI assistant. How can I help you today?"
    }
  ]);
  const [loading, setLoading] = useState(false);
   const chatBodyRef = useRef(null);
  useEffect(() => {
  if (chatBodyRef.current) {
    chatBodyRef.current.scrollTop =
      chatBodyRef.current.scrollHeight;
  }
}, [messages, loading]);

  const suggestions = [
    "What services do you offer?",
    "Tell me about AI solutions",
    "How can I start a project?"
  ];
  const clearChat = () => {
  setMessages([
    {
      role: "bot",
      text: "Hello! 👋 Welcome to Ascorix Technologies. I'm your AI assistant. How can I help you today?"
    }
  ]);
};

  // Find the best matching knowledge-base answer
  const getBotResponse = (userInput) => {
    const input = userInput.toLowerCase();

    let bestMatch = null;
    let highestScore = 0;

    knowledgeBase.forEach((item) => {
      let score = 0;

      item.keywords.forEach((keyword) => {
        if (input.includes(keyword.toLowerCase())) {
          score += keyword.length;
        }
      });

      if (score > highestScore) {
        highestScore = score;
        bestMatch = item;
      }
    });

    if (bestMatch) {
      return bestMatch.answer;
    }

    return "I'm Ascorix AI Assistant. I can help you with our services, technologies, projects and contact information. Could you please ask something related to Ascorix Technologies?";
  };

  // Send user message and retrieve an answer
  const sendMessage = (text = message) => {
    if (!text.trim() || loading) return;

    const userMessage = text.trim();

    setMessages((prev) => [
      ...prev,
      { role: "user", text: userMessage }
    ]);

    setMessage("");
    setLoading(true);

    setTimeout(() => {
      const answer = getBotResponse(userMessage);

      setMessages((prev) => [
        ...prev,
        { role: "bot", text: answer }
      ]);

      setLoading(false);
    }, 700);
  };

  return (
    <div className="chatbot-container">

      {isOpen && (
        <div className="chatbot-window">

          <div className="chatbot-header">
            <div className="chatbot-profile">

              <div className="chatbot-avatar">
                <Bot size={23} />
              </div>

              <div>
                <h3>Ascorix AI</h3>
                <span>
                  <span className="online-dot"></span>
                  AI Assistant
                </span>
              </div>

            </div>

            
<div className="chat-header-actions">
  <button
    className="chat-close-btn"
    onClick={clearChat}
    aria-label="Clear chat"
    title="Clear chat"
  >
    <RefreshCcw size={19} />
  </button>

  <button
    className="chat-close-btn"
    onClick={() => setIsOpen(false)}
    aria-label="Close chat"
  >
    <X size={21} />
  </button>
</div>


          </div>

          <div className="chatbot-body" ref={chatBodyRef}>

            <div className="chat-welcome">
              <Sparkles size={19} />
              <span>
                Ask anything about Ascorix Technologies
              </span>
            </div>

            {messages.map((msg, index) => (
              <div
                key={index}
                className={`chat-message ${msg.role}`}
              >
                {msg.text}
              </div>
            ))}

            {messages.length === 1 && (
              <div className="chat-suggestions">

                <p>Suggested questions</p>

                {suggestions.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => sendMessage(item)}
                  >
                    {item}
                  </button>
                ))}

              </div>
            )}

            {loading && (
              <div className="chat-message bot typing">
                 <span className="typing-dot"></span>
    <span className="typing-dot"></span>
    <span className="typing-dot"></span>
              </div>
            )}

          </div>

          <form
            className="chatbot-input-area"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
          >

            <input
              type="text"
              placeholder="Ask me anything..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={loading}
            />

            <button
              type="submit"
              disabled={!message.trim() || loading}
              aria-label="Send message"
            >
              <Send size={19} />
            </button>

          </form>

          <div className="chatbot-footer">
            Powered by Ascorix AI
          </div>

        </div>
      )}

      <button
        className="chatbot-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close chatbot" : "Open chatbot"}
      >
        {isOpen ? <X size={25} /> : <MessageCircle size={25} />}
      </button>

    </div>
  );
}

export default ChatBot;
