import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

interface BokehOrb {
  xFrac: number;
  yFrac: number;
  radius: number;
  speedX: number;
  speedY: number;
  phase: number;
  alpha: number;
  accentMix: number;
}

interface DustParticle {
  x: number;
  y: number;
  size: number;
  vy: number;
  vx: number;
  phase: number;
  alpha: number;
  isAccent: boolean;
}

const ORBS: BokehOrb[] = [
  { xFrac: 0.2, yFrac: 0.26, radius: 155, speedX: 0.22, speedY: 0.16, phase: 0.4, alpha: 0.18, accentMix: 0.85 },
  { xFrac: 0.8, yFrac: 0.24, radius: 175, speedX: -0.18, speedY: 0.2, phase: 1.9, alpha: 0.16, accentMix: 0.35 },
  { xFrac: 0.5, yFrac: 0.5, radius: 240, speedX: 0.14, speedY: -0.15, phase: 3.1, alpha: 0.14, accentMix: 1.0 },
  { xFrac: 0.15, yFrac: 0.72, radius: 140, speedX: 0.2, speedY: -0.18, phase: 4.5, alpha: 0.15, accentMix: 0.5 },
  { xFrac: 0.85, yFrac: 0.72, radius: 155, speedX: -0.21, speedY: -0.14, phase: 2.6, alpha: 0.16, accentMix: 0.75 },
  { xFrac: 0.45, yFrac: 0.18, radius: 110, speedX: -0.16, speedY: 0.22, phase: 5.2, alpha: 0.14, accentMix: 0.65 },
];

export const ProjectsAtmosphere: React.FC<{ activeGlow?: boolean }> = ({ activeGlow = true }) => {
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let isVisible = false;
    let rafId = 0;

    const particles: DustParticle[] = Array.from({ length: 34 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41) % 100) / 100,
      size: 1.2 + (i % 4) * 0.65,
      vy: 0.008 + (i % 5) * 0.0035,
      vx: ((i % 3) - 1) * 0.004,
      phase: i * 0.7,
      alpha: 0.22 + (i % 5) * 0.11,
      isAccent: i % 3 === 0,
    }));

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);

      const isDark = theme === 'dark';
      // Dark theme: crisp electric lime (#d5f633) + warm amber/white highlights on pure #000000
      // Light theme: cobalt accent (#2e53ff) + cool slate highlights on pure #FFFFFF
      const accentRgb = isDark ? '213, 246, 51' : '46, 83, 255';
      const secondaryRgb = isDark ? '255, 165, 92' : '99, 132, 255';
      const moteRgb = isDark ? '255, 255, 255' : '28, 40, 82';

      const scrollShift = (window.scrollY * 0.04) % 90;

      // Soft bokeh depth orbs
      for (const orb of ORBS) {
        const ox =
          (orb.xFrac + Math.sin(timeSec * orb.speedX + orb.phase) * 0.045) * width;
        const oy =
          (orb.yFrac + Math.cos(timeSec * orb.speedY + orb.phase) * 0.04) * height -
          (scrollShift - 45) * 0.35;

        const r = orb.radius * (width < 640 ? 0.72 : 1);
        const rgb = orb.accentMix > 0.6 ? accentRgb : secondaryRgb;
        const baseAlpha = isDark ? orb.alpha : orb.alpha * 0.72;

        const grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, r);
        grad.addColorStop(0, `rgba(${rgb}, ${(baseAlpha * 0.95).toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(${rgb}, ${(baseAlpha * 0.35).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(ox, oy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Drifting crisp micro-particles
      for (const p of particles) {
        const px = ((p.x + timeSec * p.vx + Math.sin(timeSec * 0.5 + p.phase) * 0.012) % 1 + 1) % 1;
        const py = ((p.y - timeSec * p.vy) % 1 + 1) % 1;
        const twinkle = 0.6 + 0.4 * Math.sin(timeSec * 1.4 + p.phase);
        const alpha = (isDark ? p.alpha : p.alpha * 0.55) * twinkle;

        const cx = px * width;
        const cy = py * height;

        ctx.fillStyle = p.isAccent
          ? `rgba(${accentRgb}, ${alpha.toFixed(3)})`
          : `rgba(${moteRgb}, ${(alpha * 0.85).toFixed(3)})`;

        ctx.beginPath();
        ctx.arc(cx, cy, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    if (reduced) {
      drawFrame(1.2);
      return () => ro.disconnect();
    }

    const startTime = performance.now();
    const loop = (now: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      drawFrame((now - startTime) / 1000);
      rafId = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((e) => e.isIntersecting);
        if (isVisible && !rafId) {
          rafId = requestAnimationFrame(loop);
        }
      },
      { rootMargin: '200px 0px' }
    );
    io.observe(container);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
    };
  }, [theme]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle central atmospheric bloom matching reference depth without grid lines */}
      <div
        className={`absolute left-1/2 top-[44%] h-[540px] w-[min(92vw,960px)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px] transition-opacity duration-1000 ${
          activeGlow ? 'opacity-100' : 'opacity-30'
        }`}
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(circle, rgba(213,246,51,0.11) 0%, rgba(255,130,67,0.05) 45%, rgba(0,0,0,0) 75%)'
              : 'radial-gradient(circle, rgba(46,83,255,0.09) 0%, rgba(46,83,255,0.03) 48%, rgba(255,255,255,0) 75%)',
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
};
