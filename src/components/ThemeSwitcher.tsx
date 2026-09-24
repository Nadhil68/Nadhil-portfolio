import { useTheme, Theme } from '../context/ThemeContext';
import { motion } from 'motion/react';

interface ThemeSwitcherProps {
  variant?: 'compact' | 'full';
  className?: string;
}

export default function ThemeSwitcher({
  variant = 'compact',
  className = '',
}: ThemeSwitcherProps) {
  const { theme, setTheme } = useTheme();

  return (
    <div
      role="radiogroup"
      aria-label="Interface theme"
      className={`inline-flex items-center p-1 rounded-lg bg-white/[0.04] border border-white/[0.08] backdrop-blur-md transition-colors duration-500 ${className}`}
    >
      {/* Charcoal Option */}
      <button
        type="button"
        role="radio"
        aria-checked={theme === 'charcoal'}
        onClick={() => setTheme('charcoal')}
        title="Dark Charcoal Aesthetic"
        className={`relative px-2.5 py-1.5 text-[11px] font-mono tracking-wider rounded-md transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
          theme === 'charcoal'
            ? 'text-white font-medium shadow-sm'
            : 'text-zinc-400 hover:text-zinc-200'
        }`}
      >
        {theme === 'charcoal' && (
          <motion.div
            layoutId="theme-active-pill"
            className="absolute inset-0 bg-white/10 rounded-md border border-white/15"
            transition={{ type: 'spring', stiffness: 450, damping: 32 }}
          />
        )}
        <span
          className={`relative z-10 w-1.5 h-1.5 rounded-full transition-all duration-300 ${
            theme === 'charcoal'
              ? 'bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.7)]'
              : 'bg-zinc-600'
          }`}
        />
        <span className="relative z-10">
          {variant === 'compact' ? (
            <>
              <span className="hidden xl:inline">CHARCOAL</span>
              <span className="xl:hidden">CHAR</span>
            </>
          ) : (
            'CHARCOAL'
          )}
        </span>
      </button>

      {/* Deep Ink Option */}
      <button
        type="button"
        role="radio"
        aria-checked={theme === 'navy'}
        onClick={() => setTheme('navy')}
        title="Deep Ink Navy Aesthetic"
        className={`relative px-2.5 py-1.5 text-[11px] font-mono tracking-wider rounded-md transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
          theme === 'navy'
            ? 'text-sky-100 font-medium shadow-sm'
            : 'text-zinc-400 hover:text-zinc-200'
        }`}
      >
        {theme === 'navy' && (
          <motion.div
            layoutId="theme-active-pill"
            className="absolute inset-0 bg-sky-500/20 rounded-md border border-sky-400/30 shadow-[0_0_12px_rgba(56,189,248,0.2)]"
            transition={{ type: 'spring', stiffness: 450, damping: 32 }}
          />
        )}
        <span
          className={`relative z-10 w-1.5 h-1.5 rounded-full transition-all duration-300 ${
            theme === 'navy'
              ? 'bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.9)]'
              : 'bg-zinc-600'
          }`}
        />
        <span className="relative z-10">
          {variant === 'compact' ? (
            <>
              <span className="hidden xl:inline">DEEP INK</span>
              <span className="xl:hidden">INK</span>
            </>
          ) : (
            'DEEP INK'
          )}
        </span>
      </button>
    </div>
  );
}
