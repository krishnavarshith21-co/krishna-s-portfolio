import { motion } from "framer-motion";

interface TimelineItem {
  date: string;
  title: string;
  detail: string;
  type: "project" | "milestone" | "activity";
  accentColor: string;
}

const TIMELINE: TimelineItem[] = [
  {
    date: "2025",
    title: "Shipped Verify.ai",
    detail: "AI document verification platform — built and deployed solo in 4–5 hours. Production-ready.",
    type: "project",
    accentColor: "#3b82f6",
  },
  {
    date: "2025",
    title: "Shipped MediBuddy AI",
    detail: "Conversational health assistant handling 50+ medical query types with safety-first architecture.",
    type: "project",
    accentColor: "#10b981",
  },
  {
    date: "2025",
    title: "850+ GitHub Contributions",
    detail: "Consistent daily builds across multiple repositories — AI tooling, APIs, and frontend projects.",
    type: "activity",
    accentColor: "#8b5cf6",
  },
  {
    date: "2025",
    title: "Shipped Persona Creator",
    detail: "Structured LLM chain that generates fully-formed AI personas from a one-line description.",
    type: "project",
    accentColor: "#8b5cf6",
  },
  {
    date: "2024",
    title: "Deep-dived into AI integration",
    detail: "Mastered prompt engineering, OpenAI API chains, streaming, and schema-validated model outputs.",
    type: "milestone",
    accentColor: "#f59e0b",
  },
  {
    date: "2024",
    title: "Built production API systems",
    detail: "FastAPI + MongoDB backends — typed, documented, and stateless. Learned to ship what works, not what's perfect.",
    type: "milestone",
    accentColor: "#f59e0b",
  },
];

const TYPE_LABEL: Record<TimelineItem["type"], string> = {
  project: "Project",
  milestone: "Milestone",
  activity: "Activity",
};

export function Timeline() {
  const years = [...new Set(TIMELINE.map((i) => i.date))];

  return (
    <section className="py-24 px-6 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <p className="text-xs font-bold uppercase tracking-widest text-white/25 mb-3">Activity</p>
        <h2 className="text-3xl font-extrabold text-white tracking-tight">What I've Built Recently</h2>
        <p className="mt-3 text-white/35 text-sm">A running log of shipped work and milestones.</p>
      </motion.div>

      <div className="space-y-12">
        {years.map((year) => (
          <div key={year}>
            <p className="text-xs font-bold uppercase tracking-widest text-white/20 mb-6">{year}</p>
            <div className="space-y-0 border-l border-white/8 pl-6">
              {TIMELINE.filter((item) => item.date === year).map((item, idx) => (
                <motion.div
                  key={`${year}-${item.title}`}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.08, duration: 0.45 }}
                  viewport={{ once: true }}
                  className="relative pb-8 last:pb-0"
                  data-testid={`timeline-item-${year}-${idx}`}
                >
                  {/* Dot */}
                  <div
                    className="absolute -left-[25px] top-1 w-2 h-2 rounded-full ring-2"
                    style={{
                      background: item.accentColor,
                      ringColor: `${item.accentColor}30`,
                      boxShadow: `0 0 8px ${item.accentColor}50`,
                    }}
                  />

                  <div className="flex items-start gap-3">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="text-sm font-semibold text-white/80">{item.title}</h3>
                        <span
                          className="text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded"
                          style={{
                            color: item.accentColor,
                            background: `${item.accentColor}12`,
                          }}
                        >
                          {TYPE_LABEL[item.type]}
                        </span>
                      </div>
                      <p className="text-sm text-white/35 leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
