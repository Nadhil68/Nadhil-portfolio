import { motion } from 'motion/react';
import { Award, GraduationCap, MapPin, Calendar, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export default function AchievementsEducation() {
  const { achievements, education } = PORTFOLIO_DATA;

  return (
    <section className="relative py-28 md:py-36 px-6 md:px-12 bg-transparent border-t border-white/[0.05] overflow-hidden transition-colors duration-500">
      <div className="max-w-7xl mx-auto space-y-28">
        {/* 1. ACHIEVEMENTS SECTION */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-6 mb-16">
            <div>
              <div className="flex items-center gap-3 text-xs font-mono tracking-widest text-zinc-500 uppercase mb-3">
                <span>06</span>
                <span className="text-zinc-700">/</span>
                <span className="text-zinc-400">PROBLEM SOLVING & COMPETITIVE CODE</span>
              </div>
              <h2 className="text-4xl sm:text-6xl md:text-7xl font-display font-extrabold uppercase tracking-tight text-white">
                ACHIEVEMENTS
              </h2>
            </div>
            <div className="text-xs font-mono text-zinc-500">
              DOCUMENTED PLATFORM METRICS
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {achievements.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                className="p-8 rounded-2xl bg-zinc-950/70 border border-white/[0.07] backdrop-blur-md flex flex-col justify-between hover:border-white/20 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-zinc-500 mb-6">
                    <span>METRIC 0{index + 1}</span>
                    <Terminal className="w-4 h-4 text-amber-400" />
                  </div>

                  <div className="text-5xl sm:text-6xl md:text-7xl font-display font-extrabold text-white tracking-tight tabular-nums">
                    {item.metric}
                  </div>

                  <div className="text-xs font-mono uppercase tracking-wider text-amber-400 mt-2">
                    {item.label}
                  </div>
                </div>

                <p className="mt-8 text-xs text-zinc-400 leading-relaxed font-light border-t border-white/[0.06] pt-4">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Context footnote strictly from resume */}
          <div className="mt-6 flex items-center justify-between text-xs font-mono text-zinc-500 px-2">
            <span>Verified Participation: Hackathons · Coding Contests · Technical Events</span>
            <span className="text-zinc-600">Continuous Algorithm Practice</span>
          </div>
        </div>

        {/* 2. EDUCATION SECTION */}
        <div id="education">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-16">
            <div>
              <div className="flex items-center gap-3 text-xs font-mono tracking-widest text-zinc-500 uppercase mb-3">
                <span>06</span>
                <span className="text-zinc-700">/</span>
                <span className="text-zinc-400">ACADEMIC BACKGROUND</span>
              </div>
              <h2 className="text-4xl sm:text-6xl md:text-7xl font-display font-extrabold uppercase tracking-tight text-white">
                EDUCATION
              </h2>
            </div>
            <div className="text-xs font-mono text-zinc-500">
              TAMIL NADU, INDIA
            </div>
          </div>

          <div className="relative border-l border-white/10 ml-4 md:ml-6 pl-8 md:pl-12 space-y-12">
            {education.map((edu, idx) => (
              <motion.div
                key={edu.institution}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.2 }}
                className="relative group"
              >
                {/* 3D Timeline Node Indicator */}
                <div className="absolute -left-[41px] md:-left-[57px] top-1.5 w-5 h-5 rounded-full bg-zinc-950 border-2 border-amber-400 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                </div>

                <div className="p-6 md:p-8 rounded-2xl bg-zinc-950/70 border border-white/[0.07] backdrop-blur-md group-hover:border-white/20 transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-zinc-400 mb-2">
                    <span className="text-amber-400 font-semibold">{edu.status}</span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl md:text-3xl font-display font-bold text-white tracking-tight uppercase">
                    {edu.institution}
                  </h3>

                  <div className="mt-2 text-sm md:text-base text-zinc-300 font-medium">
                    {edu.degree}
                  </div>

                  <div className="mt-3 flex items-center gap-2 text-xs font-mono text-zinc-500">
                    <MapPin className="w-3.5 h-3.5 text-zinc-600" />
                    <span>{edu.location}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
