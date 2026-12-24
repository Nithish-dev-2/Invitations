import React from 'react';

interface HeroSceneBackdropProps {
  bgSrc: string;
}

interface HeroParticle {
  id: number;
  left: string;
  top: string;
  size: number;
  kind: 'jasmine' | 'rose' | 'mote';
  dx: number;
  dy: number;
  rot: number;
  duration: number;
  delay: number;
}

const HERO_PARTICLES: HeroParticle[] = [
  { id: 1, left: '38%', top: '44%', size: 8, kind: 'jasmine', dx: -14, dy: 44, rot: 55, duration: 6.4, delay: 0.3 },
  { id: 2, left: '72%', top: '46%', size: 8, kind: 'rose', dx: 15, dy: 40, rot: -65, duration: 7.0, delay: 1.2 },
  { id: 3, left: '84%', top: '45%', size: 7, kind: 'jasmine', dx: -12, dy: 42, rot: 45, duration: 6.6, delay: 2.1 },
  { id: 4, left: '16%', top: '52%', size: 7, kind: 'jasmine', dx: 16, dy: 38, rot: -50, duration: 7.2, delay: 0.9 },
  { id: 5, left: '54%', top: '48%', size: 6.5, kind: 'rose', dx: -10, dy: 36, rot: 70, duration: 6.8, delay: 1.7 },
  { id: 6, left: '52%', top: '58%', size: 3.8, kind: 'mote', dx: 10, dy: -22, rot: 0, duration: 4.4, delay: 0.4 },
  { id: 7, left: '21%', top: '63%', size: 4, kind: 'mote', dx: -10, dy: -20, rot: 0, duration: 5.0, delay: 1.3 },
  { id: 8, left: '82%', top: '61%', size: 3.5, kind: 'mote', dx: 10, dy: -18, rot: 0, duration: 4.8, delay: 2.3 },
  { id: 9, left: '59%', top: '53%', size: 3.5, kind: 'mote', dx: -9, dy: -18, rot: 0, duration: 5.2, delay: 1.0 },
];

const INTRO_SHOWER_PETALS = [
  { id: 1, left: '24%', top: '16%', dx: -26, dy: 240, rot: -140, size: 10, kind: 'jasmine' as const, delay: 0.25 },
  { id: 2, left: '38%', top: '18%', dx: 22, dy: 270, rot: 125, size: 9, kind: 'rose' as const, delay: 0.38 },
  { id: 3, left: '51%', top: '15%', dx: -18, dy: 280, rot: 110, size: 10, kind: 'jasmine' as const, delay: 0.32 },
  { id: 4, left: '66%', top: '17%', dx: 28, dy: 255, rot: -135, size: 9, kind: 'jasmine' as const, delay: 0.45 },
  { id: 5, left: '78%', top: '16%', dx: -24, dy: 235, rot: 150, size: 10, kind: 'rose' as const, delay: 0.52 },
  { id: 6, left: '31%', top: '38%', dx: 26, dy: 210, rot: -95, size: 9, kind: 'jasmine' as const, delay: 0.62 },
  { id: 7, left: '58%', top: '39%', dx: -20, dy: 225, rot: 115, size: 9, kind: 'jasmine' as const, delay: 0.58 },
  { id: 8, left: '74%', top: '41%', dx: 18, dy: 205, rot: -120, size: 8, kind: 'rose' as const, delay: 0.72 },
];

/**
 * Renders the Kerala Mandapam Wedding Couple scene with GSAP-animated
 * hanging & standing kuthuvilakku oil lamp flame flickers, doorway warmth,
 * and gentle floating jasmine/rose petals & sunlit motes.
 */
