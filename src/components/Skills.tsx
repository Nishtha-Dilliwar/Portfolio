import { motion } from 'motion/react';
import { Layers, Terminal, Database, Code, Box, Cpu, Code2, Wrench, BookOpen } from 'lucide-react';

const skillCategories = [
  {
    icon: Code2,
    label: 'Languages',
    skills: ['Java', 'Python', 'JavaScript', 'TypeScript', 'HTML/CSS', 'SQL'],
    accent: 'text-primary-fixed-dim',
  },
  {
    icon: Layers,
    label: 'Frameworks',
    skills: ['React.js', 'Next.js', 'Node.js', 'Spring Boot', 'Express.js', 'FastAPI'],
    accent: 'text-secondary',
  },
  {
    icon: Code,
    label: 'Libraries',
    skills: ['Recharts', 'Tailwind CSS', 'Axios', 'Ragas'],
    accent: 'text-primary-fixed-dim',
  },
  {
    icon: Database,
    label: 'Databases',
    skills: ['MongoDB', 'MySQL', 'PostgreSQL'],
    accent: 'text-secondary',
  },
  {
    icon: Wrench,
    label: 'Tools & Platforms',
    skills: ['Docker', 'Git', 'GitHub', 'VS Code', 'Google Analytics'],
    accent: 'text-primary-fixed-dim',
  },
  {
    icon: BookOpen,
    label: 'CS Fundamentals',
    skills: ['Operating System', 'OOP (Java)', 'System Design', 'DBMS'],
    accent: 'text-secondary',
  },
];

export default function Skills() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="container mx-auto px-margin-desktop pt-20 pb-40 min-h-screen"
    >
      <motion.p
        className="font-mono text-[11px] text-primary-fixed-dim uppercase tracking-[0.3em] mb-12 font-bold"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        // Tech.arsenal
      </motion.p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Skill Galaxy */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <div className="relative w-full max-w-[500px] aspect-square flex items-center justify-center">
            <div className="w-32 h-32 rounded-full glass-pane flex items-center justify-center z-10 glow-violet border-secondary/30">
              <span className="font-mono text-[11px] text-secondary font-bold">CORE</span>
            </div>

            <motion.div
              className="absolute w-full h-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="p-4 rounded-xl glass-pane flex flex-col items-center gap-2 float">
                  <Layers size={24} className="text-primary-fixed-dim" />
                  <span className="font-mono text-[10px] text-on-surface font-bold">React</span>
                </div>
              </div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
                <div className="p-4 rounded-xl glass-pane flex flex-col items-center gap-2 float">
                  <Terminal size={24} className="text-primary-fixed-dim" />
                  <span className="font-mono text-[10px] text-on-surface font-bold">Next.js</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute w-full h-full"
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            >
              <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2">
                <div className="p-4 rounded-xl glass-pane flex flex-col items-center gap-2 float">
                  <Cpu size={24} className="text-secondary" />
                  <span className="font-mono text-[10px] text-on-surface font-bold">Spring Boot</span>
                </div>
              </div>
              <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2">
                <div className="p-4 rounded-xl glass-pane flex flex-col items-center gap-2 float">
                  <Code size={24} className="text-secondary" />
                  <span className="font-mono text-[10px] text-on-surface font-bold">FastAPI</span>
                </div>
              </div>
              <div className="absolute bottom-[15%] right-[10%]">
                <div className="p-4 rounded-xl glass-pane flex flex-col items-center gap-2 float">
                  <Database size={24} className="text-primary-fixed" />
                  <span className="font-mono text-[10px] text-on-surface font-bold">MongoDB</span>
                </div>
              </div>
              <div className="absolute top-[15%] right-[10%]">
                <div className="p-4 rounded-xl glass-pane flex flex-col items-center gap-2 float">
                  <Box size={24} className="text-primary-fixed" />
                  <span className="font-mono text-[10px] text-on-surface font-bold">Docker</span>
                </div>
              </div>
            </motion.div>

            <div className="absolute inset-0 border border-white/5 rounded-full scale-[0.6] dashed-border" />
            <div className="absolute inset-0 border border-white/5 rounded-full scale-[0.85] dashed-border" />
          </div>
        </div>

        {/* Skill Categories Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">
          {skillCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.label}
                className="glass-pane p-6 rounded-2xl hover:border-primary/30 transition-all"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + idx * 0.05 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <Icon size={18} className={cat.accent} />
                  <h3 className="font-mono text-[11px] uppercase tracking-widest text-on-surface font-bold">
                    {cat.label}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1 rounded-full border border-white/10 bg-white/5 font-mono text-[11px] text-on-surface-variant tracking-wider"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
