import { useState, useRef, useEffect } from "react";
import { Bot, X, Send, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const INITIAL_MESSAGE = {
  id: 1,
  role: "ai" as const,
  text: "Hi, I'm Krishna's AI Assistant. I can help you explore his projects, skills, and experience.",
};

const CHIPS = [
  "Show Krishna's Projects",
  "What are Krishna's skills?",
  "How can I contact Krishna?",
];

function getAIResponse(text: string): string {
  const lower = text.toLowerCase();
  if (lower.includes("project") || lower.includes("verify") || lower.includes("persona") || lower.includes("medi")) {
    return "Krishna has built three standout projects: Verify.ai — an AI-powered document verification platform shipped in just 4–5 hours — Persona Creator, an AI character generation tool, and MediBuddy AI, a medical assistant app. Each one demonstrates his ability to ship production-quality AI products rapidly.";
  }
  if (lower.includes("skill") || lower.includes("stack") || lower.includes("tech")) {
    return "Krishna's core stack: React & JavaScript on the frontend, Python for AI/backend, REST APIs for integration, MongoDB and SQL for data, and ML basics for model integration. He's especially strong at rapid prototyping and connecting AI models to real-world web interfaces.";
  }
  if (lower.includes("contact") || lower.includes("reach") || lower.includes("available") || lower.includes("hire")) {
    return "Krishna is currently open to new opportunities. You can reach him at krishnavarshith21@gmail.com or call +91-9121723108. He's based in Hyderabad, India and responds quickly.";
  }
  return "Krishna specializes in AI-powered web applications, rapid prototyping, and scalable systems. He's built and shipped real products in days, not weeks. Want to know about his projects, skills, or how to contact him?";
}

export function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Array<{ id: number; role: "user" | "ai"; text: string }>>([INITIAL_MESSAGE]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping, isOpen]);

  const handleSend = (text: string) => {
    if (!text.trim() || isTyping) return;
    setMessages((prev) => [...prev, { id: Date.now(), role: "user", text: text.trim() }]);
    setInput("");
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [...prev, { id: Date.now() + 1, role: "ai", text: getAIResponse(text) }]);
      setIsTyping(false);
    }, 1300);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSend(input);
  };

  const showChips = messages.length === 1 && !isTyping;

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-24 right-6 w-[calc(100vw-48px)] md:w-[420px] h-[540px] rounded-2xl flex flex-col overflow-hidden z-50"
            style={{
              background: "rgba(8, 8, 18, 0.92)",
              backdropFilter: "blur(24px)",
              border: "1px solid rgba(59,130,246,0.2)",
              boxShadow: "0 0 0 1px rgba(255,255,255,0.04), 0 32px 64px rgba(0,0,0,0.6), 0 0 40px rgba(59,130,246,0.06)",
            }}
          >
            {/* Header */}
            <div className="px-5 py-4 flex items-center justify-between shrink-0" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9 shrink-0">
                  <div className="w-9 h-9 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-primary" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-400 border-2 border-[#08080e]" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white leading-none mb-1">Krishna's AI Assistant</h3>
                  <p className="text-[10px] text-green-400 flex items-center gap-1">
                    <motion.span
                      className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block"
                      animate={{ opacity: [1, 0.4, 1] }}
                      transition={{ duration: 1.8, repeat: Infinity }}
                    />
                    Live
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-full flex items-center justify-center text-white/40 hover:text-white hover:bg-white/8 transition-colors"
                data-testid="button-close-chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Subtitle */}
            <div className="px-5 py-2.5 shrink-0" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
              <p className="text-[11px] text-white/35">Ask anything about Krishna's work, skills, or projects</p>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 scroll-smooth">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.22 }}
                  className={`max-w-[88%] text-sm leading-relaxed ${
                    msg.role === "ai"
                      ? "self-start rounded-2xl rounded-tl-sm px-4 py-3 text-white/85"
                      : "self-end rounded-2xl rounded-tr-sm px-4 py-3 text-white font-medium"
                  }`}
                  style={
                    msg.role === "ai"
                      ? { background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.07)" }
                      : { background: "linear-gradient(135deg, #3b82f6, #8b5cf6)" }
                  }
                >
                  {msg.text}
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="self-start rounded-2xl rounded-tl-sm px-4 py-3"
                  style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.07)" }}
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
            <AnimatePresence>
              {showChips && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  className="px-4 pb-3 flex flex-wrap gap-2 shrink-0"
                >
                  {CHIPS.map((chip, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSend(chip)}
                      className="text-[11px] px-3 py-1.5 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-all duration-200 cursor-pointer"
                      style={{ border: "1px solid rgba(255,255,255,0.1)" }}
                    >
                      {chip}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Input */}
            <div className="p-4 shrink-0" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask me anything about Krishna..."
                  className="w-full rounded-full pl-4 pr-12 py-3 text-sm text-white placeholder-white/30 outline-none transition-all duration-200"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                  onFocus={(e) => { e.target.style.borderColor = "rgba(59,130,246,0.5)"; e.target.style.boxShadow = "0 0 0 3px rgba(59,130,246,0.1)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; e.target.style.boxShadow = "none"; }}
                  data-testid="input-chat"
                />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleSend(input)}
                  disabled={!input.trim() || isTyping}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-white disabled:opacity-30 transition-opacity"
                  style={{ background: "linear-gradient(135deg, #3b82f6, #8b5cf6)" }}
                  data-testid="button-send-chat"
                >
                  <Send className="w-3.5 h-3.5" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="relative w-14 h-14">
          {/* Rotating glow ring */}
          <motion.div
            className="absolute -inset-[3px] rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            style={{
              background: "conic-gradient(from 0deg, rgba(59,130,246,0), rgba(59,130,246,0.7), rgba(139,92,246,0.5), rgba(59,130,246,0))",
            }}
          />
          {/* Ring mask */}
          <div className="absolute inset-[1px] rounded-full" style={{ background: "#0a0a14" }} />

          {/* Pulse ring */}
          <motion.div
            className="absolute inset-0 rounded-full"
            animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0, 0.3] }}
            transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 0.5 }}
            style={{ background: "rgba(59,130,246,0.3)" }}
          />

          {/* Button */}
          <motion.button
            whileHover={{ scale: 1.08, boxShadow: "0 0 28px rgba(59,130,246,0.5)" }}
            whileTap={{ scale: 0.94 }}
            onClick={() => setIsOpen(!isOpen)}
            className="relative w-14 h-14 rounded-full flex items-center justify-center z-10 transition-shadow"
            style={{
              background: "rgba(59,130,246,0.15)",
              border: "1px solid rgba(59,130,246,0.35)",
              backdropFilter: "blur(8px)",
            }}
            data-testid="button-toggle-chat"
            title="Chat with Krishna AI"
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <X className="w-5 h-5 text-primary" />
                </motion.span>
              ) : (
                <motion.span key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <Sparkles className="w-5 h-5 text-primary" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </>
  );
}
