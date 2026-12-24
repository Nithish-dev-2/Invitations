import React from 'react';

interface StoryAtmosphereProps {
  bgSrc: string;
}

const COIN_MEDALLION_GLOWS = [
  { id: 1, left: '20.5%', top: '37.8%' },
  { id: 2, left: '20.5%', top: '57.9%' },
  { id: 3, left: '21.0%', top: '77.8%' },
];

const CORNER_PETALS = [
  { id: 1, left: '14%', top: '12%', size: 8, kind: 'bougainvillea' as const, dx: 20, dy: 40, rot: 75, duration: 6.4, delay: 0.3 },
  { id: 2, left: '22%', top: '7%', size: 7, kind: 'lily' as const, dx: 18, dy: 34, rot: -55, duration: 7.0, delay: 1.5 },
  { id: 3, left: '84%', top: '84%', size: 8, kind: 'bougainvillea' as const, dx: -18, dy: 32, rot: -70, duration: 6.6, delay: 0.9 },
  { id: 4, left: '74%', top: '90%', size: 7, kind: 'lily' as const, dx: -14, dy: 24, rot: 55, duration: 7.2, delay: 2.0 },
  { id: 5, left: '78%', top: '14%', size: 3.5, kind: 'mote' as const, dx: -12, dy: 24, rot: 0, duration: 5.0, delay: 0.6 },
  { id: 6, left: '14%', top: '78%', size: 3.5, kind: 'mote' as const, dx: 12, dy: -20, rot: 0, duration: 5.2, delay: 1.8 },
];

/**
 * Integrated Burgundy Satin Ribbon Timeline backdrop:
 * - Warm sunlit cream parchment with cascading top-left & bottom-right bougainvillea/jasmine
 * - Velvet crimson ribbon weaving through three bronze coin medallions & pill capsules
 * - Soft antique-gold coin glints & drifting bougainvillea/ivory petals
 */
export const StoryAtmosphere: React.FC<StoryAtmosphereProps> = ({ bgSrc }) => {
  return (
    <div
      data-story-scene
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <img
        src={bgSrc}
        alt="Warm sunlit parchment paper background with crimson-magenta bougainvillea blooms and a velvet burgundy satin ribbon linking three gold-medallion chapter cards"
        loading="lazy"
        draggable={false}
        className="h-full w-full object-fill"
      />

      {/* Breathing sunlight dapple across top-right & lower-left foliage shadows */}
      <div
        data-story-sunlight
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35 mix-blend-screen"
        style={{
          background:
            'radial-gradient(ellipse at 74% 16%, rgba(255, 246, 224, 0.42) 0%, transparent 48%), radial-gradient(ellipse at 18% 82%, rgba(255, 244, 218, 0.34) 0%, transparent 46%)',
        }}
      />

      {/* Warm antique-gold shimmer gleams centered over each embossed coin medallion */}
      {COIN_MEDALLION_GLOWS.map((node) => (
        <span
          key={node.id}
          data-story-diamond-gleam
          aria-hidden="true"
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 mix-blend-screen"
          style={{
            left: node.left,
            top: node.top,
            width: '14%',
            aspectRatio: '1 / 1',
            background:
              'radial-gradient(circle, rgba(255, 236, 178, 0.52) 0%, rgba(216, 170, 90, 0.16) 45%, transparent 72%)',
          }}
        />
      ))}

      {/* Ambient Floating Bougainvillea Petals & Sunlit Paper Motes */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        {CORNER_PETALS.map((p) => {
          if (p.kind === 'mote') {
            return (
              <span
                key={p.id}
                data-story-petal
                data-dx={p.dx}
                data-dy={p.dy}
                data-rot={p.rot}
                data-duration={p.duration}
                data-delay={p.delay}
                className="absolute rounded-full bg-[#ffe8b3] opacity-0"
                style={{
                  left: p.left,
                  top: p.top,
                  width: p.size,
                  height: p.size,
                  boxShadow: '0 0 8px 2px rgba(255, 214, 120, 0.72)',
                }}
              />
            );
          }

          return (
            <span
              key={p.id}
              data-story-petal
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
                  fill={p.kind === 'bougainvillea' ? '#c81c5b' : '#fff8ea'}
                />
              </svg>
            </span>
          );
        })}
      </div>
    </div>
  );
};
