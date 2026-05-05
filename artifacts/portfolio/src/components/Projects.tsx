import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronUp, Zap, Check, TrendingUp } from "lucide-react";

interface CaseStudy {
  number: string;
  title: string;
  tagline: string;
  buildTime: string;
  status: "Production-ready" | "Prototype";
  outcomeMetric: string;
  problem: string;
  solution: string;
  architecture: string;
  result: string[];
  tech: string[];
  codeLink: string;
  accentColor: string;
  accentMuted: string;
}

const CASE_STUDIES: CaseStudy[] = [
  {
    number: "01",
    title: "Verify.ai",
    tagline: "AI pipeline that validates any document — ID, certificate, or form — in under 3 seconds.",
    buildTime: "4–5 hrs",
    status: "Production-ready",
    outcomeMetric: "90% faster verification",
    problem:
      "Businesses lose hours every day to manual document verification — reviewers checking IDs, certificates, and forms by hand. The process is slow, inconsistent, and doesn't scale.",
    solution:
      "An AI pipeline that accepts any document, extracts structured data using vision models, validates fields against configurable business rules, and returns a structured verdict in under 3 seconds.",
    architecture:
      "React frontend → FastAPI backend → OpenAI Vision API for OCR and field extraction → custom rule-validation engine → MongoDB for audit logging. Fully stateless API design so it scales horizontally without any infrastructure changes.",
    result: [
      "90% reduction in manual verification time",
      "Shipped solo, production-ready, in under 5 hours",
      "Stateless API handles parallel requests without bottleneck",
    ],
    tech: ["React", "FastAPI", "Python", "OpenAI Vision API", "MongoDB"],
    codeLink: "https://github.com/krishnavarshith21-co",
    accentColor: "#3b82f6",
    accentMuted: "rgba(59,130,246,0.08)",
  },
  {
    number: "02",
    title: "Persona Creator",
    tagline: "Chained LLM calls that generate consistent, schema-validated AI personas from a one-liner.",
    buildTime: "Solo build",
    status: "Production-ready",
    outcomeMetric: "Full persona in <10s",
    problem:
      "Creating coherent AI personas — with consistent voice, backstory, personality traits, and sample dialogue — requires hours of manual prompt iteration. A serious time drain for teams building chatbots or games.",
    solution:
      "A structured generation system that takes a brief description and produces a fully-formed persona: name, background, personality traits, tone profile, and sample responses. Powered by two-pass LLM chains with Zod schema enforcement.",
    architecture:
      "Next.js frontend with server-side prompt orchestration → OpenAI Chat API with a two-pass chain (outline → full persona) → Zod schema validation to enforce persona structure → streamed responses so the UI feels instant.",
    result: [
      "Full, consistent persona generated in under 10 seconds",
      "Zero hallucination on required schema fields with validation layer",
      "Extensible prompt architecture — new persona types added in minutes",
    ],
    tech: ["Next.js", "TypeScript", "OpenAI API", "Zod", "Tailwind CSS"],
    codeLink: "https://github.com/krishnavarshith21-co",
    accentColor: "#8b5cf6",
    accentMuted: "rgba(139,92,246,0.08)",
  },
  {
    number: "03",
    title: "MediBuddy AI",
    tagline: "Multi-intent health assistant with safety-first triage and sub-2s streaming responses.",
    buildTime: "Solo build",
    status: "Production-ready",
    outcomeMetric: "50+ query types handled",
    problem:
      "Outside clinic hours, patients have no reliable way to understand symptoms, check medication interactions, or decide if they need emergency care. Generic web searches are unreliable and anxiety-inducing.",
    solution:
      "A conversational AI assistant that triages symptoms, explains medications, and gives actionable guidance — with a safety-first architecture that always escalates serious cases to a medical professional.",
    architecture:
      "React frontend → Python backend with multi-intent classifier → query routed to appropriate response module (symptom checker, drug lookup, triage) → OpenAI API for language → MongoDB for session context.",
    result: [
      "Handles 50+ distinct medical query types",
      "Safety-first: serious symptoms always escalate to 'see a doctor'",
      "Sub-2s response time with streaming enabled",
    ],
    tech: ["React", "Python", "FastAPI", "OpenAI API", "MongoDB"],
    codeLink: "https://github.com/krishnavarshith21-co",
    accentColor: "#10b981",
    accentMuted: "rgba(16,185,129,0.08)",
  },
];