export const HeroSceneBackdrop: React.FC<HeroSceneBackdropProps> = ({ bgSrc }) => {
  return (
    <div
      data-hero-scene
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <img
        src={bgSrc}
        alt="South Indian bride in crimson silk saree with jasmine braided hair and groom in ivory gold veshti before a garlanded tiled courtyard welcome porch"
        loading="eager"
        className="h-full w-full object-fill"
      />

      {/* Center Hanging Doorway Brass Lamp Flame Flicker (x=53.2%, y=56.2%) */}
      <div
        data-lamp-flame
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen"
        style={{
          left: '53.2%',
          top: '56.2%',
          width: '20%',
          aspectRatio: '1 / 1',
          background:
            'radial-gradient(circle, rgba(255,248,206,0.72) 0%, rgba(255,196,82,0.35) 34%, rgba(255,142,36,0.10) 62%, transparent 78%)',
        }}
      />

      {/* Left & Right Hanging Brass Porch Lantern Flickers */}
      <div
        data-side-lamp-flame
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen"
        style={{
          left: '9.14%',
          top: '20.7%',
          width: '16%',
          aspectRatio: '1 / 1',
          background:
            'radial-gradient(circle, rgba(255,244,196,0.65) 0%, rgba(255,186,74,0.30) 38%, transparent 75%)',
        }}
      />
      <div
        data-side-lamp-flame
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen"
        style={{
          left: '91.6%',
          top: '20.1%',
          width: '16%',
          aspectRatio: '1 / 1',
          background:
            'radial-gradient(circle, rgba(255,244,196,0.65) 0%, rgba(255,186,74,0.30) 38%, transparent 75%)',
        }}
      />

      {/* Silky S-curve bottom blend into unified forest-green seam (#11370b) */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[10%]"
        style={{
          background:
            'linear-gradient(to bottom, transparent 0%, rgba(17,55,11,0.08) 18%, rgba(17,55,11,0.28) 38%, rgba(17,55,11,0.58) 58%, rgba(17,55,11,0.85) 78%, #11370b 100%)',
        }}
      />

      {/* Warm Porch Doorway Interior Glow (x=53.1%, y=56.5%) */}
      <div
        data-doorway-glow
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen"
        style={{
          left: '53.1%',
          top: '56.5%',
          width: '36%',
          height: '24%',
          background:
            'radial-gradient(ellipse at center, rgba(255,214,116,0.24) 0%, rgba(246,162,56,0.10) 48%, transparent 76%)',
        }}
      />

      {/* Pure circular warm golden dawn radiance expanding softly from the hanging doorway lamp */}
      <div
        data-lamp-dawn
        aria-hidden="true"
        className="absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 mix-blend-screen"
        style={{
          left: '53.2%',
          top: '56.2%',
          width: '140%',
          aspectRatio: '1 / 1',
          background:
            'radial-gradient(circle, rgba(255,244,198,0.58) 0%, rgba(255,206,112,0.28) 32%, rgba(255,176,72,0.08) 56%, transparent 72%)',
        }}
      />

      {/* Celebratory jasmine & rose petal shower drifting down during first-time arrival */}
      <div aria-hidden="true" className="absolute inset-0 z-10 overflow-hidden">
        {INTRO_SHOWER_PETALS.map((p) => (
          <span
            key={p.id}
            data-intro-petal
            data-dx={p.dx}
            data-dy={p.dy}
            data-rot={p.rot}
            data-delay={p.delay}
            className="invisible absolute opacity-0"
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
          >
            <svg viewBox="0 0 16 16" className="h-full w-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]">
              <path
                d="M8 1.5C10.8 4 12.6 7.5 11.2 11.4C10.2 14 5.8 14 4.8 11.4C3.4 7.5 5.2 4 8 1.5Z"
                fill={p.kind === 'rose' ? '#be231e' : '#fff8e4'}
              />
            </svg>
          </span>
        ))}
      </div>

      {/* Subtle Floating Jasmine Buds, Rose Petals & Golden Motes inside picture arch */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-[13%] top-[39%] overflow-hidden"
      >
        {HERO_PARTICLES.map((p) => {
          const topRelative = `${((parseFloat(p.top) - 39) / 48) * 100}%`;
          if (p.kind === 'mote') {
            return (
              <span
                key={p.id}
                data-hero-particle
                data-dx={p.dx}
                data-dy={p.dy}
                data-rot={p.rot}
                data-duration={p.duration}
                data-delay={p.delay}
                className="absolute rounded-full bg-[#ffebb0] opacity-0"
                style={{
                  left: p.left,
                  top: topRelative,
                  width: p.size,
                  height: p.size,
                  boxShadow: '0 0 8px 2px rgba(255, 218, 118, 0.78)',
                }}
              />
            );
          }

          return (
            <span
              key={p.id}
              data-hero-particle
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
                  fill={p.kind === 'rose' ? '#be231e' : '#fff8e4'}
                />
              </svg>
            </span>
          );
        })}
      </div>
    </div>
  );
};
