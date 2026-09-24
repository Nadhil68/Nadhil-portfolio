import { useState } from 'react';
import { motion } from 'motion/react';
import { Briefcase, MapPin, Calendar, CheckCircle2, ChevronRight, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export default function Experience() {
  const exp = PORTFOLIO_DATA.experience;
  const [activeRespIndex, setActiveRespIndex] = useState(0);

  return (
    <section id="experience" className="relative py-28 md:py-36 px-6 md:px-12 bg-transparent border-t border-white/[0.05] overflow-hidden transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 text-xs font-mono tracking-widest text-zinc-500 uppercase mb-3">
              <span>04</span>
              <span className="text-zinc-700">/</span>
              <span className="text-zinc-400">PRACTICAL INDUSTRY WORK</span>
            </div>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-display font-extrabold uppercase tracking-tight text-white">
              EXPERIENCE
            </h2>
          </div>

          <div className="text-xs font-mono text-zinc-500 flex items-center gap-3">
            <span>RESUME DOCUMENTED INTERNSHIP</span>
            <span className="text-zinc-700">·</span>
            <span className="text-emerald-400">SALEM, INDIA</span>
          </div>
        </div>

        {/* Immersive Experience Card Container */}
        <div className="rounded-2xl bg-zinc-950/70 border border-white/[0.07] p-8 md:p-12 backdrop-blur-md">
          {/* Top metadata row */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/[0.07]">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400 mb-2">
                <Briefcase className="w-4 h-4" />
                <span>INTERNSHIP ENGAGEMENT</span>
              </div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white tracking-tight uppercase">
                {exp.role}
              </h3>
              <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-zinc-300">
                <span className="font-semibold text-white">{exp.company}</span>
                <span className="text-zinc-600">·</span>
                <span className="inline-flex items-center gap-1 text-zinc-400">
                  <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                  {exp.location}
                </span>
                <span className="text-zinc-600">·</span>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-zinc-400">
                  <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                  {exp.period}
                </span>
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider block">
                Primary Project
              </span>
              <span className="text-sm font-medium text-amber-400">
                Responsive Task Management System
              </span>
            </div>
          </div>

          {/* Interactive Choreography: Left responsibilities list, Right focused detail preview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
            {/* Left: Animated interactive items */}
            <div className="lg:col-span-6 space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-4 flex items-center justify-between">
                <span>Key Deliverables & Responsibilities</span>
                <span>{exp.responsibilities.length} Deliverables</span>
              </div>

              {exp.responsibilities.map((resp, index) => {
                const isActive = activeRespIndex === index;
                return (
                  <button
                    key={resp.title}
                    onClick={() => setActiveRespIndex(index)}
                    onMouseEnter={() => setActiveRespIndex(index)}
                    data-cursor-text="INSPECT"
                    className={`w-full text-left p-4 rounded-xl transition-all duration-200 flex items-center justify-between gap-4 cursor-pointer border ${
                      isActive
                        ? 'bg-white/[0.06] border-white/20 text-white shadow-lg'
                        : 'bg-transparent border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.02]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-zinc-500">
                        0{index + 1}
                      </span>
                      <span className="text-sm font-medium">{resp.title}</span>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 transition-transform ${
                        isActive ? 'text-amber-400 translate-x-1' : 'text-zinc-600'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right: Focused Detail Terminal / Glass Display */}
            <div className="lg:col-span-6 flex flex-col justify-between p-6 md:p-8 rounded-xl bg-black/60 border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Terminal className="w-28 h-28 text-white" />
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-amber-400 mb-4">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span>RESPONSIBILITY SPECIFICATION // 0{activeRespIndex + 1}</span>
                </div>

                <h4 className="text-xl font-display font-bold text-white mb-3">
                  {exp.responsibilities[activeRespIndex].title}
                </h4>

                <p className="text-sm text-zinc-300 leading-relaxed font-light">
                  {exp.responsibilities[activeRespIndex].desc}
                </p>
              </div>

              {/* Technologies Applied (Clean Unboxed) */}
              <div className="pt-6 mt-8 border-t border-white/[0.08]">
                <div className="text-[11px] font-mono uppercase text-zinc-500 mb-3">
                  Documented Tech Applied:
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-zinc-400 font-mono">
                  {exp.skillsDocumented.map((s, idx) => (
                    <span key={s} className="inline-flex items-center gap-2 text-zinc-300">
                      <span>{s}</span>
                      {idx < exp.skillsDocumented.length - 1 && (
                        <span className="text-zinc-700" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
