import { motion } from "framer-motion";

export function AmbientBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Subtle dot grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.055) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          maskImage:
            "radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)",
        }}
      />

      {/* Blob 1 — top-left, blue */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 700,
          height: 700,
          top: "-15%",
          left: "-12%",
          background:
            "radial-gradient(circle, rgba(59,130,246,0.055) 0%, rgba(59,130,246,0.02) 45%, transparent 70%)",
          filter: "blur(40px)",
        }}
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -25, 15, 0],
          scale: [1, 1.06, 0.96, 1],
        }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Blob 2 — bottom-right, violet */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 650,
          height: 650,
          bottom: "-10%",
          right: "-10%",
          background:
            "radial-gradient(circle, rgba(139,92,246,0.05) 0%, rgba(139,92,246,0.018) 45%, transparent 70%)",
          filter: "blur(40px)",
        }}
        animate={{
          x: [0, -35, 20, 0],
          y: [0, 20, -30, 0],
          scale: [1, 0.94, 1.05, 1],
        }}
        transition={{ duration: 32, repeat: Infinity, ease: "easeInOut", delay: 4 }}
      />

      {/* Blob 3 — center, emerald accent */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 500,
          height: 500,
          top: "35%",
          left: "30%",
          background:
            "radial-gradient(circle, rgba(16,185,129,0.028) 0%, rgba(16,185,129,0.008) 50%, transparent 70%)",
          filter: "blur(50px)",
        }}
        animate={{
          x: [0, 25, -15, 0],
          y: [0, -20, 25, 0],
          scale: [1, 1.08, 0.93, 1],
        }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut", delay: 8 }}
      />

      {/* Vignette — keeps edges dark */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 100% 100% at 50% 50%, transparent 50%, rgba(10,10,20,0.7) 100%)",
        }}
      />
    </div>
  );
}
