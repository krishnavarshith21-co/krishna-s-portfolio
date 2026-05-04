import { motion } from "framer-motion";

interface BuildArea {
  name: string;
  description: string;
  stack: string[];
  accentColor: string;
}

const BUILD_AREAS: BuildArea[] = [
  {
    name: "Frontend",
    description:
      "I reach for React because it lets me compose fast, ship typed components, and integrate AI outputs directly into a reactive UI. Every interface I build is component-driven, typed, and optimized for perceived performance — users shouldn't feel the latency of an AI call.",
    stack: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Framer Motion"],
    accentColor: "#3b82f6",
  },
  {
    name: "APIs & Backend",
    description:
      "I build stateless REST APIs with FastAPI — fast to write, auto-documented, and production-ready from the start. I wire MongoDB for flexible document storage and SQL when relational integrity matters. Every endpoint is typed with Pydantic and validated before it touches the database.",
    stack: ["Python", "FastAPI", "MongoDB", "SQL", "Express.js"],
    accentColor: "#8b5cf6",
  },
  {
    name: "AI Integration",
    description:
      "I don't train models — I orchestrate them. I connect OpenAI and similar APIs with structured prompt engineering, multi-pass chains, and schema-enforced outputs. Streaming is the default, fallback chains are always in place, and I validate every model output before it reaches the user.",
    stack: ["OpenAI API", "Prompt Engineering", "LangChain", "Zod Validation", "Streaming"],
    accentColor: "#10b981",
  },
  {
    name: "Engineering Foundation",
    description:
      "Strong DSA fundamentals from C++ give me a base to reason about complexity and optimize critical paths when needed. Git discipline keeps my codebases clean and reviewable. I think in systems before I write code — data flow, failure modes, and scalability are always part of the design.",
    stack: ["Git", "DSA", "C++", "System Design", "REST Architecture"],
    accentColor: "#f59e0b",
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 px-6 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <p className="text-xs font-bold uppercase tracking-widest text-white/25 mb-3">Technical Approach</p>
        <h2 className="text-3xl font-extrabold text-white tracking-tight">How I Build Systems</h2>
        <p className="mt-3 text-white/35 text-sm max-w-lg">
          Not a list of buzzwords — a description of how I actually think and what I reach for when building.
        </p>
      </motion.div>

      <div className="space-y-0 border-t border-white/8">
        {BUILD_AREAS.map((area, idx) => (
          <motion.div
            key={area.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08, duration: 0.5 }}
            viewport={{ once: true }}
            className="py-10 border-b border-white/8 grid grid-cols-1 md:grid-cols-[200px_1fr] gap-6 md:gap-16"
            data-testid={`build-area-${idx}`}
          >
            <div className="shrink-0">
              <p
                className="text-sm font-bold mb-1"
                style={{ color: area.accentColor }}
              >
                {area.name}
              </p>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {area.stack.map((s) => (
                  <span
                    key={s}
                    className="text-[10px] font-medium px-2 py-0.5 rounded text-white/40"
                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <p className="text-white/55 text-sm leading-relaxed">{area.description}</p>
          </motion.div>
        ))}
      </div>

      {/* Engineering philosophy footer */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        viewport={{ once: true }}
        className="mt-12 rounded-xl p-6 font-mono text-xs leading-loose"
        style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
      >
        <p className="text-white/20 mb-2">{"// Philosophy"}</p>
        <p><span className="text-blue-400">const</span> <span className="text-white/60">principle</span> <span className="text-white/25">=</span> <span className="text-violet-400">{"{"}</span></p>
        <p className="pl-5"><span className="text-green-400">shipping</span><span className="text-white/25">:</span> <span className="text-amber-300">"faster than you'd expect"</span><span className="text-white/25">,</span></p>
        <p className="pl-5"><span className="text-green-400">quality</span><span className="text-white/25">:</span> <span className="text-amber-300">"typed, validated, documented"</span><span className="text-white/25">,</span></p>
        <p className="pl-5"><span className="text-green-400">approach</span><span className="text-white/25">:</span> <span className="text-amber-300">"systems thinking first, code second"</span><span className="text-white/25">,</span></p>
        <p><span className="text-violet-400">{"}"}</span></p>
      </motion.div>
    </section>
  );
}
