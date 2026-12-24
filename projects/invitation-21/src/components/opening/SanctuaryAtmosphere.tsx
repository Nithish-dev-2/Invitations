import React from 'react';

interface SanctuaryAtmosphereProps {
  bgSrc: string;
}

interface CandleGlow {
  id: string;
  left: string;
  top: string;
  size: string;
  duration: number;
  delay: number;
  intensity: number;
}

const CANDLE_GLOWS: CandleGlow[] = [
  // Bottom-left brass lantern flame
  { id: 'lantern-flame', left: '11.25%', top: '77.06%', size: '24%', duration: 2.3, delay: 0, intensity: 0.72 },
  // Bottom-right altar candles (small, medium, tall)
  { id: 'altar-candle-1', left: '81.46%', top: '81.12%', size: '14%', duration: 2.6, delay: 0.35, intensity: 0.62 },
  { id: 'altar-candle-2', left: '86.77%', top: '77.09%', size: '16%', duration: 2.1, delay: 0.75, intensity: 0.68 },
  { id: 'altar-candle-3', left: '90.67%', top: '72.93%', size: '18%', duration: 2.5, delay: 0.2, intensity: 0.74 },
  // Background sanctuary candelabra
  { id: 'candelabra-left', left: '9.04%', top: '49.43%', size: '16%', duration: 3.1, delay: 0.5, intensity: 0.48 },
  { id: 'candelabra-right', left: '95.32%', top: '46.92%', size: '16%', duration: 2.9, delay: 1.1, intensity: 0.48 },
];

interface CathedralMote {
  id: number;
  left: string;
  top: string;
  size: number;
  dx: number;
  dy: number;
  duration: number;
  delay: number;
}

// Golden sanctuary dust motes positioned exclusively around margins/candles (never over plaque copy)
const CATHEDRAL_MOTES: CathedralMote[] = [
  { id: 1, left: '13%', top: '20%', size: 4, dx: 12, dy: -24, duration: 5.4, delay: 0.2 },
  { id: 2, left: '86%', top: '24%', size: 3.5, dx: -14, dy: -22, duration: 5.8, delay: 1.1 },
  { id: 3, left: '8%', top: '62%', size: 3.5, dx: 10, dy: -26, duration: 5.2, delay: 0.7 },
  { id: 4, left: '91%', top: '60%', size: 4, dx: -10, dy: -28, duration: 6.1, delay: 1.6 },
  { id: 5, left: '16%', top: '83%', size: 3.5, dx: 14, dy: -18, duration: 4.8, delay: 0.4 },
  { id: 6, left: '83%', top: '85%', size: 3.5, dx: -12, dy: -20, duration: 5.0, delay: 1.9 },
  { id: 7, left: '22%', top: '12%', size: 3, dx: 8, dy: 16, duration: 6.4, delay: 2.3 },
  { id: 8, left: '78%', top: '14%', size: 3, dx: -8, dy: 18, duration: 6.0, delay: 0.9 },
];

const BURST_PETALS = [
  { id: 1, left: '48%', top: '79.5%', dx: -105, dy: -85, rot: -125, size: 12, kind: 'lily' as const },
  { id: 2, left: '52%', top: '79.5%', dx: 105, dy: -90, rot: 130, size: 12, kind: 'burgundy' as const },
  { id: 3, left: '46%', top: '81.5%', dx: -125, dy: 45, rot: -155, size: 11, kind: 'burgundy' as const },
  { id: 4, left: '54%', top: '81.5%', dx: 120, dy: 55, rot: 145, size: 11, kind: 'lily' as const },
  { id: 5, left: '50%', top: '77.5%', dx: -48, dy: -135, rot: -90, size: 13, kind: 'lily' as const },
  { id: 6, left: '50%', top: '77.5%', dx: 54, dy: -125, rot: 95, size: 10, kind: 'gold' as const },
  { id: 7, left: '47%', top: '82.5%', dx: -70, dy: 95, rot: -110, size: 10, kind: 'gold' as const },
  { id: 8, left: '53%', top: '82.5%', dx: 72, dy: 90, rot: 115, size: 11, kind: 'lily' as const },
];

