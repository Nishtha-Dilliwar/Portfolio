import { motion } from 'motion/react';
import { Send, Linkedin, Github, Mail, Share2 } from 'lucide-react';
import React, { useState } from 'react';

export default function Connect() {
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
    }, 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="container mx-auto px-margin-desktop pt-40 pb-40 min-h-screen flex flex-col items-center"
    >
      <section className="max-w-4xl w-full text-center mb-20">
        <h1 className="font-sora text-3xl md:text-5xl font-black text-primary mb-4">
          Let's <span className="text-primary-container">Build.</span>
        </h1>
        <p className="text-on-surface-variant max-w-2xl mx-auto mb-10 leading-relaxed">
          Open to interesting full-stack, AI, and fintech opportunities. Drop a message below or reach me directly via email, LinkedIn, or phone.
        </p>
        <div className="flex flex-wrap justify-center gap-6 font-mono text-xs text-on-surface-variant">
          <a href="mailto:nishtha.152000@gmail.com" className="hover:text-primary-fixed-dim transition-colors">
            nishtha.152000@gmail.com
          </a>
          <span className="opacity-30">·</span>
          <a href="tel:+918959928588" className="hover:text-primary-fixed-dim transition-colors">
            +91 89599 28588
          </a>
          <span className="opacity-30">·</span>
          <span>Bangalore, India</span>
        </div>
      </section>

      <section className="w-full max-w-2xl">
        <div className="glass-pane rounded-xl p-0 shadow-2xl border-white/5">
          <div className="bg-surface-container-high px-4 py-2 flex items-center justify-between border-b border-white/5">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
            </div>
            <div className="font-mono text-[9px] text-on-surface-variant opacity-50 uppercase tracking-widest">connect.sh — nishtha@portfolio</div>
            <div className="w-8" />
          </div>

          <form className="p-6 font-mono text-xs bg-black/40" onSubmit={handleSubmit}>
            <div className="mb-4 space-y-3">
              <div className="flex flex-wrap gap-x-3 items-center">
                <span className="text-secondary-fixed-dim">visitor@nishtha:~$</span>
                <span className="text-on-surface">init_contact --method="standard"</span>
              </div>
              <div className="text-on-surface-variant opacity-70 italic">Initializing secure socket connection... Done.</div>
              
              <div className="space-y-3 group">
                <label className="flex items-center gap-2">
                  <span className="text-primary-fixed-dim">string</span>
                  <span className="text-on-surface">sender_name</span>
                  <span className="text-on-surface-variant">=</span>
                  <input 
                    className="bg-transparent border-none focus:ring-0 text-primary-container p-0 m-0 w-full placeholder:opacity-30 outline-none" 
                    placeholder='"Your Name"' 
                    required 
                  />
                </label>
                <label className="flex items-center gap-2">
                  <span className="text-primary-fixed-dim">string</span>
                  <span className="text-on-surface">sender_email</span>
                  <span className="text-on-surface-variant">=</span>
                  <input 
                    className="bg-transparent border-none focus:ring-0 text-primary-container p-0 m-0 w-full placeholder:opacity-30 outline-none" 
                    type="email" 
                    placeholder='"your@email.com"' 
                    required 
                  />
                </label>
              </div>

              <div className="pt-2">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-primary-fixed-dim">void</span>
                  <span className="text-on-surface">compile_message()</span>
                  <span className="text-on-surface-variant">{"{"}</span>
                </div>
                <div className="pl-8">
                  <textarea
                    className="bg-transparent border-none focus:ring-0 text-primary-container p-0 m-0 w-full resize-none placeholder:opacity-30 h-20 outline-none"
                    placeholder="// Enter your project vision here..."
                    required
                  />
                </div>
                <div className="text-on-surface-variant">{"}"}</div>
              </div>

              <div className="flex items-center pt-4">
                <span className="text-secondary-fixed-dim">visitor@nishtha:~$</span>
                <motion.span 
                  className="inline-block w-2 h-5 bg-primary-container ml-2"
                  animate={{ opacity: [0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity, step: 'end' }}
                />
              </div>
            </div>

            {isSent && (
              <motion.div 
                className="text-primary-fixed-dim uppercase tracking-widest text-xs mt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {"> MESSAGE QUEUED."}<br/>
                {"> WILL REPLY WITHIN 24H."}<br/>
                {"> THANKS FOR REACHING OUT."}
              </motion.div>
            )}

            <div className="mt-6 flex justify-end">
              <button
                type="submit"
                disabled={isSending || isSent}
                className="group relative flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl glass-pane transition-all duration-500 disabled:opacity-50"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary-container/20 to-secondary-container/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="font-mono text-xs font-bold text-primary tracking-widest uppercase relative z-10">
                  {isSending ? 'EXECUTING...' : isSent ? 'TRANSMITTED' : 'EXECUTE SEND'}
                </span>
                {!isSending && !isSent && <Send size={16} className="text-primary group-hover:translate-x-1 transition-transform relative z-10" />}
                {isSending && <motion.div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full" animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} />}
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="mt-20 w-full max-w-4xl flex flex-col items-center">
        <h3 className="font-mono text-[9px] text-on-surface-variant tracking-widest mb-6 opacity-60 uppercase font-bold">Direct Channels</h3>
        <div className="flex flex-wrap justify-center gap-6">
          {[
            { name: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/nishtha-dilliwar/', color: 'hover:shadow-[0_0_20px_rgba(0,219,231,0.4)] hover:border-primary-container' },
            { name: 'GitHub', icon: Github, href: 'https://github.com/', color: 'hover:shadow-[0_0_20px_rgba(209,188,255,0.4)] hover:border-secondary' },
            { name: 'Email', icon: Mail, href: 'mailto:nishtha.152000@gmail.com', color: 'hover:shadow-[0_0_20px_rgba(0,219,231,0.4)] hover:border-primary-container' },
            { name: 'Phone', icon: Share2, href: 'tel:+918959928588', color: 'hover:shadow-[0_0_20px_rgba(209,188,255,0.4)] hover:border-secondary' },
          ].map((node) => {
            const Icon = node.icon;
            return (
              <a key={node.name} href={node.href} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 group transition-transform hover:scale-110">
                <div className={`w-10 h-10 rounded-full glass-pane flex items-center justify-center transition-all ${node.color}`}>
                  <Icon size={14} className="text-on-surface group-hover:text-inherit" />
                </div>
                <span className="font-mono text-[9px] text-on-surface-variant font-bold tracking-widest uppercase">{node.name}</span>
              </a>
            );
          })}
        </div>
      </section>

      <footer className="mt-40 w-full pt-10 border-t border-white/5 opacity-60 flex flex-col items-center gap-6">
        <div className="flex justify-between w-full max-w-4xl items-center font-mono text-[10px] uppercase font-bold tracking-widest">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_#22c55e]" />
              <span>System Status: Optimal</span>
            </div>
            <div className="text-on-surface-variant">© 2026 Nishtha Dilliwar. Built with React + Motion.</div>
            <button className="flex items-center gap-2 hover:text-primary transition-colors" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                Back to Top
            </button>
        </div>
      </footer>
    </motion.div>
  );
}
