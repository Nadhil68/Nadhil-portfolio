import { motion } from 'motion/react';
import { useTheme } from '../context/ThemeContext';

interface SectionDividerProps {
  label?: string;
  chapter?: string;
  className?: string;
}

export default function SectionDivider({
  label,
  chapter,
  className = '',
}: SectionDividerProps) {
  const { theme } = useTheme();
  const isNavy = theme === 'navy';

  return (
    <div
      className={`relative w-full max-w-7xl mx-auto px-6 md:px-12 py-4 select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <div className="relative flex items-center justify-between gap-4">
        {/* Left Crosshair marker */}
        <motion.span
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="text-zinc-600 font-mono text-[10px]"
        >
          +
        </motion.span>

        {/* Left hairline expanding toward center */}
        <div className="relative flex-1 h-[1px] overflow-hidden bg-white/[0.03]">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className={`w-full h-full origin-left bg-gradient-to-r from-transparent via-white/[0.12] transition-colors duration-500 ${
              isNavy ? 'to-sky-400/40' : 'to-amber-400/40'
            }`}
          />
        </div>

        {/* Center Spatial Node / Chapter Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="shrink-0 flex items-center gap-2.5 px-3 py-1 rounded-full bg-zinc-950/80 border border-white/[0.08] backdrop-blur-md shadow-[0_0_15px_rgba(0,0,0,0.8)] transition-all duration-500"
        >
          {/* Subtle pulsating diamond node */}
          <span className="relative flex h-1.5 w-1.5">
            <span
              className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-60 transition-colors duration-500 ${
                isNavy ? 'bg-sky-400' : 'bg-amber-400'
              }`}
            />
            <span
              className={`relative inline-flex rounded-full h-1.5 w-1.5 transition-colors duration-500 ${
                isNavy ? 'bg-sky-400' : 'bg-amber-400'
              }`}
            />
          </span>

          {chapter && (
            <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider">
              {chapter}
            </span>
          )}

          {chapter && label && <span className="text-zinc-700 text-[10px]">/</span>}

          {label && (
            <span className="font-mono text-[10px] text-zinc-300 uppercase tracking-widest font-medium">
              {label}
            </span>
          )}
        </motion.div>

        {/* Right hairline expanding toward edge */}
        <div className="relative flex-1 h-[1px] overflow-hidden bg-white/[0.03]">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className={`w-full h-full origin-right bg-gradient-to-l from-transparent via-white/[0.12] transition-colors duration-500 ${
              isNavy ? 'to-sky-400/40' : 'to-amber-400/40'
            }`}
          />
        </div>

        {/* Right Crosshair marker */}
        <motion.span
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="text-zinc-600 font-mono text-[10px]"
        >
          +
        </motion.span>
      </div>
    </div>
  );
}
