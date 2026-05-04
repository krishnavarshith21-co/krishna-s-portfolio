import { Github } from "lucide-react";
import { Link } from "wouter";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 backdrop-blur-md bg-background/50 border-b border-border/50">
      <div className="flex items-center gap-3">
        <Link href="/" className="font-semibold text-foreground hover:text-primary transition-colors data-testid='link-home'">
          Krishna Varshith
        </Link>
        <span className="px-2 py-0.5 text-xs rounded-full bg-primary/10 text-primary border border-primary/20">
          AI Application Developer
        </span>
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
