import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Tab {
  id: string;
  label: string;
  accentColor: string;
  description: string;
  stack: string[];
  highlights: string[];
}

const TABS: Tab[] = [
  {
    id: "frontend",
    label: "Frontend",
    accentColor: "#3b82f6",
    description:
      "I reach for React because it lets me compose fast, ship typed components, and integrate AI outputs directly into a reactive UI. Every interface I build is component-driven and optimized for perceived performance — users shouldn't feel the latency of an AI call.",
    stack: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Framer Motion"],
    highlights: [
      "Component-first architecture — small, composable, typed",
      "AI output streaming directly into React state",
      "Perceived performance over raw speed — transitions hide latency",
    ],
  },
  {
    id: "backend",
    label: "APIs & Backend",
    accentColor: "#8b5cf6",
    description:
      "I build stateless REST APIs with FastAPI — fast to write, auto-documented, and production-ready. I wire MongoDB for flexible document storage and SQL when relational integrity matters. Every endpoint is typed with Pydantic and validated before it touches the database.",
    stack: ["Python", "FastAPI", "MongoDB", "SQL", "Express.js", "Pydantic"],
    highlights: [
      "Stateless API design — scales horizontally with zero config",
      "Pydantic models enforce contract between frontend and backend",
      "MongoDB when schema needs to flex; SQL when relations matter",
    ],
  },
  {
    id: "ai",
    label: "AI Integration",
    accentColor: "#10b981",
    description:
      "I don't train models — I orchestrate them. I connect OpenAI and similar APIs with structured prompt engineering, multi-pass chains, and schema-enforced outputs. Streaming is the default, fallback chains are always in place, and every model output is validated before it reaches the user.",
    stack: ["OpenAI API", "Prompt Engineering", "LangChain", "Zod", "Streaming"],
    highlights: [
      "Two-pass chain pattern: outline → validated full output",
      "Schema enforcement with Zod before output touches the UI",
      "Fallback chains — AI fails gracefully, never loudly",
    ],
  },
  {
    id: "engineering",
    label: "Engineering",
    accentColor: "#f59e0b",
    description:
      "Strong DSA fundamentals from C++ give me a base to reason about complexity and optimize critical paths. Git discipline keeps codebases clean and reviewable. I think in systems before I write code — data flow, failure modes, and scalability are part of the design, not afterthoughts.",
    stack: ["Git", "DSA", "C++", "System Design", "REST Architecture"],
    highlights: [
      "Systems thinking first — data flow and failure modes before code",
      "Git discipline — clean commits, readable history",
      "Algorithmic base from C++ and DSA for optimizing critical paths",
    ],
  },
];

export function Skills() {
  const [activeId, setActiveId] = useState("frontend");
  const active = TABS.find((t) => t.id === activeId)!;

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
        <p className="mt-3 text-white/35 text-sm">
          Not a list of buzzwords — how I actually think when building.
        </p>
      </motion.div>

      {/* Tab bar */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.45 }}
        viewport={{ once: true }}
        className="flex flex-wrap gap-2 mb-10"
      >
        {TABS.map((tab) => {
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveId(tab.id)}
              className="relative px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
              style={{
                color: isActive ? tab.accentColor : "rgba(255,255,255,0.35)",
                background: isActive ? `${tab.accentColor}10` : "transparent",
                border: `1px solid ${isActive ? tab.accentColor + "35" : "rgba(255,255,255,0.08)"}`,
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.color = "rgba(255,255,255,0.65)";
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.color = "rgba(255,255,255,0.35)";
              }}
              data-testid={`tab-${tab.id}`}
            >
              {tab.label}
            </button>
          );
        })}
      </motion.div>

      {/* Tab content */}
      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeId}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            className="rounded-2xl p-8"
            style={{
              background: "rgba(255,255,255,0.02)",
              border: `1px solid ${active.accentColor}20`,
            }}
            data-testid="tab-content"
          >
            <div className="grid grid-cols-1 md:grid-cols-[1fr_260px] gap-10">
              {/* Main description */}
              <div>
                <p
                  className="text-[10px] font-bold uppercase tracking-widest mb-4"
                  style={{ color: active.accentColor }}
                >
                  {active.label}
                </p>
                <p className="text-white/65 text-sm leading-relaxed mb-8">{active.description}</p>

                {/* Highlights */}
                <ul className="space-y-3">
                  {active.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3 text-sm text-white/50">
                      <span
                        className="mt-2 w-1 h-1 rounded-full shrink-0"
                        style={{ background: active.accentColor }}
                      />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack tags */}
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/20 mb-4">Stack</p>
                <div className="flex flex-wrap gap-2">
                  {active.stack.map((s) => (
                    <span
                      key={s}
                      className="text-xs px-3 py-1.5 rounded-lg font-medium"
                      style={{
                        color: active.accentColor,
                        background: `${active.accentColor}10`,
                        border: `1px solid ${active.accentColor}25`,
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Code philosophy */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        viewport={{ once: true }}
        className="mt-8 rounded-xl p-5 font-mono text-xs leading-loose"
        style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}
      >
        <p className="text-white/15 mb-1">{"// Philosophy"}</p>
        <p><span className="text-blue-400">const</span> <span className="text-white/50">principle</span> <span className="text-white/20">=</span> <span className="text-violet-400">{"{"}</span></p>
        <p className="pl-5"><span className="text-green-400">shipping</span><span className="text-white/20">:</span> <span className="text-amber-300/80">"faster than you'd expect"</span><span className="text-white/20">,</span></p>
        <p className="pl-5"><span className="text-green-400">quality</span><span className="text-white/20">:</span> <span className="text-amber-300/80">"typed, validated, documented"</span><span className="text-white/20">,</span></p>
        <p className="pl-5"><span className="text-green-400">approach</span><span className="text-white/20">:</span> <span className="text-amber-300/80">"systems thinking first, code second"</span><span className="text-white/20">,</span></p>
        <p><span className="text-violet-400">{"}"}</span></p>
      </motion.div>
    </section>
  );
}
