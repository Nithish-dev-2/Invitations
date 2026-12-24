import React from 'react';

interface ThankYouAtmosphereProps {
  bgSrc: string;
}

const THANKYOU_PETALS = [
  { id: 1, left: '16%', top: '76%', size: 8, kind: 'magenta' as const, dx: 22, dy: -26, rot: 72, duration: 6.4, delay: 0.4 },
  { id: 2, left: '84%', top: '74%', size: 8, kind: 'magenta' as const, dx: -20, dy: -24, rot: -68, duration: 6.8, delay: 1.2 },
  { id: 3, left: '22%', top: '82%', size: 7, kind: 'ivory' as const, dx: 18, dy: -20, rot: 54, duration: 7.0, delay: 1.9 },
  { id: 4, left: '78%', top: '80%', size: 7, kind: 'ivory' as const, dx: -16, dy: -22, rot: -52, duration: 7.2, delay: 0.9 },
  { id: 5, left: '20%', top: '16%', size: 3.5, kind: 'mote' as const, dx: 12, dy: 24, rot: 0, duration: 5.2, delay: 0.2 },
  { id: 6, left: '80%', top: '18%', size: 3.5, kind: 'mote' as const, dx: -12, dy: 22, rot: 0, duration: 5.5, delay: 1.4 },
];

const CARD_W = 941;
const CX = CARD_W / 2;

/**
 * Generates an arched liturgical keepsake plaque silhouette in 941x1672 coordinates:
 * - Graceful cathedral arch crown (top y ~ 152 + inset)
 * - Full width through middle (x = 96..845) tapering neatly inward below y = 1140 so lower
 *   bougainvillea corners hug the chamfered gold rims cleanly without overlapping interior content
 */
const buildKeepsakePlaquePath = (inset: number): string => {
  const xL = 96 + inset;
  const xR = CARD_W - 96 - inset;
  const crownY = 166 + inset * 1.15;
  const shoulderY = 258 + inset;
  const taperStartY = 1115 - inset * 0.5;
  const narrowXL = 232 + inset * 0.85;
  const narrowXR = CARD_W - 232 - inset * 0.85;
  const taperEndY = 1250 - inset * 0.35;
  const botShoulderY = 1398 - inset * 0.6;
  const botPeakY = 1446 - inset * 1.1;

  return [
    `M ${CX} ${crownY}`,
    `C ${CX + 130} ${crownY}, ${xR - 125} ${shoulderY}, ${xR} ${shoulderY + 38}`,
    `L ${xR} ${taperStartY}`,
    `C ${xR} ${taperStartY + 72}, ${narrowXR} ${taperEndY - 68}, ${narrowXR} ${taperEndY}`,
    `L ${narrowXR} ${botShoulderY}`,
    `C ${narrowXR} ${botPeakY}, ${CX + 125} ${botPeakY}, ${CX} ${botPeakY}`,
    `C ${CX - 125} ${botPeakY}, ${narrowXL} ${botPeakY}, ${narrowXL} ${botShoulderY}`,
    `L ${narrowXL} ${taperEndY}`,
    `C ${narrowXL} ${taperEndY - 68}, ${xL} ${taperStartY + 72}, ${xL} ${taperStartY}`,
    `L ${xL} ${shoulderY + 38}`,
    `C ${xL + 125} ${shoulderY}, ${CX - 130} ${crownY}, ${CX} ${crownY}`,
    'Z',
  ].join(' ');
};

const PLAQUE_FILL_PATH = buildKeepsakePlaquePath(0);
const PLAQUE_OUTER_GOLD = buildKeepsakePlaquePath(2);
const PLAQUE_INNER_GOLD = buildKeepsakePlaquePath(13);

/**
 * Full-height Sunlit Parchment & Keepsake Plaque Finale Atmosphere:
 * - Current `thank-you-sanctuary-bg.webp` ground, corner bougainvillea/jasmine & velvet maroon footer
 * - Custom translucent cream & double antique-gold arched keepsake plaque filling open canvas cleanly
 * - Subtle gold side flourishes & twilight warm glows behind bottom floral clusters
 */
