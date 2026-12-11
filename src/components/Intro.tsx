import React from 'react';
import { UserProfile } from '../types';
import { Sparkles, MapPin, Award, Code2, ArrowDownRight } from 'lucide-react';
import { TypeWriter } from './ui/TypeWriter';

interface IntroProps {
  profile: UserProfile;
  onExploreProjects: () => void;
  onContact: () => void;
}

export const Intro: React.FC<IntroProps> = ({ profile, onExploreProjects, onContact }) => {
  return (
    <section id="intro" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl glass-card p-6 sm:p-10 lg:p-12 border border-white/15">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Portrait */}
            <div className="lg:col-span-4 flex justify-center lg:justify-start">
              <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-slate-900/60">
                <img
                  src={profile.photoUrl}
                  alt={profile.name}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-300">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Open to SWE & AI Roles</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Personal Intro */}
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold tracking-[0.2em] text-amber-300 uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>About Me</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                <TypeWriter text={`Hi, I’m ${profile.name}.`} typingSpeed={45} />
              </h2>

              <p className="text-base sm:text-lg text-white/85 leading-relaxed">
                <TypeWriter
                  text="I’m a fresh Information Technology graduate and Software Engineer based in Hyderabad, actively looking for full-time Software Engineering and AI Developer opportunities. I specialize in AI-driven web applications, GenAI automation tools, and scalable full-stack systems—turning complex ideas into fast, reliable products with React, TypeScript, Python, and modern cloud architectures."
                  typingSpeed={14}
                  showCursor={false}
                />
              </p>

              {/* Quick Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-start gap-2.5">
                  <Award className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <div className="font-semibold text-white">Hackathon Winner</div>
                    <div className="text-white/60">Cube Buildathon 2026 &amp; National Finalist</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-start gap-2.5">
                  <Code2 className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <div className="font-semibold text-white">14+ Open Source</div>
                    <div className="text-white/60">AI, Healthcare, &amp; Systems Projects</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <div className="font-semibold text-white">Hyderabad, India</div>
                    <div className="text-white/60">B.E. IT · Open to Relocation</div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={onExploreProjects}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white text-slate-950 font-bold text-xs hover:bg-white/90 active:scale-95 transition-all cursor-pointer shadow-sm"
                >
                  <span>Explore Projects</span>
                  <ArrowDownRight className="w-4 h-4" />
                </button>
                <button
                  onClick={onContact}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-xs active:scale-95 transition-all cursor-pointer"
                >
                  <span>Get in Touch</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
