import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface ThankYouContentProps {
  heading: string;
  stanzaOne: string[];
  stanzaTwo: string[];
  signOffPrefix: string;
  groomName: string;
  brideName: string;
  closingLines: [string, string];
  onCelebrate?: () => void;
}

const LotusDivider: React.FC<{ color: string; lineColor: string; className?: string }> = ({
  color,
  lineColor,
  className = '',
}) => (
  <div className={`flex items-center justify-center gap-[2.2cqw] ${className}`}>
    <span
      className="h-[1.3px] w-[11cqw]"
      style={{
        background: `linear-gradient(to left, ${lineColor} 0%, transparent 100%)`,
      }}
    />
    <svg aria-hidden="true" viewBox="0 0 44 28" className="h-[3.4cqw] w-auto" fill={color}>
      <path d="M22 2 C24.6 8, 25 14, 22 18.5 C19 14, 19.4 8, 22 2 Z" />
      <path d="M18.5 19 C14 15.5, 11.8 10.5, 13.4 6.5 C16.6 9.2, 18.2 13.8, 18.5 19 Z" />
      <path d="M25.5 19 C30 15.5, 32.2 10.5, 30.6 6.5 C27.4 9.2, 25.8 13.8, 25.5 19 Z" />
      <path d="M15.8 20.5 C10.6 19.5, 7 15.8, 7.6 12 C11.4 13.6, 14 16.8, 15.8 20.5 Z" opacity="0.9" />
      <path d="M28.2 20.5 C33.4 19.5, 37 15.8, 36.4 12 C32.6 13.6, 30 16.8, 28.2 20.5 Z" opacity="0.9" />
      <circle cx="22" cy="23.5" r="2" />
    </svg>
    <span
      className="h-[1.3px] w-[11cqw]"
      style={{
        background: `linear-gradient(to right, ${lineColor} 0%, transparent 100%)`,
      }}
    />
  </div>
);

/**
 * Typography, ornamental dividers, KM car monogram, and interactive car blessing
 * overlaid cleanly onto Moonlit Wedding Car by the Village Lake:
 * - Upper parchment dome (5.5%..38.5%): Crimson lotus, "Thank You" (clean, no underline),
 *   gold diamond rule, 4-line gratitude message, symmetric endless-knot divider, "With love, Karthik & Meera"
 * - Car floral wreath (67.64%, 68.90%): Interlocked crimson "KM" monogram
 * - Lower dark asphalt (86.8%..97.4%): Gold lotus divider, 2-line closing text clear of audio toggle, gold diamond rule
 */
