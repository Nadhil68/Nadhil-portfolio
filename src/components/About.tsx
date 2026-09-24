import { motion } from 'motion/react';
import { ArrowUpRight, Code2, Database, Globe, GraduationCap, FileText, Download } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface AboutProps {
  onOpenResume?: () => void;
}

export default function About({ onOpenResume }: AboutProps) {
  const profile = PORTFOLIO_DATA.profile;

  return (
    <section id="about" className="relative py-28 md:py-36 px-6 md:px-12 bg-transparent border-t border-white/[0.05] overflow-hidden transition-colors duration-500">
      {/* Decorative ambient gradient backdrop */}
      <div className="absolute top-1/2 left-0 w-96 h-96 -translate-y-1/2 bg-amber-500/[0.03] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section kicker */}
        <div className="flex items-center gap-3 text-xs font-mono tracking-widest text-zinc-500 uppercase mb-8">
          <span>02</span>
          <span className="text-zinc-700">/</span>
          <span className="text-zinc-400">ABOUT & PHILOSOPHY</span>
        </div>

        {/* Editorial Layout: Left large statement, Right description & metadata */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Oversized Editorial Statement */}
          <div className="lg:col-span-6">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-6xl md:text-7xl font-display font-extrabold uppercase tracking-tight text-white leading-[0.92]"
            >
              BUILDING <br />
              DIGITAL <br />
              <span className="text-zinc-500">SOLUTIONS.</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-8 flex items-center gap-6 text-xs font-mono text-zinc-500"
            >
              <span>DISCIPLINE: COMPUTER SCIENCE</span>
              <span className="text-zinc-700">·</span>
              <span>FOCUS: FULL-STACK & DATABASES</span>
            </motion.div>
          </div>

          {/* Right: Paragraph + Small Resume-Accurate Metadata */}
          <div className="lg:col-span-6 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-5 text-base md:text-lg text-zinc-300 font-light leading-relaxed"
            >
              <p>
                I am a <strong className="text-white font-medium">Computer Science Engineering student</strong> at{' '}
                <span className="text-zinc-100">M. Kumarasamy College of Engineering, Karur</span>, with a strong
                interest in <strong className="text-amber-400 font-medium">Python, SQL, web development</strong>, and{' '}
                <strong className="text-white font-medium">full-stack engineering</strong>.
              </p>
              <p className="text-zinc-400 text-sm md:text-base">
                My approach unites systematic back-end data architectures with responsive front-end experiences. From
                designing relational schemas in MySQL and building REST services with Express.js and PHP, to developing
                reactive user interfaces with React and TypeScript, every project is centered around code clarity and user utility.
              </p>
            </motion.div>

            {/* Core Interest Pillars (Strictly from resume skills) */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/[0.08]"
            >
              <div className="p-4 rounded-xl bg-zinc-950/60 border border-white/[0.06]">
                <div className="flex items-center gap-2 text-xs font-mono text-amber-400 mb-1.5">
                  <Code2 className="w-4 h-4" />
                  <span>PROGRAMMING</span>
                </div>
                <p className="text-xs text-zinc-400 leading-normal">
                  Python, JavaScript, and TypeScript for structured algorithmic and web logic.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-zinc-950/60 border border-white/[0.06]">
                <div className="flex items-center gap-2 text-xs font-mono text-sky-400 mb-1.5">
                  <Globe className="w-4 h-4" />
                  <span>FRONT-END SYSTEMS</span>
                </div>
                <p className="text-xs text-zinc-400 leading-normal">
                  React, modern CSS3 layouts, Chart.js visualizations, and semantic HTML5.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-zinc-950/60 border border-white/[0.06]">
                <div className="flex items-center gap-2 text-xs font-mono text-indigo-400 mb-1.5">
                  <Database className="w-4 h-4" />
                  <span>DATA & BACKEND</span>
                </div>
                <p className="text-xs text-zinc-400 leading-normal">
                  SQL, MySQL relational queries, Node.js, Express.js, and PHP scripting.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-zinc-950/60 border border-white/[0.06]">
                <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 mb-1.5">
                  <GraduationCap className="w-4 h-4" />
                  <span>FOUNDATION</span>
                </div>
                <p className="text-xs text-zinc-400 leading-normal">
                  B.E. Computer Science and Engineering, active in coding contests & hackathons.
                </p>
              </div>
            </motion.div>

            {/* Dedicated Official Resume Download & Viewer Card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-zinc-900/80 to-zinc-950 border border-amber-500/30 backdrop-blur-md shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-amber-400/20 border border-amber-400/30 flex items-center justify-center text-amber-400 shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <span>ACADEMIC & PROFESSIONAL RESUME</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                      UPDATED 2026
                    </span>
                  </div>
                  <div className="text-xs text-zinc-400 mt-0.5">
                    Official 1-page CV including Ally Tech internship, Foods66, and HackerRank achievements.
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 w-full sm:w-auto shrink-0">
                <button
                  onClick={onOpenResume}
                  className="flex-1 sm:flex-initial px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 border border-white/10 text-white font-mono text-xs font-medium transition-colors"
                >
                  Inspect
                </button>
                <a
                  href="/Nadhil_R_Resume.pdf"
                  download="Nadhil_R_Resume.pdf"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-zinc-950 font-mono text-xs font-bold uppercase tracking-wider transition-colors shadow-lg shadow-amber-950/40"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>
              </div>
            </motion.div>

            {/* Resume Verified Links */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-wrap items-center gap-6 pt-2 text-xs font-mono"
            >
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-text="VIEW"
                className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
              >
                <span>GITHUB REPOSITORIES</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-text="VIEW"
                className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
              >
                <span>LINKEDIN PROFILE</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
