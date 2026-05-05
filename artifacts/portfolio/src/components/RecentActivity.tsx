import { motion } from "framer-motion";

interface ActivityItem {
  label: string;
  meta: string;
  type: "shipped" | "contribution" | "learning";
  dot: string;
}

const ITEMS: ActivityItem[] = [
  { label: "Shipped Verify.ai", meta: "4–5 hrs · Solo", type: "shipped", dot: "#3b82f6" },
  { label: "Shipped MediBuddy AI", meta: "Full-stack · Prod", type: "shipped", dot: "#10b981" },
  { label: "Shipped Persona Creator", meta: "LLM chains · Zod", type: "shipped", dot: "#8b5cf6" },
  { label: "850+ Contributions", meta: "2025 GitHub", type: "contribution", dot: "#8b5cf6" },
  { label: "AI Integration deep-dive", meta: "Chains · Streaming", type: "learning", dot: "#f59e0b" },
  { label: "FastAPI production APIs", meta: "Typed · Stateless", type: "learning", dot: "#f59e0b" },
];

const TYPE_LABEL: Record<ActivityItem["type"], string> = {
  shipped: "Shipped",
  contribution: "Activity",
  learning: "Built",
};

export function RecentActivity() {
  return (
    <section className="pb-10 px-6 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        viewport={{ once: true }}
        className="flex items-center gap-4 mb-5"
      >
        <p className="text-[10px] font-bold uppercase tracking-widest text-white/20 shrink-0">Recent Activity</p>
        <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.05)" }} />
      </motion.div>

      {/* Horizontal scrollable strip */}
      <div className="overflow-x-auto pb-1 -mx-1">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          viewport={{ once: true }}
          className="flex gap-2 px-1 w-max"
        >
          {ITEMS.map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl shrink-0"
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ background: item.dot, boxShadow: `0 0 5px ${item.dot}50` }}
              />
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-xs font-medium text-white/65 whitespace-nowrap">{item.label}</p>
                  <span
                    className="text-[8px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded"
                    style={{ color: item.dot, background: `${item.dot}12` }}
                  >
                    {TYPE_LABEL[item.type]}
                  </span>
                </div>
                <p className="text-[10px] text-white/25 whitespace-nowrap">{item.meta}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
