export function AmbientBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Dot grid — static, GPU-composited */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Corner accent — top-left, blue. CSS transform only, GPU-composited. */}
      <div
        className="absolute rounded-full"
        style={{
          width: 640,
          height: 640,
          top: "-18%",
          left: "-14%",
          background:
            "radial-gradient(circle, rgba(59,130,246,0.06) 0%, rgba(59,130,246,0.02) 50%, transparent 72%)",
          willChange: "transform",
          animation: "ambient-drift-1 34s ease-in-out infinite",
        }}
      />

      {/* Corner accent — bottom-right, violet */}
      <div
        className="absolute rounded-full"
        style={{
          width: 580,
          height: 580,
          bottom: "-14%",
          right: "-12%",
          background:
            "radial-gradient(circle, rgba(139,92,246,0.055) 0%, rgba(139,92,246,0.018) 50%, transparent 72%)",
          willChange: "transform",
          animation: "ambient-drift-2 40s ease-in-out infinite",
        }}
      />

      {/* Vignette overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 85% at 50% 50%, transparent 45%, rgba(10,10,20,0.65) 100%)",
        }}
      />
    </div>
  );
}
