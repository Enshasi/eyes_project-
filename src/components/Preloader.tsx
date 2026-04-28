import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';

export default function Preloader({ isLoaded }: { isLoaded: boolean }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isLoaded) {
      setProgress(100);
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 98) return prev;
        return prev + Math.random() * 5;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isLoaded]);

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          id="preloader"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            transition: { duration: 1, ease: [0.76, 0, 0.24, 1] }
          }}
          className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-luxury-black font-display"
        >
          <div className="relative flex flex-col items-center gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-light tracking-[0.3em] text-white uppercase"
            >
              NEBULA
            </motion.div>
            
            <div className="w-64 h-[2px] bg-white/10 relative overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                className="absolute top-0 left-0 h-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]"
              />
            </div>
            
            <div className="flex flex-col items-center gap-2">
              <motion.span 
                className="text-[10px] tracking-[0.2em] text-white/40 uppercase"
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Initializing Systems
              </motion.span>
              <span className="text-[10px] font-mono text-white/20">
                {progress.toFixed(0)}%
              </span>
            </div>
          </div>

          <div className="absolute bottom-12 left-12 flex flex-col gap-1">
            <div className="text-[8px] text-white/20 tracking-wider">VERSION 2.4.0_CORE</div>
            <div className="text-[8px] text-white/20 tracking-wider uppercase">High Efficiency Orbital Visualizer</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