export const ThankYouContent: React.FC<ThankYouContentProps> = ({
  heading,
  stanzaOne,
  stanzaTwo,
  signOffPrefix,
  groomName,
  brideName,
  closingLines,
  onCelebrate,
}) => {
  const [pulseCount, setPulseCount] = useState(0);

  const handleCarCelebrate = () => {
    setPulseCount((prev) => prev + 1);
    onCelebrate?.();
  };

  return (
    <div className="pointer-events-none absolute inset-0 z-20 select-none">
      {/* Upper Parchment Gratitude Copy — airy vertical spacing cleanly inside warm cream cloud (y = 5.5% .. 38.5%) */}
      <header
        className="absolute inset-x-0 flex flex-col items-center px-[7cqw] text-center"
        style={{ top: '5.5%' }}
      >
        {/* Top Crimson Lotus Divider */}
        <LotusDivider color="#781610" lineColor="#781610" />

        {/* "Thank You" Title — Yeseva One matching Hero couple names, without underline */}
        <h2 className="couple-name-yeseva relative mt-[max(2.2cqw,1.4cqh)] inline-block whitespace-nowrap text-[10.4cqw] leading-[1.08] tracking-[-0.015em] text-[#781610] [text-shadow:0_1px_0_rgba(255,244,218,0.65)]">
          <span data-ty-heading className="relative inline-block overflow-hidden">
            <span>{heading}</span>
            <span
              data-ty-heading-sheen
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-[34%] -skew-x-12 opacity-0 mix-blend-screen"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(255, 248, 214, 0.72) 50%, transparent 100%)',
              }}
            />
          </span>
        </h2>

        {/* Small Gold Diamond Rule */}
        <div aria-hidden="true" className="mt-[max(1.8cqw,1.1cqh)] flex items-center justify-center gap-[1.2cqw]">
          <span className="h-[1px] w-[7.5cqw] bg-gradient-to-l from-[#a67c32] to-transparent" />
          <span className="h-[1.05cqw] w-[1.05cqw] rotate-45 bg-[#a67c32]" />
          <span className="h-[1px] w-[7.5cqw] bg-gradient-to-r from-[#a67c32] to-transparent" />
        </div>

        {/* 4-Line Gratitude Message */}
        <p className="mt-[max(2.4cqw,1.5cqh)] font-['Playfair_Display',Georgia,serif] text-[3.5cqw] font-semibold leading-[1.48] tracking-[0.005em] text-[#28251d]">
          {stanzaOne.map((line) => (
            <span key={line} data-ty-line className="block">
              {line}
            </span>
          ))}
          {stanzaTwo.map((line) => (
            <span key={line} data-ty-line className="block">
              {line}
            </span>
          ))}
        </p>

        {/* Symmetrical Endless-Knot Gold Kolam Divider */}
        <div
          aria-hidden="true"
          className="relative mt-[max(2.6cqw,1.6cqh)] flex w-[46cqw] items-center justify-center gap-[1.8cqw]"
        >
          <span className="h-[1.2px] flex-1 bg-gradient-to-l from-[#aa8038] to-transparent" />
          <svg viewBox="0 0 36 28" className="relative z-10 h-[3.6cqw] w-auto shrink-0" fill="none">
            {/* Symmetrical 4-loop diagonal endless-knot lattice */}
            <path
              d="M18 3 L29 14 L18 25 L7 14 Z"
              stroke="#9e742d"
              strokeWidth="1.35"
              strokeLinejoin="round"
            />
            <path
              d="M12.5 8.5 L23.5 19.5 M23.5 8.5 L12.5 19.5"
              stroke="#9e742d"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
            <circle cx="18" cy="3" r="1.4" fill="#9e742d" />
            <circle cx="18" cy="25" r="1.4" fill="#9e742d" />
            <circle cx="7" cy="14" r="1.4" fill="#9e742d" />
            <circle cx="29" cy="14" r="1.4" fill="#9e742d" />
          </svg>
          <span className="h-[1.2px] flex-1 bg-gradient-to-r from-[#aa8038] to-transparent" />

          {/* GSAP Bloom & Wing Sweep Hooks */}
          <div
            data-ty-knot-aura
            className="pointer-events-none absolute left-1/2 top-1/2 h-[7cqw] w-[14cqw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 mix-blend-screen"
            style={{
              background:
                'radial-gradient(circle, rgba(255,246,204,0.85) 0%, rgba(235,176,66,0.34) 48%, transparent 76%)',
            }}
          />
          <div
            data-ty-knot-wings
            className="pointer-events-none absolute top-1/2 left-0 h-[0.45cqw] w-full -translate-y-1/2 origin-center rounded-full opacity-0 mix-blend-screen"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255,222,126,0.82) 32%, rgba(255,250,218,0.95) 50%, rgba(255,222,126,0.82) 68%, transparent 100%)',
            }}
          />
        </div>

        {/* Sign-Off: "With love, Karthik & Meera" safely inside parchment */}
        <p
          data-ty-signoff
          className="mt-[max(2.4cqw,1.5cqh)] whitespace-nowrap font-['Playfair_Display',Georgia,serif] text-[4.0cqw] font-bold italic leading-[1.15] tracking-[0.005em] text-[#8a1810]"
          style={{
            textShadow: '0 1px 0 rgba(255, 240, 212, 0.55)',
          }}
        >
          <span>{signOffPrefix} </span>
          <span className="couple-name-yeseva text-[4.15cqw]">
            {groomName} &amp; {brideName}
          </span>
        </p>
      </header>

      {/* Painted "KM" Monogram inside the Car Trunk Floral Wreath (cx=67.64%, cy=68.90%) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
        style={{ left: '67.64%', top: '68.90%' }}
      >
        <span className="inline-flex items-baseline font-['Playfair_Display',Georgia,serif] text-[5.7cqw] font-bold italic leading-none tracking-[-0.06em] text-[#6b140d]/92 [text-shadow:0_1px_0_rgba(255,232,190,0.45)]">
          <span>{groomName.charAt(0)}</span>
          <span className="translate-y-[0.14em]">{brideName.charAt(0)}</span>
        </span>
      </div>

      {/* Framer Motion Celebratory Blessing Ripple centered over the KM Garland Crest */}
      {pulseCount > 0 && (
        <motion.span
          key={pulseCount}
          aria-hidden="true"
          initial={{ scale: 0.45, opacity: 0.8 }}
          animate={{ scale: 2.35, opacity: 0 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#fce2b0]/70"
          style={{ left: '67.64%', top: '68.90%', width: '16%', aspectRatio: '1 / 1' }}
        />
      )}

      {/* Interactive Tactile Zone on the Garlanded Ambassador Car to trigger festive lights & petals */}
      {onCelebrate && (
        <button
          type="button"
          onClick={handleCarCelebrate}
          aria-label="Send wedding blessings to Karthik and Meera and replay festive car lights"
          className="pointer-events-auto absolute cursor-pointer touch-pan-y rounded-3xl border-0 bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f9dda4]/70"
          style={{ left: '34%', right: '8%', top: '57%', bottom: '20%' }}
        />
      )}

      {/* Lower Wet-Road Footer Section — padded cleanly away from bottom-right audio disc */}
      <footer
        className="absolute inset-x-0 flex flex-col items-center px-[13cqw] text-center"
        style={{ bottom: '2.8%' }}
      >
        <LotusDivider color="#e8c788" lineColor="rgba(232, 199, 136, 0.8)" />

        <p
          data-ty-closing
          className="mt-[1.7cqw] font-['Playfair_Display',Georgia,serif] text-[3.4cqw] font-medium italic leading-[1.34] tracking-[0.005em] text-[#f7e8c4]"
          style={{
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.78)',
          }}
        >
          <span className="block">{closingLines[0]}</span>
          <span className="block">{closingLines[1]}</span>
        </p>

        {/* Bottom Gold Diamond Rule + Sparkle Glint */}
        <div
          aria-hidden="true"
          className="relative mt-[1.9cqw] flex w-[56cqw] items-center justify-center gap-[1.6cqw]"
        >
          <span className="h-[1px] flex-1 bg-gradient-to-l from-[#d4ac62]/85 to-transparent" />
          <span className="h-[1.5cqw] w-[1.5cqw] rotate-45 bg-[#e6c178]" />
          <span className="h-[1px] flex-1 bg-gradient-to-r from-[#d4ac62]/85 to-transparent" />
          <div
            data-ty-footer-glint
            className="pointer-events-none absolute inset-0 origin-center rounded-full opacity-0 mix-blend-screen"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255,216,118,0.82) 36%, rgba(255,250,214,0.98) 50%, rgba(255,216,118,0.82) 64%, transparent 100%)',
            }}
          />
        </div>
      </footer>
    </div>
  );
};
