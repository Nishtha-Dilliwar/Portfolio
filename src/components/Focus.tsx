import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function Focus({ onEnter }: { onEnter: () => void }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = ["FULL-STACK DEVELOPER", "AI ENGINEER"];

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative h-screen flex flex-col items-center justify-center text-center px-4 pt-20 pb-24 overflow-hidden"
    >
      <div className="mb-10 md:mb-14 relative group">
        <div className="w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden border border-white/10 relative">
          <img
            alt="Nishtha Dilliwar"
            src="/nishtha-pro.png"
            className="w-full h-full object-cover scale-[2.4] group-hover:scale-[2.6] transition-transform duration-1000"
            style={{ objectPosition: '50% 22%' }}
          />
        </div>
        <motion.div
          className="absolute -inset-4 rounded-full border border-primary-fixed/20"
          animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <motion.h1
        className="font-sora text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-[1.0] mb-4"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        Nishtha Dilliwar
      </motion.h1>

      <div className="h-5 overflow-hidden font-mono text-primary-fixed-dim text-[10px] font-bold tracking-[0.2em]">
        <motion.div
          animate={{ y: -roleIndex * 20 }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="flex flex-col gap-0"
        >
          {roles.map((role) => (
            <div key={role} className="h-5 flex items-center justify-center">
              {role}
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        className="mt-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <button
          onClick={onEnter}
          className="group relative overflow-hidden px-6 py-2.5 rounded-full border border-white/20 backdrop-blur-md hover:bg-white hover:text-black transition-all duration-500"
        >
          <span className="relative z-10 font-mono text-[10px] font-bold tracking-widest flex items-center gap-2">
            ENTER EXPERIENCE
            <ArrowRight size={11} className="group-hover:translate-x-1 transition-transform" />
          </span>
        </button>
      </motion.div>
    </motion.main>
  );
}
