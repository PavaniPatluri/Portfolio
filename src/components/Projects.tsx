import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Project } from '../types';
import { ArrowUpRight, Github, ExternalLink, Code2, Server, Layout, Wrench } from 'lucide-react';
import { ProjectModal } from './ProjectModal';
import { TypeWriter } from './ui/TypeWriter';

interface ProjectsProps {
  projects: Project[];
}

export const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ['All', 'Full-Stack', 'Cloud & Systems', 'Frontend Architecture', 'Tools & Automation'];

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Full-Stack':
        return <Code2 className="w-3.5 h-3.5 text-amber-300" />;
      case 'Cloud & Systems':
        return <Server className="w-3.5 h-3.5 text-sky-300" />;
      case 'Frontend Architecture':
        return <Layout className="w-3.5 h-3.5 text-coral-300" />;
      default:
        return <Wrench className="w-3.5 h-3.5 text-emerald-300" />;
    }
  };

  return (
    <section id="projects" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold tracking-[0.25em] text-white/80 uppercase mb-2">
              01. SELECTED WORKS
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance">
              <TypeWriter text="Featured systems, open-source tools & production platforms." typingSpeed={28} />
            </h2>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="text-xs text-white/70">
                Showing 6 featured systems · Explore all 14+ repositories on
              </span>
              <a
                href="https://github.com/PavaniPatluri"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold text-xs shadow-[0_0_20px_rgba(163,230,53,0.35)] transition-all hover:scale-105"
              >
                <Github className="w-3.5 h-3.5" />
                <span>github.com/PavaniPatluri</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Interactive Filter Tabs (Single-Row Frosted Glass Segmented Controls with Sliding Pill) */}
          <div className="inline-flex items-center gap-1 p-1.5 bg-black/25 backdrop-blur-md rounded-full border border-white/15 w-fit max-w-full overflow-x-auto shadow-sm">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-4 py-1.5 text-xs font-medium rounded-full transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-slate-950 font-bold'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 bg-white rounded-full shadow-[0_0_20px_rgba(255,255,255,0.35)]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project, index) => (
            <motion.article
              layout
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.25) }}
              key={project.id}
              className="group flex flex-col justify-between rounded-2xl glass-card glass-card-hover overflow-hidden"
            >
              <div>
                {/* Media frame */}
                <div
                  className="relative aspect-[16/9] w-full overflow-hidden bg-black/40 cursor-pointer"
                  onClick={() => setSelectedProject(project)}
                >
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-black/40 to-black/70 text-white/70">
                      <div className="p-3 rounded-full bg-white/10 mb-2 border border-white/15">
                        {getCategoryIcon(project.category)}
                      </div>
                      <span className="text-xs font-mono tracking-wider uppercase text-white/60">
                        {project.category}
                      </span>
                    </div>
                  )}

                  {/* Scrim overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-85 group-hover:opacity-70 transition-opacity" />

                  {/* Category overlay as quiet unboxed text */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
                    <span className="flex items-center gap-1.5 font-medium tracking-tight">
                      {getCategoryIcon(project.category)}
                      <span>{project.category}</span>
                    </span>
                    <span className="font-mono text-[11px] text-white/70 tabular-nums">
                      {project.metrics.split(' ')[0]}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 space-y-3 text-white">
                  {/* Title */}
                  <h3
                    onClick={() => setSelectedProject(project)}
                    className="text-lg font-bold text-white group-hover:text-amber-200 transition-colors cursor-pointer leading-snug"
                  >
                    {project.title}
                  </h3>

                  {/* Summary */}
                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed line-clamp-2">
                    {project.summary}
                  </p>

                  {/* Verified Impact Banner */}
                  <div className="text-xs font-medium text-amber-300 font-mono flex items-center gap-1">
                    <span>✓</span>
                    <span>{project.metrics}</span>
                  </div>

                  {/* Unboxed Tags with typographic separators */}
                  <div className="pt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-white/60">
                    {project.tags.map((tag, idx) => (
                      <React.Fragment key={tag}>
                        <span className="text-white/75">{tag}</span>
                        {idx < project.tags.length - 1 && (
                          <span aria-hidden="true" className="text-white/30">·</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action buttons at bottom */}
              <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-white/10 flex items-center justify-between gap-2 text-xs">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="font-semibold text-white hover:text-amber-200 flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <span>Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center gap-2.5">
                  {project.demoUrl && project.demoUrl.startsWith('http') && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white text-[#C81E1E] hover:bg-white/90 text-xs font-bold transition-all shadow-sm"
                      title="Launch Live App"
                    >
                      <span>Live</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                      title="View GitHub Repository"
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Highlighted GitHub CTA Banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl glass-card border border-lime-400/30 bg-gradient-to-r from-lime-400/10 via-white/5 to-cyan-400/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="p-3.5 rounded-2xl bg-lime-400/15 border border-lime-400/30 text-lime-300 shrink-0">
              <Github className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                Want to explore more projects &amp; source code?
              </h3>
              <p className="text-xs sm:text-sm text-white/70 mt-0.5">
                View all 14+ repositories including KisanMitra AI, EcoSnap AI, RespondrX, TapNGo, and SkillPilot on GitHub.
              </p>
            </div>
          </div>

          <a
            href="https://github.com/PavaniPatluri?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold text-xs sm:text-sm shadow-[0_0_25px_rgba(163,230,53,0.4)] transition-all hover:scale-105 shrink-0"
          >
            <Github className="w-4 h-4" />
            <span>See All Projects on GitHub</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
