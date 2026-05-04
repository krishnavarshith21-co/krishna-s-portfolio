import { motion } from "framer-motion";
import { GitCommit, FolderGit2, Code, Activity } from "lucide-react";
import { useMemo } from "react";

function generateContributionData() {
  const weeks = 52;
  const days = 7;
  const grid = [];
  for (let w = 0; w < weeks; w++) {
    const week = [];
    for (let d = 0; d < days; d++) {
      // Random but weighted - more likely to be 0 or 1
      const rand = Math.random();
      let level = 0;
      if (rand > 0.8) level = 1;
      if (rand > 0.9) level = 2;
      if (rand > 0.95) level = 3;
      if (rand > 0.98) level = 4;
      week.push(level);
    }
    grid.push(week);
  }
  return grid;
}

const STATS = [
  { label: "Repositories", value: "24+", icon: <FolderGit2 className="w-5 h-5 text-primary" /> },
  { label: "Contributions", value: "850+", icon: <GitCommit className="w-5 h-5 text-primary" /> },
  { label: "Top Languages", value: "Python, TS", icon: <Code className="w-5 h-5 text-primary" /> },
];

export function GitHubStats() {
  const grid = useMemo(() => generateContributionData(), []);

  return (
    <section id="github" className="py-24 px-6 max-w-6xl mx-auto fade-in-section">
      <div className="mb-12">
        <h2 className="text-3xl font-bold tracking-tight mb-2 text-foreground">Open Source</h2>
        <div className="h-1 w-12 bg-primary rounded" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-6 rounded-xl glass-card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold flex items-center gap-2 text-foreground">
              <Activity className="w-5 h-5 text-primary" /> Activity Heatmap
            </h3>
            <span className="text-sm text-muted-foreground">@krishnavarshith21-co</span>
          </div>
          
          <div className="overflow-x-auto pb-4">
            <div className="flex gap-1 min-w-max">
              {grid.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-1">
                  {week.map((level, dIdx) => (
                    <motion.div
                      key={`${wIdx}-${dIdx}`}
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: (wIdx * 0.01) + (dIdx * 0.01), duration: 0.2 }}
                      viewport={{ once: true }}
                      className={`w-3 h-3 rounded-sm ${
                        level === 0 ? 'bg-muted/10' :
                        level === 1 ? 'bg-primary/20' :
                        level === 2 ? 'bg-primary/50' :
                        level === 3 ? 'bg-primary/80' :
                        'bg-primary'
                      }`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="p-6 rounded-xl glass-card flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                {stat.icon}
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
