import { useRef } from "react";
import { ExternalLink } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const PROJECTS = [
  {
    title: "Verify.ai",
    badge: "Built in 4–5 hours",
    description: "AI-powered document verification platform.",
    tags: ["React", "Python", "AI", "APIs"],
    link: "#",
    color: "from-blue-500/20 to-blue-500/5",
    borderGlow: "group-hover:border-blue-500/30",
  },
  {
    title: "Persona Creator",
    description: "AI character and persona generation tool.",
    tags: ["Next.js", "OpenAI", "Tailwind"],
    link: "#",
    color: "from-purple-500/20 to-purple-500/5",
    borderGlow: "group-hover:border-purple-500/30",
  },
  {
    title: "MediBuddy AI",
    description: "AI-powered medical assistant and health companion.",
    tags: ["AI", "Healthcare", "Web"],
    link: "#",
    color: "from-green-500/20 to-green-500/5",
    borderGlow: "group-hover:border-green-500/30",
  },
];

function ProjectCard({ project, index }: { project: any, index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7.5deg", "-7.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7.5deg", "7.5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6, boxShadow: "0 0 30px rgba(59,130,246,0.15)" }}
      transition={{ delay: index * 0.1, duration: 0.5, hover: { duration: 0.25 } }}
      viewport={{ once: true }}
      className={`group relative rounded-xl glass-card overflow-hidden cursor-pointer transition-colors duration-300 ${project.borderGlow}`}
      data-testid={`project-card-${index}`}
    >
      <div className="shimmer-line" data-testid={`shimmer-${index}`} />
      
      <div className={`relative h-32 bg-gradient-to-b ${project.color} border-b border-border/50`} style={{ transform: "translateZ(20px)" }}>
        <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </div>
      
      <div className="p-6" style={{ transform: "translateZ(30px)" }}>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xl font-semibold text-foreground">{project.title}</h3>
          {project.badge && (
            <span className="px-2.5 py-1 text-[10px] uppercase tracking-wider font-semibold rounded-full bg-primary/10 text-primary border border-primary/20">
              {project.badge}
            </span>
          )}
        </div>
        <p className="text-muted text-sm mb-6">{project.description}</p>
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag: string) => (
            <span key={tag} className="px-2 py-1 text-xs rounded bg-muted/20 text-muted-foreground">
              {tag}
            </span>
          ))}
        </div>
        <div className="flex items-center text-sm font-medium text-primary opacity-80 group-hover:opacity-100 transition-opacity">
          View Project <ExternalLink className="w-3 h-3 ml-1.5" />
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto fade-in-section">
      <div className="mb-12">
        <h2 className="text-3xl font-bold tracking-tight mb-2 text-foreground">Selected Work</h2>
        <div className="h-1 w-12 bg-primary rounded" />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" style={{ perspective: 1000 }}>
        {PROJECTS.map((project, idx) => (
          <ProjectCard key={project.title} project={project} index={idx} />
        ))}
      </div>
    </section>
  );
}