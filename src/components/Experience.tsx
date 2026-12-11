import React from 'react';
import { ExperienceItem, EducationItem, CertificationItem } from '../types';
import { Briefcase, GraduationCap, Award, FileText, ArrowUpRight } from 'lucide-react';
import { TypeWriter } from './ui/TypeWriter';

interface ExperienceProps {
  experiences: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  onOpenResume?: () => void;
}

export const Experience: React.FC<ExperienceProps> = ({
  experiences,
  education,
  certifications,
  onOpenResume,
}) => {
  return (
    <section id="experience" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-semibold tracking-[0.25em] text-white/80 uppercase mb-2">
            04. CAREER & EDUCATION
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance">
            <TypeWriter text="Track record of building and shipping production-grade software." typingSpeed={28} />
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Column (7 cols): Professional Experience Timeline */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-center gap-2.5 text-sm font-bold text-white pb-3 border-b border-white/15">
              <Briefcase className="w-4 h-4 text-amber-300" />
              <span>Work Experience & Open-Source Highlights</span>
            </div>

            <div className="space-y-4 relative before:absolute before:inset-0 before:left-3 before:w-0.5 before:bg-white/20">
              {experiences.map((exp) => (
                <div key={exp.id} className="relative pl-8">
                  {/* Timeline node dot */}
                  <div className="absolute left-1.5 top-5 w-3 h-3 -translate-x-1/2 rounded-full border-2 border-white bg-amber-400 shadow-[0_0_10px_rgba(255,255,255,0.7)]" />

                  <div className="p-4 sm:p-5 rounded-2xl glass-card space-y-1.5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h3 className="text-sm sm:text-base font-bold text-white">
                        {exp.role} <span className="font-normal text-white/60">· {exp.company}</span>
                      </h3>
                      <span className="text-xs font-mono text-amber-200 shrink-0">
                        {exp.period}
                      </span>
                    </div>

                    <p className="text-xs text-white/75 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column (5 cols): Education & Certifications */}
          <div className="lg:col-span-5 space-y-10">
            {/* Education */}
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-sm font-bold text-white pb-3 border-b border-white/15">
                <GraduationCap className="w-4 h-4 text-amber-300" />
                <span>Education</span>
              </div>

              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="p-4 sm:p-5 rounded-2xl glass-card space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold text-white">
                      {edu.degree}
                    </h3>
                    <span className="text-xs font-mono text-emerald-300 shrink-0">
                      {edu.grade}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-amber-200/90 font-medium">{edu.institution}</span>
                    <span className="text-white/55 font-mono shrink-0">{edu.period}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-sm font-bold text-white pb-3 border-b border-white/15">
                <Award className="w-4 h-4 text-amber-300" />
                <span>Professional Certifications</span>
              </div>

              <div className="space-y-2.5">
                {certifications.slice(0, 3).map((cert) => (
                  <div
                    key={cert.id}
                    className="p-3.5 rounded-xl glass-card glass-card-hover flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <h4 className="text-xs sm:text-sm font-semibold text-white truncate">
                        {cert.title}
                      </h4>
                      <p className="text-[11px] text-white/60">
                        {cert.issuer}
                      </p>
                    </div>
                    <span className="font-mono text-xs font-bold text-amber-300 shrink-0">
                      {cert.year}
                    </span>
                  </div>
                ))}
              </div>

              {onOpenResume && (
                <div className="p-4 rounded-xl glass-card border border-lime-400/30 bg-gradient-to-r from-lime-400/10 to-cyan-400/10 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white">
                      +{Math.max(0, certifications.length - 3)} more certifications &amp; job simulations
                    </p>
                    <p className="text-[11px] text-white/65">
                      Forage!, Anthropic, Google Agentathon &amp; more
                    </p>
                  </div>
                  <button
                    onClick={onOpenResume}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold text-xs shadow-[0_0_20px_rgba(163,230,53,0.35)] transition-all hover:scale-105 shrink-0 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>View in Resume</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
