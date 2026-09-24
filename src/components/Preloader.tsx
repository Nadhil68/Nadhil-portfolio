import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsFinished(true);
            setTimeout(onComplete, 600);
          }, 200);
          return 100;
        }
        // Organic progress curve
        const step = Math.floor(Math.random() * 25) + 12;
        return Math.min(prev + step, 100);
      });
    }, 90);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: '-100%',
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col justify-between p-8 md:p-14 bg-[var(--color-canvas)] text-white select-none pointer-events-auto transition-colors duration-500"
        >
          {/* Top Identifier */}
          <div className="flex items-center justify-between text-xs font-mono tracking-widest text-zinc-400">
            <span className="font-semibold text-white">NADHIL R</span>
            <span className="hidden sm:inline">INITIALIZING SPATIAL SYSTEM</span>
            <span>2026</span>
          </div>

          {/* Center Stage: Minimalist Elegant Counter */}
          <div className="my-auto max-w-2xl">
            <div className="overflow-hidden mb-3">
              <motion.div
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="text-xs font-mono uppercase tracking-widest text-amber-400"
              >
                COMPUTER SCIENCE ENGINEER & FULL-STACK DEVELOPER
              </motion.div>
            </div>

            <div className="text-7xl sm:text-9xl font-display font-extrabold tracking-tighter tabular-nums flex items-baseline gap-2">
              <span>{progress}</span>
              <span className="text-3xl sm:text-4xl text-zinc-600 font-mono font-normal">
                %
              </span>
            </div>

            <div className="w-full bg-zinc-900 h-[2px] mt-6 overflow-hidden rounded-full">
              <motion.div
                className="h-full bg-amber-400"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.1 }}
              />
            </div>
          </div>

          {/* Bottom Coordinates & Architecture Metadata */}
          <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
            <div>
              <span>M. KUMARASAMY COLLEGE OF ENGINEERING</span>
              <span className="mx-2 text-zinc-700">·</span>
              <span>KARUR</span>
            </div>
            <span>STAGING 3D VIEWPORT</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
