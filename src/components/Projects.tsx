import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Sparkles, Eye, ArrowRight } from 'lucide-react';
import { PORTFOLIO_DATA, Project } from '../data/portfolio';
import ProjectModal from './ProjectModal';
import MagneticButton from './MagneticButton';
import Foods66Preview from './project-previews/Foods66Preview';
import ExpenseTrackerPreview from './project-previews/ExpenseTrackerPreview';
import ElectricalShopPreview from './project-previews/ElectricalShopPreview';
import DiseaseSurveillancePreview from './project-previews/DiseaseSurveillancePreview';
import SecureCameraPreview from './project-previews/SecureCameraPreview';

interface ProjectCardProps {
  project: Project;
  index: number;
  total: number;
  onOpenDetails: (project: Project) => void;
}

function ProjectVisual({
  projectId,
  isHovered,
}: {
  projectId: string;
  isHovered: boolean;
}) {
  switch (projectId) {
    case 'foods66':
      return <Foods66Preview isHovered={isHovered} />;
    case 'expense-tracker':
      return <ExpenseTrackerPreview isHovered={isHovered} />;
    case 'electrical-shop':
      return <ElectricalShopPreview isHovered={isHovered} />;
    case 'disease-surveillance':
      return <DiseaseSurveillancePreview isHovered={isHovered} />;
    case 'secure-camera':
      return <SecureCameraPreview isHovered={isHovered} />;
    default:
      return null;
  }
}

