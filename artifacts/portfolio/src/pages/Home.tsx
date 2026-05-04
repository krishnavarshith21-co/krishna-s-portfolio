import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { GitHubStats } from "@/components/GitHubStats";
import { About } from "@/components/About";
import { Education } from "@/components/Education";
import { Contact } from "@/components/Contact";
import { FloatingChat } from "@/components/FloatingChat";
import { useScrollFade } from "@/hooks/use-scroll-fade";

export default function Home() {
  useScrollFade();

  return (
    <div className="min-h-screen w-full relative">
      <div className="light-sweep-bg"></div>
      
      <Navbar />
      
      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <GitHubStats />
        <Education />
        <Contact />
      </main>

      <FloatingChat />

      <footer className="py-6 text-center text-sm text-muted-foreground border-t border-border/50 relative z-10">
        <p>© {new Date().getFullYear()} Krishna Varshith Kamanaboina. All rights reserved.</p>
      </footer>
    </div>
  );
}
