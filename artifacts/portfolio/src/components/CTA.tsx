import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";

export function CTA() {
  return (
    <section className="py-32 px-6 relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(59,130,246,0.06) 0%, transparent 70%)",
        }}
      />
      {/* Top border line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent via-primary/40 to-transparent" />

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full mb-6 text-primary/80"
            style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.2)" }}>
            Open to opportunities
          </span>

          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
            Ready to build{" "}
            <span className="text-gradient">something great</span>
            {" "}together?
          </h2>

          <p className="text-lg text-white/45 mb-12 max-w-xl mx-auto leading-relaxed">
            I move fast, think in systems, and ship AI-powered products that work. Let's talk.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <motion.a
              href="mailto:krishnavarshith21@gmail.com"
              whileHover={{ scale: 1.04, boxShadow: "0 0 40px rgba(59,130,246,0.35)" }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2.5 px-8 py-4 rounded-xl font-semibold text-white transition-all duration-200"
              style={{ background: "linear-gradient(135deg, #3b82f6, #8b5cf6)", boxShadow: "0 0 24px rgba(59,130,246,0.25)" }}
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
              className="flex items-center gap-2.5 px-8 py-4 rounded-xl font-semibold text-white/70 hover:text-white transition-all duration-200"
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
