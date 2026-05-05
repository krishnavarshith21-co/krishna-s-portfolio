import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Zap, Check, TrendingUp } from "lucide-react";

interface CaseStudy {
  number: string;
  title: string;
  tagline: string;
  buildBy: string;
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
    buildBy: "Team of 2",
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
      "Shipped as a team of 2, production-ready, in under 5 hours",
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
    buildBy: "Solo",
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
    buildBy: "Solo",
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

const FADE_TRANSITION = { duration: 0.2, ease: [0.4, 0, 0.2, 1] as const };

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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
      viewport={{ once: true }}
      data-testid={`case-study-${index}`}
    >
      <motion.div
        animate={{ opacity: isDimmed ? 0.28 : 1, scale: isDimmed ? 0.987 : 1 }}
        transition={FADE_TRANSITION}
        onClick={() => onActivate(isActive ? null : study.number)}
        className="relative cursor-pointer select-none"
        style={{ transformOrigin: "center top" }}
      >
        {/* Scroll sentinel */}
        <div
          ref={sentinelRef}
          className="absolute pointer-events-none"
          style={{ top: 56, left: 0, width: 1, height: 1 }}
        />

        <div
          style={{
            borderRadius: "1rem",
            overflow: "hidden",
            background: isActive
              ? `linear-gradient(145deg, ${study.accentColor}07 0%, rgba(255,255,255,0.022) 100%)`
              : "rgba(255,255,255,0.022)",
            border: `1px solid ${isActive ? study.accentColor + "42" : "rgba(255,255,255,0.07)"}`,
            boxShadow: isActive
              ? `0 0 0 1px ${study.accentColor}10, 0 20px 48px ${study.accentColor}0c, 0 4px 20px rgba(0,0,0,0.4)`
              : "0 1px 6px rgba(0,0,0,0.12)",
            transition: "border-color 0.2s, box-shadow 0.2s, background 0.2s",
          }}
        >
          {/* Active left bar */}
          <motion.div
            className="absolute left-0 top-4 bottom-4 w-[2px] rounded-full"
            style={{ background: study.accentColor }}
            animate={{ opacity: isActive ? 1 : 0, scaleY: isActive ? 1 : 0.3 }}
            transition={{ duration: 0.18 }}
          />

          {/* Header */}
          <div className="p-6 md:p-7">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div className="flex items-start gap-5 flex-1 min-w-0">
                <div className="flex flex-col items-center gap-1.5 shrink-0 pt-1">
                  <span className="text-[11px] font-mono font-bold" style={{ color: study.accentColor }}>
                    {study.number}
                  </span>
                  <motion.div
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: study.accentColor }}
                    animate={{ opacity: isActive ? 1 : 0, scale: isActive ? 1 : 0.4 }}
                    transition={{ duration: 0.15 }}
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mb-1">
                    {study.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.36)" }}>
                    {study.tagline}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 shrink-0">
                <span
                  className="flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded-md"
                  style={{ color: "#f59e0b", background: "rgba(245,158,11,0.07)", border: "1px solid rgba(245,158,11,0.14)" }}
                >
                  <Zap className="w-2.5 h-2.5" />
                  {study.buildBy}
                </span>
                <span
                  className="badge-pulse flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded-md"
                  style={{ color: "#10b981", background: "rgba(16,185,129,0.07)", border: "1px solid rgba(16,185,129,0.14)" }}
                >
                  <Check className="w-2.5 h-2.5" />
                  {study.status}
                </span>
                <span
                  className="flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded-md"
                  style={{ color: study.accentColor, background: study.accentMuted, border: `1px solid ${study.accentColor}22` }}
                >
                  <TrendingUp className="w-2.5 h-2.5" />
                  {study.outcomeMetric}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 mt-5">
              {study.tech.map((t) => (
                <span
                  key={t}
                  className="text-[10px] px-2 py-0.5 rounded"
                  style={{
                    color: "rgba(255,255,255,0.26)",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  {t}
                </span>
              ))}
              <a
                href={study.codeLink}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="group/link ml-auto text-[10px] flex items-center gap-0.5 transition-colors duration-150"
                style={{ color: "rgba(255,255,255,0.22)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.22)")}
              >
                Code
                <ArrowUpRight className="w-3 h-3 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Expanded content — height + opacity only, no blur */}
          <AnimatePresence>
            {isActive && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
                className="overflow-hidden"
              >
                <div
                  className="mx-6 md:mx-7 mb-7 pt-5"
                  style={{ borderTop: `1px solid ${study.accentColor}16` }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.08, duration: 0.18 }}
                    >
                      <p className="text-[9px] font-bold uppercase tracking-widest mb-2" style={{ color: "rgba(255,255,255,0.2)" }}>
                        Problem
                      </p>
                      <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.58)" }}>
                        {study.problem}
                      </p>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.12, duration: 0.18 }}
                    >
                      <p className="text-[9px] font-bold uppercase tracking-widest mb-2" style={{ color: "rgba(255,255,255,0.2)" }}>
                        Solution
                      </p>
                      <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.58)" }}>
                        {study.solution}
                      </p>
                    </motion.div>
                  </div>

                  <motion.div
                    className="mb-5"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.16, duration: 0.18 }}
                  >
                    <p className="text-[9px] font-bold uppercase tracking-widest mb-2" style={{ color: "rgba(255,255,255,0.2)" }}>
                      Architecture
                    </p>
                    <p className="text-[11px] leading-relaxed font-mono" style={{ color: "rgba(255,255,255,0.42)" }}>
                      {study.architecture}
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.18 }}
                  >
                    <p className="text-[9px] font-bold uppercase tracking-widest mb-2.5" style={{ color: "rgba(255,255,255,0.2)" }}>
                      Results
                    </p>
                    <ul className="space-y-1.5">
                      {study.result.map((r, i) => (
                        <motion.li
                          key={r}
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.22 + i * 0.05, duration: 0.16 }}
                          className="flex items-start gap-2.5 text-sm"
                          style={{ color: "rgba(255,255,255,0.58)" }}
                        >
                          <span
                            className="mt-2 w-1 h-1 rounded-full shrink-0"
                            style={{ background: study.accentColor }}
                          />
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
    </motion.div>
  );
}

export function Projects() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const sentinelRefs = useRef<(HTMLDivElement | null)[]>([null, null, null]);

  useEffect(() => {
    const observers = CASE_STUDIES.map((study, i) => {
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveId(study.number); },
        { threshold: 1.0, rootMargin: "-80px 0px -35% 0px" }
      );
      const el = sentinelRefs.current[i];
      if (el) obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveId(null);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <section id="projects" className="py-24 px-6 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <p
          className="text-[10px] font-bold uppercase tracking-widest mb-3"
          style={{ color: "rgba(255,255,255,0.25)" }}
        >
          Selected Work
        </p>
        <h2 className="text-3xl font-extrabold text-white tracking-tight">Case Studies</h2>
        <p className="mt-3 text-sm" style={{ color: "rgba(255,255,255,0.28)" }}>
          Click to focus · Scroll to advance ·{" "}
          <kbd
            className="font-mono text-[10px] px-1.5 py-0.5 rounded"
            style={{ color: "rgba(255,255,255,0.18)", border: "1px solid rgba(255,255,255,0.09)" }}
          >
            Esc
          </kbd>{" "}
          to exit
        </p>
      </motion.div>

      <div className="space-y-3">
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