export const ThankYouAtmosphere: React.FC<ThankYouAtmosphereProps> = ({ bgSrc }) => {
  return (
    <div
      data-ty-scene
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <img
        src={bgSrc}
        alt="Warm sunlit parchment stationery with gold side hairline rules, glowing magenta bougainvillea and ivory jasmine corners over a velvet burgundy arched footer"
        loading="lazy"
        draggable={false}
        className="h-full w-full object-fill"
      />

      {/* Sculpted Ivory & Double Champagne-Gold Arched Keepsake Plaque over Parchment */}
      <svg
        viewBox="0 0 941 1672"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
      >
        <defs>
          <linearGradient id="tyPlaqueFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 250, 242, 0.62)" />
            <stop offset="50%" stopColor="rgba(253, 245, 233, 0.44)" />
            <stop offset="100%" stopColor="rgba(255, 249, 240, 0.56)" />
          </linearGradient>
          <linearGradient id="tyGoldStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(218, 174, 96, 0.85)" />
            <stop offset="50%" stopColor="rgba(186, 138, 58, 0.72)" />
            <stop offset="100%" stopColor="rgba(222, 180, 102, 0.85)" />
          </linearGradient>
        </defs>

        <path d={PLAQUE_FILL_PATH} fill="url(#tyPlaqueFill)" />
        <path d={PLAQUE_OUTER_GOLD} fill="none" stroke="url(#tyGoldStroke)" strokeWidth="2.2" />
        <path d={PLAQUE_INNER_GOLD} fill="none" stroke="rgba(202, 155, 72, 0.42)" strokeWidth="1.2" />

        {/* Subtle Inner Corner Botanical Accents at Mid-Frame Shoulders */}
        <path
          d="M 118 320 Q 145 300 172 302 M 118 320 Q 120 348 136 370"
          fill="none"
          stroke="rgba(198, 148, 66, 0.45)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M 823 320 Q 796 300 769 302 M 823 320 Q 821 348 805 370"
          fill="none"
          stroke="rgba(198, 148, 66, 0.45)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>

      {/* Breathing Morning Foliage Sunlight across Upper Corners */}
      <div
        data-ty-sunlight
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[6] opacity-35 mix-blend-screen"
        style={{
          background:
            'radial-gradient(ellipse at 20% 12%, rgba(255, 248, 228, 0.48) 0%, transparent 45%), radial-gradient(ellipse at 82% 14%, rgba(255, 246, 224, 0.42) 0%, transparent 45%)',
        }}
      />

      {/* Subtle Warm Twilight Candlelight Glows behind Lower Corner Floral Clusters */}
      <div
        data-ty-floral-glow
        aria-hidden="true"
        className="pointer-events-none absolute z-[6] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-45 mix-blend-screen"
        style={{
          left: '14%',
          top: '83%',
          width: '28%',
          aspectRatio: '1 / 1',
          background:
            'radial-gradient(circle, rgba(255, 236, 178, 0.72) 0%, rgba(242, 178, 86, 0.26) 46%, transparent 76%)',
        }}
      />
      <div
        data-ty-floral-glow
        aria-hidden="true"
        className="pointer-events-none absolute z-[6] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-45 mix-blend-screen"
        style={{
          left: '86%',
          top: '83%',
          width: '28%',
          aspectRatio: '1 / 1',
          background:
            'radial-gradient(circle, rgba(255, 236, 178, 0.72) 0%, rgba(242, 178, 86, 0.26) 46%, transparent 76%)',
        }}
      />

      {/* Gentle Floating Bougainvillea Petals & Sunlit Paper Motes */}
      <div aria-hidden="true" className="absolute inset-0 z-[15] overflow-hidden">
        {THANKYOU_PETALS.map((p) => {
          if (p.kind === 'mote') {
            return (
              <span
                key={p.id}
                data-ty-petal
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
              data-ty-petal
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
              <svg viewBox="0 0 16 16" className="h-full w-full drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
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
