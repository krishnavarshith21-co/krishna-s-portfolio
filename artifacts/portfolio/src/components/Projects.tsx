import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";

interface CaseStudy {
  number: string;
  title: string;
  tagline: string;
  badge?: string;
  problem: string;
  solution: string;
  architecture: string;
  result: string[];
  tech: string[];
  codeLink: string;
  accentColor: string;
}

const CASE_STUDIES: CaseStudy[] = [
  {
    number: "01",
    title: "Verify.ai",
    tagline: "AI document verification that cuts manual review time by 90%.",
    badge: "Shipped in 4–5 hours",
    problem:
      "Businesses lose hours every day to manual document verification — reviewers checking IDs, certificates, and forms by hand. The process is slow, inconsistent, and doesn't scale.",
    solution:
      "An AI pipeline that accepts any document, extracts structured data using vision models, validates fields against configurable business rules, and returns a structured verdict — all in under 3 seconds.",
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
  },
  {
    number: "02",
    title: "Persona Creator",
    tagline: "Structured LLM chains that generate consistent AI personas in seconds.",
    problem:
      "Creating coherent AI personas — with a consistent voice, backstory, personality traits, and sample dialogue — requires hours of manual prompt iteration. For teams building chatbots or games, this is a serious time drain.",
    solution:
      "A structured generation system that takes a brief user description and produces a fully-formed persona: name, background, personality traits, tone profile, and sample responses. Powered by chained LLM calls with schema enforcement.",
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
  },
  {
    number: "03",
    title: "MediBuddy AI",
    tagline: "A conversational health assistant that handles 50+ medical query types safely.",
    problem:
      "Outside clinic hours, patients have no reliable way to quickly understand symptoms, check medication interactions, or decide if they need emergency care. Generic web searches are unreliable and scary.",
    solution:
      "A conversational AI assistant trained on medical query patterns — triages symptoms, explains medications, and gives actionable guidance — with a safety-first response architecture that always directs serious cases to a professional.",
    architecture:
      "React frontend → Python backend with a multi-intent classifier → query routed to the appropriate response module (symptom checker, drug lookup, triage) → OpenAI API for natural language → MongoDB for session context.",
    result: [
      "Handles 50+ distinct medical query types",
      "Safety-first: serious symptoms always escalate to 'see a doctor'",
      "Sub-2s response time with streaming enabled",
    ],
    tech: ["React", "Python", "FastAPI", "OpenAI API", "MongoDB"],
    codeLink: "https://github.com/krishnavarshith21-co",
    accentColor: "#10b981",
  },
];

function CaseStudyRow({ study, index }: { study: CaseStudy; index: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      viewport={{ once: true }}
      className="border-b border-white/8 last:border-b-0"
      data-testid={`case-study-${index}`}
    >
      {/* Header row — always visible */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left py-10 flex items-start gap-6 group"
        data-testid={`case-study-toggle-${index}`}
      >
        <span
          className="text-xs font-mono font-bold mt-1 shrink-0 tabular-nums"
          style={{ color: study.accentColor }}
        >
          {study.number}
        </span>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <h3 className="text-2xl font-bold text-white tracking-tight">{study.title}</h3>
            {study.badge && (
              <span
                className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
                style={{
                  color: study.accentColor,
                  background: `${study.accentColor}14`,
                  border: `1px solid ${study.accentColor}30`,
                }}
              >
                {study.badge}
              </span>
            )}
          </div>
          <p className="text-white/50 text-base leading-relaxed">{study.tagline}</p>

          <div className="flex flex-wrap gap-2 mt-4">
            {study.tech.map((t) => (
              <span
                key={t}
                className="text-xs px-2.5 py-1 rounded-md text-white/35"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="shrink-0 flex items-center gap-3 mt-1">
          <a
            href={study.codeLink}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-xs text-white/30 hover:text-white/70 flex items-center gap-1 transition-colors"
            data-testid={`link-code-${index}`}
          >
            Code <ArrowUpRight className="w-3 h-3" />
          </a>
          <span className="text-white/20">
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </span>
        </div>
      </button>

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
            <div className="pb-10 pl-10 grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/25 mb-3">Problem</p>
                <p className="text-white/60 text-sm leading-relaxed">{study.problem}</p>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/25 mb-3">Solution</p>
                <p className="text-white/60 text-sm leading-relaxed">{study.solution}</p>
              </div>

              <div className="md:col-span-2">
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/25 mb-3">Architecture</p>
                <p className="text-white/60 text-sm leading-relaxed font-mono">{study.architecture}</p>
              </div>

              <div className="md:col-span-2">
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/25 mb-3">Results</p>
                <ul className="space-y-2">
                  {study.result.map((r) => (
                    <li key={r} className="flex items-start gap-3 text-sm text-white/60">
                      <span className="mt-1.5 w-1 h-1 rounded-full shrink-0" style={{ background: study.accentColor }} />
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
        className="mb-16"
      >
        <p className="text-xs font-bold uppercase tracking-widest text-white/25 mb-3">Selected Work</p>
        <h2 className="text-3xl font-extrabold text-white tracking-tight">Case Studies</h2>
        <p className="mt-3 text-white/35 text-sm max-w-lg">
          Each project is documented with the problem, solution, architecture decisions, and measurable results. Click any row to expand.
        </p>
      </motion.div>

      <div className="border-t border-white/8">
        {CASE_STUDIES.map((study, idx) => (
          <CaseStudyRow key={study.title} study={study} index={idx} />
        ))}
      </div>
    </section>
  );
}
