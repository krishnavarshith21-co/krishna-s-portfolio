import { ArrowRight, Github } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { ParticleCanvas } from "@/components/ParticleCanvas";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 80, damping: 25 });
  const mouseYSpring = useSpring(y, { stiffness: 80, damping: 25 });

  const translateX = useTransform(mouseXSpring, [-0.5, 0.5], ["-12px", "12px"]);
  const translateY = useTransform(mouseYSpring, [-0.5, 0.5], ["-8px", "8px"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[100dvh] flex flex-col items-center justify-center pt-20 overflow-hidden"
    >
      {/* Particle field */}
      <ParticleCanvas />

      {/* Hero glow */}
      <div className="hero-glow" />

      <motion.div
        style={{ x: translateX, y: translateY }}
        className="relative z-10 text-center max-w-3xl px-6"
      >
        {/* Role badge */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium text-primary/80 mb-8"
          style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.2)" }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          Open to new opportunities
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.55 }}
          className="text-6xl md:text-8xl font-extrabold tracking-tight mb-6 leading-none"
        >
          Hi, I'm{" "}
          <span className="text-gradient">Krishna</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.5 }}
          className="mb-4"
        >
          <p className="text-xl md:text-2xl text-foreground font-medium inline-block overflow-hidden whitespace-nowrap border-r-2 border-primary animate-[typing_2s_steps(40,end),blink_.75s_step-end_infinite]">
            I build AI-powered web applications that solve real-world problems.
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.5 }}
          className="text-lg text-white/40 mb-12"
        >
          Focused on APIs, rapid prototyping, and scalable systems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: "0 0 32px rgba(59,130,246,0.45)" }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white transition-all duration-200"
            style={{ background: "linear-gradient(135deg, #3b82f6, #8b5cf6)", boxShadow: "0 0 20px rgba(59,130,246,0.3)" }}
            data-testid="button-view-projects"
          >
            View Projects
            <ArrowRight className="w-4 h-4" />
          </motion.button>

          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            href="https://github.com/krishnavarshith21-co"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white/70 hover:text-white transition-all duration-200"
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
            data-testid="link-github-hero"
          >
            <Github className="w-4 h-4" />
            GitHub
          </motion.a>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="mt-20 flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="w-5 h-8 rounded-full flex items-start justify-center pt-1.5"
            style={{ border: "1px solid rgba(255,255,255,0.15)" }}
          >
            <div className="w-1 h-2 rounded-full" style={{ background: "rgba(255,255,255,0.3)" }} />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
