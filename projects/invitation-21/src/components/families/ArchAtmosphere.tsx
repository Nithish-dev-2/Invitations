import React from 'react';

interface ArchAtmosphereProps {
  bgSrc: string;
}

const ARCH_PETALS = [
  { id: 1, left: '21%', top: '25%', size: 8, kind: 'bougainvillea' as const, dx: 16, dy: 42, rot: 70, duration: 6.2, delay: 0.2 },
  { id: 2, left: '27%', top: '28%', size: 7, kind: 'lily' as const, dx: 14, dy: 38, rot: -55, duration: 6.9, delay: 1.4 },
  { id: 3, left: '80%', top: '71%', size: 8, kind: 'bougainvillea' as const, dx: -16, dy: 34, rot: -65, duration: 6.5, delay: 0.9 },
  { id: 4, left: '72%', top: '79%', size: 7, kind: 'lily' as const, dx: -14, dy: 28, rot: 50, duration: 7.1, delay: 2.1 },
  { id: 5, left: '16%', top: '46%', size: 3.5, kind: 'mote' as const, dx: 10, dy: -22, rot: 0, duration: 4.8, delay: 0.5 },
  { id: 6, left: '84%', top: '46%', size: 3.5, kind: 'mote' as const, dx: -10, dy: -22, rot: 0, duration: 5.0, delay: 1.7 },
];

/**
 * Framed floral lantern oval arch backdrop with subtle morning sunlight dapple,
 * warm tungsten wall-lantern glows, and gently drifting perimeter bougainvillea petals.
 */
export const ArchAtmosphere: React.FC<ArchAtmosphereProps> = ({ bgSrc }) => {
  return (
    <div
      data-fam-scene
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <img
        src={bgSrc}
        alt="Framed cream oval architectural arch adorned with magenta bougainvillea blossoms and twin glowing wall lanterns against warm burgundy"
        loading="lazy"
        draggable={false}
        className="h-full w-full object-fill"
      />

      {/* Morning foliage shadow warmth breathing gently across upper-left oval */}
      <div
        data-fam-sunlight
        aria-hidden="true"
        className="absolute inset-0 opacity-30 mix-blend-screen"
        style={{
          background:
            'radial-gradient(ellipse at 34% 28%, rgba(255, 240, 214, 0.36) 0%, transparent 54%)',
        }}
      />

      {/* Left Wall Lantern Warm Amber Glow (x=10.51%, y=40.72%) */}
      <div
        data-fam-lantern
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 mix-blend-screen"
        style={{
          left: '10.51%',
          top: '40.72%',
          width: '17%',
          aspectRatio: '1 / 1',
          background:
            'radial-gradient(circle, rgba(255,244,200,0.78) 0%, rgba(255,180,72,0.34) 38%, transparent 74%)',
        }}
      />

      {/* Right Wall Lantern Warm Amber Glow (x=90.13%, y=40.72%) */}
      <div
        data-fam-lantern
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 mix-blend-screen"
        style={{
          left: '90.13%',
          top: '40.72%',
          width: '17%',
          aspectRatio: '1 / 1',
          background:
            'radial-gradient(circle, rgba(255,244,200,0.78) 0%, rgba(255,180,72,0.34) 38%, transparent 74%)',
        }}
      />

      {/* Ambient Floating Bougainvillea Petals & Lantern Motes along arch perimeter */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        {ARCH_PETALS.map((p) => {
          if (p.kind === 'mote') {
            return (
              <span
                key={p.id}
                data-fam-petal
                data-dx={p.dx}
                data-dy={p.dy}
                data-rot={p.rot}
                data-duration={p.duration}
                data-delay={p.delay}
                className="absolute rounded-full bg-[#ffe8ae] opacity-0"
                style={{
                  left: p.left,
                  top: p.top,
                  width: p.size,
                  height: p.size,
                  boxShadow: '0 0 8px 2px rgba(255, 214, 118, 0.72)',
                }}
              />
            );
          }

          return (
            <span
              key={p.id}
              data-fam-petal
              data-dx={p.dx}
              data-dy={p.dy}
              data-rot={p.rot}
              data-duration={p.duration}
              data-delay={p.delay}
              className="absolute opacity-0"
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
              }}
            >
              <svg viewBox="0 0 16 16" className="h-full w-full drop-shadow-[0_1px_2px_rgba(0,0,0,0.28)]">
                <path
                  d="M8 1.5C11.2 3.4 13.2 6.8 11.5 11C10.2 13.8 5.8 13.8 4.5 11C2.8 6.8 4.8 3.4 8 1.5Z"
                  fill={p.kind === 'bougainvillea' ? '#c8185a' : '#fff8e8'}
                />
              </svg>
            </span>
          );
        })}
      </div>
    </div>
  );
};
