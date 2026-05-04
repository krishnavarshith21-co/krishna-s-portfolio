import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";

export function CTA() {
  return (
    <section className="py-32 px-6 relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 70% 55% at 50% 50%, rgba(59,130,246,0.07) 0%, transparent 70%)",
        }}
      />
      {/* Top divider line */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20"
        style={{ background: "linear-gradient(to bottom, transparent, rgba(59,130,246,0.35), transparent)" }}
      />

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          viewport={{ once: true }}
        >
          <span
            className="inline-block px-3.5 py-1 text-xs font-semibold rounded-full mb-8 text-blue-400"
            style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.22)" }}
          >
            Open to opportunities
          </span>

          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 leading-tight text-white">
            Let's build real-world AI products{" "}
            <span className="text-gradient">that actually matter.</span>
          </h2>

          <p className="text-lg text-white/40 mb-12 max-w-lg mx-auto leading-relaxed">
            I move fast, think in systems, and ship things that work. If you have a hard problem, I want to hear it.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <motion.a
              href="mailto:krishnavarshith21@gmail.com"
              whileHover={{ scale: 1.04, boxShadow: "0 0 48px rgba(59,130,246,0.35)" }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2.5 px-8 py-4 rounded-xl font-semibold text-white transition-all duration-200"
              style={{
                background: "linear-gradient(135deg, #2563eb, #7c3aed)",
                boxShadow: "0 0 28px rgba(59,130,246,0.22)",
              }}
              data-testid="link-cta-email"
            >
              <Mail className="w-4 h-4" />
              Get in Touch
              <ArrowRight className="w-4 h-4" />
            </motion.a>

            <motion.a
              href="https://github.com/krishnavarshith21-co"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2.5 px-8 py-4 rounded-xl font-semibold text-white/55 hover:text-white transition-all duration-200"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
              data-testid="link-cta-github"
            >
              View GitHub
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
