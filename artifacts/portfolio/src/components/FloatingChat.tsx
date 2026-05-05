import { useState, useRef, useEffect } from "react";
import { Bot, X, Send, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const INITIAL_MESSAGE = {
  id: 1,
  role: "ai" as const,
  text: "Ask me anything about Krishna's work, stack, or how to reach him.",
};

const CHIPS = [
  { label: "Case studies", query: "what systems have you built" },
  { label: "AI integration approach", query: "how do you integrate AI" },
  { label: "Stack breakdown", query: "what is your stack" },
  { label: "Get in touch", query: "contact" },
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
    lower.includes("about") ||
    lower.includes("tell me")
  ) {
    return {
      reply:
        "Krishna Varshith Kamanaboina — AI application developer, Hyderabad, India.\n\nI design and ship AI-powered systems fast. The focus: real problems, working products, short timelines. Three shipped AI products. Currently open to new opportunities.",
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
        "Three shipped AI products:\n\n• Verify.ai — AI document verification pipeline. Built as a team of 2 in 4–5 hours. Cuts manual review time 90%.\n• Persona Creator — LLM chains that generate consistent AI personas from a one-liner. Schema-validated output.\n• MediBuddy AI — Multi-intent health assistant. Safety-first triage design. 50+ query types handled.\n\nAll production-ready. Full case studies on this page.",
      scrollTo: "projects",
    };
  }

  if (lower.includes("project") || lower.includes("work") || lower.includes("portfolio") || lower.includes("case stud")) {
    return {
      reply:
        "Three AI products: Verify.ai (doc verification), Persona Creator (AI personas), MediBuddy AI (health assistant).\n\nEach case study documents the problem, architecture decisions, and results. Click any card to expand the full breakdown.",
      scrollTo: "projects",
    };
  }

  if (lower.includes("ai integration") || lower.includes("integrate ai") || lower.includes("how do you approach")) {
    return {
      reply:
        "I don't train models — I orchestrate them.\n\nApproach: classify the query type → route to the right prompt structure → validate output against a schema before it reaches the UI → stream the response.\n\nOpenAI API, structured prompt chains, Zod for output validation, fallback paths for every failure mode. AI should degrade gracefully.",
    };
  }

  if (lower.includes("skill") || lower.includes("tech") || lower.includes("stack") || lower.includes("language") || lower.includes("framework")) {
    return {
      reply:
        "Core: React + TypeScript (frontend), Python + FastAPI (backend), MongoDB + SQL (data), OpenAI API (AI).\n\nTool selection follows the problem: React for composition speed, FastAPI for typed auto-documented APIs, MongoDB when schema flexes, SQL when relationships matter.",
      scrollTo: "skills",
    };
  }

  if (
    lower.includes("contact") ||
    lower.includes("reach") ||
    lower.includes("hire") ||
    lower.includes("available") ||
    lower.includes("email") ||
    lower.includes("in touch")
  ) {
    return {
      reply:
        "Direct contact:\n\n📧 krishnavarshith21@gmail.com\n📞 +91 91217 23108\n\nBased in Hyderabad. Open to remote globally, on-site in India. Quick to respond.",
      scrollTo: "contact",
    };
  }

  if (lower.includes("how fast") || lower.includes("ship") || lower.includes("timeline") || lower.includes("speed")) {
    return {
      reply:
        "Verify.ai: idea to deployed product in 4–5 hours, as a team of 2.\n\nThat speed comes from a clear build system — typed API contract first, AI integration second, UI third. For a real engagement, I plan before I build. Once the plan is solid, execution is fast.",
    };
  }

  if (lower.includes("location") || lower.includes("where") || lower.includes("remote") || lower.includes("india")) {
    return {
      reply:
        "Hyderabad, India. Open to fully remote roles anywhere, on-site within India. I work across time zones — async communication is clean, documentation stays current.",
    };
  }

  if (lower.includes("education") || lower.includes("degree") || lower.includes("university") || lower.includes("college")) {
    return {
      reply:
        "Computer Science. 850+ GitHub contributions, three shipped AI products, real production systems.\n\nFormal education provided the foundation. Building things — debugging production, reading docs, shipping — provided the rest.",
    };
  }

  return {
    reply:
      "I build AI-powered web systems that solve real problems, and ship them fast. Ask about specific projects, my AI integration approach, or how to get in touch.",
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
    const delay = Math.max(400, Math.min(reply.length * 1.8, 1200));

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
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-24 right-6 w-[calc(100vw-48px)] md:w-[400px] h-[540px] rounded-2xl flex flex-col overflow-hidden z-50"
            style={{
              background: "rgba(8, 10, 20, 0.98)",
              boxShadow: "0 0 0 1px rgba(255,255,255,0.07), 0 32px 64px rgba(0,0,0,0.65)",
            }}
            data-testid="chat-panel"
          >
            {/* Top gradient line */}
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{ background: "linear-gradient(90deg, transparent, rgba(59,130,246,0.45), rgba(139,92,246,0.3), transparent)" }}
            />

            {/* Header */}
            <div
              className="px-5 py-4 flex items-center justify-between shrink-0"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div className="flex items-center gap-3">
                <div className="relative w-8 h-8 shrink-0">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.22)" }}
                  >
                    <Bot className="w-4 h-4 text-blue-400" />
                  </div>
                  <span
                    className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-green-400 border-2"
                    style={{ borderColor: "#080a14" }}
                  />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white leading-none mb-1">Krishna's AI</h3>
                  <p className="text-[10px] text-white/28 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
                    Online
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-full flex items-center justify-center text-white/28 hover:text-white hover:bg-white/8 transition-colors duration-150"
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
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18 }}
                  className={`max-w-[90%] text-sm leading-relaxed whitespace-pre-line ${msg.role === "ai" ? "self-start" : "self-end"}`}
                >
                  {msg.role === "ai" ? (
                    <div
                      className="px-4 py-3 rounded-2xl rounded-tl-sm text-white/68"
                      style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.07)" }}
                    >
                      {msg.text}
                    </div>
                  ) : (
                    <div
                      className="px-4 py-3 rounded-2xl rounded-tr-sm text-white"
                      style={{
                        background: "linear-gradient(135deg, #1d4ed8, #6d28d9)",
                        boxShadow: "0 3px 12px rgba(29,78,216,0.25)",
                      }}
                    >
                      {msg.text}
                    </div>
                  )}
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.15 }}
                  className="self-start px-4 py-3 rounded-2xl rounded-tl-sm"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.07)" }}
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

            {/* Quick action chips */}
            <AnimatePresence>
              {showChips && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="px-4 pb-3 flex flex-wrap gap-1.5 shrink-0"
                >
                  {CHIPS.map((chip) => (
                    <button
                      key={chip.label}
                      onClick={() => handleSend(chip.query)}
                      className="text-[11px] px-2.5 py-1.5 rounded-lg text-white/42 hover:text-white/80 transition-colors duration-150"
                      style={{ border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.03)" }}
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
                  placeholder="Ask about Krishna's work…"
                  className="w-full rounded-xl pl-4 pr-12 py-3 text-sm text-white placeholder-white/18 outline-none transition-colors duration-150"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                  onFocus={(e) => { e.target.style.borderColor = "rgba(59,130,246,0.35)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.08)"; }}
                  data-testid="input-chat"
                />
                <button
                  onClick={() => handleSend(input)}
                  disabled={!input.trim() || isTyping}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-white disabled:opacity-20 transition-opacity duration-150"
                  style={{ background: "linear-gradient(135deg, #1d4ed8, #6d28d9)" }}
                  data-testid="button-send-chat"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="relative w-14 h-14">
          {/* Conic border */}
          <motion.div
            className="absolute -inset-[2px] rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            style={{ background: "conic-gradient(from 0deg, rgba(59,130,246,0), rgba(59,130,246,0.6), rgba(139,92,246,0.4), rgba(59,130,246,0))" }}
          />
          <div className="absolute inset-[1px] rounded-full" style={{ background: "#080a14" }} />
          {/* Pulse ring — opacity + scale only */}
          <motion.div
            className="absolute inset-0 rounded-full"
            animate={{ scale: [1, 1.4, 1.4], opacity: [0.18, 0, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1.2 }}
            style={{ background: "rgba(59,130,246,0.22)" }}
          />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="relative w-14 h-14 rounded-full flex items-center justify-center z-10"
            style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.28)" }}
            data-testid="button-toggle-chat"
            title="Ask Krishna's AI"
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.14 }}>
                  <X className="w-5 h-5 text-blue-400" />
                </motion.span>
              ) : (
                <motion.span key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.14 }}>
                  <Sparkles className="w-5 h-5 text-blue-400" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
    </>
  );
}
