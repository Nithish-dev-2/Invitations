import React from 'react';

interface LivingVillageSceneProps {
  bgSrc: string;
}

interface FloatingParticle {
  id: number;
  left: string;
  top: string;
  size: number;
  kind: 'jasmine' | 'rose' | 'firefly';
  dx: number;
  dy: number;
  rot: number;
  duration: number;
  delay: number;
}

const AMBIENT_PARTICLES: FloatingParticle[] = [
  { id: 1, left: '61%', top: '48%', size: 9, kind: 'jasmine', dx: -16, dy: 42, rot: 45, duration: 6.2, delay: 0.2 },
  { id: 2, left: '78%', top: '50%', size: 8, kind: 'rose', dx: 14, dy: 38, rot: -55, duration: 6.8, delay: 1.1 },
  { id: 3, left: '66%', top: '54%', size: 7, kind: 'jasmine', dx: 12, dy: 46, rot: 65, duration: 7.4, delay: 2.0 },
  { id: 4, left: '34%', top: '63%', size: 8, kind: 'jasmine', dx: -18, dy: 34, rot: -40, duration: 6.5, delay: 0.8 },
  { id: 5, left: '43%', top: '66%', size: 7, kind: 'rose', dx: 16, dy: 32, rot: 50, duration: 7.1, delay: 1.9 },
  { id: 6, left: '84%', top: '57%', size: 8, kind: 'jasmine', dx: -12, dy: 40, rot: -60, duration: 6.9, delay: 2.7 },
  { id: 7, left: '24%', top: '54%', size: 4, kind: 'firefly', dx: 14, dy: -18, rot: 0, duration: 4.5, delay: 0.4 },
  { id: 8, left: '53%', top: '52%', size: 3.5, kind: 'firefly', dx: -12, dy: -16, rot: 0, duration: 5.2, delay: 1.5 },
  { id: 9, left: '75%', top: '62%', size: 4, kind: 'firefly', dx: 10, dy: -20, rot: 0, duration: 4.8, delay: 2.2 },
  { id: 10, left: '89%', top: '69%', size: 3.5, kind: 'firefly', dx: -15, dy: -14, rot: 0, duration: 5.4, delay: 0.9 },
  { id: 11, left: '16%', top: '72%', size: 4, kind: 'firefly', dx: 18, dy: -12, rot: 0, duration: 5.0, delay: 1.8 },
];

const BURST_PETALS = [
  { id: 1, left: '68%', top: '58%', dx: -95, dy: 110, rot: -135, size: 11, kind: 'jasmine' as const },
  { id: 2, left: '73%', top: '59%', dx: 82, dy: 120, rot: 125, size: 10, kind: 'rose' as const },
  { id: 3, left: '70%', top: '62%', dx: -60, dy: 145, rot: -95, size: 10, kind: 'jasmine' as const },
  { id: 4, left: '74%', top: '64%', dx: 64, dy: 135, rot: 140, size: 11, kind: 'jasmine' as const },
  { id: 5, left: '66%', top: '61%', dx: -120, dy: 90, rot: -160, size: 9, kind: 'rose' as const },
  { id: 6, left: '72%', top: '57%', dx: 40, dy: 160, rot: 110, size: 10, kind: 'jasmine' as const },
];

/**
 * Renders the Warm Tamil Village Wedding Scene with atmospheric GSAP-animated
 * living lighting: breathing porch tungsten bulb glow, warm doorway spill,
 * drifting dusk fireflies, and falling jasmine & rose petals.
 */
