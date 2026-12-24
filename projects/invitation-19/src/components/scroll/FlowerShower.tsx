/**
 * FlowerShower.tsx
 * Celebratory South Indian wedding flower shower triggered when the royal scroll opens:
 *  - Modeled on Invitation 18's multi-angle celebratory shower rhythm (`canvas-confetti`
 *    multi-origin bursts + cascading rainfall), upgraded with organic rose-petal,
 *    jasmine-blossom, and marigold SVG path shapes (`shapeFromPath`) instead of square
 *    confetti, plus layered drifting SVG blossoms (`bg` + `fg`).
 *  - Starts immediately as content reveals, tapers naturally, respects `prefers-reduced-motion`,
 *    and uses `pointer-events: none` so interactions are never blocked.
 */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { prefersReducedMotion } from '../../gsap';

interface FlowerShowerProps {
  active: boolean;
}

type PetalKind = 'rose' | 'jasmine' | 'marigold' | 'blush';

interface PetalParticle {
  id: number;
  kind: PetalKind;
  layer: 'bg' | 'fg';
  startX: number;
  driftX: number;
  swayAmp: number;
  size: number;
  duration: number;
  delay: number;
  initRot: number;
  rotDelta: number;
  opacity: number;
}

const FLOWER_COLORS = [
  '#780D16', // royal maroon rose
  '#A61724', // deep crimson rose
  '#FFFDF2', // creamy jasmine
  '#EAA228', // warm marigold saffron
  '#D4A044', // antique gold petal
  '#F4B6C2', // soft blush rose
];

const FIVE_PETAL_FLOWER_PATH =
  'M10.2,9.6 C7.4,0.7 16.6,0.7 13.8,9.6 C21.3,4.1 24.2,12.9 14.9,12.9 C22.4,18.4 14.9,23.8 12.0,15.0 C9.1,23.8 1.6,18.4 9.1,12.9 C-0.2,12.9 2.7,4.1 10.2,9.6 Z';
const SIX_PETAL_FLOWER_PATH =
  'M10.4,9.1 C8.1,0.6 15.9,0.6 13.6,9.1 C20.0,2.9 23.8,9.6 15.3,12.0 C23.8,14.4 20.0,21.1 13.7,14.9 C15.9,23.4 8.1,23.4 10.4,14.9 C4.0,21.1 0.2,14.4 8.7,12.0 C0.2,9.6 4.0,2.9 10.4,9.1 Z';
const EIGHT_PETAL_FLOWER_PATH =
  'M10.4,8.1 C9.1,0.3 14.9,0.3 13.6,8.1 C18.2,1.7 22.3,5.8 15.9,10.4 C23.7,9.1 23.7,14.9 15.9,13.6 C22.3,18.2 18.2,22.3 13.6,15.9 C14.9,23.7 9.1,23.7 10.4,15.9 C5.8,22.3 1.7,18.2 8.1,13.6 C0.3,14.9 0.3,9.1 8.1,10.4 C1.7,5.8 5.8,1.7 10.4,8.1 Z';

function createFlowerShapes(): confetti.Shape[] {
  if (typeof confetti.shapeFromPath !== 'function') return [];
  try {
    return [
      confetti.shapeFromPath({ path: FIVE_PETAL_FLOWER_PATH }),
      confetti.shapeFromPath({ path: SIX_PETAL_FLOWER_PATH }),
      confetti.shapeFromPath({ path: EIGHT_PETAL_FLOWER_PATH }),
    ];
  } catch {
    return [];
  }
}

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildParticles(count: number): PetalParticle[] {
  const rand = mulberry32(20270310);
  const particles: PetalParticle[] = [];

  for (let i = 0; i < count; i++) {
    const rKind = rand();
    const kind: PetalKind =
      rKind < 0.36
        ? 'rose'
        : rKind < 0.68
          ? 'jasmine'
          : rKind < 0.89
            ? 'marigold'
            : 'blush';

    // Bias gently toward outer margins so invitation copy stays crystal clear
    let xPct = rand() * 100;
    if (xPct > 32 && xPct < 68 && rand() > 0.32) {
      xPct = rand() < 0.5 ? rand() * 28 + 2 : rand() * 28 + 70;
    }

    const progress = i / count;
    const delay =
      progress < 0.25
        ? rand() * 0.45
        : progress < 0.8
          ? 0.45 + ((progress - 0.25) / 0.55) * 2.1 + rand() * 0.2
          : 2.55 + ((progress - 0.8) / 0.2) * 1.1 + rand() * 0.2;

    const layer: 'bg' | 'fg' = rand() < 0.45 ? 'bg' : 'fg';

    particles.push({
      id: i,
      kind,
      layer,
      startX: xPct,
      driftX: (rand() - 0.5) * 90,
      swayAmp: 12 + rand() * 22,
      size: layer === 'bg' ? 16 + rand() * 7 : 21 + rand() * 9,
      duration: layer === 'bg' ? 3.8 + rand() * 1.4 : 2.9 + rand() * 1.3,
      delay,
      initRot: rand() * 360,
      rotDelta: (rand() < 0.5 ? -1 : 1) * (160 + rand() * 220),
      opacity: layer === 'bg' ? 0.65 + rand() * 0.2 : 0.86 + rand() * 0.14,
    });
  }
  return particles;
}

