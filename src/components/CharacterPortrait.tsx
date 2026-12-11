import React, { useMemo } from 'react';
import { motion, useSpring, useTransform } from 'motion/react';

interface CharacterPortraitProps {
  mouseX: number; // normalized -1 to 1
  mouseY: number; // normalized -1 to 1
  isHoveringCTA: boolean;
  characterImage?: string;
}

export const CharacterPortrait: React.FC<CharacterPortraitProps> = ({
  mouseX,
  mouseY,
  isHoveringCTA,
  characterImage = '/assets/aistudio/pavani_character_transparent.png',
}) => {
  // If hovering CTA, gently bias the target coordinates toward the bottom-left CTA buttons
  const effectiveTargetX = isHoveringCTA ? -0.55 : mouseX;
  const effectiveTargetY = isHoveringCTA ? 0.42 : mouseY;

  // Spring physics for organic, weighted head & gaze motion
  const springX = useSpring(effectiveTargetX, { stiffness: 95, damping: 18, mass: 0.85 });
  const springY = useSpring(effectiveTargetY, { stiffness: 95, damping: 18, mass: 0.85 });

  // 2.5D Parallax Perspective Transforms
  const rotateY = useTransform(springX, [-1, 1], [-9, 9]); // degrees
  const rotateX = useTransform(springY, [-1, 1], [6, -6]); // degrees
  const translateX = useTransform(springX, [-1, 1], [-20, 20]); // px
  const translateY = useTransform(springY, [-1, 1], [-14, 14]); // px

  // Gaze pupil shift offsets (±6px for expressive animated eyes)
  const pupilOffsetX = useTransform(springX, [-1, 1], [-6.5, 6.5]);
  const pupilOffsetY = useTransform(springY, [-1, 1], [-5.5, 5.5]);

  // 3x3 Grid zone descriptor for display or debugging
  const activeZone = useMemo(() => {
    let col = 'Center';
    if (mouseX < -0.33) col = 'Left';
    else if (mouseX > 0.33) col = 'Right';

    let row = 'Middle';
    if (mouseY < -0.33) row = 'Top';
    else if (mouseY > 0.33) row = 'Bottom';

    if (row === 'Middle' && col === 'Center') return 'Direct Forward';
    return `${row}-${col}`;
  }, [mouseX, mouseY]);

  return (
    <div className="relative w-full h-full flex items-end justify-center pointer-events-none select-none">
      {/* 2.5D Parallax Container */}
      <motion.div
        style={{
          rotateY,
          rotateX,
          x: translateX,
          y: translateY,
          transformStyle: 'preserve-3d',
          perspective: 1200,
        }}
        className="relative w-[340px] sm:w-[460px] md:w-[540px] lg:w-[620px] max-w-none origin-bottom transition-all duration-300 ease-out"
      >
        {/* Warm Ambient Rim Glow behind character */}
        <div
          className={`absolute inset-0 -bottom-10 rounded-full blur-3xl transition-opacity duration-500 pointer-events-none ${
            isHoveringCTA
              ? 'opacity-85 bg-amber-400/40 scale-110'
              : 'opacity-40 bg-coral-400/25 scale-100'
          }`}
        />

        {/* Outer Aura on CTA Hover */}
        {isHoveringCTA && (
          <div className="absolute inset-0 -inset-x-12 -inset-y-10 rounded-full bg-gradient-to-t from-white/20 via-amber-300/30 to-transparent blur-2xl animate-pulse pointer-events-none" />
        )}

        {/* Character Image with Seamless Radial Edge Blending */}
        <div className="relative w-full mask-radial-character overflow-hidden">
          <img
            src={characterImage}
            alt="Pavani Patluri - Portrait"
            className={`w-full h-auto object-cover object-center filter transition-all duration-500 ${
              isHoveringCTA
                ? 'brightness-105 drop-shadow-[0_0_40px_rgba(255,225,180,0.65)]'
                : 'brightness-100 drop-shadow-[0_20px_50px_rgba(0,0,0,0.45)]'
            }`}
            referrerPolicy="no-referrer"
            onError={(e) => {
              // Fallback to original uploaded asset
              e.currentTarget.src = '/public/assets/aistudio/Gemini_Generated_Image_k1d76pk1d76pk1d7_1d85d77c.png';
            }}
          />

          {/* Real-time Dynamic Gaze Micro-Pupil Overlay Layer calibrated to illustrated eye coordinates */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Left Eye Gaze Micro-Reflection (38.2%, 35.6%) */}
            <motion.div
              style={{
                x: pupilOffsetX,
                y: pupilOffsetY,
              }}
              className="absolute left-[38.2%] top-[35.6%] -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white/45 blur-[0.6px] mix-blend-screen"
            />
            {/* Right Eye Gaze Micro-Reflection (59.3%, 35.2%) */}
            <motion.div
              style={{
                x: pupilOffsetX,
                y: pupilOffsetY,
              }}
              className="absolute left-[59.3%] top-[35.2%] -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white/45 blur-[0.6px] mix-blend-screen"
            />
          </div>
        </div>

        {/* Bottom smooth edge gradient falloff so no seam touches the viewport bottom */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#C81E1E] via-[#C81E1E]/80 to-transparent pointer-events-none" />

        {/* Interactive Subtle Gaze Coordinates Badge */}
        <div className="absolute -bottom-1 right-6 z-20 hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-black/30 backdrop-blur-md border border-white/15 text-[10px] font-mono text-white/80">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>Gaze: {activeZone}</span>
          <span className="text-white/40">({mouseX.toFixed(2)}, {mouseY.toFixed(2)})</span>
        </div>
      </motion.div>
    </div>
  );
};
