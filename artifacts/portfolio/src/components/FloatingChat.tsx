import { useState, useRef, useEffect } from "react";
import { Bot, X, Send, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const INITIAL_MESSAGE = {
  id: 1,
  role: "ai" as const,
  text: "I'm an AI built to represent Krishna Varshith Kamanaboina. I can tell you about the systems he's built, how he works, and how to reach him. What would you like to know?",
};

const CHIPS = [
  { label: "What systems have you built?", query: "what systems have you built" },
  { label: "How do you approach AI integration?", query: "how do you approach ai integration" },
  { label: "What's your stack?", query: "what is your stack" },
  { label: "How to reach you?", query: "contact" },
];

function scrollToSection(id: string) {
  setTimeout(() => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, 500);
}

function getAIResponse(text: string): { reply: string; scrollTo?: string } {
  const lower = text.toLowerCase();

  if (
    lower.includes("who are you") ||
    lower.includes("who is krishna") ||
    lower.includes("introduce") ||
    lower.includes("about you") ||
    lower.includes("tell me")
  ) {
    return {
      reply:
        "I'm Krishna Varshith Kamanaboina — an AI application developer based in Hyderabad, India. I design and ship AI-powered systems fast. My focus is the space between a real problem and a working product: I take that gap seriously and close it quickly. I'm currently open to new opportunities.",
    };
  }

  if (
    lower.includes("what do you build") ||
    lower.includes("what you build") ||
    lower.includes("what do you do") ||
    lower.includes("what systems")
  ) {
    return {
      reply:
        "I build AI-powered web systems — full-stack, production-ready, shipped fast. Three recent ones:\n\n• Verify.ai — AI document verification. Built and deployed in 4–5 hours. Cuts manual review time by 90%.\n• Persona Creator — LLM chains that generate consistent AI personas from a one-liner. Schema-validated outputs.\n• MediBuddy AI — Conversational health assistant. Multi-intent classification, safety-first response design.\n\nAll three were built solo, end-to-end.",
      scrollTo: "projects",
    };
  }

  if (lower.includes("project") || lower.includes("work") || lower.includes("portfolio") || lower.includes("case")) {
    return {
      reply:
        "I've shipped three AI products recently. Each one is documented with the problem, my architecture decisions, and the results. The full case studies are on the page — click any row to expand.\n\nShort version: Verify.ai (doc verification), Persona Creator (AI personas), MediBuddy AI (health assistant). All built solo, all production-ready.",
      scrollTo: "projects",
    };
  }

  if (lower.includes("ai integration") || lower.includes("how do you approach")) {
    return {
      reply:
        "I don't train models — I orchestrate them. My approach: understand the query type first, route it to the right prompt structure, validate the output against a schema before it touches the UI, and stream it so the response feels instant.\n\nI use OpenAI's API, structured prompt chains, Zod for output validation, and always build a fallback path. AI should degrade gracefully, not fail loudly.",
    };
  }

  if (lower.includes("skill") || lower.includes("tech") || lower.includes("stack") || lower.includes("language") || lower.includes("framework")) {
    return {
      reply:
        "Core stack: React and TypeScript on the frontend, Python with FastAPI on the backend, MongoDB and SQL for data, OpenAI API for AI integration.\n\nHow I pick tools: React because composition is fast. FastAPI because it's typed, auto-documented, and production-ready. MongoDB when the schema needs to flex, SQL when relationships matter. The stack follows the problem.",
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
        "Best way to reach me:\n\n📧 krishnavarshith21@gmail.com\n📞 +91 91217 23108\n\nI'm based in Hyderabad, India. Open to remote roles globally and on-site in India. I respond quickly.",
      scrollTo: "contact",
    };
  }

  if (lower.includes("how fast") || lower.includes("ship") || lower.includes("timeline") || lower.includes("deadline")) {
    return {
      reply:
        "Fast is a relative term — but I shipped Verify.ai in 4–5 hours from idea to deployed product. That's not a party trick; it's the result of having a clear system for building: typed API first, AI integration second, UI third.\n\nFor a real project, I plan before I write code. But once the plan is solid, I move quickly.",
    };
  }

  if (lower.includes("location") || lower.includes("where") || lower.includes("remote") || lower.includes("india")) {
    return {
      reply:
        "Based in Hyderabad, India. Open to fully remote roles anywhere in the world and on-site roles within India. I work across time zones without issue — I keep async communication clean and documentation current.",
    };
  }

  if (lower.includes("education") || lower.includes("degree") || lower.includes("university") || lower.includes("college")) {
    return {
      reply:
        "I'm studying Computer Science. Honestly, most of what I know I've built through projects — 850+ GitHub contributions, three shipped AI products, and a lot of hours reading docs and debugging production systems. Formal education gave me the foundations; building things gave me the rest.",
    };
  }

  return {
    reply:
      "Good question. The short answer: I build AI-powered web systems that solve real problems, and I ship them fast. Want to know about specific projects, how I approach AI integration, or how to get in touch?",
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
    setMessages((prev) => [...prev, { id: Date.now(), role: "user", text: text.trim() }]);
    setInput("");
    setIsTyping(true);

    const { reply, scrollTo } = getAIResponse(text);
    const delay = Math.max(500, Math.min(reply.length * 2.2, 1400));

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
              background: "rgba(6, 8, 18, 0.97)",
              backdropFilter: "blur(32px)",
              boxShadow: "0 0 0 1px rgba(255,255,255,0.06), 0 40px 80px rgba(0,0,0,0.7)",
            }}
            data-testid="chat-panel"
          >
            {/* Gradient border top */}
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{ background: "linear-gradient(90deg, transparent, rgba(59,130,246,0.5), rgba(139,92,246,0.35), transparent)" }}
            />

            {/* Header */}
            <div
              className="px-5 py-4 flex items-center justify-between shrink-0"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9 shrink-0">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center"
                    style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.25)" }}
                  >
                    <Bot className="w-4 h-4 text-blue-400" />
                  </div>
                  <span
                    className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-400 border-2"
                    style={{ borderColor: "#06080e" }}
                  />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white leading-none mb-1">Krishna's AI</h3>
                  <p className="text-[10px] text-white/30 flex items-center gap-1.5">
                    <motion.span
                      className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block"
                      animate={{ opacity: [1, 0.3, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    Representing Krishna Varshith Kamanaboina
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-full flex items-center justify-center text-white/30 hover:text-white hover:bg-white/8 transition-colors"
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
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`max-w-[90%] text-sm leading-relaxed whitespace-pre-line ${msg.role === "ai" ? "self-start" : "self-end"}`}
                >
                  {msg.role === "ai" ? (
                    <div
                      className="px-4 py-3 rounded-2xl rounded-tl-sm text-white/70"
                      style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
                    >
                      {msg.text}
                    </div>
                  ) : (
                    <div
                      className="px-4 py-3 rounded-2xl rounded-tr-sm text-white"
                      style={{
                        background: "linear-gradient(135deg, #1d4ed8, #6d28d9)",
                        boxShadow: "0 4px 16px rgba(29,78,216,0.3)",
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
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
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

            {/* Chips */}
            <AnimatePresence>
              {showChips && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  className="px-4 pb-3 flex flex-wrap gap-2 shrink-0"
                >
                  {CHIPS.map((chip) => (
                    <button
                      key={chip.label}
                      onClick={() => handleSend(chip.query)}
                      className="text-[11px] px-3 py-1.5 rounded-full text-white/45 hover:text-white transition-all duration-200"
                      style={{ border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.03)" }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.08)")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.03)")}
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
                  placeholder="Ask about Krishna Varshith's work…"
                  className="w-full rounded-full pl-4 pr-12 py-3 text-sm text-white placeholder-white/20 outline-none transition-all duration-200"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                  onFocus={(e) => { e.target.style.borderColor = "rgba(59,130,246,0.4)"; e.target.style.boxShadow = "0 0 0 3px rgba(59,130,246,0.07)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.08)"; e.target.style.boxShadow = "none"; }}
                  data-testid="input-chat"
                />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleSend(input)}
                  disabled={!input.trim() || isTyping}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-white disabled:opacity-20 transition-opacity"
                  style={{ background: "linear-gradient(135deg, #1d4ed8, #6d28d9)" }}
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
          <motion.div
            className="absolute -inset-[3px] rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            style={{ background: "conic-gradient(from 0deg, rgba(59,130,246,0), rgba(59,130,246,0.65), rgba(139,92,246,0.45), rgba(59,130,246,0))" }}
          />
          <div className="absolute inset-[1px] rounded-full" style={{ background: "#06080e" }} />
          <motion.div
            className="absolute inset-0 rounded-full"
            animate={{ scale: [1, 1.45, 1], opacity: [0.2, 0, 0.2] }}
            transition={{ duration: 3, repeat: Infinity, repeatDelay: 1 }}
            style={{ background: "rgba(59,130,246,0.25)" }}
          />
          <motion.button
            whileHover={{ scale: 1.08, boxShadow: "0 0 28px rgba(59,130,246,0.4)" }}
            whileTap={{ scale: 0.94 }}
            onClick={() => setIsOpen(!isOpen)}
            className="relative w-14 h-14 rounded-full flex items-center justify-center z-10"
            style={{ background: "rgba(59,130,246,0.12)", border: "1px solid rgba(59,130,246,0.3)", backdropFilter: "blur(8px)" }}
            data-testid="button-toggle-chat"
            title="Ask Krishna's AI"
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <X className="w-5 h-5 text-blue-400" />
                </motion.span>
              ) : (
                <motion.span key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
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
