import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Layout, Server, Database, Brain } from "lucide-react";

const SKILL_BARS = [
  { name: "React / JavaScript", level: 82, color: "#61dafb", group: "Frontend" },
  { name: "HTML & CSS", level: 90, color: "#3b82f6", group: "Frontend" },
  { name: "Python", level: 85, color: "#f7c948", group: "Core" },
  { name: "REST APIs", level: 80, color: "#8b5cf6", group: "Backend" },
  { name: "MongoDB", level: 72, color: "#4db33d", group: "Database" },
  { name: "SQL", level: 68, color: "#00758f", group: "Database" },
  { name: "ML Basics", level: 60, color: "#f97316", group: "Core" },
  { name: "Git / DSA", level: 75, color: "#a78bfa", group: "Core" },
];

const FLOATING_CHIPS = [
  { label: "React", color: "rgba(97,218,251,0.15)", border: "rgba(97,218,251,0.3)", icon: Layout },
  { label: "Python", color: "rgba(247,201,72,0.15)", border: "rgba(247,201,72,0.3)", icon: Brain },
  { label: "FastAPI", color: "rgba(139,92,246,0.15)", border: "rgba(139,92,246,0.3)", icon: Server },
  { label: "MongoDB", color: "rgba(77,179,61,0.15)", border: "rgba(77,179,61,0.3)", icon: Database },
  { label: "OpenAI", color: "rgba(16,185,129,0.15)", border: "rgba(16,185,129,0.3)", icon: Brain },
  { label: "JavaScript", color: "rgba(251,191,36,0.15)", border: "rgba(251,191,36,0.3)", icon: Layout },
  { label: "SQL", color: "rgba(0,117,143,0.15)", border: "rgba(0,117,143,0.3)", icon: Database },
  { label: "Git", color: "rgba(249,115,22,0.15)", border: "rgba(249,115,22,0.3)", icon: Server },
  { label: "Bootstrap", color: "rgba(102,16,242,0.15)", border: "rgba(102,16,242,0.3)", icon: Layout },
  { label: "C++", color: "rgba(59,130,246,0.15)", border: "rgba(59,130,246,0.3)", icon: Brain },
];

function SkillBar({ skill, delay }: { skill: typeof SKILL_BARS[0]; delay: number }) {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          setTimeout(() => setWidth(skill.level), delay * 1000);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [skill.level, delay]);

  return (
    <div ref={ref} className="space-y-1.5" data-testid={`skill-bar-${skill.name}`}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-white/75">{skill.name}</span>
        <span className="text-xs font-bold" style={{ color: skill.color }}>{skill.level}%</span>
      </div>
      <div className="h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.07)" }}>
        <div
          className="h-full rounded-full transition-all"
          style={{
            width: `${width}%`,
            background: `linear-gradient(90deg, ${skill.color}80, ${skill.color})`,
            boxShadow: `0 0 8px ${skill.color}60`,
            transitionDuration: "1.2s",
            transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        />
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mb-14"
      >
        <h2 className="text-3xl font-extrabold tracking-tight mb-2 text-white">Technical Arsenal</h2>
        <div className="h-1 w-12 rounded-full" style={{ background: "linear-gradient(90deg, #3b82f6, #8b5cf6)" }} />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Animated bars */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="rounded-2xl p-8 space-y-5"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <h3 className="text-sm font-semibold text-white/40 uppercase tracking-widest mb-6">Proficiency</h3>
          {SKILL_BARS.map((skill, idx) => (
            <SkillBar key={skill.name} skill={skill} delay={idx * 0.08} />
          ))}
        </motion.div>

        {/* Floating chips */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <h3 className="text-sm font-semibold text-white/40 uppercase tracking-widest mb-6">Technologies</h3>
          <div className="flex flex-wrap gap-3">
            {FLOATING_CHIPS.map((chip, idx) => {
              const Icon = chip.icon;
              return (
                <motion.div
                  key={chip.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.08, y: -2 }}
                  transition={{ delay: idx * 0.05, duration: 0.35 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-white/70 cursor-default transition-colors"
                  style={{
                    background: chip.color,
                    border: `1px solid ${chip.border}`,
                  }}
                  data-testid={`chip-${chip.label}`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {chip.label}
                </motion.div>
              );
            })}
          </div>

          {/* Code snippet decoration */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            viewport={{ once: true }}
            className="mt-8 rounded-xl p-5 font-mono text-xs leading-relaxed"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            <p className="text-white/20 mb-1">{"// What I build"}</p>
            <p><span className="text-blue-400">const</span> <span className="text-white/70">krishna</span> <span className="text-white/30">=</span> <span className="text-violet-400">{"{"}</span></p>
            <p className="pl-4"><span className="text-green-400">role</span><span className="text-white/30">:</span> <span className="text-amber-300">"AI Application Developer"</span><span className="text-white/30">,</span></p>
            <p className="pl-4"><span className="text-green-400">ships</span><span className="text-white/30">:</span> <span className="text-amber-300">"fast"</span><span className="text-white/30">,</span></p>
            <p className="pl-4"><span className="text-green-400">focus</span><span className="text-white/30">:</span> <span className="text-amber-300">"AI-powered products"</span><span className="text-white/30">,</span></p>
            <p><span className="text-violet-400">{"}"}</span></p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
