import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";

interface CinematicSectionProps {
  children: React.ReactNode;
  className?: string;
  isHero?: boolean;
}

export function CinematicSection({ children, className = "", isHero = false }: CinematicSectionProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: isHero ? ["start start", "end start"] : ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  // Hero starts at full scale/opacity and gently scales down + recedes on scroll
  // Regular sections smoothly reveal in as they enter and recede as they exit
  const scale = useTransform(
    smoothProgress,
    isHero ? [0, 1] : [0, 0.18, 0.85, 1],
    isHero ? [1, 0.93] : [0.95, 1, 1, 0.96]
  );

  const opacity = useTransform(
    smoothProgress,
    isHero ? [0, 0.85, 1] : [0, 0.15, 0.85, 1],
    isHero ? [1, 0.85, 0.4] : [0.25, 1, 1, 0.6]
  );

  const y = useTransform(
    smoothProgress,
    isHero ? [0, 1] : [0, 0.18, 0.85, 1],
    isHero ? [0, 30] : [36, 0, 0, -18]
  );

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div
        style={{
          scale,
          opacity,
          y,
          transformOrigin: "center top",
        }}
        className="w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

export default CinematicSection;
