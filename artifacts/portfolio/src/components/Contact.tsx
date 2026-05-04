import { Mail, Phone, Github, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export function Contact() {
  return (
    <section id="contact" className="py-24 px-6 max-w-6xl mx-auto fade-in-section border-t border-border/50">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl font-bold tracking-tight mb-4 text-foreground">Let's build something.</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-md">
            Currently open for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </div>
        
        <div className="flex flex-col gap-4">
          <motion.a 
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
            href="mailto:krishnavarshith21@gmail.com"
            className="group flex items-center justify-between p-6 rounded-xl glass-card hover:bg-card-foreground/5 hover:border-blue-500/30 hover:shadow-[0_0_20px_rgba(59,130,246,0.1)] transition-all duration-300"
            data-testid="link-contact-email"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 group-hover:bg-primary/20 transition-colors">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="text-foreground font-medium">krishnavarshith21@gmail.com</p>
              </div>
            </div>
            <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </motion.a>

          <motion.a 
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
            href="tel:+919121723108"
            className="group flex items-center justify-between p-6 rounded-xl glass-card hover:bg-card-foreground/5 hover:border-violet-500/30 hover:shadow-[0_0_20px_rgba(139,92,246,0.1)] transition-all duration-300"
            data-testid="link-contact-phone"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-violet-500/10 flex items-center justify-center border border-violet-500/20 group-hover:bg-violet-500/20 transition-colors">
                <Phone className="w-5 h-5 text-violet-400" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="text-foreground font-medium">+91 91217 23108</p>
              </div>
            </div>
            <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </motion.a>
          
          <motion.a 
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
            href="https://github.com/krishnavarshith21-co"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between p-6 rounded-xl glass-card hover:bg-card-foreground/5 hover:border-green-500/30 hover:shadow-[0_0_20px_rgba(34,197,94,0.1)] transition-all duration-300"
            data-testid="link-contact-github"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center border border-green-500/20 group-hover:bg-green-500/20 transition-colors">
                <Github className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">GitHub</p>
                <p className="text-foreground font-medium">krishnavarshith21-co</p>
              </div>
            </div>
            <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </motion.a>
        </div>
      </div>
    </section>
  );
}