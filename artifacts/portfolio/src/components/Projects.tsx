import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Zap, Check, TrendingUp } from "lucide-react";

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
      "React frontend → FastAPI backend → OpenAI Vision API for OCR and field extraction → custom rule-validation engine → MongoDB for audit logging. Fully stateless API design so it scales horizontally.",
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
      "A structured generation system that takes a brief description and produces a fully-formed persona: name, background, personality, tone, and sample responses. Two-pass LLM chains with Zod schema enforcement.",
    architecture:
      "Next.js frontend with server-side prompt orchestration → OpenAI Chat API with a two-pass chain (outline → full persona) → Zod schema validation → streamed responses so the UI feels instant.",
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
      "React frontend → Python backend with multi-intent classifier → query routed to appropriate response module (symptom checker, drug lookup, triage) → OpenAI API → MongoDB for session context.",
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

function CaseStudyCard({
  study,
  index,
  isActive,
  isDimmed,
  onActivate,
  sentinelRef,
}: {
  study: CaseStudy;
  index: number;
  isActive: boolean;
  isDimmed: boolean;
  onActivate: (id: string | null) => void;
  sentinelRef: (el: HTMLDivElement | null) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      viewport={{ once: true }}
      animate={{
        opacity: isDimmed ? 0.28 : 1,
        scale: isDimmed ? 0.985 : 1,
        filter: isDimmed ? "blur(2px)" : "blur(0px)",
      }}
      onClick={() => onActivate(isActive ? null : study.number)}
      className="relative cursor-pointer select-none"
      style={{ transformOrigin: "center top" }}
      data-testid={`case-study-${index}`}
    >
      {/* Scroll sentinel — observed by IntersectionObserver */}
      <div ref={sentinelRef} className="absolute top-16 left-0 w-px h-px pointer-events-none" />

      <div
        className="rounded-2xl overflow-hidden"
        style={{
          background: isActive
            ? `linear-gradient(145deg, ${study.accentColor}07 0%, rgba(255,255,255,0.025) 100%)`
            : "rgba(255,255,255,0.025)",
          border: `1px solid ${isActive ? study.accentColor + "45" : "rgba(255,255,255,0.07)"}`,
          boxShadow: isActive
            ? `0 0 0 1px ${study.accentColor}12, 0 28px 70px ${study.accentColor}0f, 0 6px 28px rgba(0,0,0,0.45)`
            : "0 2px 8px rgba(0,0,0,0.15)",
          transition: "border-color 0.35s ease, box-shadow 0.35s ease, background 0.35s ease",
        }}
      >
        {/* Always-visible header */}
        <div className="p-6 md:p-8">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="flex items-start gap-5 flex-1 min-w-0">
              {/* Number + active dot */}
              <div className="flex flex-col items-center gap-2 shrink-0 pt-1">
                <span className="text-[11px] font-mono font-bold" style={{ color: study.accentColor }}>
                  {study.number}
                </span>
                <motion.div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: study.accentColor }}
                  animate={{ opacity: isActive ? 1 : 0, scale: isActive ? 1 : 0.5 }}
                  transition={{ duration: 0.2 }}
                />
              </div>

              <div className="min-w-0">
                <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mb-1">
                  {study.title}
                </h3>
                <p className="text-sm text-white/38 leading-relaxed">{study.tagline}</p>
              </div>
            </div>

            {/* Credibility badges */}
            <div className="flex flex-wrap gap-2 shrink-0">
              <span
                className="flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded-md"
                style={{ color: "#f59e0b", background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.15)" }}
              >
                <Zap className="w-2.5 h-2.5" />
                {study.buildTime}
              </span>
              <span
                className="badge-pulse flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded-md"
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
          </div>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-1.5 mt-5">
            {study.tech.map((t) => (
              <span
                key={t}
                className="text-[10px] px-2 py-0.5 rounded text-white/28"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                {t}
              </span>
            ))}
            <a
              href={study.codeLink}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="group/link text-[10px] text-white/22 hover:text-white/60 flex items-center gap-0.5 ml-auto transition-colors duration-200"
            >
              Code
              <ArrowUpRight className="w-3 h-3 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Expanded case study — blur+height reveal */}
        <AnimatePresence>
          {isActive && (
            <motion.div
              initial={{ height: 0, opacity: 0, filter: "blur(8px)" }}
              animate={{ height: "auto", opacity: 1, filter: "blur(0px)" }}
              exit={{ height: 0, opacity: 0, filter: "blur(8px)" }}
              transition={{ duration: 0.42, ease: [0.4, 0, 0.2, 1] }}
              className="overflow-hidden"
            >
              <div
                className="mx-6 md:mx-8 mb-8 pt-6"
                style={{ borderTop: `1px solid ${study.accentColor}18` }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.3 }}
                  >
                    <p className="text-[9px] font-bold uppercase tracking-widest text-white/20 mb-2">Problem</p>
                    <p className="text-sm text-white/60 leading-relaxed">{study.problem}</p>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15, duration: 0.3 }}
                  >
                    <p className="text-[9px] font-bold uppercase tracking-widest text-white/20 mb-2">Solution</p>
                    <p className="text-sm text-white/60 leading-relaxed">{study.solution}</p>
                  </motion.div>
                </div>

                <motion.div
                  className="mb-6"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.3 }}
                >
                  <p className="text-[9px] font-bold uppercase tracking-widest text-white/20 mb-2">Architecture</p>
                  <p className="text-[11px] text-white/45 leading-relaxed font-mono">{study.architecture}</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25, duration: 0.3 }}
                >
                  <p className="text-[9px] font-bold uppercase tracking-widest text-white/20 mb-3">Results</p>
                  <ul className="space-y-2">
                    {study.result.map((r, i) => (
                      <motion.li
                        key={r}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + i * 0.06, duration: 0.25 }}
                        className="flex items-start gap-2.5 text-sm text-white/60"
                      >
                        <span className="mt-2 w-1 h-1 rounded-full shrink-0" style={{ background: study.accentColor }} />
                        {r}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const sentinelRefs = useRef<(HTMLDivElement | null)[]>([null, null, null]);

  // Auto-focus on scroll: observe each card's sentinel
  useEffect(() => {
    const observers = CASE_STUDIES.map((study, i) => {
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveId(study.number);
        },
        { threshold: 1.0, rootMargin: "-80px 0px -35% 0px" }
      );
      const el = sentinelRefs.current[i];
      if (el) obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // ESC to deactivate
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") setActiveId(null); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <section id="projects" className="py-24 px-6 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <p className="text-[10px] font-bold uppercase tracking-widest text-white/25 mb-3">Selected Work</p>
        <h2 className="text-3xl font-extrabold text-white tracking-tight">Case Studies</h2>
        <p className="mt-3 text-white/30 text-sm">
          Click to focus · Scroll to advance · <kbd className="text-white/20 font-mono text-[10px] px-1.5 py-0.5 rounded" style={{ border: "1px solid rgba(255,255,255,0.1)" }}>Esc</kbd> to exit
        </p>
      </motion.div>

      <div className="space-y-4">
        {CASE_STUDIES.map((study, idx) => (
          <CaseStudyCard
            key={study.title}
            study={study}
            index={idx}
            isActive={activeId === study.number}
            isDimmed={activeId !== null && activeId !== study.number}
            onActivate={setActiveId}
            sentinelRef={(el) => { sentinelRefs.current[idx] = el; }}
          />
        ))}
      </div>
    </section>
  );
}
