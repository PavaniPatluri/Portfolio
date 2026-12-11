import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  hue: number;
}

interface WarmDustParticlesProps {
  mouseX: number; // normalized -1 to 1
  mouseY: number;
}

export const WarmDustParticles: React.FC<WarmDustParticlesProps> = ({ mouseX, mouseY }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Initialize 45 warm golden/coral dust particles
    const particleCount = 45;
    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2.5 + 0.8,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: -Math.random() * 0.4 - 0.15, // gently drift upwards
        opacity: Math.random() * 0.55 + 0.2,
        hue: Math.random() > 0.6 ? 38 : 14, // golden or warm coral amber
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle parallax offset based on cursor
      const offsetX = mouseX * 25;
      const offsetY = mouseY * 18;

      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        // Wrap around boundaries
        if (p.y < 0) p.y = height + 10;
        if (p.x < 0) p.x = width + 10;
        if (p.x > width) p.x = -10;

        const posX = p.x + offsetX * (p.size / 3);
        const posY = p.y + offsetY * (p.size / 3);

        ctx.save();
        ctx.beginPath();
        ctx.arc(posX, posY, p.size, 0, Math.PI * 2);

        // Soft glowing particle gradient
        const grad = ctx.createRadialGradient(posX, posY, 0, posX, posY, p.size * 2);
        grad.addColorStop(0, `hsla(${p.hue}, 95%, 85%, ${p.opacity})`);
        grad.addColorStop(0.5, `hsla(${p.hue}, 90%, 65%, ${p.opacity * 0.6})`);
        grad.addColorStop(1, `hsla(${p.hue}, 90%, 50%, 0)`);

        ctx.fillStyle = grad;
        ctx.fill();
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mouseX, mouseY]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-[1]"
      style={{ opacity: 0.85 }}
    />
  );
};
