import { useEffect, useRef } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Metrics } from "@/components/Metrics";
import { Projects } from "@/components/Projects";
import { RecentActivity } from "@/components/RecentActivity";
import { Skills } from "@/components/Skills";
import { GitHubStats } from "@/components/GitHubStats";
import { About } from "@/components/About";
import { Education } from "@/components/Education";
import { Contact } from "@/components/Contact";
import { CTA } from "@/components/CTA";
import { FloatingChat } from "@/components/FloatingChat";

export default function Home() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  // Cursor spotlight — signature interaction
  useEffect(() => {
    const el = spotlightRef.current;
    if (!el) return;

    let raf = 0;
    let cx = -9999;
    let cy = -9999;
    let tx = -9999;
    let ty = -9999;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      cx = lerp(cx, tx, 0.1);
      cy = lerp(cy, ty, 0.1);
      el.style.left = cx + "px";
      el.style.top = cy + "px";
      raf = requestAnimationFrame(animate);
    };

    const move = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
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

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.08 }
    );
    document.querySelectorAll(".fade-in-section").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen w-full relative">
      {/* Cursor spotlight */}
      <div
        ref={spotlightRef}
        className="fixed pointer-events-none z-[2] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 transition-opacity duration-500"
        style={{
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, rgba(59,130,246,0.045) 0%, rgba(139,92,246,0.02) 40%, transparent 70%)",
        }}
        aria-hidden
      />

      <div className="light-sweep-bg" />
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <Metrics />
        <div className="fade-in-section"><About /></div>
        <Projects />
        <RecentActivity />
        <Skills />
        <div className="fade-in-section"><GitHubStats /></div>
        <div className="fade-in-section"><Education /></div>
        <div className="fade-in-section"><Contact /></div>
        <CTA />
      </main>

      <FloatingChat />

      <footer className="py-6 text-center text-xs text-white/15 border-t border-white/5 relative z-10">
        <p>© {new Date().getFullYear()} Krishna Varshith Kamanaboina · Built with React + Framer Motion</p>
      </footer>
    </div>
  );
}
