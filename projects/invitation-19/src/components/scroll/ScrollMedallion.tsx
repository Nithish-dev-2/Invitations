/**
 * ScrollMedallion.tsx
 * Central circular HM royal seal using the approved HM monogram asset
 * (/invitation-19/assets/hk/hm-monogram.webp) mounted inside a deeply embossed metallic
 * gold pearl-beaded bezel ring.
 */
import { forwardRef, useId } from 'react';
import { GoldMaskedLogo } from '../ui';

interface ScrollMedallionProps {
  className?: string;
}

const BEAD_COUNT = 24;
const BEADS = Array.from({ length: BEAD_COUNT }, (_, i) => {
  const angle = (i / BEAD_COUNT) * Math.PI * 2;
  return {
    cx: 50 + 44.2 * Math.cos(angle),
    cy: 50 + 44.2 * Math.sin(angle),
  };
});

export const ScrollMedallion = forwardRef<HTMLDivElement, ScrollMedallionProps>(
  ({ className = '' }, ref) => {
    const uid = useId().replace(/:/g, '');

    return (
      <div
        ref={ref}
        className={`medallion-idle relative flex items-center justify-center rounded-full select-none ${className}`}
        style={{
          width: 'clamp(62px, 16vw, 72px)',
          height: 'clamp(62px, 16vw, 72px)',
          filter: 'drop-shadow(0 5px 10px rgba(34, 8, 8, 0.55))',
        }}
      >
        {/* Outer Antique Gold Beaded Bezel & Filigree Rim */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id={`${uid}-rim`} x1="15%" y1="10%" x2="85%" y2="90%">
              <stop offset="0%" stopColor="#FFF0CE" />
              <stop offset="30%" stopColor="#F5D18A" />
              <stop offset="65%" stopColor="#D4A044" />
              <stop offset="100%" stopColor="#7C4B10" />
            </linearGradient>

            <radialGradient id={`${uid}-bead`} cx="34%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#FFFBE2" />
              <stop offset="45%" stopColor="#E9BD64" />
              <stop offset="85%" stopColor="#9A6018" />
              <stop offset="100%" stopColor="#542F07" />
            </radialGradient>

            <radialGradient id={`${uid}-maroonBg`} cx="45%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#780D16" />
              <stop offset="60%" stopColor="#50070C" />
              <stop offset="100%" stopColor="#350508" />
            </radialGradient>
          </defs>

          {/* Outer scalloped metallic rim */}
          <circle cx="50" cy="50" r="48.5" fill={`url(#${uid}-rim)`} />
          {/* Inner recessed groove around bezel */}
          <circle cx="50" cy="50" r="41" fill="#4A2708" />
          {/* Engraved gold inner ring */}
          <circle cx="50" cy="50" r="39.5" fill={`url(#${uid}-rim)`} />
          {/* Deep royal maroon backing for emblem */}
          <circle cx="50" cy="50" r="36.5" fill={`url(#${uid}-maroonBg)`} />

          {/* 24 individually shaded 3-D gold pearl beads */}
          {BEADS.map((b, idx) => (
            <circle
              key={idx}
              cx={b.cx}
              cy={b.cy}
              r="3.2"
              fill={`url(#${uid}-bead)`}
            />
          ))}
        </svg>

        {/* Light Champagne-Gold Embossed HM Monogram Emblem */}
        <div className="relative z-10 flex h-[74%] w-[74%] items-center justify-center overflow-hidden rounded-full bg-[#45060b] p-[2px] shadow-[inset_0_2px_6px_rgba(0,0,0,0.65)]">
          <GoldMaskedLogo
            alt="Harikumar and Dr. Muvileswari gold HM monogram"
            className="h-full w-full scale-[1.06]"
          />
          {/* Subtle glass-gold specular highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full"
            style={{
              background:
                'radial-gradient(circle at 30% 22%, rgba(255,244,205,0.22) 0%, transparent 52%)',
            }}
          />
        </div>
      </div>
    );
  }
);
ScrollMedallion.displayName = 'ScrollMedallion';