const PetalGraphic: React.FC<{ kind: PetalKind }> = ({ kind }) => {
  switch (kind) {
    case 'rose':
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full drop-shadow-[0_2px_3px_rgba(40,6,8,0.24)]">
          <path d={SIX_PETAL_FLOWER_PATH} fill="#8E121B" />
          <path
            d={FIVE_PETAL_FLOWER_PATH}
            fill="#B51E2B"
            opacity="0.72"
            transform="translate(12 12) scale(0.66) translate(-12 -12) rotate(22 12 12)"
          />
          <circle cx="12" cy="12" r="2.2" fill="#F4C860" />
        </svg>
      );
    case 'jasmine':
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full drop-shadow-[0_1px_3px_rgba(80,50,18,0.2)]">
          <path d={FIVE_PETAL_FLOWER_PATH} fill="#FFFDF5" stroke="#EAD9B7" strokeWidth="0.55" />
          <circle cx="12" cy="12" r="2.2" fill="#E8B84B" />
        </svg>
      );
    case 'marigold':
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full drop-shadow-[0_1px_3px_rgba(120,65,8,0.22)]">
          <path d={EIGHT_PETAL_FLOWER_PATH} fill="#EB9D20" />
          <path
            d={SIX_PETAL_FLOWER_PATH}
            fill="#FBC64A"
            opacity="0.82"
            transform="translate(12 12) scale(0.68) translate(-12 -12) rotate(18 12 12)"
          />
          <circle cx="12" cy="12" r="2.1" fill="#A64B08" />
        </svg>
      );
    case 'blush':
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full drop-shadow-[0_1px_2px_rgba(80,30,36,0.18)]">
          <path d={FIVE_PETAL_FLOWER_PATH} fill="#F4A8B7" stroke="#FCE0E6" strokeWidth="0.5" />
          <circle cx="12" cy="12" r="2.1" fill="#F2C85B" />
        </svg>
      );
  }
};

export const FlowerShower: React.FC<FlowerShowerProps> = ({ active }) => {
  const [completed, setCompleted] = useState(false);
  const [fallDistance, setFallDistance] = useState(980);
  const containerRef = useRef<HTMLDivElement>(null);
  const firedRef = useRef(false);

  const particleCount = useMemo(() => {
    if (typeof window === 'undefined') return 20;
    return window.innerWidth >= 640 ? 28 : 20;
  }, []);

  const particles = useMemo(() => buildParticles(particleCount), [particleCount]);

  useEffect(() => {
    if (!active || prefersReducedMotion()) return;

    if (containerRef.current) {
      setFallDistance(Math.max(containerRef.current.offsetHeight + 48, 860));
    }

    const timers: number[] = [];

    // Fire gentle celebratory flower bursts ONCE (tuned to keep scroll message readable)
    if (!firedRef.current) {
      firedRef.current = true;
      const shapes = createFlowerShapes();
      if (shapes.length > 0) {
        const base: confetti.Options = {
          colors: FLOWER_COLORS,
          shapes,
          scalar: 1.65,
          flat: true,
          zIndex: 45,
          disableForReducedMotion: true,
        };

        // 1. Light center celebratory blossom pop
        confetti({
          ...base,
          particleCount: 28,
          spread: 86,
          startVelocity: 32,
          gravity: 0.72,
          ticks: 240,
          origin: { y: 0.56 },
        });

        // 2. Soft side floral bursts (+220ms) framing the scroll
        timers.push(
          window.setTimeout(() => {
            confetti({
              ...base,
              particleCount: 15,
              angle: 60,
              spread: 54,
              startVelocity: 32,
              gravity: 0.7,
              ticks: 250,
              origin: { x: 0.04, y: 0.66 },
            });
            confetti({
              ...base,
              particleCount: 15,
              angle: 120,
              spread: 54,
              startVelocity: 32,
              gravity: 0.7,
              ticks: 250,
              origin: { x: 0.96, y: 0.66 },
            });
          }, 220)
        );
      }
    }

    timers.push(window.setTimeout(() => setCompleted(true), 7800));
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [active]);

  if (!active || completed || prefersReducedMotion()) return null;

  const renderLayer = (layer: 'bg' | 'fg') =>
    particles
      .filter((p) => p.layer === layer)
      .map((p) => (
        <motion.span
          key={p.id}
          initial={{
            y: -36,
            x: 0,
            rotate: p.initRot,
            opacity: 0,
          }}
          animate={{
            y: fallDistance,
            x: [0, p.swayAmp, -p.swayAmp * 0.7, p.driftX],
            rotate: p.initRot + p.rotDelta,
            opacity: [0, p.opacity, p.opacity, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: 'linear',
            x: {
              duration: p.duration,
              delay: p.delay,
              ease: 'easeInOut',
            },
          }}
          className="absolute top-0 will-change-transform"
          style={{
            left: `${p.startX}%`,
            width: p.size,
            height: p.size,
            filter: layer === 'bg' ? 'blur(0.6px)' : undefined,
          }}
        >
          <PetalGraphic kind={p.kind} />
        </motion.span>
      ));

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 z-[15]">{renderLayer('bg')}</div>
      <div className="absolute inset-0 z-[35]">{renderLayer('fg')}</div>
    </div>
  );
};