export const LivingVillageScene: React.FC<LivingVillageSceneProps> = ({ bgSrc }) => {
  return (
    <div
      data-scene-layer
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Core artwork filling 100% width and height of the responsive 100vh stage */}
      <img
        src={bgSrc}
        alt="Warm Tamil village wedding home decorated with banana trees, flower garlands, and vintage floral car"
        fetchPriority="high"
        loading="eager"
        className="h-full w-full object-fill"
      />

      {/* Living Porch Tungsten Bulb Halo (exact coordinates: x=71.2%, y=55.9%) */}
      <div
        data-porch-glow
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen"
        style={{
          left: '71.2%',
          top: '55.9%',
          width: '32%',
          aspectRatio: '1 / 1',
          background:
            'radial-gradient(circle, rgba(255,244,196,0.68) 0%, rgba(255,198,94,0.34) 32%, rgba(255,154,48,0.10) 62%, transparent 78%)',
        }}
      />

      {/* Warm Doorway Step Spill & Car Rear Garland Warmth */}
      <div
        data-door-spill
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen"
        style={{
          left: '70.5%',
          top: '67.5%',
          width: '44%',
          height: '24%',
          background:
            'radial-gradient(ellipse at center, rgba(255,204,108,0.28) 0%, rgba(246,158,64,0.12) 48%, transparent 76%)',
        }}
      />

      {/* Ambient Floating Jasmine Buds, Rose Petals & Dusk Fireflies (clipped below arch crest) */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-[10%] top-[44%] overflow-hidden"
      >
        {AMBIENT_PARTICLES.map((p) => {
          const topRelative = `${((parseFloat(p.top) - 44) / 46) * 100}%`;
          if (p.kind === 'firefly') {
            return (
              <span
                key={p.id}
                data-ambient-particle
                data-dx={p.dx}
                data-dy={p.dy}
                data-rot={p.rot}
                data-duration={p.duration}
                data-delay={p.delay}
                className="absolute rounded-full bg-[#ffe8a3] opacity-0"
                style={{
                  left: p.left,
                  top: topRelative,
                  width: p.size,
                  height: p.size,
                  boxShadow: '0 0 8px 2px rgba(255, 224, 130, 0.78)',
                }}
              />
            );
          }

          const isRose = p.kind === 'rose';
          return (
            <span
              key={p.id}
              data-ambient-particle
              data-dx={p.dx}
              data-dy={p.dy}
              data-rot={p.rot}
              data-duration={p.duration}
              data-delay={p.delay}
              className="absolute opacity-0"
              style={{
                left: p.left,
                top: topRelative,
                width: p.size,
                height: p.size,
              }}
            >
              <svg viewBox="0 0 16 16" className="h-full w-full drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]">
                <path
                  d="M8 1.5C10.8 4 12.6 7.5 11.2 11.4C10.2 14 5.8 14 4.8 11.4C3.4 7.5 5.2 4 8 1.5Z"
                  fill={isRose ? '#b82520' : '#fff6de'}
                />
              </svg>
            </span>
          );
        })}
      </div>

      {/* Celebratory Porch Doorway Bloom + Burst Petals (activated on Open click) */}
      <div
        data-doorway-bloom
        aria-hidden="true"
        className="invisible absolute -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 mix-blend-screen"
        style={{
          left: '71.2%',
          top: '59%',
          width: '120%',
          aspectRatio: '1 / 1',
          background:
            'radial-gradient(circle, rgba(255,248,220,0.95) 0%, rgba(255,214,126,0.68) 28%, rgba(247,168,72,0.22) 56%, transparent 76%)',
        }}
      />

      {BURST_PETALS.map((p) => (
        <span
          key={p.id}
          data-burst-petal
          data-dx={p.dx}
          data-dy={p.dy}
          data-rot={p.rot}
          aria-hidden="true"
          className="invisible absolute opacity-0"
          style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
        >
          <svg viewBox="0 0 16 16" className="h-full w-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
            <path
              d="M8 1C11 3.8 12.8 7.4 11.4 11.5C10.4 14 5.6 14 4.6 11.5C3.2 7.4 5 3.8 8 1Z"
              fill={p.kind === 'rose' ? '#b82520' : '#fff7e2'}
            />
          </svg>
        </span>
      ))}
    </div>
  );
};
