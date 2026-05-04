import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Layers, GitCommit, Zap, Code2 } from "lucide-react";

const METRICS = [
  { value: 5, suffix: "+", label: "Projects Built", icon: Layers, color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" },
  { value: 850, suffix: "+", label: "Contributions", icon: GitCommit, color: "text-violet-400", bg: "bg-violet-500/10 border-violet-500/20" },
  { value: 3, suffix: "", label: "AI Apps Shipped", icon: Zap, color: "text-cyan-400", bg: "bg-cyan-500/10 border-cyan-500/20" },
  { value: 10, suffix: "+", label: "Technologies", icon: Code2, color: "text-green-400", bg: "bg-green-500/10 border-green-500/20" },
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1400;
          const steps = 50;
          const increment = target / steps;
          let current = 0;
          const interval = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(interval);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export function Metrics() {
  return (
    <section className="py-16 px-6 max-w-6xl mx-auto">
      <div
        className="rounded-2xl p-px"
        style={{ background: "linear-gradient(135deg, rgba(59,130,246,0.2), rgba(139,92,246,0.1), rgba(59,130,246,0.05))" }}
      >
        <div className="rounded-2xl px-8 py-10" style={{ background: "rgba(8,8,18,0.8)", backdropFilter: "blur(12px)" }}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {METRICS.map((m, idx) => {
              const Icon = m.icon;
              return (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="flex flex-col items-center text-center gap-3"
                  data-testid={`metric-${idx}`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${m.bg}`}>
                    <Icon className={`w-5 h-5 ${m.color}`} />
                  </div>
                  <div>
                    <p className={`text-3xl font-extrabold tracking-tight ${m.color}`}>
                      <Counter target={m.value} suffix={m.suffix} />
                    </p>
                    <p className="text-sm text-white/40 mt-0.5">{m.label}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
