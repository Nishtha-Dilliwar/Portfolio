/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import CustomCursor from './components/CustomCursor';
import Background from './components/Background';
import NavDock from './components/NavDock';
import Focus from './components/Focus';
import Experience from './components/Experience';
import Stack from './components/Stack';
import Skills from './components/Skills';
import Education from './components/Education';
import Connect from './components/Connect';

export default function App() {
  const [activeSection, setActiveSection] = useState('focus');

  const handleSectionChange = (section: string) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen text-on-surface select-none">
      <CustomCursor />
      <Background />

      {/* Header Overlay */}
      <header className="fixed top-0 w-full flex justify-between items-center px-6 md:px-10 py-4 z-50 pointer-events-none">
        <button
          onClick={() => handleSectionChange('focus')}
          className="font-sora text-base font-black tracking-tighter text-on-surface pointer-events-auto"
        >
          Nishtha<span className="text-primary-fixed-dim">.</span>dev
        </button>
        <a
          href="mailto:nishtha.152000@gmail.com"
          className="bg-primary-container text-black px-4 py-1.5 rounded-full font-mono text-[9px] font-black tracking-widest scale-95 active:scale-90 transition-transform pointer-events-auto"
        >
          HIRE ME
        </a>
      </header>

      {/* Main Content Sections */}
      <AnimatePresence mode="wait">
        {activeSection === 'focus' && (
          <Focus onEnter={() => handleSectionChange('experience')} />
        )}
        {activeSection === 'experience' && <Experience key="experience" />}
        {activeSection === 'projects' && <Stack key="projects" />}
        {activeSection === 'skills' && <Skills key="skills" />}
        {activeSection === 'education' && <Education key="education" />}
        {activeSection === 'contact' && <Connect key="contact" />}
      </AnimatePresence>

      <NavDock activeSection={activeSection} onSectionChange={handleSectionChange} />
    </div>
  );
}