function ProjectCard({
  project,
  index,
  total,
  onOpenDetails,
}: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative group rounded-3xl bg-zinc-950/80 border border-white/[0.08] overflow-hidden backdrop-blur-xl transition-all duration-500 hover:border-white/20 shadow-2xl"
    >
      {/* Ambient Radial Accent Bloom */}
      <div
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full blur-[140px] pointer-events-none opacity-15 transition-opacity duration-700 group-hover:opacity-30"
        style={{ backgroundColor: project.accentColor }}
      />

      {/* ========================================================================= */}
      {/* 1. TOP HALF: DEDICATED VISUAL PREVIEW CONTAINER (~50% OF CARD SPACE)     */}
      {/* ========================================================================= */}
      <div className="relative w-full overflow-hidden border-b border-white/[0.08] bg-gradient-to-b from-[#0b0e14]/90 via-[#090c12]/95 to-[#07090e] min-h-[440px] md:min-h-[520px] flex flex-col justify-between">
        {/* Subtle Precision Grid Backdrop */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)`,
            backgroundSize: '24px 24px',
          }}
        />

        {/* Corner Visual HUD Bar */}
        <div className="relative z-20 flex items-center justify-between px-6 pt-6 pointer-events-none">
          {/* Project Number */}
          <div className="flex items-center gap-3">
            <span className="font-display text-2xl sm:text-4xl font-extrabold text-white/25 group-hover:text-amber-400 transition-colors duration-500">
              {project.number}
            </span>
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest hidden sm:inline">
              CHAPTER {index + 1} OF {total} · INTERACTIVE MOCKUP
            </span>
          </div>

          {/* Interactive 3D Perspective Badge */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 border border-white/10 backdrop-blur-md text-[10px] font-mono text-zinc-300 shadow-lg">
            <Eye className="w-3 h-3 text-amber-400" />
            <span className="hidden sm:inline">3D PARALLAX & HOVER-TILT ACTIVE</span>
            <span className="sm:hidden">INTERACTIVE 3D</span>
          </div>
        </div>

        {/* Visual Preview Container with click to open spec */}
        <div
          onClick={() => onOpenDetails(project)}
          className="relative w-full flex-1 flex items-center justify-center cursor-pointer transition-transform duration-500"
          data-cursor-text="INSPECT"
        >
          <ProjectVisual projectId={project.id} isHovered={isHovered} />
        </div>
      </div>

      {/* ============================================================== */}
      {/* 2. BOTTOM HALF: EDITORIAL PROJECT SPECIFICATIONS & METADATA    */}
      {/* ============================================================== */}
      <div className="p-6 sm:p-10 md:p-12 space-y-6 relative z-10">
        {/* Category & Subtitle Kicker */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-400 font-semibold">
          <span>{project.tagline}</span>
          {project.subtitle && (
            <>
              <span className="text-zinc-600">·</span>
              <span className="text-zinc-400 font-normal">{project.subtitle}</span>
            </>
          )}
        </div>

        {/* Title and Date Row */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
          <h3
            onClick={() => onOpenDetails(project)}
            className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold uppercase text-white tracking-tight cursor-pointer group-hover:text-amber-200 transition-colors"
          >
            {project.title}
          </h3>
          <span className="text-xs sm:text-sm font-mono text-zinc-400 uppercase tracking-wider shrink-0">
            {project.period}
          </span>
        </div>

        {/* Role */}
        <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 font-medium tracking-wider uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
          <span>ROLE: {project.role}</span>
        </div>

        {/* Short Description */}
        <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed max-w-4xl">
          {project.description}
        </p>

        {/* Resume Key Contributions */}
        <div className="space-y-2 pt-2">
          {project.keyContributions.slice(0, 2).map((item, i) => (
            <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-400 leading-normal">
              <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        {/* Technology Badges */}
        <div className="pt-4 border-t border-white/[0.06]">
          <div className="text-[11px] font-mono uppercase text-zinc-500 mb-3">
            Technologies & Architectural Tooling:
          </div>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-lg text-xs font-mono text-zinc-200 bg-white/[0.04] border border-white/[0.08] hover:border-amber-400/40 hover:text-white transition-colors select-none"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Row */}
        <div className="pt-4 flex flex-wrap items-center gap-3">
          <MagneticButton
            onClick={() => onOpenDetails(project)}
            cursorText="EXPLORE"
            className="px-6 py-3 bg-white text-zinc-950 font-mono text-xs uppercase tracking-wider font-semibold rounded-xl hover:bg-amber-400 transition-colors shadow-lg shadow-white/5"
          >
            <span className="flex items-center gap-2">
              <span>EXPLORE SYSTEM SPEC</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </MagneticButton>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-text="GITHUB"
              className="px-6 py-3 bg-zinc-900/90 text-amber-300 hover:text-white hover:bg-zinc-800 border border-amber-400/30 hover:border-amber-400/60 font-mono text-xs uppercase tracking-wider font-semibold rounded-xl transition-all backdrop-blur-md inline-flex items-center gap-2 shadow-lg shadow-amber-950/20"
            >
              <span>VIEW ON GITHUB →</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const projects = PORTFOLIO_DATA.projects;
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <section id="work" className="relative py-28 md:py-36 px-6 md:px-12 bg-transparent border-t border-white/[0.05] transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 mb-20">
          <div>
            <div className="flex items-center gap-3 text-xs font-mono tracking-widest text-zinc-500 uppercase mb-3">
              <span>05</span>
              <span className="text-zinc-700">/</span>
              <span className="text-zinc-400">ENGINEERING PORTFOLIO</span>
            </div>
            <h2 className="text-4xl sm:text-6xl md:text-8xl font-display font-extrabold uppercase tracking-tight text-white">
              SELECTED WORK
            </h2>
          </div>

          <div className="text-xs font-mono text-zinc-500 max-w-xs text-right hidden sm:block">
            <span>FULL-STACK ARCHITECTURES, DATA MINING & SECURE MEDIA SYSTEMS</span>
          </div>
        </div>

        {/* 5 Projects Showcase Cards */}
        <div className="space-y-24">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              total={projects.length}
              onOpenDetails={(p) => setActiveProject(p)}
            />
          ))}
        </div>
      </div>

      {/* Fullscreen Project Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
