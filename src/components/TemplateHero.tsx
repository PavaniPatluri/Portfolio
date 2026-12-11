import React, { useState, useEffect } from 'react';
import { motion, useSpring, useTransform } from 'motion/react';
import { UserProfile, Project } from '../types';
import { Film, ArrowUpRight, Sparkles, FileText, Code } from 'lucide-react';
import { TypeWriter } from './ui/TypeWriter';

interface TemplateHeroProps {
  profile: UserProfile;
  projects: Project[];
  onOpenWork: () => void;
  onOpenAbout: () => void;
  onOpenContact: () => void;
  onOpenResume: () => void;
}

export const TemplateHero: React.FC<TemplateHeroProps> = ({
  profile,
  projects,
  onOpenWork,
  onOpenAbout,
  onOpenContact,
  onOpenResume,
}) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHoveringCTA, setIsHoveringCTA] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      setMousePos({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Spring physics for character parallax tilt
  const springX = useSpring(mousePos.x, { stiffness: 80, damping: 20 });
  const springY = useSpring(mousePos.y, { stiffness: 80, damping: 20 });
  const rotateY = useTransform(springX, [-1, 1], [-7, 7]);
  const rotateX = useTransform(springY, [-1, 1], [5, -5]);
  const translateX = useTransform(springX, [-1, 1], [-15, 15]);
  const translateY = useTransform(springY, [-1, 1], [-10, 10]);

  return (
    <section className="relative w-full min-h-screen md:h-screen md:min-h-[680px] md:max-h-screen overflow-hidden select-none bg-[#120e24] text-white">
      {/* Background Dot Matrix Pattern & Purple Ambient Glow */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.25) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      <div className="absolute top-1/4 -left-32 w-[600px] h-[600px] bg-purple-900/30 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[450px] h-[450px] bg-indigo-900/20 rounded-full blur-[100px] pointer-events-none" />

      {/* Floating Yellow Stars & Decorative Accents matching reference template */}
      <div className="absolute top-20 right-[38%] text-amber-300 animate-pulse text-lg pointer-events-none select-none">✦</div>
      <div className="absolute top-1/3 right-[18%] text-amber-300 animate-bounce text-sm pointer-events-none select-none">★</div>
      <div className="absolute bottom-28 left-[45%] text-amber-200/70 text-xs pointer-events-none select-none">✨</div>
      <div className="absolute top-1/2 left-[35%] w-3 h-3 rounded-full border-2 border-emerald-400 pointer-events-none animate-ping" />

      {/* ========================================================================= */}
      {/* TOP NAVIGATION BAR                                                        */}
      {/* ========================================================================= */}
      <header className="absolute top-0 left-0 right-0 z-40 max-w-7xl mx-auto px-6 sm:px-10 h-24 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#top"
          className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-white flex items-center gap-1 group"
        >
          <span>PAVANI</span>
          <span className="w-2 h-2 rounded-full bg-lime-400 inline-block group-hover:scale-125 transition-transform" />
        </a>

        {/* Right Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#top" className="hover:text-white transition-colors">Home</a>
          <a href="#projects" onClick={onOpenWork} className="hover:text-white transition-colors">Projects</a>
          <a href="#about" onClick={onOpenAbout} className="hover:text-white transition-colors">About</a>
          <a href="#contact" onClick={onOpenContact} className="hover:text-white transition-colors">Contact</a>
        </nav>

        {/* Mobile menu trigger */}
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={onOpenContact}
            className="px-4 py-1.5 rounded-full bg-lime-400 text-slate-950 font-bold text-xs"
          >
            Contact
          </button>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* HERO MAIN STAGE: Left Typography + Right Character Illustration           */}
      {/* ========================================================================= */}
      <div className="relative w-full min-h-screen md:h-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-14 flex flex-col md:flex-row items-center justify-center md:justify-between gap-12 md:gap-0 pt-24 pb-10 md:pt-16 md:pb-0">
        {/* Left Side Typography */}
        <div className="relative z-20 w-full max-w-xl space-y-5">
          <div className="space-y-4">
            {/* Small pill badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: [0, -4, 0] }}
              transition={{
                opacity: { duration: 0.5 },
                y: { duration: 3.5, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-white backdrop-blur-md"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin" />
              <span>Hey, I'm</span>
            </motion.div>

            {/* Giant Bold Display Heading */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: [0, -6, 0] }}
              transition={{
                opacity: { duration: 0.7, delay: 0.1 },
                y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.2 },
              }}
              className="space-y-1"
            >
              <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-white uppercase drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                <TypeWriter text="PAVANI" typingSpeed={95} />
              </h1>
              {/* Green wavy underline curve */}
              <div className="w-48 sm:w-64 h-3">
                <svg viewBox="0 0 240 16" fill="none" className="w-full text-lime-400">
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.1, delay: 0.3, ease: 'easeOut' }}
                    d="M2 10C60 2 180 14 238 6"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: [0, -3, 0] }}
              transition={{
                opacity: { duration: 0.7, delay: 0.25 },
                y: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
              }}
              className="text-sm sm:text-base text-slate-300 font-medium tracking-wide max-w-md pt-1 min-h-[1.75rem]"
            >
              <TypeWriter
                words={['Software Engineer', 'Full-Stack Architect', 'AI Systems Developer']}
                typingSpeed={65}
              />
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="pt-4 flex flex-wrap items-center gap-4"
            >
              <button
                onClick={onOpenResume}
                onMouseEnter={() => setIsHoveringCTA(true)}
                onMouseLeave={() => setIsHoveringCTA(false)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-lime-400 hover:bg-lime-300 active:scale-95 text-slate-950 font-bold text-xs sm:text-sm tracking-wide transition-all shadow-[0_0_25px_rgba(163,230,53,0.4)] cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>View Resume</span>
              </button>

              <button
                onClick={onOpenWork}
                onMouseEnter={() => setIsHoveringCTA(true)}
                onMouseLeave={() => setIsHoveringCTA(false)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-xs sm:text-sm tracking-wide backdrop-blur-md transition-all cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </motion.div>
          </div>
        </div>

        {/* Right Side: Character Illustration with Speech Bubble & Parallax */}
        <div className="relative md:absolute md:right-6 lg:right-12 md:bottom-0 w-full md:w-[50%] md:h-[90%] z-10 flex items-end justify-center pointer-events-none mt-4 md:mt-0">
          <motion.div
            drag
            dragMomentum
            dragElastic={0.18}
            dragConstraints={{ top: -140, bottom: 80, left: -320, right: 100 }}
            whileDrag={{ scale: 1.04 }}
            style={{
              rotateY,
              rotateX,
              x: translateX,
              y: translateY,
              transformStyle: 'preserve-3d',
              perspective: 1000,
            }}
            className="relative w-[260px] sm:w-[320px] md:w-[370px] lg:w-[420px] origin-bottom pointer-events-auto cursor-grab active:cursor-grabbing select-none"
          >
            {/* Speech Bubble */}
            <div className="absolute -top-12 right-10 sm:right-20 z-30 animate-bounce">
              <div className="relative px-4 py-2.5 rounded-2xl bg-cyan-400 text-slate-950 font-display font-extrabold text-xs sm:text-sm shadow-xl border-2 border-slate-950">
                <span>Let's build something awesome!</span>
                {/* Speech bubble arrow */}
                <div className="absolute -bottom-2.5 right-8 w-4 h-4 bg-cyan-400 border-r-2 border-b-2 border-slate-950 transform rotate-45" />
              </div>
            </div>

            {/* Animated Live Portrait matching About Me */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ scale: 1.02 }}
              className="relative w-full drop-shadow-[0_25px_40px_rgba(0,0,0,0.6)] group"
            >
              {/* Animated ambient glow */}
              <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-cyan-400/40 via-indigo-500/30 to-lime-400/40 blur-xl opacity-70 group-hover:opacity-100 animate-pulse transition-opacity duration-500" />

              <div className="relative rounded-3xl overflow-hidden border border-white/20 bg-slate-950/50">
                <img
                  src={profile.photoUrl}
                  alt={profile.name}
                  draggable={false}
                  className="w-full h-auto object-cover filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)] transition-transform duration-700 group-hover:scale-105 select-none"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
