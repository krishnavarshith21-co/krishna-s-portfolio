import { motion } from "framer-motion";
import { Star } from "lucide-react";

type Level = "Expert" | "Advanced" | "Intermediate";

interface Skill {
  name: string;
  level: Level;
  top?: boolean;
}

const SKILLS: Skill[] = [
  { name: "React", level: "Expert", top: true },
  { name: "Python", level: "Expert", top: true },
  { name: "AI Integration", level: "Expert", top: true },
  { name: "JavaScript", level: "Expert" },
  { name: "REST APIs", level: "Expert" },
  { name: "FastAPI", level: "Advanced" },
  { name: "MongoDB", level: "Advanced" },
  { name: "Next.js", level: "Advanced" },
  { name: "TypeScript", level: "Advanced" },
  { name: "OpenAI API", level: "Advanced" },
  { name: "SQL", level: "Intermediate" },
  { name: "C++", level: "Intermediate" },
  { name: "ML Basics", level: "Intermediate" },
];

const LEVEL_CONFIG: Record<Level, { label: string; bars: number; color: string; bg: string; border: string }> = {
  Expert:       { label: "Expert",       bars: 3, color: "#3b82f6", bg: "rgba(59,130,246,0.12)",  border: "rgba(59,130,246,0.35)" },
  Advanced:     { label: "Advanced",     bars: 2, color: "#8b5cf6", bg: "rgba(139,92,246,0.12)", border: "rgba(139,92,246,0.35)" },
  Intermediate: { label: "Intermediate", bars: 1, color: "#64748b", bg: "rgba(100,116,139,0.1)",  border: "rgba(100,116,139,0.25)" },
};

function LevelDots({ bars, color }: { bars: number; color: string }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="w-1.5 h-1.5 rounded-full transition-all"
          style={{
            background: i <= bars ? color : "rgba(255,255,255,0.1)",
            boxShadow: i <= bars ? `0 0 4px ${color}80` : "none",
          }}
        />
      ))}
    </div>
  );
}

function SkillChip({ skill, index }: { skill: Skill; index: number }) {
  const cfg = LEVEL_CONFIG[skill.level];
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.06, y: -2 }}
      transition={{ delay: index * 0.04, duration: 0.3 }}
      viewport={{ once: true }}
      className="relative flex items-center gap-2.5 px-4 py-2.5 rounded-xl cursor-default"
      style={{
        background: cfg.bg,
        border: `1px solid ${cfg.border}`,
        boxShadow: skill.top ? `0 0 16px ${cfg.color}20` : "none",
      }}
      data-testid={`skill-chip-${skill.name}`}
    >
      {skill.top && (
        <Star
          className="w-3 h-3 shrink-0"
          style={{ color: cfg.color, fill: cfg.color }}
        />
      )}
      <span className="text-sm font-medium text-white/80">{skill.name}</span>
      <LevelDots bars={cfg.bars} color={cfg.color} />
    </motion.div>
  );
}

export function Skills() {
  const expert = SKILLS.filter((s) => s.level === "Expert");
  const advanced = SKILLS.filter((s) => s.level === "Advanced");
  const intermediate = SKILLS.filter((s) => s.level === "Intermediate");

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
        <p className="mt-4 text-white/35 text-sm">
          <span className="inline-flex items-center gap-1.5">
            <Star className="w-3 h-3 text-blue-400" style={{ fill: "#3b82f6" }} />
            = top skill &nbsp;·&nbsp;
          </span>
          three dots = Expert &nbsp;·&nbsp; two = Advanced &nbsp;·&nbsp; one = Intermediate
        </p>
      </motion.div>

      <div className="space-y-10">
        {/* Expert */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-4">Expert</p>
          <div className="flex flex-wrap gap-3">
            {expert.map((s, i) => <SkillChip key={s.name} skill={s} index={i} />)}
          </div>
        </motion.div>

        {/* Advanced */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-bold uppercase tracking-widest text-violet-400 mb-4">Advanced</p>
          <div className="flex flex-wrap gap-3">
            {advanced.map((s, i) => <SkillChip key={s.name} skill={s} index={i} />)}
          </div>
        </motion.div>

        {/* Intermediate */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-bold uppercase tracking-widest text-white/30 mb-4">Intermediate</p>
          <div className="flex flex-wrap gap-3">
            {intermediate.map((s, i) => <SkillChip key={s.name} skill={s} index={i} />)}
          </div>
        </motion.div>

        {/* Code identity block */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="rounded-xl p-5 font-mono text-xs leading-relaxed max-w-sm"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <p className="text-white/20 mb-1">{"// my approach"}</p>
          <p><span className="text-blue-400">const</span> <span className="text-white/70">build</span> <span className="text-white/30">=</span> <span className="text-violet-400">{"{"}</span></p>
          <p className="pl-4"><span className="text-green-400">speed</span><span className="text-white/30">:</span> <span className="text-amber-300">"ship in days, not weeks"</span><span className="text-white/30">,</span></p>
          <p className="pl-4"><span className="text-green-400">focus</span><span className="text-white/30">:</span> <span className="text-amber-300">"real-world impact"</span><span className="text-white/30">,</span></p>
          <p className="pl-4"><span className="text-green-400">stack</span><span className="text-white/30">:</span> <span className="text-amber-300">"AI-first"</span><span className="text-white/30">,</span></p>
          <p><span className="text-violet-400">{"}"}</span></p>
        </motion.div>
      </div>
    </section>
  );
}
