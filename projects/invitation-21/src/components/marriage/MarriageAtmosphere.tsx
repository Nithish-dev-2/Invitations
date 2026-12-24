import React from 'react';

interface MarriageAtmosphereProps {
  sanctuaryBgSrc: string;
  sprigSrc: string;
}

const MARRIAGE_PETALS = [
  { id: 1, left: '84%', top: '86%', size: 8, kind: 'magenta' as const, dx: -16, dy: 28, rot: -65, duration: 6.4, delay: 0.5 },
  { id: 2, left: '78%', top: '90%', size: 7, kind: 'ivory' as const, dx: -12, dy: 22, rot: 55, duration: 6.8, delay: 1.4 },
  { id: 3, left: '24%', top: '18%', size: 6.5, kind: 'ivory' as const, dx: 14, dy: 26, rot: 50, duration: 7.0, delay: 0.9 },
  { id: 4, left: '76%', top: '16%', size: 6.5, kind: 'ivory' as const, dx: -14, dy: 24, rot: -48, duration: 7.2, delay: 1.9 },
  { id: 5, left: '50%', top: '11%', size: 3.5, kind: 'mote' as const, dx: 8, dy: 18, rot: 0, duration: 5.2, delay: 0.2 },
  { id: 6, left: '34%', top: '54%', size: 3.2, kind: 'mote' as const, dx: 10, dy: -20, rot: 0, duration: 5.6, delay: 1.5 },
];

/**
 * Shared coordinates in 941x1672 canvas space:
 * - Upper arched gothic sanctuary dome (x = 70..871, top crown y = 92, base y = 580)
 * - Lower rounded velvet burgundy card (x = 44..897, y = 558..1626, rx = 98)
 */
const DOME_PATH = 'M 70 590 L 70 436 C 70 232, 250 112, 470.5 112 C 691 112, 871 232, 871 436 L 871 590 Z';

/**
 * Full-height Marriage Ceremony Sanctuary scene matching the arched dome + burgundy plaque design:
 * - Warm ivory parchment paper canvas with subtle top-right sunlit drape highlight
 * - Gold-rimmed pointed dome aperture showcasing the radiant cathedral Cross, altar & pew blooms
 * - Rounded velvet burgundy card bordered by crisp antique gold & subtle ambient shadow
 * - Single Magenta & Ivory Floral Sprig nestled in the lower-right burgundy card corner
 */
