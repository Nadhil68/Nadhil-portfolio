import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight, CheckCircle2, Layers, Cpu, Database, Sparkles, ExternalLink } from 'lucide-react';
import { Project } from '../data/portfolio';
import Foods66Preview from './project-previews/Foods66Preview';
import ExpenseTrackerPreview from './project-previews/ExpenseTrackerPreview';
import ElectricalShopPreview from './project-previews/ElectricalShopPreview';
import DiseaseSurveillancePreview from './project-previews/DiseaseSurveillancePreview';
import SecureCameraPreview from './project-previews/SecureCameraPreview';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

function ModalProjectVisual({ projectId }: { projectId: string }) {
  switch (projectId) {
    case 'foods66':
      return <Foods66Preview isHovered={true} />;
    case 'expense-tracker':
      return <ExpenseTrackerPreview isHovered={true} />;
    case 'electrical-shop':
      return <ElectricalShopPreview isHovered={true} />;
    case 'disease-surveillance':
      return <DiseaseSurveillancePreview isHovered={true} />;
    case 'secure-camera':
      return <SecureCameraPreview isHovered={true} />;
    default:
      return null;
  }
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-xl"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-zinc-950 border border-white/10 rounded-2xl p-6 md:p-10 shadow-2xl z-10 no-scrollbar"
          >
            {/* Top Bar with Number, Tag and Close */}
            <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-8 gap-4">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <span className="font-mono text-sm text-amber-400 font-bold">
                  PROJECT {project.number}
                </span>
                <span className="text-zinc-600">·</span>
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  {project.period}
                </span>
                <span className="text-zinc-600">·</span>
                <span className="font-mono text-xs text-zinc-300">
                  {project.role}
                </span>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-text="GITHUB"
                    className="px-4 py-1.5 rounded-lg bg-amber-400/10 hover:bg-amber-400/20 border border-amber-400/30 text-xs font-mono font-semibold text-amber-300 hover:text-white transition-colors inline-flex items-center gap-1.5 shadow-sm"
                  >
                    <span>VIEW ON GITHUB →</span>
                  </a>
                )}

                <button
                  onClick={onClose}
                  data-cursor-text="CLOSE"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="Close project modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Title & Headline */}
            <div className="mb-6">
              <h2 className="text-3xl md:text-5xl font-display font-bold text-white tracking-tight uppercase">
                {project.title}
              </h2>
              <div className="flex flex-wrap items-center gap-2 mt-2">
                <p className="text-amber-400/90 font-mono text-xs md:text-sm tracking-wide uppercase font-semibold">
                  {project.tagline}
                </p>
                {project.subtitle && (
                  <>
                    <span className="text-zinc-600">·</span>
                    <span className="text-zinc-400 font-mono text-xs uppercase">
                      {project.subtitle}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Large Interactive Project Visual */}
            <div className="relative w-full rounded-2xl overflow-hidden mb-8 border border-white/10 bg-gradient-to-b from-[#0b0e14] to-[#07090e]">
              <div className="p-2 sm:p-4">
                <ModalProjectVisual projectId={project.id} />
              </div>
            </div>

            {/* Description & Overview */}
            <div className="mb-8">
              <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2">
                Project Overview
              </h3>
              <p className="text-base md:text-lg text-zinc-200 leading-relaxed font-light">
                {project.description}
              </p>
            </div>

            {/* Architecture / Tech Breakdown */}
            <div className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.techDetails.frontend && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 mb-1">
                    <Layers className="w-3.5 h-3.5" />
                    <span>FRONT-END</span>
                  </div>
                  <p className="text-sm text-zinc-300">{project.techDetails.frontend}</p>
                </div>
              )}

              {project.techDetails.backend && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <div className="flex items-center gap-2 text-xs font-mono text-amber-400 mb-1">
                    <Cpu className="w-3.5 h-3.5" />
                    <span>BACK-END & RUNTIME</span>
                  </div>
                  <p className="text-sm text-zinc-300">{project.techDetails.backend}</p>
                </div>
              )}

              {project.techDetails.database && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <div className="flex items-center gap-2 text-xs font-mono text-indigo-400 mb-1">
                    <Database className="w-3.5 h-3.5" />
                    <span>DATABASE LAYER</span>
                  </div>
                  <p className="text-sm text-zinc-300">{project.techDetails.database}</p>
                </div>
              )}

              {project.techDetails.aiOrSpecial && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <div className="flex items-center gap-2 text-xs font-mono text-sky-400 mb-1">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                    <span>SYSTEM SPECIALTY / INTELLIGENCE</span>
                  </div>
                  <p className="text-sm text-zinc-300">{project.techDetails.aiOrSpecial}</p>
                </div>
              )}
            </div>

            {/* Key Documented Features & Contributions List */}
            <div className="mb-8">
              <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-4">
                Key Documented Features & Deliverables
              </h3>
              <div className="space-y-3">
                {project.keyContributions.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3.5 rounded-lg bg-zinc-900/40 border border-white/[0.04]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <p className="text-sm text-zinc-300 leading-normal">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Technologies Unboxed (No Pills) */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                <span>STACK:</span>
                {project.stack.map((t, idx) => (
                  <span key={t} className="inline-flex items-center gap-2 text-zinc-200">
                    <span>{t}</span>
                    {idx < project.stack.length - 1 && (
                      <span className="text-zinc-600" aria-hidden="true">
                        /
                      </span>
                    )}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-text="GITHUB"
                    className="px-5 py-2 text-xs font-mono uppercase bg-amber-400 text-zinc-950 font-bold rounded-lg hover:bg-amber-300 transition-colors inline-flex items-center gap-1.5 shadow-lg shadow-amber-950/40"
                  >
                    <span>VIEW ON GITHUB →</span>
                  </a>
                )}

                <button
                  onClick={onClose}
                  className="px-5 py-2 text-xs font-mono uppercase bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors cursor-pointer"
                >
                  Close Showcase
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
