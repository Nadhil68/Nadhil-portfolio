import { lazy, Suspense } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Sparkles, FileText, Download } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { PORTFOLIO_DATA } from '../data/portfolio';

// Lazy-loaded React Three Fiber scene for optimal initial payload
const R3FHeroScene = lazy(() => import('./R3FHeroScene'));

function HeroSceneFallback() {
  return (
    <div
      className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden flex items-center justify-center opacity-60"
      aria-hidden="true"
    >
      <div className="w-[420px] h-[420px] rounded-full bg-gradient-to-tr from-amber-500/15 via-sky-500/10 to-transparent blur-3xl animate-pulse" />
    </div>
  );
}

interface HeroProps {
  loaded: boolean;
  onOpenResume?: () => void;
}

export default function Hero({ loaded, onOpenResume }: HeroProps) {
  const profile = PORTFOLIO_DATA.profile;

  const scrollToWork = () => {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const headlineLines = [
    'COMPUTER SCIENCE',
    'ENGINEER',
    '& FULL-STACK',
    'DEVELOPER',
  ];

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-between pt-28 pb-12 px-6 md:px-12 overflow-hidden bg-transparent transition-colors duration-500">
      {/* 3D WebGL Background Scene with Suspense and PerformanceMonitor */}
      {loaded && (
        <Suspense fallback={<HeroSceneFallback />}>
          <R3FHeroScene />
        </Suspense>
      )}

      {/* Top Editorial Metadata Line */}
      <div className="relative z-10 max-w-7xl w-full mx-auto flex flex-wrap items-center justify-between gap-4 text-xs font-mono tracking-widest text-zinc-400">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>{profile.location}</span>
          <span className="text-zinc-600" aria-hidden="true">·</span>
          <span>B.E. CSE @ MKCE</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="hidden sm:flex items-center gap-2 text-zinc-400"
        >
          <span>{profile.roleTag}</span>
          <span className="text-zinc-600" aria-hidden="true">/</span>
          <span className="text-zinc-300">{profile.specialtyTag}</span>
        </motion.div>
      </div>

      {/* Center Statement with Oversized Staggered Typography */}
      <div className="relative z-10 max-w-7xl w-full mx-auto my-auto py-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={loaded ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="inline-flex items-center gap-2 text-xs md:text-sm font-mono uppercase tracking-widest text-amber-400 mb-4"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>PORTFOLIO & SPATIAL EXPERIMENT</span>
        </motion.div>

        <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-[7.2rem] font-display font-extrabold uppercase leading-[0.88] tracking-tight text-white select-none">
          {headlineLines.map((line, idx) => (
            <div key={line} className="overflow-hidden">
              <motion.div
                initial={{ y: '110%', opacity: 0, rotate: 1.5 }}
                animate={loaded ? { y: '0%', opacity: 1, rotate: 0 } : {}}
                transition={{
                  duration: 1.1,
                  delay: 0.35 + idx * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={idx === 2 || idx === 3 ? 'text-zinc-200' : 'text-white'}
              >
                {line}
              </motion.div>
            </div>
          ))}
        </h1>

        {/* Short resume bio statement */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="mt-6 md:mt-8 max-w-2xl text-sm md:text-base text-zinc-400 leading-relaxed font-light"
        >
          {profile.shortBio}
        </motion.p>

        {/* Hero Actions (Magnetic Buttons) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="mt-8 md:mt-10 flex flex-wrap items-center gap-4"
        >
          <MagneticButton
            onClick={scrollToWork}
            cursorText="WORK"
            className="px-6 py-3.5 bg-white text-zinc-950 font-mono text-xs uppercase tracking-wider font-semibold rounded-xl hover:bg-amber-400 transition-colors shadow-lg shadow-white/5"
          >
            <span className="flex items-center gap-2">
              <span>VIEW SELECTED WORK</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </span>
          </MagneticButton>

          {/* Resume View & Download Button */}
          <MagneticButton
            onClick={onOpenResume}
            cursorText="RESUME"
            className="px-6 py-3.5 bg-amber-400/10 text-amber-300 border border-amber-400/30 font-mono text-xs uppercase tracking-wider font-semibold rounded-xl hover:bg-amber-400/20 hover:border-amber-400/50 transition-colors backdrop-blur-md shadow-lg shadow-amber-950/20"
          >
            <span className="flex items-center gap-2">
              <FileText className="w-3.5 h-3.5 text-amber-400" />
              <span>VIEW RESUME</span>
              <Download className="w-3.5 h-3.5 text-amber-400/80" />
            </span>
          </MagneticButton>

          <MagneticButton
            onClick={scrollToContact}
            cursorText="CONTACT"
            className="px-6 py-3.5 bg-zinc-900/80 text-zinc-200 border border-white/10 font-mono text-xs uppercase tracking-wider font-medium rounded-xl hover:bg-zinc-800 transition-colors backdrop-blur-md"
          >
            <span className="flex items-center gap-2">
              <span>GET IN TOUCH</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-amber-400" />
            </span>
          </MagneticButton>
        </motion.div>
      </div>

      {/* Bottom Footer Bar of Hero */}
      <div className="relative z-10 max-w-7xl w-full mx-auto flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/[0.06] text-xs font-mono text-zinc-500">
        <div className="flex items-center gap-4">
          <span className="text-zinc-400">01 / SELECTED WORK</span>
          <span className="text-zinc-600">·</span>
          <span>SCROLL TO EXPLORE CHAPTERS</span>
        </div>

        <div className="flex items-center gap-6">
          <button
            onClick={onOpenResume}
            className="hover:text-amber-400 transition-colors uppercase flex items-center gap-1.5 text-amber-400/90 cursor-pointer"
          >
            <Download className="w-3 h-3" />
            <span>RESUME (PDF)</span>
          </button>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-text="GITHUB"
            className="hover:text-amber-400 transition-colors"
          >
            GITHUB
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-text="LINKEDIN"
            className="hover:text-amber-400 transition-colors"
          >
            LINKEDIN
          </a>
          <a
            href={`mailto:${profile.email}`}
            data-cursor-text="EMAIL"
            className="hover:text-amber-400 transition-colors"
          >
            EMAIL
          </a>
        </div>
      </div>
    </section>
  );
}
