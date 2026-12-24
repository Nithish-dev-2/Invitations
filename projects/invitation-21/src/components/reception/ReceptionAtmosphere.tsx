import React from 'react';

interface ReceptionAtmosphereProps {
  bgSrc: string;
}

const RECEPTION_PETALS = [
  { id: 1, left: '84%', top: '12%', size: 8, kind: 'bougainvillea' as const, dx: -20, dy: 42, rot: -75, duration: 6.4, delay: 0.3 },
  { id: 2, left: '78%', top: '8%', size: 7, kind: 'lily' as const, dx: -16, dy: 38, rot: 55, duration: 7.0, delay: 1.5 },
  { id: 3, left: '14%', top: '78%', size: 8, kind: 'bougainvillea' as const, dx: 18, dy: 34, rot: 65, duration: 6.6, delay: 0.9 },
  { id: 4, left: '22%', top: '84%', size: 7, kind: 'lily' as const, dx: 14, dy: 28, rot: -55, duration: 7.2, delay: 2.1 },
  { id: 5, left: '20%', top: '16%', size: 3.5, kind: 'mote' as const, dx: 14, dy: 24, rot: 0, duration: 5.0, delay: 0.5 },
  { id: 6, left: '82%', top: '72%', size: 3.5, kind: 'mote' as const, dx: -12, dy: -22, rot: 0, duration: 5.2, delay: 1.8 },
];

/**
 * Reception architectural illustration backdrop with:
 * - Warm evening foliage light spill across upper-left parchment
 * - Wax seal warm ember glint & filigree sparkle
 * - Illuminated Police Community Hall entrance & flanking window glows
 * - Interactive location pin beacon pulse & drifting corner petals
 */
export const ReceptionAtmosphere: React.FC<ReceptionAtmosphereProps> = ({ bgSrc }) => {
  return (
    <div
      data-rec-scene
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <img
        src={bgSrc}
        alt="Warm cream stationery template featuring a burgundy ribboned wax seal card, location pin, and architectural sketch of Police Community Hall"
        loading="lazy"
        draggable={false}
        className="h-full w-full object-fill"
      />

      {/* Soft morning foliage shadow warmth breathing across upper-left */}
      <div
        data-rec-sunlight
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30 mix-blend-screen"
        style={{
          background:
            'radial-gradient(ellipse at 22% 14%, rgba(255, 246, 224, 0.38) 0%, transparent 50%)',
        }}
      />

      {/* Painted Burgundy Wax Seal Gentle Ember Pulse (x=21.2%, y=49.2%) */}
      <div
        data-rec-seal-glow
        aria-hidden="true"
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-[6px] mix-blend-screen"
        style={{
          left: '21.2%',
          top: '49.2%',
          width: '14%',
          aspectRatio: '1 / 1',
          background:
            'radial-gradient(circle, rgba(255,226,154,0.68) 0%, rgba(212,140,56,0.24) 48%, transparent 74%)',
        }}
      />

      {/* Illuminated Community Hall Entrance & Flanking Window Halos */}
      <div
        data-rec-hall-glow
        aria-hidden="true"
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 mix-blend-screen"
        style={{
          left: '49.79%',
          top: '89.82%',
          width: '34%',
          height: '12%',
          background:
            'radial-gradient(ellipse at center, rgba(255,244,196,0.72) 0%, rgba(255,192,88,0.34) 46%, transparent 78%)',
        }}
      />
      <div
        data-rec-hall-glow
        aria-hidden="true"
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 mix-blend-screen"
        style={{
          left: '31.5%',
          top: '90.2%',
          width: '15%',
          aspectRatio: '1 / 1',
          background:
            'radial-gradient(circle, rgba(255,238,180,0.6) 0%, rgba(255,180,72,0.22) 48%, transparent 75%)',
        }}
      />
      <div
        data-rec-hall-glow
        aria-hidden="true"
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 mix-blend-screen"
        style={{
          left: '73.5%',
          top: '90.2%',
          width: '15%',
          aspectRatio: '1 / 1',
          background:
            'radial-gradient(circle, rgba(255,238,180,0.6) 0%, rgba(255,180,72,0.22) 48%, transparent 75%)',
        }}
      />

      {/* Ambient Floating Bougainvillea Petals & Dusk Motes */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        {RECEPTION_PETALS.map((p) => {
          if (p.kind === 'mote') {
            return (
              <span
                key={p.id}
                data-rec-petal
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
              data-rec-petal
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
              <svg viewBox="0 0 16 16" className="h-full w-full drop-shadow-[0_1px_2px_rgba(0,0,0,0.22)]">
                <path
                  d="M8 1.5C11.2 3.4 13.2 6.8 11.5 11C10.2 13.8 5.8 13.8 4.5 11C2.8 6.8 4.8 3.4 8 1.5Z"
                  fill={p.kind === 'bougainvillea' ? '#cb1a5c' : '#fff8ea'}
                />
              </svg>
            </span>
          );
        })}
      </div>
    </div>
  );
};
