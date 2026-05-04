import { Github } from "lucide-react";
import { Link } from "wouter";
import { useState, useEffect } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 transition-all duration-300 ${
      scrolled ? "bg-background/80 backdrop-blur-xl border-b border-border/50" : "bg-transparent border-b border-transparent"
    }`}>
      <div className="flex items-center gap-3">
        <Link href="/" className="font-semibold text-foreground hover:text-primary transition-colors data-testid='link-home'">
          Krishna Varshith
        </Link>
        <span className="px-2 py-0.5 text-xs rounded-full bg-primary/10 text-primary border border-primary/20 hidden sm:inline-block">
          AI Application Developer
        </span>
      </div>
      
      <div className="hidden md:flex items-center gap-6">
        <a href="#projects" className="text-sm text-muted-foreground hover:text-foreground transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-primary after:transition-all hover:after:w-full">Projects</a>
        <a href="#skills" className="text-sm text-muted-foreground hover:text-foreground transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-primary after:transition-all hover:after:w-full">Skills</a>
        <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-primary after:transition-all hover:after:w-full">Contact</a>
      </div>

      <div>
        <a 
          href="https://github.com/krishnavarshith21-co" 
          target="_blank" 
          rel="noreferrer"
          className="text-muted hover:text-foreground transition-colors"
          data-testid="link-github-nav"
        >
          <Github className="w-5 h-5" />
        </a>
      </div>
    </nav>
  );
}