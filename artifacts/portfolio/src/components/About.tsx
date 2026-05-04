import { User } from "lucide-react";
import { motion } from "framer-motion";

export function About() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      id="about" 
      className="py-24 px-6 max-w-4xl mx-auto text-center fade-in-section"
    >
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border border-primary/20 mb-8">
        <User className="w-8 h-8 text-primary" />
      </div>
      
      <h2 className="text-3xl md:text-4xl font-medium leading-tight text-foreground">
        "I build and deploy AI-powered applications quickly, focusing on real-world usability."
      </h2>
      
      <p className="mt-8 text-lg text-muted-foreground max-w-2xl mx-auto">
        Based in Hyderabad, India. I merge rapid prototyping with scalable systems to turn complex AI capabilities into intuitive web experiences.
      </p>
    </motion.section>
  );
}