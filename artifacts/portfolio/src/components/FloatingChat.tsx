import { useState, useRef, useEffect } from "react";
import { Bot, X, Send, Sparkles, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Array<{ id: number, role: 'user' | 'ai', text: string }>>([
    {
      id: 1,
      role: 'ai',
      text: "Hi! I'm Krishna's AI assistant. Ask me about his projects, skills, or availability — I'm here to help."
    }
  ]);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping, isOpen]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    
    setMessages(prev => [...prev, { id: Date.now(), role: 'user', text }]);
    setInput("");
    setIsTyping(true);
    
    setTimeout(() => {
      const lower = text.toLowerCase();
      let response = "Great question! Krishna specializes in AI-powered applications, rapid prototyping, and scalable systems. Feel free to reach out directly at krishnavarshith21@gmail.com.";
      
      if (lower.includes("verify")) {
        response = "Verify.ai is an AI-powered document verification platform Krishna built in just 4–5 hours. It showcases his ability to rapidly prototype and ship production-quality AI apps.";
      } else if (lower.includes("skill")) {
        response = "Krishna is skilled in React, Python, APIs, MongoDB, and ML basics. He's particularly strong at building AI-powered web applications quickly.";
      } else if (lower.includes("available") || lower.includes("availability")) {
        response = "Krishna is currently open to new opportunities! Reach him at krishnavarshith21@gmail.com or +91-9121723108.";
      }
      
      setMessages(prev => [...prev, { id: Date.now(), role: 'ai', text: response }]);
      setIsTyping(false);
    }, 1200);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend(input);
    }
  };

  const SUGGESTION_CHIPS = ["Tell me about Verify.ai", "What are his skills?", "Is he available?"];

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 w-[calc(100vw-48px)] md:w-96 h-[520px] rounded-2xl bg-[rgba(10,10,20,0.85)] backdrop-blur-2xl border border-white/10 shadow-2xl shadow-black/50 flex flex-col overflow-hidden z-50"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-white/8 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                  <Bot className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">AI Assistant</h3>
                  <p className="text-[10px] text-green-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" /> Live
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white/50 hover:text-white transition-colors"
                data-testid="button-close-chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.2 }}
                  className={`max-w-[85%] ${
                    msg.role === 'ai' 
                      ? "self-start bg-white/5 rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-white/90" 
                      : "self-end bg-primary rounded-2xl rounded-tr-sm px-4 py-3 text-sm text-white"
                  }`}
                >
                  {msg.text}
                </motion.div>
              ))}
              
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="self-start bg-white/5 rounded-2xl rounded-tl-sm px-4 py-3"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="typing-dot" style={{ animationDelay: "0s" }} />
                    <span className="typing-dot" style={{ animationDelay: "0.2s" }} />
                    <span className="typing-dot" style={{ animationDelay: "0.4s" }} />
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestion Chips */}
            {messages.length === 1 && !isTyping && (
              <div className="flex flex-row wrap gap-2 px-4 pb-2">
                {SUGGESTION_CHIPS.map((chip, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(chip)}
                    className="border border-white/10 bg-white/5 rounded-full px-3 py-1.5 text-xs text-muted-foreground hover:bg-white/10 hover:text-foreground transition-colors cursor-pointer text-left"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}

            {/* Input Area */}
            <div className="p-4 border-t border-white/8">
              <div className="relative">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask me anything..." 
                  className="w-full bg-white/5 border border-white/10 rounded-full pl-4 pr-12 py-3 text-sm text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                  data-testid="input-chat"
                />
                <button 
                  onClick={() => handleSend(input)}
                  disabled={!input.trim()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white hover:bg-primary/80 transition-colors disabled:opacity-40"
                  data-testid="button-send-chat"
                >
                  <Send className="w-3.5 h-3.5 ml-[-1px]" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1, boxShadow: "0 0 25px rgba(59,130,246,0.4)" }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        animate={{ 
          boxShadow: ["0 0 0 0 rgba(59,130,246,0.3)", "0 0 0 10px rgba(59,130,246,0)", "0 0 0 0 rgba(59,130,246,0)"] 
        }}
        transition={{ 
          duration: 2, 
          repeat: Infinity, 
          repeatDelay: 1,
          hover: { duration: 0.2 } 
        }}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-[rgba(59,130,246,0.15)] border border-primary/30 backdrop-blur flex items-center justify-center z-50 transition-colors"
        data-testid="button-toggle-chat"
      >
        {isOpen ? <X className="w-6 h-6 text-primary" /> : <Sparkles className="w-6 h-6 text-primary" />}
      </motion.button>
    </>
  );
}