/**
 * Renders the Gothic Cathedral & Hanging Ivory Plaque scene with GSAP-driven
 * living candlelight halos, sunlit stained-glass motes, and celebratory
 * seal-break bloom & floral petal scatter.
 */
export const SanctuaryAtmosphere: React.FC<SanctuaryAtmosphereProps> = ({ bgSrc }) => {
  return (
    <div
      data-scene-layer
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Core 941x1672 Gothic Wedding Plaque Artwork filling stage width and height */}
      <img
        src={bgSrc}
        alt="Gothic cathedral archway with hanging cream floral plaque, golden cross, burgundy drapery, lantern, candles, and burgundy wax seal"
        fetchPriority="high"
        loading="eager"
        draggable={false}
        className="h-full w-full object-fill"
      />

      {/* Gentle stained-glass light radiance over upper gothic arches */}
      <div
        data-sanctuary-sunbeam
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[36%] mix-blend-screen opacity-45"
        style={{
          background:
            'radial-gradient(ellipse at 22% 16%, rgba(255, 229, 178, 0.24) 0%, transparent 48%), radial-gradient(ellipse at 82% 20%, rgba(255, 220, 165, 0.22) 0%, transparent 45%)',
        }}
      />

      {/* Living Sanctuary Candle Flame Halos */}
      {CANDLE_GLOWS.map((glow) => (
        <div
          key={glow.id}
          data-candle-glow
          data-duration={glow.duration}
          data-delay={glow.delay}
          data-intensity={glow.intensity}
          aria-hidden="true"
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen"
          style={{
            left: glow.left,
            top: glow.top,
            width: glow.size,
            aspectRatio: '1 / 1',
            opacity: glow.intensity * 0.78,
            background:
              'radial-gradient(circle, rgba(255,248,214,0.85) 0%, rgba(255,204,112,0.42) 32%, rgba(235,146,52,0.12) 60%, transparent 78%)',
          }}
        />
      ))}

      {/* Drifting Sunlit Cathedral Motes */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        {CATHEDRAL_MOTES.map((m) => (
          <span
            key={m.id}
            data-cathedral-mote
            data-dx={m.dx}
            data-dy={m.dy}
            data-duration={m.duration}
            data-delay={m.delay}
            className="absolute rounded-full bg-[#ffe8b3] opacity-0"
            style={{
              left: m.left,
              top: m.top,
              width: m.size,
              height: m.size,
              boxShadow: '0 0 8px 2px rgba(255, 224, 146, 0.72)',
            }}
          />
        ))}
      </div>

      {/* Celebratory Wax Seal Golden Sanctuary Bloom (on tap) */}
      <div
        data-seal-bloom
        aria-hidden="true"
        className="invisible absolute -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 mix-blend-screen"
        style={{
          left: '49.95%',
          top: '80.70%',
          width: '92%',
          aspectRatio: '1 / 1',
          background:
            'radial-gradient(circle, rgba(255,244,210,0.96) 0%, rgba(244,198,108,0.68) 28%, rgba(164,34,68,0.22) 56%, transparent 76%)',
        }}
      />

      {/* Celebratory Lily, Burgundy & Gold Petals Bursting from Wax Seal */}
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
          <svg
            viewBox="0 0 16 16"
            className="h-full w-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]"
          >
            {p.kind === 'gold' ? (
              <polygon points="8,1 10.2,6.2 15,8 10.2,9.8 8,15 5.8,9.8 1,8 5.8,6.2" fill="#f7da8e" />
            ) : (
              <path
                d="M8 1C11 3.8 12.8 7.4 11.4 11.5C10.4 14 5.6 14 4.6 11.5C3.2 7.4 5 3.8 8 1Z"
                fill={p.kind === 'burgundy' ? '#7d1536' : '#fff9ea'}
              />
            )}
          </svg>
        </span>
      ))}
    </div>
  );
};