function CaseStudyCard({ study, index }: { study: CaseStudy; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.45 }}
      viewport={{ once: true }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={() => setExpanded(!expanded)}
      whileHover={expanded ? {} : { y: -3 }}
      className="group relative rounded-2xl cursor-pointer overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.03)",
        border: `1px solid ${hovered || expanded ? study.accentColor + "30" : "rgba(255,255,255,0.07)"}`,
        boxShadow: hovered || expanded ? `0 12px 40px ${study.accentColor}0d` : "none",
        transition: "border-color 0.25s ease, box-shadow 0.25s ease",
      }}
      data-testid={`case-study-card-${index}`}
    >
      {/* Left accent bar */}
      <div
        className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-2xl"
        style={{
          background: study.accentColor,
          opacity: hovered || expanded ? 1 : 0,
          transition: "opacity 0.25s ease",
        }}
      />

      <div className="p-6 pb-0">
        {/* Title row */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-start gap-3">
            <span
              className="text-[11px] font-mono font-bold mt-0.5 shrink-0"
              style={{ color: study.accentColor }}
            >
              {study.number}
            </span>
            <h3 className="text-lg font-bold text-white tracking-tight">{study.title}</h3>
          </div>
          <div className="shrink-0 flex items-center gap-3">
            <a
              href={study.codeLink}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-[11px] text-white/25 hover:text-white/60 flex items-center gap-0.5 transition-colors"
            >
              Code <ArrowUpRight className="w-3 h-3" />
            </a>
            {expanded && (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-white/25">
                <ChevronUp className="w-4 h-4" />
              </motion.span>
            )}
          </div>
        </div>

        {/* Credibility signals — always visible */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span
            className="flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded-md"
            style={{ color: "#f59e0b", background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.15)" }}
          >
            <Zap className="w-2.5 h-2.5" />
            {study.buildTime}
          </span>
          <span
            className="flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded-md"
            style={{ color: "#10b981", background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.15)" }}
          >
            <Check className="w-2.5 h-2.5" />
            {study.status}
          </span>
          <span
            className="flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded-md"
            style={{ color: study.accentColor, background: study.accentMuted, border: `1px solid ${study.accentColor}25` }}
          >
            <TrendingUp className="w-2.5 h-2.5" />
            {study.outcomeMetric}
          </span>
        </div>

        {/* Hover: tagline */}
        <AnimatePresence>
          {(hovered || expanded) && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.18 }}
              className="text-sm text-white/40 leading-relaxed overflow-hidden"
            >
              {study.tagline}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mt-4 pb-6">
          {study.tech.map((t) => (
            <span
              key={t}
              className="text-[10px] px-2 py-0.5 rounded text-white/28"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Expanded case study */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div
              className="mx-6 mb-6 pt-6 grid grid-cols-1 md:grid-cols-2 gap-6"
              style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div>
                <p className="text-[9px] font-bold uppercase tracking-widest text-white/20 mb-2">Problem</p>
                <p className="text-sm text-white/55 leading-relaxed">{study.problem}</p>
              </div>
              <div>
                <p className="text-[9px] font-bold uppercase tracking-widest text-white/20 mb-2">Solution</p>
                <p className="text-sm text-white/55 leading-relaxed">{study.solution}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-[9px] font-bold uppercase tracking-widest text-white/20 mb-2">Architecture</p>
                <p className="text-[11px] text-white/45 leading-relaxed font-mono">{study.architecture}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-[9px] font-bold uppercase tracking-widest text-white/20 mb-3">Results</p>
                <ul className="space-y-1.5">
                  {study.result.map((r) => (
                    <li key={r} className="flex items-start gap-2.5 text-sm text-white/55">
                      <span className="mt-2 w-1 h-1 rounded-full shrink-0" style={{ background: study.accentColor }} />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mb-14"
      >
        <p className="text-[10px] font-bold uppercase tracking-widest text-white/25 mb-3">Selected Work</p>
        <h2 className="text-3xl font-extrabold text-white tracking-tight">Case Studies</h2>
        <p className="mt-3 text-white/35 text-sm">
          Hover to preview · Click to read the full case study.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {CASE_STUDIES.map((study, idx) => (
          <CaseStudyCard key={study.title} study={study} index={idx} />
        ))}
      </div>
    </section>
  );
}
