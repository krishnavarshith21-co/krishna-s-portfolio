import { GraduationCap, MapPin, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export function Education() {
  return (
    <section id="education" className="py-24 px-6 max-w-6xl mx-auto fade-in-section">
      <div className="mb-12">
        <h2 className="text-3xl font-bold tracking-tight mb-2 text-foreground">Education</h2>
        <div className="h-1 w-12 bg-primary rounded" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="p-8 rounded-xl glass-card relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 shrink-0 mt-1">
              <GraduationCap className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-1">B.Tech – AI & Data Science</h3>
              <p className="text-lg text-muted-foreground mb-4">NIAT (NxtWave Institute of Advanced Technologies)</p>
              
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  Hyderabad, India
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Present
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
