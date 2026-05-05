import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Category {
  id: string;
  label: string;
  accentColor: string;
  headline: string;
  description: string;
  stack: string[];
  highlights: { title: string; detail: string }[];
  flow: string[];
}

const CATEGORIES: Category[] = [
  {
    id: "frontend",
    label: "Frontend",
    accentColor: "#3b82f6",
    headline: "Interfaces that feel instant.",
    description:
      "I reach for React because composition is fast and AI outputs wire cleanly into reactive state. Every interface is component-driven, type-safe, and optimized for perceived performance — users shouldn't feel the latency of an AI call.",
    stack: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Framer Motion"],
    highlights: [
      { title: "Component-first", detail: "Small, composable, typed — no monolith components" },
      { title: "AI-native UI", detail: "Streaming model output wired directly into React state" },
      { title: "Perceived speed", detail: "Transitions and skeletons make latency invisible" },
    ],
    flow: ["User Input", "React State", "API Layer", "Rendered UI"],
  },
  {
    id: "backend",
    label: "APIs & Backend",
    accentColor: "#8b5cf6",
    headline: "APIs that scale without surprises.",
    description:
      "FastAPI for typed, auto-documented endpoints — production-ready from commit one. MongoDB when schema needs to flex; SQL when relational integrity matters. Every endpoint validated with Pydantic before it touches the database.",
    stack: ["Python", "FastAPI", "MongoDB", "PostgreSQL", "Express.js", "Pydantic"],
    highlights: [
      { title: "Stateless design", detail: "Scales horizontally with zero infrastructure changes" },
      { title: "Contract-first", detail: "Pydantic models enforce the frontend–backend boundary" },
      { title: "Right tool", detail: "MongoDB when schema flexes; SQL when relations matter" },
    ],
    flow: ["HTTP Request", "Pydantic Validate", "Business Logic", "Database", "Response"],
  },
  {
    id: "ai",
    label: "AI Integration",
    accentColor: "#10b981",
    headline: "Orchestrate models. Don't train them.",
    description:
      "OpenAI APIs with structured prompt chains, schema-enforced outputs, and streaming by default. Fallback paths always in place. Every model output is validated before it reaches the UI — AI fails gracefully, never loudly.",
    stack: ["OpenAI API", "Prompt Engineering", "LangChain", "Zod", "Streaming"],
    highlights: [
      { title: "Two-pass chains", detail: "Outline → validated output — zero hallucination on schema fields" },
      { title: "Output validation", detail: "Zod enforcement before anything touches the UI" },
      { title: "Graceful failure", detail: "Fallback chains handle model errors without breaking UX" },
    ],
    flow: ["User Prompt", "Prompt Chain", "Model API", "Schema Validate", "Streamed UI"],
  },
  {
    id: "engineering",
    label: "Engineering",
    accentColor: "#f59e0b",
    headline: "Systems thinking before code.",
    description:
      "DSA fundamentals from C++ let me reason about complexity and optimize where it matters. I map data flow, failure modes, and scalability before line one. Git discipline keeps codebases clean and reviewable.",
    stack: ["Git", "DSA", "C++", "System Design", "REST Architecture"],
    highlights: [
      { title: "Design first", detail: "Data flow and failure modes mapped before code is written" },
      { title: "Git discipline", detail: "Clean commits, readable history, intentional branching" },
      { title: "Algorithmic base", detail: "C++ and DSA for reasoning about performance" },
    ],
    flow: ["Problem", "System Design", "Implement", "Validate", "Ship"],
  },
];

function FlowConnector({ accentColor, delay }: { accentColor: string; delay: number }) {
  return (
    <div className="relative flex items-center shrink-0" style={{ width: 36, height: 24 }}>
      {/* Static track */}
      <div
        className="absolute top-1/2 left-0 right-0 h-px -translate-y-1/2"
        style={{ background: `${accentColor}18` }}
      />
      {/* Animated fill line */}
      <motion.div
        className="absolute top-1/2 left-0 h-px -translate-y-1/2 origin-left"
        style={{ background: `${accentColor}55`, width: "100%" }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay, duration: 0.2, ease: "easeOut" }}
      />
      {/* Traveling dot — pure opacity + translateX */}
      <motion.div
        className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full"
        style={{ background: accentColor, left: 0 }}
        animate={{ x: [0, 28, 28], opacity: [0, 1, 0] }}
        transition={{
          delay: delay + 0.4,
          duration: 0.55,
          repeat: Infinity,
          repeatDelay: 2.8,
          ease: "easeInOut",
        }}
      />
      {/* Arrowhead */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 leading-none"
        style={{ color: `${accentColor}50`, fontSize: 9, lineHeight: 1 }}
      >
        ▸
      </div>
    </div>
  );
}

function FlowDiagram({ nodes, accentColor }: { nodes: string[]; accentColor: string }) {
  return (
    <div className="flex items-center flex-wrap gap-y-2">
      {nodes.map((node, i) => (
        <div key={node} className="flex items-center">
          <motion.span
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.07, duration: 0.18, ease: "easeOut" }}
            className="text-[11px] font-medium px-2.5 py-1 rounded-lg whitespace-nowrap"
            style={{
              color: accentColor,
              background: `${accentColor}0e`,
              border: `1px solid ${accentColor}26`,
            }}
          >
            {node}
          </motion.span>
          {i < nodes.length - 1 && (
            <FlowConnector accentColor={accentColor} delay={i * 0.07 + 0.12} />
          )}
        </div>
      ))}
    </div>
  );
}

