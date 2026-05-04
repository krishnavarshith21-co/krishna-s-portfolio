import { useState, useRef } from "react";
import { ExternalLink, X, Check, Play, Github } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";

interface Project {
  title: string;
  badge?: string;
  tagline: string;
  description: string;
  impact: string;
  problem: string;
  solution: string;
  results: string[];
  tags: string[];
  tech: string[];
  demoLink: string;
  codeLink: string;
  color: string;
  accentColor: string;
  borderColor: string;
  glowColor: string;
  previewDeco: string;
}

const PROJECTS: Project[] = [
  {
    title: "Verify.ai",
    badge: "Built in 4–5 hours",
    tagline: "AI-Powered Document Verification",
    description: "Instantly validates documents using AI — no manual review needed.",
    impact: "90% faster verification",
    problem: "Manual document verification is slow, error-prone, and costly. Businesses lose hours reviewing IDs, certificates, and forms.",
    solution: "Built an AI pipeline that extracts, cross-checks, and validates document fields in seconds using computer vision and NLP — all wrapped in a clean web interface.",
    results: [
      "90% reduction in verification time",
      "Production-ready shipped in 4–5 hours",
      "Scalable REST API backend",
    ],
    tags: ["React", "Python", "AI", "APIs"],
    tech: ["React", "Python", "FastAPI", "OpenAI API", "MongoDB"],
    demoLink: "#",
    codeLink: "https://github.com/krishnavarshith21-co",
    color: "from-blue-600/20 via-blue-500/10 to-transparent",
    accentColor: "rgba(59,130,246,0.25)",
    borderColor: "rgba(59,130,246,0.3)",
    glowColor: "rgba(59,130,246,0.15)",
    previewDeco: "#3b82f6",
  },
  {
    title: "Persona Creator",
    tagline: "AI Character & Persona Generator",
    description: "Generate rich, consistent AI personas for any use case in seconds.",
    impact: "Instant persona generation",
    problem: "Creating consistent, detailed AI personas for chatbots, games, or content workflows requires hours of manual prompt engineering.",
    solution: "Built a structured generation system that takes a brief description and produces fully-formed personas with traits, backstory, tone, and sample dialogue — powered by LLM chains.",
    results: [
      "Full persona in under 10 seconds",
      "Consistent character voice across outputs",
      "Extensible prompt architecture",
    ],
    tags: ["Next.js", "OpenAI", "Tailwind"],
    tech: ["Next.js", "OpenAI API", "Tailwind CSS", "TypeScript"],
    demoLink: "#",
    codeLink: "https://github.com/krishnavarshith21-co",
    color: "from-violet-600/20 via-purple-500/10 to-transparent",
    accentColor: "rgba(139,92,246,0.25)",
    borderColor: "rgba(139,92,246,0.3)",
    glowColor: "rgba(139,92,246,0.15)",
    previewDeco: "#8b5cf6",
  },
  {
    title: "MediBuddy AI",
    tagline: "AI Medical Assistant",
    description: "Symptom checking, medication info, and health guidance — all AI-powered.",
    impact: "24/7 health guidance",
    problem: "Patients struggle to understand symptoms, medication interactions, and when to seek care — especially outside clinic hours.",
    solution: "Built a conversational AI health assistant that answers symptom queries, explains medications, and triages concerns — with appropriate safety disclaimers and a clean, accessible UI.",
    results: [
      "Handles 50+ medical query types",
      "Safety-first response architecture",
      "Mobile-responsive interface",
    ],
    tags: ["AI", "Healthcare", "Web"],
    tech: ["React", "Python", "Healthcare APIs", "MongoDB"],
    demoLink: "#",
    codeLink: "https://github.com/krishnavarshith21-co",
    color: "from-emerald-600/20 via-green-500/10 to-transparent",
    accentColor: "rgba(16,185,129,0.25)",
    borderColor: "rgba(16,185,129,0.3)",
    glowColor: "rgba(16,185,129,0.15)",
    previewDeco: "#10b981",
  },
];

