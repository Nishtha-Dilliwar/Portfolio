import { motion } from 'motion/react';
import { GraduationCap, Award, MapPin, Calendar, BookOpen } from 'lucide-react';

export default function Education() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="container mx-auto px-margin-desktop pt-20 pb-40 min-h-screen max-w-5xl"
    >
      <motion.p
        className="font-mono text-[11px] text-primary-fixed-dim uppercase tracking-[0.3em] mb-12 font-bold"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        // Academic.record
      </motion.p>

      {/* Primary Education Card */}
      <motion.section
        className="glass-pane p-6 rounded-2xl mb-6 relative overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="absolute -top-20 -right-20 w-48 h-48 bg-primary-fixed-dim/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-secondary/10 rounded-full blur-3xl" />

        <div className="relative">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-full glass-pane flex items-center justify-center border-primary-fixed-dim/30">
              <GraduationCap size={14} className="text-primary-fixed-dim" />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">
              Undergraduate Degree
            </span>
          </div>

          <h3 className="font-sora text-2xl md:text-3xl font-bold mb-1">
            Bachelor of Technology
          </h3>
          <p className="font-sora text-lg text-secondary italic mb-4">
            Computer Science
          </p>

          <div className="border-t border-white/10 pt-4">
            <h4 className="font-sora text-base font-bold mb-3">
              Shri Shankaracharya Professional University
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="flex items-center gap-2">
                <Calendar size={12} className="text-primary-fixed-dim flex-shrink-0" />
                <div>
                  <div className="font-mono text-[9px] text-on-surface-variant uppercase tracking-widest">Duration</div>
                  <div className="font-sora text-xs font-bold">2021 — 2025</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={12} className="text-secondary flex-shrink-0" />
                <div>
                  <div className="font-mono text-[9px] text-on-surface-variant uppercase tracking-widest">Location</div>
                  <div className="font-sora text-xs font-bold">Bhilai, Chhattisgarh</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen size={12} className="text-primary-fixed flex-shrink-0" />
                <div>
                  <div className="font-mono text-[9px] text-on-surface-variant uppercase tracking-widest">Score</div>
                  <div className="font-sora text-xs font-bold text-primary-fixed-dim">79.9%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Core Coursework */}
      <motion.section
        className="glass-pane p-5 rounded-2xl mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div className="flex items-center gap-3 mb-4">
          <BookOpen size={14} className="text-secondary" />
          <h3 className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">
            Core Coursework
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            'Operating Systems',
            'Object-Oriented Programming (Java)',
            'System Design',
            'Database Management Systems',
            'Data Structures & Algorithms',
            'Computer Networks',
          ].map((course) => (
            <span
              key={course}
              className="px-3 py-1 rounded-full border border-white/10 bg-white/5 font-mono text-[10px] text-on-surface tracking-wider"
            >
              {course}
            </span>
          ))}
        </div>
      </motion.section>

      {/* Achievements */}
      <motion.section
        className="glass-pane p-5 rounded-2xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-4">
          <Award size={14} className="text-secondary" />
          <h3 className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">
            Achievements
          </h3>
        </div>

        <div className="flex flex-col md:flex-row items-start gap-4">
          <div className="w-14 h-14 rounded-2xl glass-pane flex items-center justify-center flex-shrink-0 border-secondary/30">
            <Award size={22} className="text-secondary" />
          </div>
          <div>
            <h4 className="font-sora text-lg font-bold mb-1">Naukri Young Turks</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed mb-2">
              Ranked among <span className="text-secondary font-semibold">top 17,000 teams out of 500,000</span>, clearing the aptitude round in one of India's largest student-led competitions.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-secondary/10 border border-secondary/30 font-mono text-[9px] text-secondary tracking-wider uppercase font-bold">
                Top 3.4 percentile
              </span>
              <span className="px-2.5 py-0.5 rounded-full border border-white/10 bg-white/5 font-mono text-[9px] text-on-surface-variant tracking-wider">
                Aptitude Cleared
              </span>
            </div>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
}
