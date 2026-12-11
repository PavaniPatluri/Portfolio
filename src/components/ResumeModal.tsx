import React, { useEffect } from 'react';
import { UserProfile, ExperienceItem, EducationItem, SkillItem, CertificationItem } from '../types';
import { X, Printer, Download, Mail, MapPin, Globe, CheckCircle, Copy, Check } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfile;
  experiences: ExperienceItem[];
  education: EducationItem[];
  skills: SkillItem[];
  certifications: CertificationItem[];
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  profile,
  experiences,
  education,
  skills,
  certifications,
}) => {
  const [copied, setCopied] = React.useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadText = () => {
    const textContent = `
========================================================================
${profile.name.toUpperCase()}
${profile.title}
Email: ${profile.email} | Location: ${profile.location}
GitHub: ${profile.githubUrl} | LinkedIn: ${profile.linkedinUrl}
========================================================================

PROFESSIONAL SUMMARY
${profile.shortBio}
${profile.fullBio.join('\n\n')}

EXPERIENCE
${experiences
  .map(
    (e) => `
${e.role.toUpperCase()} — ${e.company} (${e.period})
Location: ${e.location}
${e.description}
Key Achievements:
${e.achievements.map((a) => `• ${a}`).join('\n')}
Core Skills: ${e.skills.join(', ')}
`
  )
  .join('\n------------------------------------------------------------------------\n')}

EDUCATION
${education
  .map(
    (ed) => `
${ed.degree}
${ed.institution} (${ed.period}) — ${ed.grade}
${ed.highlights.map((h) => `• ${h}`).join('\n')}
`
  )
  .join('\n')}

CERTIFICATIONS
${certifications.map((c) => `• ${c.title} — ${c.issuer} (${c.year})`).join('\n')}

CORE TECHNICAL SKILLS
${skills.map((s) => `${s.name} (${s.experience})`).join(', ')}
========================================================================
`;

    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${profile.name.replace(/\s+/g, '_')}_Resume.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleCopySummary = () => {
    const summary = `${profile.name} — ${profile.title}\n${profile.email}\n${profile.shortBio}`;
    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-slate-950/95 backdrop-blur-2xl rounded-3xl border border-white/15 shadow-2xl p-6 sm:p-10 space-y-8 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Floating Action Bar at Top (hidden on print) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/15">
          <div className="text-xs font-semibold text-amber-300 uppercase tracking-widest">
            Curriculum Vitae · {profile.name}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-full transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Summary'}</span>
            </button>

            <button
              onClick={handleDownloadText}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-full transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download .txt</span>
            </button>

            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold text-[#C81E1E] bg-white hover:bg-white/95 rounded-full transition-all shadow-[0_0_20px_rgba(255,255,255,0.4)] cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={onClose}
              aria-label="Close modal"
              className="p-1.5 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors ml-2 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Body */}
        <div id="resume-printable" className="space-y-8 text-white">
          {/* Header */}
          <div className="border-b border-white/15 pb-6 space-y-2">
            <h1 id="resume-title" className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
              {profile.name}
            </h1>
            <p className="text-base font-medium text-amber-200">
              {profile.title}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/70 font-mono">
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-amber-300" />
                <a href={`mailto:${profile.email}`} className="hover:underline">{profile.email}</a>
              </span>
              <span aria-hidden="true" className="text-white/30">·</span>
              <span>+91 8179663908</span>
              <span aria-hidden="true" className="text-white/30">·</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-amber-300" />
                <span>{profile.location}</span>
              </span>
              <span aria-hidden="true" className="text-white/30">·</span>
              <span className="flex items-center gap-1">
                <Globe className="w-3.5 h-3.5 text-amber-300" />
                <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="hover:underline">GitHub</a>
              </span>
              <span aria-hidden="true" className="text-white/30">·</span>
              <span>
                <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="hover:underline">LinkedIn</a>
              </span>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-2">
            <h2 className="text-xs uppercase tracking-widest font-bold text-amber-300">
              Professional Summary
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed text-white/85">
              {profile.shortBio} {profile.fullBio[0]}
            </p>
          </div>

          {/* Work Experience */}
          <div className="space-y-4">
            <h2 className="text-xs uppercase tracking-widest font-bold text-amber-300">
              Work Experience
            </h2>
            <div className="space-y-6">
              {experiences.map((exp) => (
                <div key={exp.id} className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h3 className="text-sm font-bold text-white">
                      {exp.role} · <span className="font-semibold text-amber-200">{exp.company}</span>
                    </h3>
                    <span className="font-mono text-xs text-white/60">
                      {exp.period} | {exp.location}
                    </span>
                  </div>
                  <p className="text-xs text-white/80">
                    {exp.description}
                  </p>
                  <ul className="space-y-1.5 text-xs text-white/85 pl-4 list-disc marker:text-amber-300">
                    {exp.achievements.map((item, i) => (
                      <li key={i} className="leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="text-[11px] font-mono text-amber-200 pt-1">
                    Skills: {exp.skills.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-xs uppercase tracking-widest font-bold text-amber-300">
              Education
            </h2>
            {education.map((edu) => (
              <div key={edu.id} className="space-y-1">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="text-sm font-bold text-white">
                    {edu.degree}
                  </h3>
                  <span className="font-mono text-xs text-white/60">
                    {edu.period}
                  </span>
                </div>
                <div className="text-xs text-amber-200 font-medium">
                  {edu.institution} — {edu.grade}
                </div>
                <ul className="space-y-1 text-xs text-white/80 pl-4 list-disc marker:text-amber-300">
                  {edu.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Key Technical Skills */}
          <div className="space-y-2">
            <h2 className="text-xs uppercase tracking-widest font-bold text-amber-300">
              Core Technical Competencies
            </h2>
            <div className="text-xs leading-relaxed text-white/85 font-mono">
              <p><strong className="text-white font-sans">Frontend:</strong> React 19, Next.js, TypeScript, JavaScript (ESNext), Tailwind CSS v4, Motion, Zustand, Web Performance, WCAG AA Accessibility</p>
              <p className="mt-1"><strong className="text-white font-sans">Backend & Cloud:</strong> Node.js, Express, Python, FastAPI, Valkey, Redis, PostgreSQL, Supabase, Docker, GCP, CI/CD</p>
              <p className="mt-1"><strong className="text-white font-sans">Methodologies:</strong> Distributed Systems, Multimodal AI Integration, Observability Architecture, Test-Driven Development, Agile Delivery</p>
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-2">
            <h2 className="text-xs uppercase tracking-widest font-bold text-amber-300">
              Certifications & Credentials
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {certifications.map((c) => (
                <div key={c.id} className="flex items-center gap-1.5 text-white/85">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{c.title} ({c.year})</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer close */}
        <div className="no-print pt-6 border-t border-white/15 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold text-white/80 hover:text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-full transition-colors cursor-pointer"
          >
            Close Resume Viewer
          </button>
        </div>
      </div>
    </div>
  );
};