function ProjectCard({ project, index, onClick }: { project: Project; index: number; onClick: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 200, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 200, damping: 20 });
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["6deg", "-6deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-6deg", "6deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8, boxShadow: `0 24px 60px ${project.glowColor}, 0 0 0 1px ${project.borderColor}` }}
      transition={{ delay: index * 0.12, duration: 0.5 }}
      viewport={{ once: true }}
      className="group relative rounded-2xl cursor-pointer flex flex-col overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
      }}
      data-testid={`project-card-${index}`}
    >
      {/* Shimmer line */}
      <div className="shimmer-line" />

      {/* Top highlight */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${project.previewDeco}40, transparent)` }} />

      {/* Preview area */}
      <div
        className={`relative h-44 bg-gradient-to-br ${project.color} flex items-center justify-center overflow-hidden`}
        style={{ transform: "translateZ(20px)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}
      >
        {/* Decorative circles */}
        <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full" style={{ background: `radial-gradient(circle, ${project.accentColor} 0%, transparent 70%)` }} />
        <div className="absolute -left-4 -bottom-4 w-24 h-24 rounded-full" style={{ background: `radial-gradient(circle, ${project.accentColor} 0%, transparent 70%)` }} />

        {/* Impact stat */}
        <div className="relative z-10 text-center">
          <p className="text-3xl font-extrabold text-white tracking-tight">{project.impact}</p>
          <p className="text-xs text-white/40 mt-1 uppercase tracking-wider">key result</p>
        </div>

        {/* Reflection overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1" style={{ transform: "translateZ(30px)" }}>
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="text-xl font-bold text-white">{project.title}</h3>
          {project.badge && (
            <span className="shrink-0 px-2.5 py-1 text-[10px] uppercase tracking-wider font-bold rounded-full text-primary"
              style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)" }}>
              {project.badge}
            </span>
          )}
        </div>

        <p className="text-xs text-white/35 font-medium uppercase tracking-wider mb-3">{project.tagline}</p>
        <p className="text-sm text-white/55 mb-5 leading-relaxed flex-1">{project.description}</p>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map((tag) => (
            <span key={tag} className="px-2.5 py-1 text-xs rounded-full text-white/50"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }}>
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-primary group-hover:text-blue-300 transition-colors">
            View Details <ExternalLink className="w-3 h-3" />
          </span>
          <div className="h-3 w-px bg-white/10" />
          <a
            href={project.codeLink}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1.5 text-xs text-white/35 hover:text-white/70 transition-colors"
            data-testid={`link-code-${index}`}
          >
            <Github className="w-3 h-3" /> Code
          </a>
        </div>
      </div>
    </motion.div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
      style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(12px)" }}
      onClick={onClose}
      data-testid="modal-backdrop"
    >
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 32, scale: 0.95 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl"
        style={{
          background: "rgba(8,10,20,0.96)",
          border: `1px solid ${project.borderColor}`,
          boxShadow: `0 0 60px ${project.glowColor}, 0 40px 80px rgba(0,0,0,0.6)`,
        }}
        data-testid="modal-content"
      >
        {/* Modal header / preview */}
        <div className={`relative h-48 bg-gradient-to-br ${project.color} flex items-center justify-center overflow-hidden rounded-t-2xl`}>
          <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full" style={{ background: `radial-gradient(circle, ${project.accentColor} 0%, transparent 70%)` }} />
          <div className="relative z-10 text-center px-8">
            <p className="text-4xl font-extrabold text-white mb-2">{project.impact}</p>
            <p className="text-sm text-white/50">{project.tagline}</p>
          </div>
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-colors z-10"
          data-testid="button-close-modal"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <h2 className="text-2xl font-extrabold text-white">{project.title}</h2>
            {project.badge && (
              <span className="px-2.5 py-1 text-[10px] uppercase tracking-wider font-bold rounded-full text-primary"
                style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)" }}>
                {project.badge}
              </span>
            )}
          </div>

          <div className="space-y-6">
            {/* Problem */}
            <div>
              <h3 className="text-xs uppercase tracking-widest text-white/30 font-semibold mb-2">The Problem</h3>
              <p className="text-white/65 text-sm leading-relaxed">{project.problem}</p>
            </div>

            {/* Solution */}
            <div>
              <h3 className="text-xs uppercase tracking-widest text-white/30 font-semibold mb-2">The Solution</h3>
              <p className="text-white/65 text-sm leading-relaxed">{project.solution}</p>
            </div>

            {/* Tech Stack */}
            <div>
              <h3 className="text-xs uppercase tracking-widest text-white/30 font-semibold mb-3">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="px-3 py-1.5 text-xs font-medium rounded-lg text-white/70"
                    style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)" }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Results */}
            <div>
              <h3 className="text-xs uppercase tracking-widest text-white/30 font-semibold mb-3">Key Results</h3>
              <ul className="space-y-2">
                {project.results.map((r) => (
                  <li key={r} className="flex items-start gap-2.5 text-sm text-white/65">
                    <Check className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-3 mt-8">
            <a
              href={project.demoLink}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all"
              style={{ background: `linear-gradient(135deg, #3b82f6, #8b5cf6)` }}
              data-testid="link-modal-demo"
            >
              <Play className="w-3.5 h-3.5" /> Live Demo
            </a>
            <a
              href={project.codeLink}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white/60 hover:text-white transition-all"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}
              data-testid="link-modal-code"
            >
              <Github className="w-3.5 h-3.5" /> View Code
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <>
      <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <h2 className="text-3xl font-extrabold tracking-tight mb-2 text-white">Selected Work</h2>
          <div className="h-1 w-12 rounded-full" style={{ background: "linear-gradient(90deg, #3b82f6, #8b5cf6)" }} />
          <p className="mt-4 text-white/40 text-sm">Click any card for the full story.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" style={{ perspective: 1200 }}>
          {PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={idx}
              onClick={() => setSelected(idx)}
            />
          ))}
        </div>
      </section>

      <AnimatePresence>
        {selected !== null && (
          <ProjectModal
            project={PROJECTS[selected]}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
