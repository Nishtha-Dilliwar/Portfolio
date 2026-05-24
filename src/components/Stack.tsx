import { motion } from 'motion/react';
import { ArrowRight, Brain, Database, BarChart3, Sparkles, CreditCard, Home, Server, MessageSquare } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'RAG.Evaluator',
    company: 'Zenalyst.ai',
    description:
      'Full-stack RAG evaluation pipeline using Ragas framework with GPT-4o as primary judge LLM and Claude Sonnet as fallback. Scores AI responses across faithfulness and relevancy. 3-tab admin panel in Next.js gives leadership visibility into AI quality, failure categories, and per-evaluation spend.',
    stack: ['Next.js', 'Python', 'Ragas', 'MongoDB', 'GPT-4o'],
    gradient: 'from-cyan-500/20 via-blue-500/10 to-transparent',
    icons: [Brain, BarChart3, Database],
  },
  {
    id: 2,
    title: 'FPA.Module',
    company: 'Zenalyst.ai',
    description:
      'Integrated Financial Planning & Analysis module with Node.js backend — 20+ route handlers covering balance sheets, cash flow, expenses, performance, marketing planning, sales planning, and scenario comparison. Production-ready fintech dashboards.',
    stack: ['Node.js', 'Spring Boot', 'React', 'PostgreSQL', 'JWT'],
    gradient: 'from-violet-500/20 via-purple-500/10 to-transparent',
    icons: [Server, BarChart3, MessageSquare],
  },
  {
    id: 3,
    title: 'Imaginify.AI',
    company: 'Personal Project',
    description:
      'Scalable SaaS platform built with Next.js. Integrated Cloudinary AI for image/video processing, Clerk for auth, and Stripe for a credit-based payment system. Users purchase credits to access premium AI media features.',
    stack: ['Next.js', 'TypeScript', 'Cloudinary AI', 'Stripe', 'MongoDB'],
    gradient: 'from-pink-500/20 via-fuchsia-500/10 to-transparent',
    icons: [Sparkles, CreditCard, Database],
  },
  {
    id: 4,
    title: 'PG.Connect',
    company: 'Internshala',
    description:
      'Full-stack PG accommodation booking platform serving girl students. React.js frontend with search/filter UI, PHP backend handling auth and booking logic, MySQL storing listings, profiles, and bookings.',
    stack: ['React.js', 'PHP', 'MySQL'],
    gradient: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    icons: [Home, Server, Database],
  },
];

export default function Stack() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20 pb-24 container mx-auto px-margin-desktop h-screen overflow-hidden flex flex-col"
    >
      <motion.p
        className="font-mono text-[11px] text-primary-fixed-dim uppercase tracking-[0.3em] mb-8 font-bold flex-shrink-0"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        Selected Work
      </motion.p>

      <div className="flex-1 flex items-center overflow-x-hidden">
        <div className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory w-full">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              className="project-card flex-shrink-0 w-[75vw] md:w-[440px] aspect-[4/3] glass-pane rounded-xl overflow-hidden snap-start group relative cursor-none"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 + 0.2 }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`} />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.06),transparent_60%)]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

              <div className="absolute top-5 right-5 font-mono text-[9px] text-on-surface-variant uppercase tracking-widest font-bold opacity-60">
                {project.company}
              </div>

              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="flex gap-3 mb-3 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  {project.icons.map((Icon, i) => (
                    <Icon key={i} size={16} className="text-secondary" />
                  ))}
                </div>
                <h3 className="font-sora text-xl font-bold mb-2">{project.title}</h3>
                <p className="font-inter text-on-surface-variant mb-4 text-xs leading-relaxed line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-full border border-white/10 bg-white/5 font-mono text-[9px] text-on-surface-variant tracking-wider"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <button className="flex items-center gap-2 px-4 py-2 border border-white/20 rounded-full font-mono text-[9px] font-bold tracking-widest hover:bg-white/10 transition-colors w-fit">
                  VIEW DETAILS
                  <ArrowRight size={11} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

    </motion.div>
  );
}
