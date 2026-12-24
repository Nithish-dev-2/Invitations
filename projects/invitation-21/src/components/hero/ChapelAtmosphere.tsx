import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface ChapelAtmosphereProps {
  bgSrc: string;
  onSanctuaryBless?: () => void;
}

interface FloatingElement {
  id: number;
  left: string;
  top: string;
  size: number;
  kind: 'bougainvillea' | 'lily' | 'mote';
  dx: number;
  dy: number;
  rot: number;
  duration: number;
  delay: number;
}

// Arrival celebration petal shower pouring softly down from the upper arch canopy
const SHOWER_PETALS = [
  { id: 1, left: '26%', top: '7%', dx: -24, dy: 250, rot: -145, size: 11, kind: 'bougainvillea' as const, delay: 0.18 },
  { id: 2, left: '37%', top: '5%', dx: 20, dy: 280, rot: 120, size: 9, kind: 'lily' as const, delay: 0.28 },
  { id: 3, left: '49%', top: '4%', dx: -16, dy: 310, rot: 135, size: 10, kind: 'bougainvillea' as const, delay: 0.22 },
  { id: 4, left: '62%', top: '6%', dx: 24, dy: 270, rot: -125, size: 9, kind: 'lily' as const, delay: 0.36 },
  { id: 5, left: '74%', top: '9%', dx: -22, dy: 245, rot: 150, size: 11, kind: 'bougainvillea' as const, delay: 0.44 },
  { id: 6, left: '19%', top: '19%', dx: 28, dy: 220, rot: -110, size: 10, kind: 'bougainvillea' as const, delay: 0.5 },
  { id: 7, left: '44%', top: '43%', dx: -18, dy: 205, rot: 95, size: 9, kind: 'lily' as const, delay: 0.58 },
  { id: 8, left: '68%', top: '42%', dx: 18, dy: 215, rot: -130, size: 10, kind: 'bougainvillea' as const, delay: 0.54 },
  { id: 9, left: '81%', top: '39%', dx: -20, dy: 225, rot: 140, size: 9, kind: 'bougainvillea' as const, delay: 0.64 },
  { id: 10, left: '31%', top: '45%', dx: 22, dy: 195, rot: -90, size: 8, kind: 'lily' as const, delay: 0.7 },
];

// Ambient floating magenta bougainvillea petals, lilies & sunlit cathedral motes
const AMBIENT_ELEMENTS: FloatingElement[] = [
  { id: 1, left: '16%', top: '34%', size: 8, kind: 'bougainvillea', dx: 18, dy: 46, rot: 65, duration: 6.4, delay: 0.3 },
  { id: 2, left: '25%', top: '44%', size: 7, kind: 'lily', dx: -14, dy: 40, rot: -55, duration: 7.0, delay: 1.2 },
  { id: 3, left: '79%', top: '45%', size: 8, kind: 'bougainvillea', dx: -16, dy: 44, rot: 75, duration: 6.6, delay: 2.0 },
  { id: 4, left: '88%', top: '53%', size: 7, kind: 'bougainvillea', dx: -12, dy: 38, rot: -60, duration: 7.2, delay: 0.8 },
  { id: 5, left: '54%', top: '48%', size: 7, kind: 'lily', dx: 14, dy: 42, rot: 50, duration: 6.8, delay: 1.8 },
  { id: 6, left: '64%', top: '55%', size: 4, kind: 'mote', dx: 10, dy: -22, rot: 0, duration: 4.5, delay: 0.5 },
  { id: 7, left: '21%', top: '28%', size: 3.5, kind: 'mote', dx: 12, dy: -18, rot: 0, duration: 4.8, delay: 1.4 },
  { id: 8, left: '84%', top: '28%', size: 3.5, kind: 'mote', dx: -10, dy: -20, rot: 0, duration: 5.1, delay: 2.1 },
  { id: 9, left: '47%', top: '62%', size: 4, kind: 'mote', dx: 11, dy: -24, rot: 0, duration: 4.9, delay: 0.9 },
  { id: 10, left: '74%', top: '66%', size: 3.5, kind: 'mote', dx: -9, dy: -20, rot: 0, duration: 5.3, delay: 1.6 },
];

/**
 * Full-bleed Magenta Bougainvillea Chapel atmosphere featuring:
 * - Living archway lantern flames & soft sunset sunbeams
 * - Breathing chapel sanctuary altar light & stained-glass iridescence
 * - Celebration bougainvillea/lily petal shower & ambient drifting sunlit motes
 * - Interactive tap-to-bless golden ripples radiating from the chapel altar
 */
