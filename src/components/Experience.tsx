import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Briefcase, Sparkles, ChevronDown } from 'lucide-react';

const experiences = [
  {
    company: 'Zenalyst.ai',
    role: 'Software Developer',
    location: 'Bangalore, India',
    period: 'Aug 2025 — Present',
    color: 'primary',
    current: true,
    tags: ['Next.js', 'Spring Boot', 'Ragas', 'MongoDB', 'Docker', 'JWT', 'WebSocket'],
    bullets: [
      'Architected a full-stack RAG evaluation pipeline using Ragas framework with GPT-4o as primary judge LLM and Claude Sonnet as fallback, scoring AI responses across faithfulness and relevancy metrics.',
      'Built a 3-tab admin panel (Query Evaluations, Summary Dashboard, Evaluation Costs) in Next.js — gave leadership direct visibility into AI quality scores, failure categories, and per-evaluation spend.',
      'Implemented token usage tracking and cost persistence in MongoDB, enabling real-time cost monitoring across the super admin dashboard.',
      'Developed and maintained backend services with Spring Boot, integrating REST APIs and ensuring secure data exchange using JWT authentication.',
      'Integrated a complete FPA module with Node.js backend — 20+ route handlers for balance sheets, cash flow, expenses, performance, marketing planning, sales planning, and scenario comparison.',
      'Designed real-time chat UI components including a multi-step process indicator and typing animations, handling dynamic WebSocket responses.',
      'Utilized Docker for containerization and deployment, ensuring consistent and reliable development environments.',
    ],
  },
  {
    company: 'Internshala',
    role: 'Full Stack Web Development',
    location: 'Remote, India',
    period: 'Aug 2023 — Sep 2023',
    color: 'secondary',
    current: false,
    tags: ['React.js', 'PHP', 'MySQL'],
    bullets: [
      'Developed a full-stack PG accommodation booking platform serving girl students — React.js frontend with search/filter UI, PHP backend handling authentication and booking logic, and MySQL storing 3 entity types (listings, profiles, bookings).',
    ],
  },
];

export default function Experience() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="container mx-auto px-margin-desktop pt-20 pb-40 min-h-screen max-w-5xl relative"
    >
      {/* Floating decorative blobs */}
      <motion.div
        className="absolute top-32 -left-20 w-80 h-80 rounded-full bg-primary-fixed-dim/5 blur-3xl pointer-events-none"
        animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-40 -right-20 w-96 h-96 rounded-full bg-secondary/5 blur-3xl pointer-events-none"
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.p
        className="font-mono text-[11px] text-primary-fixed-dim uppercase tracking-[0.3em] mb-12 font-bold flex items-center gap-2"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <Sparkles size={12} />
        // Career.log
      </motion.p>

      <section className="relative">
        <div className="flex items-center gap-3 mb-10">
          <Briefcase size={18} className="text-primary-fixed-dim" />
          <h3 className="font-mono text-xs uppercase tracking-widest text-on-surface-variant font-bold">
            Professional Roles
          </h3>
        </div>

        <div className="border-l border-white/10 pl-10 space-y-6 relative">
          <div className="absolute left-[-1px] top-0 w-[2px] h-full timeline-line opacity-40" />

          <motion.div
            className="absolute left-[-3px] w-[6px] h-12 rounded-full bg-gradient-to-b from-transparent via-primary-fixed-dim to-transparent blur-[2px]"
            animate={{ top: ['0%', '100%'] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          />

          {experiences.map((exp, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={exp.company}
                className="relative"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + idx * 0.15, duration: 0.6 }}
              >
                {/* Timeline node */}
                <motion.div
                  className={`absolute -left-[52px] top-6 w-5 h-5 rounded-full ring-4 z-10 ${
                    exp.color === 'primary'
                      ? 'bg-primary ring-primary/20 glow-cyan'
                      : 'bg-secondary ring-secondary/20 glow-violet'
                  }`}
                  animate={
                    exp.current
                      ? { scale: [1, 1.2, 1], boxShadow: ['0 0 0 0 rgba(0,242,255,0.4)', '0 0 0 12px rgba(0,242,255,0)', '0 0 0 0 rgba(0,242,255,0)'] }
                      : {}
                  }
                  transition={{ duration: 2, repeat: Infinity }}
                />

                <button
                  onClick={() => toggle(idx)}
                  className="w-full text-left"
                  aria-expanded={isOpen}
                >
                  <motion.div
                    className={`glass-pane rounded-2xl group relative overflow-hidden transition-all duration-500 ${
                      isOpen ? 'border-primary-fixed-dim/30' : 'hover:border-white/20'
                    }`}
                    whileHover={!isOpen ? { y: -3 } : {}}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Hover sweep */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-fixed-dim/0 via-primary-fixed-dim/0 to-secondary/0 group-hover:from-primary-fixed-dim/[0.04] group-hover:to-secondary/[0.06] transition-all duration-700 pointer-events-none" />

                    {/* ===== ALWAYS-VISIBLE SUMMARY ROW ===== */}
                    <div className="relative p-6 flex items-center justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
                          <h3 className="font-sora text-xl md:text-2xl font-bold">{exp.company}</h3>
                          {exp.current && (
                            <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-primary-container/15 border border-primary-container/30">
                              <motion.span
                                className="w-1.5 h-1.5 rounded-full bg-primary-container"
                                animate={{ opacity: [0.4, 1, 0.4] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                              />
                              <span className="font-mono text-[9px] tracking-widest uppercase font-bold text-primary-container">
                                Current
                              </span>
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm">
                          <span className="text-secondary italic">{exp.role}</span>
                          <span className="text-on-surface-variant/60">·</span>
                          <span className="font-mono text-[11px] text-on-surface-variant">{exp.location}</span>
                          <span className="text-on-surface-variant/60">·</span>
                          <span className="font-mono text-[11px] text-primary-fixed-dim tracking-wider">{exp.period}</span>
                        </div>
                      </div>

                      <motion.div
                        className="flex-shrink-0 w-9 h-9 rounded-full border border-white/10 flex items-center justify-center group-hover:border-primary-fixed-dim/40 group-hover:bg-primary-fixed-dim/5 transition-all"
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.4 }}
                      >
                        <ChevronDown size={16} className="text-on-surface-variant group-hover:text-primary-fixed-dim transition-colors" />
                      </motion.div>
                    </div>

                    {/* ===== EXPANDABLE DETAILS ===== */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                          style={{ overflow: 'hidden' }}
                        >
                          <div className="px-6 pb-6 pt-2 relative">
                            <div className="border-t border-white/5 pt-5">
                              {/* Tech tags */}
                              <div className="flex flex-wrap gap-2 mb-5">
                                {exp.tags.map((tag, i) => (
                                  <motion.span
                                    key={tag}
                                    className="px-2.5 py-0.5 rounded-full border border-white/10 bg-white/[0.03] font-mono text-[10px] text-on-surface-variant tracking-wider hover:border-primary-fixed-dim/40 hover:text-primary-fixed-dim transition-colors"
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: i * 0.03 }}
                                  >
                                    {tag}
                                  </motion.span>
                                ))}
                              </div>

                              {/* Bullets */}
                              <ul className="space-y-2.5 text-sm text-on-surface-variant leading-relaxed">
                                {exp.bullets.map((b, i) => (
                                  <motion.li
                                    key={i}
                                    className="flex gap-3"
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.15 + i * 0.04 }}
                                  >
                                    <span className="text-primary-fixed-dim mt-1.5 flex-shrink-0">▸</span>
                                    <span>{b}</span>
                                  </motion.li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </section>
    </motion.div>
  );
}
