import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Project } from '../types';
import { X, ExternalLink, Github, CheckCircle2, Cpu, Database, ArrowUpRight } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  // Lock body scroll and handle ESC key
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-slate-950/95 backdrop-blur-2xl rounded-3xl border border-white/15 shadow-2xl p-6 sm:p-8 space-y-6 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Row with Category & Close */}
        <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-4">
          <div>
            <div className="text-xs font-semibold text-amber-300 uppercase tracking-widest mb-1">
              Case Study · {project.category}
            </div>
            <h2 id="case-study-title" className="text-xl sm:text-2xl font-bold text-white">
              {project.title}
            </h2>
          </div>

          <button
            onClick={onClose}
            aria-label="Close case study"
            className="p-2 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Project Image Banner if available */}
        {project.image && (
          <div className="rounded-2xl overflow-hidden border border-white/20 aspect-[16/9] max-h-80 w-full bg-black/40">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        )}

        {/* Overview & Key Metric */}
        <div className="p-4 rounded-2xl glass-card border border-amber-300/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-amber-200 uppercase tracking-wider">Verified Impact & Outcome</div>
            <div className="text-base sm:text-lg font-bold text-white font-mono tabular-nums">
              {project.metrics}
            </div>
          </div>
          <div className="text-xs text-white/75 font-mono">
            Engineered by Pavani Patluri
          </div>
        </div>

        {/* Problem vs Solution Split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="p-5 rounded-2xl glass-card space-y-2">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-400" />
              <span>The Technical Problem</span>
            </h3>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              {project.problem}
            </p>
          </div>

          <div className="p-5 rounded-2xl glass-card space-y-2">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Architectural Solution</span>
            </h3>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Architecture Highlights */}
        <div className="space-y-3 pt-2">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Cpu className="w-4 h-4 text-amber-300" />
            <span>Key Engineering Decisions & Highlights</span>
          </h3>
          <ul className="space-y-2.5">
            {project.architectureHighlights.map((highlight, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/85">
                <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack List */}
        <div className="pt-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-white/60 mb-2 flex items-center gap-2">
            <Database className="w-3.5 h-3.5 text-amber-300" />
            <span>Technology Stack</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-mono text-white/80">
            {project.techStack.map((tech, idx) => (
              <React.Fragment key={tech}>
                <span className="text-amber-200">{tech}</span>
                {idx < project.techStack.length - 1 && (
                  <span aria-hidden="true" className="text-white/30">·</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            {project.demoUrl && project.demoUrl.startsWith('http') && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold text-[#C81E1E] bg-white hover:bg-white/95 rounded-full transition-all shadow-[0_0_20px_rgba(255,255,255,0.4)] cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Launch Live Application</span>
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-full transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>View on GitHub</span>
              </a>
            )}

            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white/80 hover:text-white transition-colors"
            >
              <span>Inquire About Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <button
            onClick={onClose}
            className="text-xs font-medium text-white/60 hover:text-white cursor-pointer"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
