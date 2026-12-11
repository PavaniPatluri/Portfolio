import React, { useState } from 'react';
import {
  initialProfile,
  initialProjects,
  initialSkills,
  initialExperience,
  initialEducation,
  initialCertifications,
  loadSavedProfile,
  saveProfile,
  resetProfile,
  loadSavedProjects,
} from './data/portfolioData';
import { UserProfile, Project } from './types';
import { TemplateHero } from './components/TemplateHero';
import { Intro } from './components/Intro';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { EditProfileModal } from './components/EditProfileModal';
import { Sparkles, FileText } from 'lucide-react';
import Clickeffects from './components/originkit/ui/clickeffects-variant-5';
import Snowfall from './components/originkit/ui/snowfall';
import { CinematicSection } from './components/ui/CinematicScroll';

export default function App() {
  const [profile, setProfile] = useState<UserProfile>(() => loadSavedProfile());
  const [projects] = useState<Project[]>(() => loadSavedProjects());
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSaveProfile = (updated: UserProfile) => {
    setProfile(updated);
    saveProfile(updated);
  };

  const handleResetProfile = () => {
    const reset = resetProfile();
    setProfile(reset);
  };

  return (
    <div className="min-h-screen bg-[#120e24] text-white selection:bg-indigo-500 selection:text-white relative overflow-x-hidden">
      {/* Global Originkit Snowfall Background */}
      <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden">
        <Snowfall count={160} opacityMin={20} opacityMax={65} />
      </div>

      {/* Global Originkit Click Effects Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
        <Clickeffects showLabel={false} />
      </div>

      {/* ========================================================================= */}
      {/* 1. Reference Template Hero Section (Dark space dot matrix + Character) */}
      {/* ========================================================================= */}
      <CinematicSection isHero>
        <TemplateHero
          profile={profile}
          projects={projects}
          onOpenWork={() => scrollToSection('projects')}
          onOpenAbout={() => scrollToSection('about')}
          onOpenContact={() => scrollToSection('contact')}
          onOpenResume={() => setIsResumeOpen(true)}
        />
      </CinematicSection>

      {/* ========================================================================= */}
      {/* 2. Unified Portfolio Sections (Below Hero)                                */}
      {/* ========================================================================= */}
      <div id="showcase" className="relative z-10 bg-[#120e24]">
        {/* Sleek Floating Glass Showcase Bar */}
        <div className="w-full py-4 px-6 sm:px-12 bg-black/20 backdrop-blur-md border-y border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2.5 text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-semibold text-white tracking-wide uppercase text-[11px]">
              Open-Source & Production Portfolio
            </span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span className="text-slate-400">14 Verified Repositories & Systems</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsEditOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-all text-xs font-medium cursor-pointer shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Customize Profile</span>
            </button>

            <button
              onClick={() => setIsResumeOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-lime-400 text-slate-950 hover:bg-lime-300 transition-all text-xs font-bold shadow-sm cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>View Full CV</span>
            </button>
          </div>
        </div>

        {/* Personal Intro Section */}
        <CinematicSection>
          <Intro
            profile={profile}
            onExploreProjects={() => scrollToSection('projects')}
            onContact={() => scrollToSection('contact')}
          />
        </CinematicSection>

        {/* Selected Engineering Works from GitHub */}
        <CinematicSection>
          <Projects projects={projects} />
        </CinematicSection>

        {/* Technical Capabilities & Stack */}
        <CinematicSection>
          <Skills skills={initialSkills} />
        </CinematicSection>

        {/* About & Engineering Philosophy */}
        <CinematicSection>
          <About profile={profile} />
        </CinematicSection>

        {/* Career Journey & Education Timeline */}
        <CinematicSection>
          <Experience
            experiences={initialExperience}
            education={initialEducation}
            certifications={initialCertifications}
            onOpenResume={() => setIsResumeOpen(true)}
          />
        </CinematicSection>

        {/* Contact & Inquiries Form */}
        <CinematicSection>
          <Contact profile={profile} />
        </CinematicSection>

        {/* Footer */}
        <Footer profile={profile} />
      </div>

      {/* ========================================================================= */}
      {/* Modals & Dialogs                                                          */}
      {/* ========================================================================= */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        profile={profile}
        experiences={initialExperience}
        education={initialEducation}
        skills={initialSkills}
        certifications={initialCertifications}
      />

      <EditProfileModal
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        profile={profile}
        onSave={handleSaveProfile}
        onReset={handleResetProfile}
      />
    </div>
  );
}