export const ChapelAtmosphere: React.FC<ChapelAtmosphereProps> = ({
  bgSrc,
  onSanctuaryBless,
}) => {
  const [blessCount, setBlessCount] = useState(0);

  const handleChapelTap = () => {
    setBlessCount((c) => c + 1);
    onSanctuaryBless?.();
  };

  return (
    <div
      data-hero-scene
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Core 941x1672 artwork filling the responsive stage */}
      <img
        src={bgSrc}
        alt="Bride in white lace saree with bridal veil and groom in navy suit walking together through a magenta bougainvillea stone archway toward an illuminated wedding chapel"
        fetchPriority="high"
        loading="eager"
        draggable={false}
        className="h-full w-full object-fill"
      />

      {/* Slanted Golden-Hour Sunset Light Shafts passing through upper archway */}
      <div
        data-hero-sunbeam
        aria-hidden="true"
        className="absolute inset-0 opacity-0 mix-blend-screen"
        style={{
          background:
            'linear-gradient(125deg, rgba(255, 224, 178, 0.22) 8%, transparent 38%), linear-gradient(140deg, transparent 44%, rgba(255, 212, 162, 0.16) 62%, transparent 82%)',
        }}
      />

      {/* Opening Sacred Dawn Radiance expanding from chapel altar cross */}
      <div
        data-hero-dawn
        aria-hidden="true"
        className="absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 mix-blend-screen"
        style={{
          left: '66.42%',
          top: '58.25%',
          width: '145%',
          aspectRatio: '1 / 1',
          background:
            'radial-gradient(circle, rgba(255,248,224,0.68) 0%, rgba(255,212,138,0.34) 30%, rgba(235,148,170,0.12) 55%, transparent 74%)',
        }}
      />

      {/* Illuminated Chapel Sanctuary Altar Interior Glow (x=66.42%, y=58.25%) */}
      <div
        data-altar-glow
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 mix-blend-screen"
        style={{
          left: '66.42%',
          top: '58.25%',
          width: '32%',
          height: '22%',
          background:
            'radial-gradient(ellipse at center, rgba(255,244,200,0.65) 0%, rgba(255,196,98,0.28) 44%, transparent 76%)',
        }}
      />

      {/* Left & Right Hanging Archway Brass Lantern Candle Glows */}
      <div
        data-lantern-flame
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 mix-blend-screen"
        style={{
          left: '19.98%',
          top: '27.63%',
          width: '18%',
          aspectRatio: '1 / 1',
          background:
            'radial-gradient(circle, rgba(255,246,204,0.78) 0%, rgba(255,186,78,0.34) 36%, transparent 74%)',
        }}
      />
      <div
        data-lantern-flame
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 mix-blend-screen"
        style={{
          left: '85.33%',
          top: '26.85%',
          width: '18%',
          aspectRatio: '1 / 1',
          background:
            'radial-gradient(circle, rgba(255,246,204,0.78) 0%, rgba(255,186,78,0.34) 36%, transparent 74%)',
        }}
      />

      {/* Subtle Hanging Light Cones Gently Breathing Beneath Each Lantern */}
      <div
        aria-hidden="true"
        className="absolute -translate-x-1/2"
        style={{ left: '19.98%', top: '27.63%', width: '14%', height: '18%' }}
      >
        <div
          data-lantern-sway
          className="h-full w-full origin-top opacity-25 mix-blend-screen"
          style={{
            background: 'linear-gradient(to bottom, rgba(255,222,140,0.45), transparent 88%)',
            clipPath: 'polygon(35% 0%, 65% 0%, 100% 100%, 0% 100%)',
          }}
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute -translate-x-1/2"
        style={{ left: '85.33%', top: '26.85%', width: '14%', height: '18%' }}
      >
        <div
          data-lantern-sway
          className="h-full w-full origin-top opacity-25 mix-blend-screen"
          style={{
            background: 'linear-gradient(to bottom, rgba(255,222,140,0.45), transparent 88%)',
            clipPath: 'polygon(35% 0%, 65% 0%, 100% 100%, 0% 100%)',
          }}
        />
      </div>

      {/* Left & Right Stained Glass Sanctuary Windows Shimmer */}
      <div
        data-stained-glass
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 mix-blend-screen"
        style={{
          left: '16.5%',
          top: '61.5%',
          width: '12%',
          height: '14%',
          background:
            'radial-gradient(ellipse at center, rgba(255,212,130,0.48) 0%, rgba(188,82,142,0.22) 52%, transparent 78%)',
        }}
      />
      <div
        data-stained-glass
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 mix-blend-screen"
        style={{
          left: '88.3%',
          top: '59.8%',
          width: '12%',
          height: '14%',
          background:
            'radial-gradient(ellipse at center, rgba(255,212,130,0.48) 0%, rgba(188,82,142,0.22) 52%, transparent 78%)',
        }}
      />

      {/* Foreground Brass Floral Bowl Lamp Warmth */}
      <div
        data-lantern-flame
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50 mix-blend-screen"
        style={{
          left: '10.6%',
          top: '74.5%',
          width: '14%',
          aspectRatio: '1 / 1',
          background:
            'radial-gradient(circle, rgba(255,244,196,0.68) 0%, rgba(255,178,72,0.24) 44%, transparent 76%)',
        }}
      />

      {/* Celebratory Bougainvillea & White Lily Shower during Arrival */}
      <div aria-hidden="true" className="absolute inset-0 z-10 overflow-hidden">
        {SHOWER_PETALS.map((p) => (
          <span
            key={p.id}
            data-shower-petal
            data-dx={p.dx}
            data-dy={p.dy}
            data-rot={p.rot}
            data-delay={p.delay}
            className="invisible absolute opacity-0"
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
          >
            <svg viewBox="0 0 16 16" className="h-full w-full drop-shadow-[0_1px_3px_rgba(0,0,0,0.3)]">
              <path
                d={
                  p.kind === 'bougainvillea'
                    ? 'M8 1C11.8 2.8 14 6.6 12.2 10.8C10.8 13.8 5.2 13.8 3.8 10.8C2 6.6 4.2 2.8 8 1Z'
                    : 'M8 1.5C10.8 4 12.6 7.5 11.2 11.4C10.2 14 5.8 14 4.8 11.4C3.4 7.5 5.2 4 8 1.5Z'
                }
                fill={p.kind === 'bougainvillea' ? '#cf195e' : '#fff7e6'}
              />
            </svg>
          </span>
        ))}
      </div>

      {/* Continuous Living Ambient Petals & Golden Sunlit Cathedral Motes */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        {AMBIENT_ELEMENTS.map((item) => {
          if (item.kind === 'mote') {
            return (
              <span
                key={item.id}
                data-hero-mote
                data-dx={item.dx}
                data-dy={item.dy}
                data-rot={item.rot}
                data-duration={item.duration}
                data-delay={item.delay}
                className="absolute rounded-full bg-[#ffebb5] opacity-0"
                style={{
                  left: item.left,
                  top: item.top,
                  width: item.size,
                  height: item.size,
                  boxShadow: '0 0 8px 2px rgba(255, 220, 128, 0.78)',
                }}
              />
            );
          }

          return (
            <span
              key={item.id}
              data-hero-mote
              data-dx={item.dx}
              data-dy={item.dy}
              data-rot={item.rot}
              data-duration={item.duration}
              data-delay={item.delay}
              className="absolute opacity-0"
              style={{
                left: item.left,
                top: item.top,
                width: item.size,
                height: item.size,
              }}
            >
              <svg viewBox="0 0 16 16" className="h-full w-full drop-shadow-[0_1px_2px_rgba(0,0,0,0.28)]">
                <path
                  d="M8 1.5C11.2 3.4 13.2 6.8 11.5 11C10.2 13.8 5.8 13.8 4.5 11C2.8 6.8 4.8 3.4 8 1.5Z"
                  fill={item.kind === 'bougainvillea' ? '#c8185a' : '#fff8e8'}
                />
              </svg>
            </span>
          );
        })}
      </div>

      {/* Double Framer Motion Golden Sanctuary Blessing Ripples on Altar Tap */}
      {blessCount > 0 && (
        <>
          <motion.span
            key={`bless-a-${blessCount}`}
            aria-hidden="true"
            initial={{ scale: 0.35, opacity: 0.85 }}
            animate={{ scale: 2.8, opacity: 0 }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#ffe4a6]/75"
            style={{ left: '66.42%', top: '58.25%', width: '16%', aspectRatio: '1 / 1' }}
          />
          <motion.span
            key={`bless-b-${blessCount}`}
            aria-hidden="true"
            initial={{ scale: 0.35, opacity: 0.7 }}
            animate={{ scale: 3.4, opacity: 0 }}
            transition={{ duration: 1.4, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#eb9bb8]/55"
            style={{ left: '66.42%', top: '58.25%', width: '16%', aspectRatio: '1 / 1' }}
          />
        </>
      )}

      {/* Tactile Interactive Hit Zone over Chapel Sanctuary & Couple */}
      <button
        type="button"
        onClick={handleChapelTap}
        aria-label="Send wedding blessings toward the chapel sanctuary"
        className="pointer-events-auto absolute cursor-pointer touch-pan-y rounded-3xl border-0 bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5d88e]/70"
        style={{ left: '16%', right: '14%', top: '45%', bottom: '8%' }}
      />
    </div>
  );
};