const PANEL_VARIANTS = {
  enter: { opacity: 0, x: 14 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -10 },
};

export function Skills() {
  const [activeId, setActiveId] = useState("frontend");
  const active = CATEGORIES.find((c) => c.id === activeId)!;

  return (
    <section id="skills" className="py-24 px-6 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        viewport={{ once: true }}
        className="mb-14"
      >
        <p className="text-[10px] font-bold uppercase tracking-widest text-white/25 mb-3">Technical Approach</p>
        <h2 className="text-3xl font-extrabold text-white tracking-tight">How I Build Systems</h2>
        <p className="mt-3 text-white/28 text-sm">Select a domain to see the thinking behind it.</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08, duration: 0.35 }}
        viewport={{ once: true }}
        className="rounded-2xl overflow-hidden"
        style={{ border: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.015)" }}
      >
        <div className="grid grid-cols-1 md:grid-cols-[200px_1fr]">

          {/* Left sidebar */}
          <div
            className="relative md:border-r py-4 px-2 flex md:flex-col gap-0.5"
            style={{ borderColor: "rgba(255,255,255,0.06)" }}
          >
            {CATEGORIES.map((cat) => {
              const isActive = cat.id === activeId;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveId(cat.id)}
                  className="relative flex items-center gap-2 w-full text-left px-3 py-3.5 rounded-xl overflow-hidden"
                  data-testid={`category-${cat.id}`}
                >
                  {/* Sliding background */}
                  {isActive && (
                    <motion.div
                      layoutId="skill-active-bg"
                      className="absolute inset-0 rounded-xl"
                      style={{ background: `${cat.accentColor}10` }}
                      transition={{ type: "spring", stiffness: 420, damping: 38 }}
                    />
                  )}
                  {/* Sliding accent bar */}
                  {isActive && (
                    <motion.div
                      layoutId="skill-active-bar"
                      className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full"
                      style={{ background: cat.accentColor }}
                      transition={{ type: "spring", stiffness: 420, damping: 38 }}
                    />
                  )}
                  <span
                    className="relative text-sm font-semibold pl-1 z-10 transition-colors duration-150"
                    style={{ color: isActive ? cat.accentColor : "rgba(255,255,255,0.26)" }}
                  >
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right panel */}
          <div className="relative min-h-[380px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeId}
                variants={PANEL_VARIANTS}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
                className="p-7 md:p-8"
                data-testid="skills-panel"
              >
                {/* Headline */}
                <p className="text-xl font-bold tracking-tight mb-1" style={{ color: active.accentColor }}>
                  {active.headline}
                </p>

                {/* Description */}
                <p className="text-sm text-white/50 leading-relaxed mb-7 max-w-prose">
                  {active.description}
                </p>

                {/* Highlights */}
                <div className="space-y-3 mb-7">
                  {active.highlights.map((h, i) => (
                    <motion.div
                      key={h.title}
                      initial={{ opacity: 0, x: 6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06, duration: 0.18 }}
                      className="flex items-start gap-3"
                    >
                      <span className="mt-2 w-1 h-1 rounded-full shrink-0" style={{ background: active.accentColor }} />
                      <div>
                        <span className="text-sm font-semibold text-white/80">{h.title}</span>
                        <span className="text-sm text-white/30"> — {h.detail}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Flow diagram */}
                <div className="mb-7">
                  <p className="text-[9px] font-bold uppercase tracking-widest text-white/18 mb-3">Data Flow</p>
                  <FlowDiagram nodes={active.flow} accentColor={active.accentColor} />
                </div>

                {/* Stack tags */}
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-widest text-white/18 mb-3">Stack</p>
                  <div className="flex flex-wrap gap-2">
                    {active.stack.map((s, i) => (
                      <motion.span
                        key={s}
                        initial={{ opacity: 0, scale: 0.88 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.04, duration: 0.16 }}
                        className="text-xs px-3 py-1.5 rounded-lg font-medium"
                        style={{
                          color: active.accentColor,
                          background: `${active.accentColor}0c`,
                          border: `1px solid ${active.accentColor}20`,
                        }}
                      >
                        {s}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      {/* Philosophy code block */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.35 }}
        viewport={{ once: true }}
        className="mt-5 rounded-xl p-5 font-mono text-xs leading-loose"
        style={{ background: "rgba(255,255,255,0.016)", border: "1px solid rgba(255,255,255,0.05)" }}
      >
        <p className="text-white/15 mb-1">{"// Philosophy"}</p>
        <p><span className="text-blue-400">const</span> <span className="text-white/40">principle</span> <span className="text-white/15">=</span> <span className="text-violet-400">{"{"}</span></p>
        <p className="pl-5"><span className="text-green-400">shipping</span><span className="text-white/15">:</span> <span className="text-amber-300/65">"faster than you'd expect"</span><span className="text-white/15">,</span></p>
        <p className="pl-5"><span className="text-green-400">quality</span><span className="text-white/15">:</span> <span className="text-amber-300/65">"typed, validated, documented"</span><span className="text-white/15">,</span></p>
        <p className="pl-5"><span className="text-green-400">approach</span><span className="text-white/15">:</span> <span className="text-amber-300/65">"systems thinking first, code second"</span><span className="text-white/15">,</span></p>
        <p><span className="text-violet-400">{"}"}</span></p>
      </motion.div>
    </section>
  );
}
