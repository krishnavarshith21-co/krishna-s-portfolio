import { ArrowRight, Github } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex flex-col items-center justify-center pt-20 overflow-hidden fade-in-section">
      <div className="hero-glow"></div>
      
      <div className="relative z-10 text-center max-w-3xl px-6">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
        >
          Hi, I'm <span className="text-gradient">Krishna</span>
        </motion.h1>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-4"
        >
          <p className="text-xl md:text-2xl text-foreground font-medium inline-block overflow-hidden whitespace-nowrap border-r-2 border-primary animate-[typing_2s_steps(40,end),blink_.75s_step-end_infinite]">
            I build AI-powered web applications that solve real-world problems.
          </p>
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-lg text-muted mb-10"
        >
          Focused on APIs, rapid prototyping, and scalable systems.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <button 
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
            data-testid="button-view-projects"
          >
            View Projects
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <a 
            href="https://github.com/krishnavarshith21-co"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-lg glass-card text-foreground font-medium hover:bg-card-foreground/10 transition-colors"
            data-testid="link-github-hero"
          >
            <Github className="w-4 h-4" />
            GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
