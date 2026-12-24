import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Petal {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  angle: number;
  spin: number;
  alpha: number;
  color: string;
}

const PETAL_COLORS = ['#f09cb3', '#d95779', '#f7be6d', '#fbe5c4', '#e87a98'];

interface AmbientPetalsLayerProps {
  active?: boolean;
  count?: number;
  className?: string;
}

/**
 * Lightweight ambient rose, jasmine & marigold petal shower rendered inside the portrait column.
 */
export const AmbientPetalsLayer: React.FC<AmbientPetalsLayerProps> = ({
  active = true,
  count = 18,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = Boolean(useReducedMotion());

  useEffect(() => {
    if (!active || reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 390;
    let height = 844;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = (randomY: boolean): Petal => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -14 - Math.random() * 40,
      r: 3.2 + Math.random() * 3.8,
      vy: 0.32 + Math.random() * 0.55,
      vx: (Math.random() - 0.5) * 0.3,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.032,
      alpha: 0.36 + Math.random() * 0.38,
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
    });

    resize();
    const petals: Petal[] = Array.from({ length: count }, () => spawn(true));

    const tick = () => {
      if (document.hidden) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.y += p.vy;
        p.angle += p.spin;
        p.x += p.vx + Math.sin(p.angle * 0.85) * 0.42;

        if (p.y > height + 16) {
          petals[i] = spawn(false);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.54, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      rafId = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [active, count, reduced]);

  if (!active || reduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
};
