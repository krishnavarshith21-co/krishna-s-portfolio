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

const sectionVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1] } },
};

function ScrollSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  // Cursor spotlight — lerp-smoothed radial glow
  useEffect(() => {
    const el = spotlightRef.current;
    if (!el) return;

    let raf = 0;
    let cx = -9999, cy = -9999, tx = -9999, ty = -9999;
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      cx = lerp(cx, tx, 0.09);
      cy = lerp(cy, ty, 0.09);
      el.style.left = cx + "px";
      el.style.top = cy + "px";
      raf = requestAnimationFrame(animate);
    };

    const move = (e: MouseEvent) => { tx = e.clientX; ty = e.clientY; el.style.opacity = "1"; };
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
      {/* Cursor spotlight */}
      <div
        ref={spotlightRef}
        className="fixed pointer-events-none z-[2] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 transition-opacity duration-700"
        style={{
          width: "560px",
          height: "560px",
          background:
            "radial-gradient(circle, rgba(59,130,246,0.05) 0%, rgba(139,92,246,0.025) 35%, transparent 70%)",
        }}
        aria-hidden
      />

      <div className="light-sweep-bg" />
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <Metrics />

        <ScrollSection delay={0}>
          <About />
        </ScrollSection>

        {/* Projects has its own internal reveal per card */}
        <Projects />

        <ScrollSection delay={0}>
          <Skills />
        </ScrollSection>

        <ScrollSection delay={0}>
          <GitHubStats />
        </ScrollSection>

        <ScrollSection delay={0}>
          <Education />
        </ScrollSection>

        <ScrollSection delay={0}>
          <Contact />
        </ScrollSection>

        <CTA />
      </main>

      <FloatingChat />

      <footer className="py-6 text-center text-xs text-white/15 border-t border-white/5 relative z-10">
        <p>© {new Date().getFullYear()} Krishna Varshith Kamanaboina · Built with React + Framer Motion</p>
      </footer>
    </div>
  );
}
