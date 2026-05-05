import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Metrics } from "@/components/Metrics";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { GitHubStats } from "@/components/GitHubStats";
import { About } from "@/components/About";
import { Education } from "@/components/Education";
import { Contact } from "@/components/Contact";
import { CTA } from "@/components/CTA";
import { FloatingChat } from "@/components/FloatingChat";
import { AmbientBackground } from "@/components/AmbientBackground";

function ScrollSection({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.38, delay, ease: [0.4, 0, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  // Lerp-smoothed cursor spotlight — transform only, no repaints
  useEffect(() => {
    const el = spotlightRef.current;
    if (!el) return;

    let raf = 0;
    let cx = -9999, cy = -9999, tx = -9999, ty = -9999;
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      cx = lerp(cx, tx, 0.085);
      cy = lerp(cy, ty, 0.085);
      el.style.transform = `translate(calc(${cx}px - 50%), calc(${cy}px - 50%))`;
      raf = requestAnimationFrame(animate);
    };

    const move = (e: MouseEvent) => {
      if (tx === -9999) { cx = e.clientX; cy = e.clientY; }
      tx = e.clientX; ty = e.clientY;
      el.style.opacity = "1";
    };
    const hide = () => { el.style.opacity = "0"; };

    animate();
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseleave", hide);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseleave", hide);
    };
  }, []);

  return (
    <div className="min-h-screen w-full relative">
      <AmbientBackground />

      {/* Cursor spotlight — transform only, zero reflow */}
      <div
        ref={spotlightRef}
        className="fixed top-0 left-0 pointer-events-none z-[3] rounded-full opacity-0 transition-opacity duration-700"
        style={{
          width: "560px",
          height: "560px",
          background:
            "radial-gradient(circle, rgba(59,130,246,0.045) 0%, rgba(139,92,246,0.018) 40%, transparent 70%)",
          willChange: "transform",
        }}
        aria-hidden
      />

      <div className="light-sweep-bg" />
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <Metrics />

        <ScrollSection>
          <About />
        </ScrollSection>

        <Projects />

        <ScrollSection>
          <Skills />
        </ScrollSection>

        <ScrollSection>
          <GitHubStats />
        </ScrollSection>

        <ScrollSection>
          <Education />
        </ScrollSection>

        <ScrollSection>
          <Contact />
        </ScrollSection>

        <CTA />
      </main>

      <FloatingChat />

      <footer className="py-6 text-center text-xs text-white/12 border-t border-white/5 relative z-10">
        <p>© {new Date().getFullYear()} Krishna Varshith Kamanaboina · Built with React + Framer Motion</p>
      </footer>
    </div>
  );
}
