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
      "I reach for React because it lets me compose fast, ship typed components, and wire AI outputs directly into a reactive UI. Every interface is component-driven, type-safe, and optimized for perceived performance.",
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
      "I build stateless REST APIs with FastAPI — fast to write, auto-documented, production-ready from commit one. MongoDB when schema needs to flex; SQL when relational integrity matters. Every endpoint is typed with Pydantic.",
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
      "I connect OpenAI and similar APIs with structured prompt engineering, multi-pass chains, and schema-enforced outputs. Streaming is the default. Fallback chains always in place. AI fails gracefully, never loudly.",
    stack: ["OpenAI API", "Prompt Engineering", "LangChain", "Zod", "Streaming"],
    highlights: [
      { title: "Two-pass chains", detail: "Outline → validated full output — zero hallucination on schema fields" },
      { title: "Output validation", detail: "Zod schema enforcement before anything touches the UI" },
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
      "Strong DSA fundamentals from C++ let me reason about complexity and optimize critical paths when it matters. I map data flow, failure modes, and scalability before the first line — architecture is never an afterthought.",
    stack: ["Git", "DSA", "C++", "System Design", "REST Architecture"],
    highlights: [
      { title: "Design first", detail: "Data flow and failure modes mapped before code is written" },
      { title: "Git discipline", detail: "Clean commits, readable history, intentional branching" },
      { title: "Algorithmic base", detail: "C++ and DSA fundamentals for reasoning about performance" },
    ],
    flow: ["Problem", "System Design", "Implementation", "Validate", "Ship"],
  },
];

function FlowDiagram({ nodes, accentColor }: { nodes: string[]; accentColor: string }) {
  return (
    <div className="flex items-center flex-wrap gap-1.5">
      {nodes.map((node, i) => (
        <div key={node} className="flex items-center gap-1.5">
          <motion.span
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.07, duration: 0.25 }}
            className="text-[11px] font-medium px-2.5 py-1 rounded-lg whitespace-nowrap"
            style={{
              color: accentColor,
              background: `${accentColor}10`,
              border: `1px solid ${accentColor}28`,
            }}
          >
            {node}
          </motion.span>
          {i < nodes.length - 1 && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.07 + 0.1, duration: 0.2 }}
              className="text-white/18 text-xs font-mono"
            >
              →
            </motion.span>
          )}
        </div>
      ))}
    </div>
  );
}

export function Skills() {
  const [activeId, setActiveId] = useState("frontend");
  const active = CATEGORIES.find((c) => c.id === activeId)!;

  return (
    <section id="skills" className="py-24 px-6 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mb-14"
      >
        <p className="text-[10px] font-bold uppercase tracking-widest text-white/25 mb-3">Technical Approach</p>
        <h2 className="text-3xl font-extrabold text-white tracking-tight">How I Build Systems</h2>
        <p className="mt-3 text-white/30 text-sm">Select a domain to explore the thinking behind it.</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        viewport={{ once: true }}
        className="rounded-2xl overflow-hidden"
        style={{ border: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.015)" }}
      >
        <div className="grid grid-cols-1 md:grid-cols-[200px_1fr]">

          {/* Left sidebar nav */}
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
                  className="relative flex items-center gap-3 w-full text-left px-3 py-3.5 rounded-xl overflow-hidden"
                  data-testid={`category-${cat.id}`}
                >
                  {/* Sliding background pill */}
                  {isActive && (
                    <motion.div
                      layoutId="skill-active-bg"
                      className="absolute inset-0 rounded-xl"
                      style={{ background: `${cat.accentColor}12` }}
                      transition={{ type: "spring", stiffness: 380, damping: 35 }}
                    />
                  )}

                  {/* Sliding left accent bar */}
                  {isActive && (
                    <motion.div
                      layoutId="skill-active-bar"
                      className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full"
                      style={{ background: cat.accentColor }}
                      transition={{ type: "spring", stiffness: 380, damping: 35 }}
                    />
                  )}

                  <span
                    className="relative text-sm font-semibold pl-1 transition-colors duration-200 z-10"
                    style={{ color: isActive ? cat.accentColor : "rgba(255,255,255,0.28)" }}
                  >
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right content panel */}
          <div className="relative min-h-[380px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeId}
                initial={{ opacity: 0, x: 16, filter: "blur(8px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: -12, filter: "blur(8px)" }}
                transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
                className="p-8"
                data-testid="skills-panel"
              >
                {/* Headline */}
                <p className="text-xl font-bold tracking-tight mb-1" style={{ color: active.accentColor }}>
                  {active.headline}
                </p>

                {/* Description */}
                <p className="text-sm text-white/52 leading-relaxed mb-7 max-w-prose">
                  {active.description}
                </p>

                {/* Highlights */}
                <div className="space-y-3.5 mb-8">
                  {active.highlights.map((h, i) => (
                    <motion.div
                      key={h.title}
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.07, duration: 0.25 }}
                      className="flex items-start gap-3"
                    >
                      <span className="mt-2 w-1 h-1 rounded-full shrink-0" style={{ background: active.accentColor }} />
                      <div>
                        <span className="text-sm font-semibold text-white/82">{h.title}</span>
                        <span className="text-sm text-white/32"> — {h.detail}</span>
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
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.05, duration: 0.2 }}
                        className="text-xs px-3 py-1.5 rounded-lg font-medium"
                        style={{
                          color: active.accentColor,
                          background: `${active.accentColor}0d`,
                          border: `1px solid ${active.accentColor}22`,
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

      {/* Philosophy block */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.15, duration: 0.5 }}
        viewport={{ once: true }}
        className="mt-6 rounded-xl p-5 font-mono text-xs leading-loose"
        style={{ background: "rgba(255,255,255,0.018)", border: "1px solid rgba(255,255,255,0.05)" }}
      >
        <p className="text-white/15 mb-1">{"// Philosophy"}</p>
        <p><span className="text-blue-400">const</span> <span className="text-white/42">principle</span> <span className="text-white/16">=</span> <span className="text-violet-400">{"{"}</span></p>
        <p className="pl-5"><span className="text-green-400">shipping</span><span className="text-white/16">:</span> <span className="text-amber-300/70">"faster than you'd expect"</span><span className="text-white/16">,</span></p>
        <p className="pl-5"><span className="text-green-400">quality</span><span className="text-white/16">:</span> <span className="text-amber-300/70">"typed, validated, documented"</span><span className="text-white/16">,</span></p>
        <p className="pl-5"><span className="text-green-400">approach</span><span className="text-white/16">:</span> <span className="text-amber-300/70">"systems thinking first, code second"</span><span className="text-white/16">,</span></p>
        <p><span className="text-violet-400">{"}"}</span></p>
      </motion.div>
    </section>
  );
}
