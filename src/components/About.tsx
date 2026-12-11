import React from 'react';
import { UserProfile } from '../types';
import { Layers, Zap, ShieldCheck, Terminal, Compass } from 'lucide-react';
import { TypeWriter } from './ui/TypeWriter';

interface AboutProps {
  profile: UserProfile;
}

export const About: React.FC<AboutProps> = ({ profile }) => {
  return (
    <section id="about" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-semibold tracking-[0.25em] text-white/80 uppercase mb-2">
            03. ENGINEERING PHILOSOPHY
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance">
            <TypeWriter text="From core architecture to human-centered craft." typingSpeed={32} />
          </h2>
        </div>

        {/* 2-column About content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Narrative */}
          <div className="lg:col-span-7 space-y-5 text-white/85 leading-relaxed text-base sm:text-lg">
            {profile.fullBio.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            {/* Core Values / Philosophy grid */}
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl glass-card glass-card-hover">
                <div className="flex items-center gap-2.5 font-bold text-white mb-2">
                  <Layers className="w-4 h-4 text-amber-300" />
                  <span>Architecture First</span>
                </div>
                <p className="text-xs text-white/70 leading-normal">
                  Decoupled layers, explicit state management, and clear boundaries for maintainability.
                </p>
              </div>

              <div className="p-5 rounded-2xl glass-card glass-card-hover">
                <div className="flex items-center gap-2.5 font-bold text-white mb-2">
                  <Zap className="w-4 h-4 text-amber-300" />
                  <span>Latency & Ergonomics</span>
                </div>
                <p className="text-xs text-white/70 leading-normal">
                  Sub-100ms interactions, optimized payloads, and streamlined end-to-end user journeys.
                </p>
              </div>

              <div className="p-5 rounded-2xl glass-card glass-card-hover">
                <div className="flex items-center gap-2.5 font-bold text-white mb-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-300" />
                  <span>Reliability & Quality</span>
                </div>
                <p className="text-xs text-white/70 leading-normal">
                  Comprehensive automated test coverage, fault tolerance, and graceful degradation.
                </p>
              </div>

              <div className="p-5 rounded-2xl glass-card glass-card-hover">
                <div className="flex items-center gap-2.5 font-bold text-white mb-2">
                  <Terminal className="w-4 h-4 text-sky-300" />
                  <span>Modern Tooling</span>
                </div>
                <p className="text-xs text-white/70 leading-normal">
                  Leveraging strict TypeScript, containerization, and automated CI/CD releases.
                </p>
              </div>
            </div>
          </div>

          {/* Right Fact Sheet / Credentials Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl glass-card p-6 sm:p-8 space-y-6 shadow-xl">
              <div className="flex items-center gap-2.5 pb-4 border-b border-white/15">
                <Compass className="w-5 h-5 text-amber-300" />
                <h3 className="text-base font-bold text-white tracking-wide">Quick Specifications</h3>
              </div>

              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-wider font-semibold text-white/50">Degree & Discipline</dt>
                  <dd className="font-semibold text-white mt-1">
                    B.E in Information Technology
                  </dd>
                </div>

                <div>
                  <dt className="text-xs uppercase tracking-wider font-semibold text-white/50">Core Focus Areas</dt>
                  <dd className="text-white/85 mt-1 text-xs sm:text-sm">
                    Full-Stack Web, Multimodal AI, Observability Systems, Real-Time WebSockets
                  </dd>
                </div>

                <div>
                  <dt className="text-xs uppercase tracking-wider font-semibold text-white/50">Primary Languages</dt>
                  <dd className="font-mono text-xs text-amber-200 mt-1">
                    TypeScript, JavaScript, Python, SQL, Go
                  </dd>
                </div>

                <div>
                  <dt className="text-xs uppercase tracking-wider font-semibold text-white/50">Target Roles</dt>
                  <dd className="text-white/85 mt-1 text-xs sm:text-sm">
                    Software Engineer, Full-Stack Developer, AI Systems Engineer
                  </dd>
                </div>

                <div>
                  <dt className="text-xs uppercase tracking-wider font-semibold text-white/50">Location & Timezone</dt>
                  <dd className="text-white/85 mt-1 text-xs sm:text-sm">
                    {profile.location} · High overlap with US & Global teams
                  </dd>
                </div>
              </dl>

              <div className="pt-4 border-t border-white/15">
                <a
                  href="#contact"
                  className="w-full inline-flex justify-center items-center py-3 px-4 text-xs font-bold rounded-full text-[#C81E1E] bg-white hover:bg-white/90 active:scale-95 transition-all shadow-md cursor-pointer"
                >
                  Schedule a Technical Conversation
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
