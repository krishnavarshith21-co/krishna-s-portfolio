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
}

const CATEGORIES: Category[] = [
  {
    id: "frontend",
    label: "Frontend",
    accentColor: "#3b82f6",
    headline: "Interfaces that feel instant.",
    description:
      "I reach for React because it lets me compose fast, ship typed components, and wire AI outputs directly into a reactive UI. Every interface I build is component-driven, type-safe, and optimized for perceived performance — users shouldn't feel the latency of an AI call.",
    stack: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Framer Motion"],
    highlights: [
      { title: "Component-first", detail: "Small, composable, typed — no monolith components" },
      { title: "AI-native UI", detail: "Streaming model output directly into React state" },
      { title: "Perceived speed", detail: "Transitions and skeletons hide latency by design" },
    ],
  },
  {
    id: "backend",
    label: "APIs & Backend",
    accentColor: "#8b5cf6",
    headline: "APIs that scale without surprises.",
    description:
      "I build stateless REST APIs with FastAPI — fast to write, auto-documented, and production-ready from the first commit. MongoDB for flexible document storage; SQL when relational integrity matters. Every endpoint is typed with Pydantic and validated before it touches the database.",
    stack: ["Python", "FastAPI", "MongoDB", "PostgreSQL", "Express.js", "Pydantic"],
    highlights: [
      { title: "Stateless design", detail: "Scales horizontally with zero infrastructure changes" },
      { title: "Contract-first", detail: "Pydantic models enforce the frontend–backend boundary" },
      { title: "Right tool", detail: "MongoDB when schema flexes; SQL when relations matter" },
    ],
  },
  {
    id: "ai",
    label: "AI Integration",
    accentColor: "#10b981",
    headline: "Orchestrate models. Don't train them.",
    description:
      "I connect OpenAI and similar APIs with structured prompt engineering, multi-pass chains, and schema-enforced outputs. Streaming is the default. Fallback chains are always in place. Every model output is validated before it reaches the user — AI fails gracefully, never loudly.",
    stack: ["OpenAI API", "Prompt Engineering", "LangChain", "Zod", "Streaming"],
    highlights: [
      { title: "Two-pass chains", detail: "Outline → validated full output — zero hallucination on schema fields" },
      { title: "Output validation", detail: "Zod schema enforcement before anything reaches the UI" },
      { title: "Graceful failure", detail: "Fallback chains handle model errors without breaking UX" },
    ],
  },
  {
    id: "engineering",
    label: "Engineering",
    accentColor: "#f59e0b",
    headline: "Systems thinking before code.",
    description:
      "Strong DSA fundamentals from C++ give me a base to reason about complexity and optimize critical paths when it actually matters. Git discipline keeps codebases clean and reviewable. I map data flow, failure modes, and scalability before writing the first line — architecture is never an afterthought.",
    stack: ["Git", "DSA", "C++", "System Design", "REST Architecture"],
    highlights: [
      { title: "Design first", detail: "Data flow and failure modes mapped before code is written" },
      { title: "Git discipline", detail: "Clean commits, readable history, intentional branching" },
      { title: "Algorithmic base", detail: "C++ and DSA fundamentals for reasoning about performance" },
    ],
  },
];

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
        <p className="mt-3 text-white/35 text-sm max-w-md">
          Not a list of buzzwords — how I actually think when building.
        </p>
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
          {/* Left sidebar — category nav */}
          <div
            className="md:border-r py-4 px-2 flex md:flex-col gap-1"
            style={{ borderColor: "rgba(255,255,255,0.06)" }}
          >
            {CATEGORIES.map((cat) => {
              const isActive = cat.id === activeId;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveId(cat.id)}
                  className="relative flex items-center gap-3 w-full text-left px-3 py-3 rounded-xl transition-colors duration-200"
                  style={{
                    background: isActive ? `${cat.accentColor}0e` : "transparent",
                  }}
                  data-testid={`category-${cat.id}`}
                >
                  {/* Active indicator */}
                  <div
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] rounded-full transition-all duration-200"
                    style={{
                      height: isActive ? "60%" : "0%",
                      background: cat.accentColor,
                      opacity: isActive ? 1 : 0,
                    }}
                  />
                  <span
                    className="text-sm font-semibold pl-1 transition-colors duration-200"
                    style={{ color: isActive ? cat.accentColor : "rgba(255,255,255,0.30)" }}
                  >
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right content panel */}
          <div className="relative min-h-[320px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeId}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
                className="p-8"
                data-testid="skills-panel"
              >
                {/* Headline */}
                <p
                  className="text-xl font-bold mb-1 tracking-tight"
                  style={{ color: active.accentColor }}
                >
                  {active.headline}
                </p>

                {/* Description */}
                <p className="text-sm text-white/55 leading-relaxed mb-8 max-w-prose">
                  {active.description}
                </p>

                {/* Highlights */}
                <div className="space-y-4 mb-8">
                  {active.highlights.map((h) => (
                    <div key={h.title} className="flex items-start gap-3">
                      <span
                        className="mt-1.5 w-1 h-1 rounded-full shrink-0"
                        style={{ background: active.accentColor }}
                      />
                      <div>
                        <span className="text-sm font-semibold text-white/80">{h.title}</span>
                        <span className="text-sm text-white/35"> — {h.detail}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Stack tags */}
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-widest text-white/20 mb-3">Stack</p>
                  <div className="flex flex-wrap gap-2">
                    {active.stack.map((s) => (
                      <span
                        key={s}
                        className="text-xs px-3 py-1.5 rounded-lg font-medium"
                        style={{
                          color: active.accentColor,
                          background: `${active.accentColor}0e`,
                          border: `1px solid ${active.accentColor}22`,
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      {/* Code philosophy */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        viewport={{ once: true }}
        className="mt-6 rounded-xl p-5 font-mono text-xs leading-loose"
        style={{ background: "rgba(255,255,255,0.018)", border: "1px solid rgba(255,255,255,0.05)" }}
      >
        <p className="text-white/15 mb-1">{"// Philosophy"}</p>
        <p><span className="text-blue-400">const</span> <span className="text-white/45">principle</span> <span className="text-white/18">=</span> <span className="text-violet-400">{"{"}</span></p>
        <p className="pl-5"><span className="text-green-400">shipping</span><span className="text-white/18">:</span> <span className="text-amber-300/75">"faster than you'd expect"</span><span className="text-white/18">,</span></p>
        <p className="pl-5"><span className="text-green-400">quality</span><span className="text-white/18">:</span> <span className="text-amber-300/75">"typed, validated, documented"</span><span className="text-white/18">,</span></p>
        <p className="pl-5"><span className="text-green-400">approach</span><span className="text-white/18">:</span> <span className="text-amber-300/75">"systems thinking first, code second"</span><span className="text-white/18">,</span></p>
        <p><span className="text-violet-400">{"}"}</span></p>
      </motion.div>
    </section>
  );
}
