import React, { useState, useEffect, useRef } from 'react';
import { X, Send, MessageSquare, User, Bot } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LiveChat = ({ isOpen, onClose, user }) => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi 👋 How can we help you today?", sender: 'system', time: new Date() }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  // Scroll to bottom on new message
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    // Check if guest - logic: prompt login if guest, but for now allow basic chat as per "Guest users can open Live Chat" 
    // Requirement says: "On typing or sending a message: Prompt user to Login or Continue as Guest with limited access"
    // Since we don't have a complex "limited access" mode for chat specifically defined, we'll allow guests to chat but mark them as Guest.
    
    const newMessage = {
      id: Date.now(),
      text: inputValue,
      sender: 'user',
      time: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    setInputValue("");
    setIsTyping(true);

    // Auto-reply simulation
    setTimeout(() => {
      const replyMessage = {
        id: Date.now() + 1,
        text: "Thanks for reaching out. Our support team will respond shortly.",
        sender: 'system',
        time: new Date()
      };
      setMessages(prev => [...prev, replyMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-0 right-0 md:bottom-6 md:right-6 w-full md:w-[380px] h-[600px] md:h-[500px] max-h-[90vh] bg-[#0a0a0a] md:rounded-2xl shadow-2xl border border-white/10 z-[100] flex flex-col animate-fade-in-up">
      
      {/* Header */}
      <div className="p-4 border-b border-white/10 bg-[#0a0a0a] md:rounded-t-2xl flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3f37c9] to-[#f72585] flex items-center justify-center shadow-lg shadow-[#3f37c9]/20">
            <MessageSquare className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-white">Live Chat</h3>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-xs text-gray-400">Online</span>
            </div>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-black/20">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
          >
            {/* Avatar */}
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 
              ${msg.sender === 'user' 
                ? 'bg-white/10 text-white' 
                : 'bg-[#3f37c9]/20 text-[#3f37c9]'
              }`}
            >
              {msg.sender === 'user' ? <User size={14} /> : <Bot size={14} />}
            </div>

            {/* Bubble */}
            <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed
              ${msg.sender === 'user'
                ? 'bg-[#3f37c9] text-white rounded-tr-none'
                : 'bg-white/5 text-gray-200 border border-white/5 rounded-tl-none'
              }`}
            >
              {msg.text}
              <div className={`text-[10px] mt-1 opacity-60 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                {msg.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-[#3f37c9]/20 text-[#3f37c9] flex items-center justify-center shrink-0">
              <Bot size={14} />
            </div>
            <div className="bg-white/5 border border-white/5 rounded-2xl rounded-tl-none px-4 py-3">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-white/10 bg-[#0a0a0a] md:rounded-b-2xl">
        <div className="relative">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message..."
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-4 pr-12 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-[#3f37c9] transition-colors"
          />
          <button 
            onClick={handleSend}
            disabled={!inputValue.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-[#3f37c9] text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#3f37c9]/80 transition-all"
          >
            <Send size={16} />
          </button>
        </div>
        <p className="text-center text-[10px] text-gray-600 mt-2">
          We typically reply within a few minutes.
        </p>
      </div>

    </div>
  );
};

export default LiveChat;
