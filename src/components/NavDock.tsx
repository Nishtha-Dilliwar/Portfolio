import { Home, Briefcase, LayoutGrid, Cpu, GraduationCap, Send } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface NavDockProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export default function NavDock({ activeSection, onSectionChange }: NavDockProps) {
  const items = [
    { id: 'focus', label: 'Home', icon: Home },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'projects', label: 'Projects', icon: LayoutGrid },
    { id: 'skills', label: 'Skills', icon: Cpu },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'contact', label: 'Contact', icon: Send },
  ];

  return (
    <nav className="fixed bottom-5 left-1/2 -translate-x-1/2 rounded-full px-3 py-1.5 border border-white/10 bg-surface-container-low/40 backdrop-blur-2xl z-50 flex gap-1 items-center shadow-[0_0_50px_rgba(0,219,231,0.1)]">
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = activeSection === item.id;

        return (
          <button
            key={item.id}
            onClick={() => onSectionChange(item.id)}
            className={cn(
              "flex flex-col items-center justify-center px-3 py-1.5 rounded-full transition-all duration-500 ease-out",
              isActive
                ? "bg-primary-container/20 text-primary-container shadow-[0_0_20px_rgba(0,242,255,0.3)] scale-105"
                : "text-on-surface-variant/60 hover:scale-105 hover:text-primary-fixed"
            )}
          >
            <Icon size={15} className={cn(isActive && "fill-current")} />
            <span className="font-mono text-[8.5px] mt-0.5 uppercase font-bold tracking-widest hidden sm:block">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
