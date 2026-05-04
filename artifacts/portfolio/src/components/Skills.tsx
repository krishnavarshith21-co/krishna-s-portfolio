import { motion } from "framer-motion";
import { Code2, Server, Database, Brain, Globe, Layout, Cpu, Terminal, Shield, GitBranch } from "lucide-react";

const SKILL_GROUPS = [
  {
    title: "Frontend",
    icon: <Layout className="w-5 h-5 text-primary" />,
    skills: ["HTML", "CSS", "Bootstrap", "JavaScript", "React"],
  },
  {
    title: "Backend",
    icon: <Server className="w-5 h-5 text-primary" />,
    skills: ["APIs", "Express"],
  },
  {
    title: "Database",
    icon: <Database className="w-5 h-5 text-primary" />,
    skills: ["MongoDB", "SQL"],
  },
  {
    title: "Core & ML",
    icon: <Brain className="w-5 h-5 text-primary" />,
    skills: ["Python", "ML Basics", "Git", "DSA", "C++"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 px-6 max-w-6xl mx-auto fade-in-section">
      <div className="mb-12">
        <h2 className="text-3xl font-bold tracking-tight mb-2 text-foreground">Technical Arsenal</h2>
        <div className="h-1 w-12 bg-primary rounded" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {SKILL_GROUPS.map((group, idx) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -2 }}
            transition={{ delay: idx * 0.1, duration: 0.5, hover: { duration: 0.2 } }}
            viewport={{ once: true }}
            className="p-6 rounded-xl glass-card bg-gradient-to-br from-white/[0.03] to-transparent group hover:border-primary/30 transition-colors"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 group-hover:bg-primary/20 transition-colors">
                {group.icon}
              </div>
              <h3 className="text-xl font-bold tracking-tight text-foreground">{group.title}</h3>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-sm rounded bg-muted/10 text-muted-foreground border border-border/50 group-hover:border-border transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}