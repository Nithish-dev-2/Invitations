import React from 'react';

interface ThankYouBackdropProps {
  bgSrc: string;
}

interface NightStar {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  kind: 'cross' | 'dot';
}

interface DuskParticle {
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

interface CelebrationPetal {
  id: number;
  left: string;
  top: string;
  size: number;
  kind: 'jasmine' | 'rose' | 'spark';
  dx: number;
  dy: number;
  rot: number;
  delay: number;
}

const NIGHT_STARS: NightStar[] = [
  { id: 1, left: '19%', top: '48.8%', size: 7, duration: 3.1, delay: 0.1, kind: 'cross' },
  { id: 2, left: '37%', top: '47.6%', size: 4, duration: 2.6, delay: 0.9, kind: 'dot' },
  { id: 3, left: '49%', top: '49.8%', size: 6.5, duration: 3.5, delay: 0.4, kind: 'cross' },
  { id: 4, left: '62%', top: '48.0%', size: 4, duration: 2.8, delay: 1.4, kind: 'dot' },
  { id: 5, left: '74%', top: '50.2%', size: 8, duration: 3.3, delay: 0.7, kind: 'cross' },
  { id: 6, left: '92%', top: '48.2%', size: 4, duration: 2.4, delay: 1.8, kind: 'dot' },
  { id: 7, left: '90%', top: '52.8%', size: 6.5, duration: 3.2, delay: 1.1, kind: 'cross' },
  { id: 8, left: '42%', top: '52.6%', size: 3.5, duration: 2.9, delay: 2.1, kind: 'dot' },
];

const DUSK_PARTICLES: DuskParticle[] = [
  { id: 1, left: '54%', top: '58%', size: 8, kind: 'jasmine', dx: -16, dy: 44, rot: 55, duration: 6.4, delay: 0.3 },
  { id: 2, left: '72%', top: '58%', size: 8, kind: 'rose', dx: 18, dy: 40, rot: -65, duration: 7.0, delay: 1.2 },
  { id: 3, left: '62%', top: '63%', size: 7, kind: 'jasmine', dx: -12, dy: 42, rot: 45, duration: 6.6, delay: 2.1 },
  { id: 4, left: '80%', top: '64%', size: 7.5, kind: 'jasmine', dx: 14, dy: 38, rot: -50, duration: 7.2, delay: 0.9 },
  { id: 5, left: '22%', top: '60%', size: 4, kind: 'firefly', dx: 14, dy: -22, rot: 0, duration: 4.6, delay: 0.4 },
  { id: 6, left: '32%', top: '68%', size: 3.8, kind: 'firefly', dx: -14, dy: -20, rot: 0, duration: 5.1, delay: 1.4 },
  { id: 7, left: '18%', top: '76%', size: 4, kind: 'firefly', dx: 12, dy: -18, rot: 0, duration: 4.8, delay: 2.2 },
  { id: 8, left: '38%', top: '78%', size: 3.5, kind: 'firefly', dx: -11, dy: -16, rot: 0, duration: 5.3, delay: 1.0 },
  { id: 9, left: '89%', top: '69%', size: 3.8, kind: 'firefly', dx: 10, dy: -20, rot: 0, duration: 4.9, delay: 1.7 },
];

const CELEBRATION_PETALS: CelebrationPetal[] = [
  { id: 1, left: '64%', top: '60%', size: 10, kind: 'jasmine', dx: -72, dy: -90, rot: -140, delay: 0 },
  { id: 2, left: '70%', top: '59%', size: 10, kind: 'rose', dx: 68, dy: -96, rot: 135, delay: 0.04 },
  { id: 3, left: '67%', top: '66%', size: 9, kind: 'spark', dx: -48, dy: -112, rot: -90, delay: 0.06 },
  { id: 4, left: '71%', top: '67%', size: 9, kind: 'jasmine', dx: 54, dy: -108, rot: 120, delay: 0.08 },
  { id: 5, left: '60%', top: '64%', size: 9, kind: 'rose', dx: -95, dy: -66, rot: -160, delay: 0.1 },
  { id: 6, left: '76%', top: '64%', size: 9, kind: 'spark', dx: 84, dy: -74, rot: 150, delay: 0.12 },
  { id: 7, left: '52%', top: '60%', size: 8.5, kind: 'jasmine', dx: -52, dy: -82, rot: -115, delay: 0.07 },
  { id: 8, left: '79%', top: '68%', size: 8.5, kind: 'rose', dx: 58, dy: -84, rot: 110, delay: 0.14 },
];

/**
 * Renders the Moonlit Wedding Car by the Village Lake artwork with
 * seamless top parchment blending, twinkling stars, crescent moon halo,
 * flickering porch/road oil lamps, floor kolam shimmer, car tail-light
 * double-blink + wet-road reflections, and floating dusk particles.
 */
export const ThankYouBackdrop: React.FC<ThankYouBackdropProps> = ({ bgSrc }) => {
  return (
    <div
      data-ty-scene
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Core 100vh Artwork with soft top feathering into Our Gallery's bottom parchment */}
      <img
        src={bgSrc}
        alt="Garlanded vintage ivory Ambassador wedding car under a crescent night sky beside a warmly lit Tamil home, lake reflection, and kolam"
        loading="eager"
        decoding="async"
        className="h-full w-full object-fill"
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.6) 1.0%, black 2.4%, black 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.6) 1.0%, black 2.4%, black 100%)',
        }}
      />

      {/* Seamless top parchment mist bridging Our Gallery's bottom glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2.6%]"
        style={{
          background:
            'linear-gradient(to bottom, #f4ba77 0%, rgba(244, 186, 119, 0.65) 35%, rgba(244, 186, 119, 0.18) 72%, transparent 100%)',
        }}
      />

      {/* Soft warm asphalt mist along bottom edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[3%]"
        style={{
          background:
            'linear-gradient(to top, #221914 0%, rgba(34, 25, 20, 0.55) 45%, transparent 100%)',
        }}
      />

      {/* Crescent Moon Celestial Aura (x=83.55%, y=51.34%) */}
      <div
        data-ty-moon-halo
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen"
        style={{
          left: '83.55%',
          top: '51.34%',
          width: '20%',
          aspectRatio: '1 / 1',
          background:
            'radial-gradient(circle, rgba(255,248,214,0.62) 0%, rgba(196,222,255,0.22) 38%, rgba(130,174,235,0.06) 65%, transparent 80%)',
        }}
      />

      {/* Twinkling Crescent Night Sky Stars */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        {NIGHT_STARS.map((star) => (
          <span
            key={star.id}
            data-ty-star
            data-duration={star.duration}
            data-delay={star.delay}
            className="absolute -translate-x-1/2 -translate-y-1/2 opacity-0"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
            }}
          >
            {star.kind === 'cross' ? (
              <svg viewBox="0 0 16 16" className="h-full w-full drop-shadow-[0_0_5px_rgba(255,244,205,0.9)]">
                <path
                  d="M8 0.5 L9.4 6.6 L15.5 8 L9.4 9.4 L8 15.5 L6.6 9.4 L0.5 8 L6.6 6.6 Z"
                  fill="#fff7dc"
                />
              </svg>
            ) : (
              <span
                className="block h-full w-full rounded-full bg-[#fff6d6]"
                style={{ boxShadow: '0 0 6px 2px rgba(255, 240, 192, 0.8)' }}
              />
            )}
          </span>
        ))}
      </div>

      {/* Village Porch Tungsten Bulb Glow (x=11.40%, y=58.06%) */}
      <div
        data-ty-porch-bulb
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen"
        style={{
          left: '11.40%',
          top: '58.06%',
          width: '22%',
          aspectRatio: '1 / 1',
          background:
            'radial-gradient(circle, rgba(255,246,196,0.68) 0%, rgba(255,192,84,0.3) 34%, rgba(255,136,42,0.08) 64%, transparent 80%)',
        }}
      />

      {/* Brass Kuthuvilakku Oil Lamp Flame Flicker (x=15.13%, y=67.52%) */}
      <div
        data-ty-kuthu-flame
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen"
        style={{
          left: '15.13%',
          top: '67.52%',
          width: '18%',
          aspectRatio: '1 / 1',
          background:
            'radial-gradient(circle, rgba(255,248,205,0.78) 0%, rgba(255,186,68,0.34) 36%, rgba(246,130,36,0.08) 65%, transparent 82%)',
        }}
      />

      {/* Roadside Clay Agal Vilakku Diya Flame & Warm Floor Kolam Aura (x=13.15%, y=81.84%) */}
      <div
        data-ty-diya-flame
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen"
        style={{
          left: '13.15%',
          top: '81.84%',
          width: '18%',
          aspectRatio: '1 / 1',
          background:
            'radial-gradient(circle, rgba(255,249,204,0.82) 0%, rgba(255,182,64,0.36) 35%, rgba(235,112,26,0.10) 64%, transparent 80%)',
        }}
      />
      <div
        data-ty-kolam-glow
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen"
        style={{
          left: '26.0%',
          top: '84.4%',
          width: '40%',
          height: '12%',
          background:
            'radial-gradient(ellipse at center, rgba(255,214,128,0.22) 0%, rgba(255,168,72,0.09) 48%, transparent 78%)',
        }}
      />

      {/* Ambassador Left & Right Tail-Light Halos + Wet-Road Ruby Reflections */}
      <div
        data-ty-tail-left
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 mix-blend-screen"
        style={{
          left: '49.57%',
          top: '70.02%',
          width: '14%',
          aspectRatio: '1 / 1',
          background:
            'radial-gradient(circle, rgba(255,196,120,0.82) 0%, rgba(255,58,34,0.52) 36%, rgba(200,18,16,0.14) 64%, transparent 80%)',
        }}
      />
      <div
        data-ty-tail-right
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 mix-blend-screen"
        style={{
          left: '83.61%',
          top: '69.95%',
          width: '14%',
          aspectRatio: '1 / 1',
          background:
            'radial-gradient(circle, rgba(255,196,120,0.82) 0%, rgba(255,58,34,0.52) 36%, rgba(200,18,16,0.14) 64%, transparent 80%)',
        }}
      />
      <div
        data-ty-road-reflect
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full opacity-45 mix-blend-screen"
        style={{
          left: '51.5%',
          top: '82.2%',
          width: '18%',
          height: '13%',
          background:
            'radial-gradient(ellipse at center, rgba(255,78,42,0.34) 0%, rgba(214,32,20,0.14) 50%, transparent 78%)',
        }}
      />
      <div
        data-ty-road-reflect
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full opacity-45 mix-blend-screen"
        style={{
          left: '82.5%',
          top: '82.6%',
          width: '18%',
          height: '13%',
          background:
            'radial-gradient(ellipse at center, rgba(255,78,42,0.32) 0%, rgba(214,32,20,0.13) 50%, transparent 78%)',
        }}
      />

      {/* KM Garland Crest Warm Golden Halo (x=67.64%, y=68.90%) */}
      <div
        data-ty-km-glow
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 mix-blend-screen"
        style={{
          left: '67.64%',
          top: '68.90%',
          width: '26%',
          aspectRatio: '1 / 1',
          background:
            'radial-gradient(circle, rgba(255,232,164,0.48) 0%, rgba(255,186,88,0.18) 44%, transparent 74%)',
        }}
      />

      {/* Subtle Festive Loudspeaker Acoustic Ripples (x=24.65%, y=56.27%) */}
      <div
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{ left: '24.65%', top: '56.27%', width: '15%', aspectRatio: '1 / 1' }}
      >
        <span
          data-ty-horn-wave
          className="absolute inset-0 rounded-full border border-[#fae2b0]/55 opacity-0"
        />
        <span
          data-ty-horn-wave
          className="absolute inset-[18%] rounded-full border border-[#fae2b0]/50 opacity-0"
        />
      </div>

      {/* Ambient Dusk Fireflies & Drifting Jasmine/Rose Petals */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        {DUSK_PARTICLES.map((p) =>
          p.kind === 'firefly' ? (
            <span
              key={p.id}
              data-ty-particle
              data-dx={p.dx}
              data-dy={p.dy}
              data-rot={p.rot}
              data-duration={p.duration}
              data-delay={p.delay}
              className="absolute rounded-full bg-[#ffe8a3] opacity-0"
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
                boxShadow: '0 0 8px 2px rgba(255, 224, 130, 0.82)',
              }}
            />
          ) : (
            <span
              key={p.id}
              data-ty-particle
              data-dx={p.dx}
              data-dy={p.dy}
              data-rot={p.rot}
              data-duration={p.duration}
              data-delay={p.delay}
              className="absolute opacity-0"
              style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
            >
              <svg viewBox="0 0 16 16" className="h-full w-full drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]">
                <path
                  d="M8 1.5C10.8 4 12.6 7.5 11.2 11.4C10.2 14 5.8 14 4.8 11.4C3.4 7.5 5.2 4 8 1.5Z"
                  fill={p.kind === 'rose' ? '#be231e' : '#fff8e4'}
                />
              </svg>
            </span>
          )
        )}
      </div>

      {/* Celebratory Blessing Petal & Starburst Particles (triggered on tap or arrival) */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        {CELEBRATION_PETALS.map((p) => (
          <span
            key={p.id}
            data-ty-burst-petal
            data-dx={p.dx}
            data-dy={p.dy}
            data-rot={p.rot}
            data-delay={p.delay}
            className="invisible absolute opacity-0"
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
          >
            {p.kind === 'spark' ? (
              <svg viewBox="0 0 16 16" className="h-full w-full drop-shadow-[0_0_5px_rgba(255,232,150,0.9)]">
                <path
                  d="M8 0.5 L9.5 6.5 L15.5 8 L9.5 9.5 L8 15.5 L6.5 9.5 L0.5 8 L6.5 6.5 Z"
                  fill="#ffe599"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 16 16" className="h-full w-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]">
                <path
                  d="M8 1C11 3.8 12.8 7.4 11.4 11.5C10.4 14 5.6 14 4.6 11.5C3.2 7.4 5 3.8 8 1Z"
                  fill={p.kind === 'rose' ? '#c2241e' : '#fff8e4'}
                />
              </svg>
            )}
          </span>
        ))}
      </div>
    </div>
  );
};
