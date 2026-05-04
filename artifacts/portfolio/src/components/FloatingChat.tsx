import { useState, useRef, useEffect } from "react";
import { Bot, X, Send, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const INITIAL_MESSAGE = {
  id: 1,
  role: "ai" as const,
  text: "Hey! I'm an AI built to represent Krishna Varshith Kamanaboina. Ask me about his projects, what he builds, or how to reach him.",
};

const CHIPS = [
  { label: "What do you build?", query: "what do you build" },
  { label: "See projects", query: "projects" },
  { label: "Top skills", query: "skills" },
  { label: "How to contact?", query: "contact" },
];

function scrollToSection(id: string) {
  setTimeout(() => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, 400);
}

function getAIResponse(text: string): { reply: string; scrollTo?: string } {
  const lower = text.toLowerCase();

  if (
    lower.includes("who are you") ||
    lower.includes("who is krishna") ||
    lower.includes("about you") ||
    lower.includes("introduce") ||
    lower.includes("tell me about")
  ) {
    return {
      reply:
        "I'm Krishna Varshith Kamanaboina — an AI application developer based in Hyderabad, India. I build AI-powered web products fast. My thing is taking a real problem, connecting the right models and APIs, and shipping something that actually works — often in just a few days. I'm currently open to new opportunities.",
    };
  }

  if (lower.includes("what do you build") || lower.includes("what you build") || lower.includes("what do you do")) {
    return {
      reply:
        "I build AI-powered web applications — the kind that solve real problems and ship fast. Think document verification, AI personas, medical assistants. I'm strongest where AI meets a clean interface: Python + FastAPI on the backend, React on the front, and OpenAI or similar APIs in between.",
    };
  }

  if (
    lower.includes("project") ||
    lower.includes("verify") ||
    lower.includes("persona") ||
    lower.includes("medi") ||
    lower.includes("work") ||
    lower.includes("portfolio")
  ) {
    return {
      reply:
        "Three projects I'm most proud of:\n\n• Verify.ai — AI document verification, shipped in 4–5 hours. Cuts manual review by 90%.\n• Persona Creator — generate rich AI personas in seconds using LLM chains.\n• MediBuddy AI — a 24/7 health assistant that handles 50+ query types safely.\n\nAll built and deployed solo.",
      scrollTo: "projects",
    };
  }

  if (
    lower.includes("skill") ||
    lower.includes("tech") ||
    lower.includes("stack") ||
    lower.includes("language") ||
    lower.includes("framework")
  ) {
    return {
      reply:
        "My core stack: React and JavaScript on the frontend, Python for AI and backend work, FastAPI for APIs, MongoDB and SQL for data. I'm expert-level at connecting AI models to real interfaces and shipping fast. Also comfortable with TypeScript, Next.js, and OpenAI API.",
      scrollTo: "skills",
    };
  }

  if (
    lower.includes("contact") ||
    lower.includes("reach") ||
    lower.includes("hire") ||
    lower.includes("available") ||
    lower.includes("email") ||
    lower.includes("phone")
  ) {
    return {
      reply:
        "Best way to reach me:\n\n📧 krishnavarshith21@gmail.com\n📞 +91 91217 23108\n\nI'm based in Hyderabad, India, and I'm open to new opportunities right now. I respond fast.",
      scrollTo: "contact",
    };
  }

  if (lower.includes("location") || lower.includes("where") || lower.includes("hyderabad") || lower.includes("india")) {
    return {
      reply:
        "I'm based in Hyderabad, India. Open to remote roles globally and on-site opportunities in India. I work across time zones without issue.",
    };
  }

  if (lower.includes("experience") || lower.includes("background") || lower.includes("education")) {
    return {
      reply:
        "I study Computer Science and have spent most of my time outside class actually building things — three AI products shipped, 850+ GitHub contributions, and a focus on learning by doing rather than just studying. That's given me a practical edge over most developers at my stage.",
    };
  }

  return {
    reply:
      "Good question. In short: I build AI-powered web products that work in the real world. Want to know about my projects, my tech stack, or how to get in touch?",
  };
}

export function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Array<{ id: number; role: "user" | "ai"; text: string }>>([INITIAL_MESSAGE]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, isOpen]);

  const handleSend = (text: string) => {
    if (!text.trim() || isTyping) return;
    const userMsg = { id: Date.now(), role: "user" as const, text: text.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    const { reply, scrollTo } = getAIResponse(text);
    const delay = Math.min(500 + reply.length * 2.5, 1200);

    setTimeout(() => {
      setMessages((prev) => [...prev, { id: Date.now() + 1, role: "ai", text: reply }]);
      setIsTyping(false);
      if (scrollTo) scrollToSection(scrollTo);
    }, delay);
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
            initial={{ opacity: 0, y: 28, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.95 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-24 right-6 w-[calc(100vw-48px)] md:w-[420px] h-[560px] rounded-2xl flex flex-col overflow-hidden z-50"
            style={{
              background: "rgba(6, 8, 18, 0.95)",
              backdropFilter: "blur(28px)",
              boxShadow: "0 0 0 1px rgba(255,255,255,0.05), 0 32px 80px rgba(0,0,0,0.7), 0 0 60px rgba(59,130,246,0.08)",
            }}
            data-testid="chat-panel"
          >
            {/* Gradient border top */}
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{ background: "linear-gradient(90deg, transparent, rgba(59,130,246,0.6), rgba(139,92,246,0.4), transparent)" }}
            />

            {/* Header */}
            <div className="px-5 py-4 flex items-center justify-between shrink-0"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9 shrink-0">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center"
                    style={{
                      background: "rgba(59,130,246,0.12)",
                      border: "1px solid rgba(59,130,246,0.3)",
                    }}
                  >
                    <Bot className="w-4 h-4 text-blue-400" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-400 border-2"
                    style={{ borderColor: "#060812" }} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white leading-none mb-1">Krishna's AI</h3>
                  <p className="text-[10px] text-green-400 flex items-center gap-1.5">
                    <motion.span
                      className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block"
                      animate={{ opacity: [1, 0.3, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    Online · Represents Krishna Varshith
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-full flex items-center justify-center transition-colors"
                style={{ color: "rgba(255,255,255,0.3)" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.08)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                data-testid="button-close-chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.2 }}
                  className={`max-w-[90%] text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === "ai" ? "self-start" : "self-end"
                  }`}
                >
                  {msg.role === "ai" ? (
                    <div
                      className="px-4 py-3 rounded-2xl rounded-tl-sm text-white/80"
                      style={{
                        background: "rgba(255,255,255,0.06)",
                        border: "1px solid rgba(255,255,255,0.08)",
                      }}
                    >
                      {msg.text}
                    </div>
                  ) : (
                    <div
                      className="px-4 py-3 rounded-2xl rounded-tr-sm text-white font-medium"
                      style={{
                        background: "linear-gradient(135deg, #2563eb, #7c3aed)",
                        boxShadow: "0 4px 16px rgba(59,130,246,0.25)",
                      }}
                    >
                      {msg.text}
                    </div>
                  )}
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="self-start px-4 py-3 rounded-2xl rounded-tl-sm"
                  style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }}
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

            {/* Suggestion chips */}
            <AnimatePresence>
              {showChips && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  className="px-4 pb-3 flex flex-wrap gap-2 shrink-0"
                >
                  {CHIPS.map((chip) => (
                    <button
                      key={chip.label}
                      onClick={() => handleSend(chip.query)}
                      className="text-[11px] px-3 py-1.5 rounded-full transition-all duration-200 cursor-pointer text-white/55 hover:text-white"
                      style={{
                        border: "1px solid rgba(255,255,255,0.1)",
                        background: "rgba(255,255,255,0.04)",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.04)")}
                    >
                      {chip.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Input */}
            <div className="p-4 shrink-0" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask me anything about Krishna Varshith…"
                  className="w-full rounded-full pl-4 pr-12 py-3 text-sm text-white placeholder-white/25 outline-none transition-all duration-200"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.09)",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "rgba(59,130,246,0.45)";
                    e.target.style.boxShadow = "0 0 0 3px rgba(59,130,246,0.08)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "rgba(255,255,255,0.09)";
                    e.target.style.boxShadow = "none";
                  }}
                  data-testid="input-chat"
                />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleSend(input)}
                  disabled={!input.trim() || isTyping}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-white disabled:opacity-25 transition-opacity"
                  style={{ background: "linear-gradient(135deg, #2563eb, #7c3aed)" }}
                  data-testid="button-send-chat"
                >
                  <Send className="w-3.5 h-3.5" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating button */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="relative w-14 h-14">
          {/* Spinning ring */}
          <motion.div
            className="absolute -inset-[3px] rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            style={{
              background: "conic-gradient(from 0deg, rgba(59,130,246,0), rgba(59,130,246,0.7), rgba(139,92,246,0.5), rgba(59,130,246,0))",
            }}
          />
          <div className="absolute inset-[1px] rounded-full" style={{ background: "#06080e" }} />
          {/* Pulse */}
          <motion.div
            className="absolute inset-0 rounded-full"
            animate={{ scale: [1, 1.45, 1], opacity: [0.25, 0, 0.25] }}
            transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 0.5 }}
            style={{ background: "rgba(59,130,246,0.3)" }}
          />
          <motion.button
            whileHover={{ scale: 1.08, boxShadow: "0 0 30px rgba(59,130,246,0.5)" }}
            whileTap={{ scale: 0.94 }}
            onClick={() => setIsOpen(!isOpen)}
            className="relative w-14 h-14 rounded-full flex items-center justify-center z-10"
            style={{
              background: "rgba(59,130,246,0.14)",
              border: "1px solid rgba(59,130,246,0.35)",
              backdropFilter: "blur(8px)",
            }}
            data-testid="button-toggle-chat"
            title="Ask Krishna's AI"
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.span key="close"
                  initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <X className="w-5 h-5 text-blue-400" />
                </motion.span>
              ) : (
                <motion.span key="open"
                  initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <Sparkles className="w-5 h-5 text-blue-400" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </>
  );
}
