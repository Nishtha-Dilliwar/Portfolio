import { motion, useScroll, useTransform } from 'motion/react';
import { useEffect, useState } from 'react';

export default function Background() {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const { scrollY } = useScroll();
  const backgroundY = useTransform(scrollY, [0, 1000], [0, 200]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-surface pointer-events-none">
      {/* Cinematic Gradient based on mouse movement */}
      <motion.div
        className="absolute inset-0 opacity-40 blur-[100px]"
        style={{
          background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, rgba(0, 219, 231, 0.15) 0%, transparent 40%),
                       radial-gradient(circle at 80% 20%, rgba(112, 0, 255, 0.1) 0%, transparent 50%)`,
        }}
      />

      {/* Mesh Blob 1 */}
      <motion.div
        className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full blur-[100px] opacity-20"
        style={{
          background: 'linear-gradient(45deg, #00f2ff, #7000ff)',
          y: backgroundY,
        }}
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Floating Blobs for texture */}
      <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-secondary-container/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-primary-container/5 blur-[100px] rounded-full" />
      
      {/* Subtle Grid Overlay (from Stack/Narrative designs) */}
      <div className="absolute inset-0 opacity-[0.03]" 
           style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '50px 50px' }} 
      />
    </div>
  );
}