export const MarriageAtmosphere: React.FC<MarriageAtmosphereProps> = ({
  sanctuaryBgSrc,
  sprigSrc,
}) => {
  return (
    <div
      data-marriage-scene
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Full Warm Parchment Paper Ground */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 72% 8%, #faebd9 0%, #f3dec8 38%, #ebd0b5 100%)',
        }}
      />

      {/* Subtle Upper-Right Soft Sunlight Veil (matching warm parchment corner drape) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[8%] -top-[4%] h-[22%] w-[46%] rotate-[24deg] opacity-40 blur-xl"
        style={{
          background:
            'linear-gradient(135deg, rgba(255, 250, 242, 0.75) 0%, rgba(235, 206, 174, 0.25) 60%, transparent 100%)',
        }}
      />

      {/* Arched Sanctuary Cathedral Dome Window (clipped cleanly to gothic/roman dome) */}
      <div
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          clipPath: 'url(#marriageSanctuaryDomeClip)',
          WebkitClipPath: 'url(#marriageSanctuaryDomeClip)',
        }}
      >
        {/* Panoramic sanctuary crop: stained glass (2..10%), golden Cross (11..22%), pews (22..34%) */}
        <img
          src={sanctuaryBgSrc}
          alt="Cathedral sanctuary interior with golden altar cross, glowing stained glass windows, and floral pews"
          loading="lazy"
          draggable={false}
          className="absolute inset-x-0 h-[76%] w-full object-fill"
          style={{ top: '-6.0%' }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[40%]"
          style={{
            background:
              'radial-gradient(ellipse at 26% 18%, rgba(255, 234, 186, 0.24) 0%, transparent 56%)',
          }}
        />
      </div>

      {/* Sanctuary Cross Sunburst Aura inside Dome */}
      <div
        data-marriage-cross-glow
        aria-hidden="true"
        className="pointer-events-none absolute z-[3] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 mix-blend-screen"
        style={{
          left: '50.1%',
          top: '16.5%',
          width: '28%',
          height: '13%',
          background:
            'radial-gradient(ellipse at center, rgba(255,244,204,0.82) 0%, rgba(255,198,108,0.34) 48%, transparent 76%)',
        }}
      />

      {/* Flanking Candlelight Warmth near Altar & Pews */}
      <div
        data-marriage-candle-glow
        aria-hidden="true"
        className="pointer-events-none absolute z-[3] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 mix-blend-screen"
        style={{
          left: '34%',
          top: '18.5%',
          width: '14%',
          aspectRatio: '1 / 1',
          background:
            'radial-gradient(circle, rgba(255,240,192,0.7) 0%, rgba(244,182,88,0.22) 52%, transparent 78%)',
        }}
      />
      <div
        data-marriage-candle-glow
        aria-hidden="true"
        className="pointer-events-none absolute z-[3] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 mix-blend-screen"
        style={{
          left: '66%',
          top: '18.5%',
          width: '14%',
          aspectRatio: '1 / 1',
          background:
            'radial-gradient(circle, rgba(255,240,192,0.7) 0%, rgba(244,182,88,0.22) 52%, transparent 78%)',
        }}
      />

      {/* Precision SVG Architectural Overlay: Gold Dome Frame + Rounded Velvet Burgundy Card */}
      <svg
        viewBox="0 0 941 1672"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
      >
        <defs>
          <clipPath id="marriageSanctuaryDomeClip" clipPathUnits="objectBoundingBox">
            <path
              d="M 0.0744 0.353 L 0.0744 0.261 C 0.0744 0.139, 0.266 0.067, 0.5 0.067 C 0.734 0.067, 0.9256 0.139, 0.9256 0.261 L 0.9256 0.353 Z"
            />
          </clipPath>
          <linearGradient id="marriageGoldFrameGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ecd091" />
            <stop offset="48%" stopColor="#c59449" />
            <stop offset="100%" stopColor="#f0d59b" />
          </linearGradient>
          <linearGradient id="marriageVelvetCardFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#650c20" />
            <stop offset="48%" stopColor="#4f0717" />
            <stop offset="100%" stopColor="#3c0410" />
          </linearGradient>
          <radialGradient id="marriageVelvetGlow" cx="50%" cy="46%" r="54%">
            <stop offset="0%" stopColor="rgba(148, 30, 58, 0.34)" />
            <stop offset="65%" stopColor="rgba(96, 12, 32, 0.08)" />
            <stop offset="100%" stopColor="rgba(30, 2, 8, 0.26)" />
          </radialGradient>
          <filter id="cardElevation" x="-8%" y="-6%" width="116%" height="114%">
            <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#23040b" floodOpacity="0.34" />
          </filter>
        </defs>

        {/* Gold Frame around Upper Sanctuary Dome Arch */}
        <path
          d={DOME_PATH}
          fill="none"
          stroke="url(#marriageGoldFrameGrad)"
          strokeWidth="3.2"
        />

        {/* Lower Velvet Burgundy Rounded Card overlapping Sanctuary Base (terminates cleanly above 91.8% seam fade) */}
        <g filter="url(#cardElevation)">
          <rect
            x="44"
            y="548"
            width="853"
            height="984"
            rx="94"
            ry="94"
            fill="url(#marriageVelvetCardFill)"
          />
          <rect
            x="44"
            y="548"
            width="853"
            height="984"
            rx="94"
            ry="94"
            fill="url(#marriageVelvetGlow)"
          />
          <rect
            x="46.5"
            y="550.5"
            width="848"
            height="979"
            rx="91.5"
            ry="91.5"
            fill="none"
            stroke="url(#marriageGoldFrameGrad)"
            strokeWidth="3.2"
          />
        </g>
      </svg>

      {/* Single Magenta & Ivory Floral Sprig anchored cleanly in lower-right burgundy card corner */}
      <div
        data-marriage-corner-flora
        aria-hidden="true"
        className="pointer-events-none absolute right-[6.4cqw] bottom-[9.5%] z-[15] w-[22.5cqw] -rotate-[4deg] opacity-95"
      >
        <img
          src={sprigSrc}
          alt=""
          loading="lazy"
          draggable={false}
          className="h-auto w-full object-contain drop-shadow-[0_10px_18px_rgba(20,2,6,0.45)]"
        />
      </div>

      {/* Subtle Floating Petals & Sanctuary Motes */}
      <div aria-hidden="true" className="absolute inset-0 z-[18] overflow-hidden">
        {MARRIAGE_PETALS.map((p) => {
          if (p.kind === 'mote') {
            return (
              <span
                key={p.id}
                data-marriage-petal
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
              data-marriage-petal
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
                  fill={p.kind === 'magenta' ? '#c81c5b' : '#fff8ea'}
                />
              </svg>
            </span>
          );
        })}
      </div>
    </div>
  );
};
