import React from 'react';

interface CourtyardBackdropProps {
  bgSrc: string;
}

interface CourtyardMote {
  id: number;
  left: string;
  top: string;
  size: number;
  kind: 'mote' | 'petal';
  dx: number;
  dy: number;
  rot: number;
  duration: number;
  delay: number;
}

const COURTYARD_PARTICLES: CourtyardMote[] = [
  { id: 1, left: '9%', top: '42%', size: 8, kind: 'petal', dx: 10, dy: 42, rot: 55, duration: 6.5, delay: 0.3 },
  { id: 2, left: '89%', top: '50%', size: 7, kind: 'petal', dx: -10, dy: 38, rot: -45, duration: 7.0, delay: 1.4 },
  { id: 3, left: '53%', top: '74%', size: 4, kind: 'mote', dx: 11, dy: -22, rot: 0, duration: 4.4, delay: 0.2 },
  { id: 4, left: '58%', top: '79%', size: 3.8, kind: 'mote', dx: -10, dy: -18, rot: 0, duration: 5.0, delay: 1.1 },
  { id: 5, left: '46%', top: '78%', size: 3.5, kind: 'mote', dx: 8, dy: -20, rot: 0, duration: 4.8, delay: 2.0 },
  { id: 6, left: '64%', top: '72%', size: 3.6, kind: 'mote', dx: -9, dy: -16, rot: 0, duration: 5.2, delay: 0.8 },
];

/**
 * Renders the Golden South Indian Wedding Evening courtyard scene with
 * forest-green-to-amber top transition, warm bottom gallery feathering,
 * pulsing setting-sun aura (x=54.51%, y=78.57%), and gentle drifting petals/motes.
 */
export const CourtyardBackdrop: React.FC<CourtyardBackdropProps> = ({ bgSrc }) => {
  return (
    <div
      data-std-backdrop
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <img
        src={bgSrc}
        alt="Golden hour South Indian veranda courtyard where the bride plays the veena while the groom listens by the setting sun"
        loading="eager"
        decoding="async"
        className="h-full w-full object-fill"
      />

      {/* Compact silky S-curve mist matching Letter's green bottom vignette into golden sky */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[7%]"
        style={{
          background: 'linear-gradient(90deg, #0a3714 0%, #0d3b17 50%, #0a3714 100%)',
          maskImage:
            'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.95) 7%, rgba(0,0,0,0.84) 16%, rgba(0,0,0,0.68) 27%, rgba(0,0,0,0.48) 40%, rgba(0,0,0,0.30) 54%, rgba(0,0,0,0.16) 68%, rgba(0,0,0,0.06) 82%, rgba(0,0,0,0.015) 93%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.95) 7%, rgba(0,0,0,0.84) 16%, rgba(0,0,0,0.68) 27%, rgba(0,0,0,0.48) 40%, rgba(0,0,0,0.30) 54%, rgba(0,0,0,0.16) 68%, rgba(0,0,0,0.06) 82%, rgba(0,0,0,0.015) 93%, transparent 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[7.8%]"
        style={{
          background:
            'linear-gradient(to bottom, rgba(16,66,24,0.16) 0%, rgba(92,102,42,0.12) 42%, rgba(212,158,68,0.06) 76%, transparent 100%)',
        }}
      />

      {/* Gentle sunset mist at bottom edge melting seamlessly into Our Gallery's cream plaster wall */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[5.5%]"
        style={{
          background:
            'linear-gradient(to top, #eab978 0%, rgba(234, 185, 120, 0.85) 22%, rgba(226, 168, 96, 0.45) 55%, rgba(218, 146, 74, 0.14) 82%, transparent 100%)',
        }}
      />

      {/* Warm Golden Sunset Horizon Aura between the couple (x=54.51%, y=78.57%) */}
      <div
        data-std-sun
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen"
        style={{
          left: '54.51%',
          top: '78.57%',
          width: '46%',
          aspectRatio: '1 / 1',
          background:
            'radial-gradient(circle, rgba(255,248,208,0.62) 0%, rgba(255,204,102,0.28) 38%, rgba(246,158,54,0.08) 65%, transparent 80%)',
        }}
      />

      {/* Subtle Drifting Jasmine Petals & Sunset Motes */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        {COURTYARD_PARTICLES.map((p) =>
          p.kind === 'mote' ? (
            <span
              key={p.id}
              data-std-particle
              data-dx={p.dx}
              data-dy={p.dy}
              data-rot={p.rot}
              data-duration={p.duration}
              data-delay={p.delay}
              className="absolute rounded-full bg-[#fff1be] opacity-0"
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
                boxShadow: '0 0 8px 2px rgba(255, 224, 128, 0.78)',
              }}
            />
          ) : (
            <span
              key={p.id}
              data-std-particle
              data-dx={p.dx}
              data-dy={p.dy}
              data-rot={p.rot}
              data-duration={p.duration}
              data-delay={p.delay}
              className="absolute opacity-0"
              style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
            >
              <svg viewBox="0 0 16 16" className="h-full w-full drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]">
                <path
                  d="M8 1.5C10.8 4 12.6 7.5 11.2 11.4C10.2 14 5.8 14 4.8 11.4C3.4 7.5 5.2 4 8 1.5Z"
                  fill="#fff7e2"
                />
              </svg>
            </span>
          )
        )}
      </div>
    </div>
  );
};
