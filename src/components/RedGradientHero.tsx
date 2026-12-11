import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { WarmDustParticles } from './WarmDustParticles';
import { CharacterPortrait } from './CharacterPortrait';
import { UserProfile, Project } from '../types';
import { ArrowDown, Sparkles, Send, FileText, CheckCircle2 } from 'lucide-react';

interface RedGradientHeroProps {
  profile: UserProfile;
  projects: Project[];
  onOpenWork: () => void;
  onOpenAbout: () => void;
  onOpenContact: () => void;
  onOpenResume: () => void;
}

export const RedGradientHero: React.FC<RedGradientHeroProps> = ({
  profile,
  projects,
  onOpenWork,
  onOpenAbout,
  onOpenContact,
  onOpenResume,
}) => {
  // Normalized mouse coordinates from -1 to 1
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isHoveringCTA, setIsHoveringCTA] = useState<boolean>(false);
  const [characterChoice, setCharacterChoice] = useState<'studio' | 'original'>('studio');

  // Track window mouse movements
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const normalizedX = (e.clientX / window.innerWidth) * 2 - 1;
      const normalizedY = (e.clientY / window.innerHeight) * 2 - 1;
      setMousePos({
        x: Math.max(-1, Math.min(1, normalizedX)),
        y: Math.max(-1, Math.min(1, normalizedY)),
      });
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        const normalizedX = (touch.clientX / window.innerWidth) * 2 - 1;
        const normalizedY = (touch.clientY / window.innerHeight) * 2 - 1;
        setMousePos({
          x: Math.max(-1, Math.min(1, normalizedX)),
          y: Math.max(-1, Math.min(1, normalizedY)),
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  const currentPortrait =
    characterChoice === 'studio'
      ? '/assets/aistudio/pavani_character_transparent.png'
      : '/assets/aistudio/Gemini_Generated_Image_k1d76pk1d76pk1d7_1d85d77c.png';

  return (
    <section className="relative w-full h-screen min-h-[640px] max-h-screen overflow-hidden select-none bg-gradient-to-br from-[#C81E1E] via-[#D92D20] to-[#F04438]">
      {/* Subtle Painterly Noise Texture Overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.08] mix-blend-overlay z-[2]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Floating Warm Dust Particles */}
      <WarmDustParticles mouseX={mousePos.x} mouseY={mousePos.y} />

      {/* Radial depth ambient glow spots */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-gradient-to-br from-amber-400/20 via-coral-400/15 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-black/25 rounded-full blur-3xl pointer-events-none" />

      {/* ========================================================================= */}
      {/* TOP FLOATING GLASS NAVBAR (Centered top-6, pill-shaped, frosted glass)     */}
      {/* ========================================================================= */}
      <header className="absolute top-6 left-0 right-0 z-30 flex items-center justify-center px-4">
        <nav
          aria-label="Main Navigation"
          className="flex items-center gap-7 sm:gap-10 rounded-full bg-white/10 backdrop-blur-md border border-white/25 px-8 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.18)] transition-all hover:bg-white/15"
        >
          <button
            onClick={onOpenWork}
            className="text-xs tracking-[0.2em] font-medium text-white/80 hover:text-white transition-opacity uppercase cursor-pointer"
          >
            WORK
          </button>
          <button
            onClick={onOpenAbout}
            className="text-xs tracking-[0.2em] font-medium text-white/80 hover:text-white transition-opacity uppercase cursor-pointer"
          >
            ABOUT
          </button>
          <button
            onClick={onOpenContact}
            className="text-xs tracking-[0.2em] font-medium text-white/80 hover:text-white transition-opacity uppercase cursor-pointer"
          >
            CONTACT
          </button>
        </nav>

        {/* Portrait style switcher (discreet in top-right) */}
        <div className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 hidden md:flex items-center gap-2">
          <div className="p-1 rounded-full bg-black/20 backdrop-blur-md border border-white/15 flex items-center gap-1 text-[11px] text-white/90">
            <button
              onClick={() => setCharacterChoice('studio')}
              className={`px-2.5 py-1 rounded-full transition-all ${
                characterChoice === 'studio'
                  ? 'bg-white text-[#C81E1E] font-semibold shadow-sm'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Studio
            </button>
            <button
              onClick={() => setCharacterChoice('original')}
              className={`px-2.5 py-1 rounded-full transition-all ${
                characterChoice === 'original'
                  ? 'bg-white text-[#C81E1E] font-semibold shadow-sm'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Original
            </button>
          </div>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* HERO MAIN STAGE: Left Typography + Center-Right Character                 */}
      {/* ========================================================================= */}
      <div className="relative w-full h-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 flex items-center justify-between">
        {/* Left Side: Vertically Centered Typography (z-10) */}
        <div className="relative z-10 w-full max-w-lg lg:max-w-xl py-12 sm:py-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-2"
          >
            {/* Small uppercase intro */}
            <div className="text-white/90 text-sm tracking-[0.25em] font-semibold uppercase">
              HI, I'M
            </div>

            {/* Large Cursive Script Name */}
            <h1 className="font-cursive text-white text-6xl sm:text-7xl md:text-8xl tracking-normal leading-[1.08] drop-shadow-[0_4px_18px_rgba(0,0,0,0.35)]">
              Pavani
            </h1>

            {/* 3-line Subtitle */}
            <p className="text-white/90 text-sm md:text-base max-w-md leading-relaxed pt-2 font-normal text-balance">
              {profile.shortBio}
            </p>

            {/* Two Pill Buttons in a Horizontal Row */}
            <div className="mt-8 pt-4 flex flex-wrap items-center gap-4">
              {/* RESUME button — translucent frosted pill */}
              <button
                onClick={onOpenResume}
                onMouseEnter={() => setIsHoveringCTA(true)}
                onMouseLeave={() => setIsHoveringCTA(false)}
                className="bg-white/15 hover:bg-white/25 active:bg-white/30 text-white border border-white/40 rounded-full px-7 py-3 text-xs font-semibold tracking-wider transition-all duration-200 cursor-pointer backdrop-blur-sm shadow-sm"
              >
                RESUME
              </button>

              {/* LET'S TALK button — solid white pill with soft glow */}
              <button
                onClick={onOpenContact}
                onMouseEnter={() => setIsHoveringCTA(true)}
                onMouseLeave={() => setIsHoveringCTA(false)}
                className="bg-white text-[#C81E1E] rounded-full px-7 py-3 text-xs font-semibold tracking-wider shadow-[0_0_25px_rgba(255,255,255,0.45)] hover:shadow-[0_0_35px_rgba(255,255,255,0.65)] hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
              >
                LET'S TALK
              </button>
            </div>
          </motion.div>
        </div>

        {/* Center-Right Character: Anchored to Bottom (z-0) */}
        <div className="absolute right-0 sm:right-6 lg:right-12 bottom-0 w-full sm:w-[60%] lg:w-[56%] h-[82%] sm:h-[88%] lg:h-[92%] z-0 flex items-end justify-center pointer-events-none">
          <CharacterPortrait
            mouseX={mousePos.x}
            mouseY={mousePos.y}
            isHoveringCTA={isHoveringCTA}
            characterImage={currentPortrait}
          />
        </div>
      </div>

      {/* Subtle Scroll Down Prompt at Bottom-Center */}
      <a
        href="#showcase"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/20 hover:bg-black/35 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white/80 hover:text-white transition-all"
      >
        <span>Explore Works</span>
        <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
      </a>
    </section>
  );
};
