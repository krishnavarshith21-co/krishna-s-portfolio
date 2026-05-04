import { useEffect } from "react";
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

export default function Home() {
  // Cursor glow effect
  useEffect(() => {
    const cursor = document.createElement("div");
    cursor.id = "cursor-glow";
    cursor.style.cssText = `
      position: fixed;
      width: 400px;
      height: 400px;
      border-radius: 50%;
      pointer-events: none;
      z-index: 1;
      transform: translate(-50%, -50%);
      background: radial-gradient(circle, rgba(59,130,246,0.04) 0%, transparent 70%);
      transition: opacity 0.3s ease;
      opacity: 0;
    `;
    document.body.appendChild(cursor);

    const move = (e: MouseEvent) => {
      cursor.style.left = e.clientX + "px";
      cursor.style.top = e.clientY + "px";
      cursor.style.opacity = "1";
    };
    const hide = () => { cursor.style.opacity = "0"; };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseleave", hide);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseleave", hide);
      cursor.remove();
    };
  }, []);

  // Scroll fade
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".fade-in-section").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen w-full relative">
      <div className="light-sweep-bg" />
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <Metrics />
        <div className="fade-in-section"><About /></div>
        <Projects />
        <Skills />
        <div className="fade-in-section"><GitHubStats /></div>
        <div className="fade-in-section"><Education /></div>
        <div className="fade-in-section"><Contact /></div>
        <CTA />
      </main>

      <FloatingChat />

      <footer className="py-6 text-center text-xs text-white/20 border-t border-white/5 relative z-10">
        <p>© {new Date().getFullYear()} Krishna Varshith Kamanaboina · Built with React + Framer Motion</p>
      </footer>
    </div>
  );
}
