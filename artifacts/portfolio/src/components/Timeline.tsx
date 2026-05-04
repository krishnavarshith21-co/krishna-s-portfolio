import { motion } from "framer-motion";

interface TimelineItem {
  year: string;
  title: string;
  detail: string;
  type: "project" | "milestone" | "activity";
  accentColor: string;
}

const TIMELINE: TimelineItem[] = [
  { year: "2025", title: "Shipped Verify.ai", detail: "AI doc verification · Solo · 4–5 hrs", type: "project", accentColor: "#3b82f6" },
  { year: "2025", title: "Shipped MediBuddy AI", detail: "Health assistant · 50+ query types", type: "project", accentColor: "#10b981" },
  { year: "2025", title: "850+ GitHub Contributions", detail: "AI tooling, APIs, frontend work", type: "activity", accentColor: "#8b5cf6" },
  { year: "2025", title: "Shipped Persona Creator", detail: "LLM chain · Schema-validated personas", type: "project", accentColor: "#8b5cf6" },
  { year: "2024", title: "Mastered AI integration", detail: "Prompt engineering, chains, streaming", type: "milestone", accentColor: "#f59e0b" },
  { year: "2024", title: "Built production API systems", detail: "FastAPI + MongoDB · Typed & stateless", type: "milestone", accentColor: "#f59e0b" },
];

const TYPE_COLORS: Record<TimelineItem["type"], string> = {
  project: "#3b82f6",
  milestone: "#f59e0b",
  activity: "#8b5cf6",
};

export function Timeline() {
  return (
    <section className="py-16 px-6 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mb-10"
      >
        <p className="text-[10px] font-bold uppercase tracking-widest text-white/25 mb-2">Activity</p>
        <h2 className="text-xl font-bold text-white tracking-tight">What I've Built Recently</h2>
      </motion.div>

      {/* Compact horizontal grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {TIMELINE.map((item, idx) => (
          <motion.div
            key={`${item.year}-${item.title}`}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.06, duration: 0.4 }}
            viewport={{ once: true }}
            className="flex items-start gap-3 rounded-xl p-4"
            style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
            data-testid={`timeline-item-${idx}`}
          >
            {/* Dot */}
            <div
              className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
              style={{ background: item.accentColor, boxShadow: `0 0 6px ${item.accentColor}60` }}
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <p className="text-sm font-semibold text-white/75 truncate">{item.title}</p>
                <span
                  className="text-[8px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded shrink-0"
                  style={{ color: TYPE_COLORS[item.type], background: `${TYPE_COLORS[item.type]}12` }}
                >
                  {item.year}
                </span>
              </div>
              <p className="text-xs text-white/30 mt-0.5 leading-relaxed">{item.detail}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
