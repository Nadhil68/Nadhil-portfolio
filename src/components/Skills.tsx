import { motion } from 'motion/react';
import InteractiveSkillsConstellation from './InteractiveSkillsConstellation';

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-36 px-6 md:px-12 bg-transparent border-t border-white/[0.05] overflow-hidden transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 text-xs font-mono tracking-widest text-zinc-500 uppercase mb-3">
              <span>03</span>
              <span className="text-zinc-700">/</span>
              <span className="text-zinc-400">TECHNICAL CAPABILITIES & TOOLING</span>
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-4xl sm:text-6xl md:text-7xl font-display font-extrabold uppercase tracking-tight text-white"
            >
              SKILLS & SYSTEM
            </motion.h2>
          </div>

          <div className="text-xs font-mono text-zinc-500 max-w-sm text-right hidden sm:block">
            <span>SPATIAL 3D CONSTELLATION MAPPING HARD SKILLS AND PLATFORMS</span>
          </div>
        </div>

        {/* 3D Interactive Constellation Component */}
        <InteractiveSkillsConstellation />
      </div>
    </section>
  );
}
