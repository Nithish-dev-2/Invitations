import React from 'react';
import { motion } from 'framer-motion';
import type { HeroSectionCopy } from '../../weddingDetails';

interface HeroTypographyProps {
  groomDisplayName: string;
  brideDisplayName: string;
  copy: HeroSectionCopy;
}

/**
 * Architectural sky typography composition inside the Bougainvillea stone arch:
 * - Upper sanctuary lockup centered at x=58.5%, top=10.6%:
 *   SVG stroke-drawn thin Christian Cross, "TOGETHER WITH / OUR FAMILIES",
 *   and "WE JOYFULLY INVITE YOU / TO THE CELEBRATION OF OUR".
 * - Centerpiece couple lockup centered at x=53.5%, top=28.2%:
 *   "Luke Fernando", Ornate "&", "Esther Philominal" rendered in Ethereal
 *   with traveling sunlit shimmer sweeps and tapered hairlines.
 */
export const HeroTypography: React.FC<HeroTypographyProps> = ({
  groomDisplayName,
  brideDisplayName,
  copy,
}) => {
  return (
    <div
      data-hero-copy
      className="pointer-events-none absolute inset-0 z-20 select-none"
    >
      {/* Upper Sacred Cross & Ceremonial Family Copy (x=58.5% clears left bougainvillea branch) */}
      <div
        className="absolute flex -translate-x-1/2 flex-col items-center text-center"
        style={{
          left: '58.5%',
          top: '10.6%',
          width: '48cqw',
        }}
      >
        {/* Sacred Thin Christian Cross (crisp stroke-drawn SVG with no background highlight) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 36 48"
          className="h-[6.8cqw] w-auto text-[#471622]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        >
          {/* Vertical pillar & subtle serifs */}
          <path data-hero-cross-v d="M18 4 V44" />
          <path data-hero-cross-v d="M15.8 4 H20.2 M15.8 44 H20.2" strokeWidth="1.4" />
          {/* Horizontal beam & subtle serifs */}
          <path data-hero-cross-h d="M8 16 H28" />
          <path data-hero-cross-h d="M8 13.8 V18.2 M28 13.8 V18.2" strokeWidth="1.4" />
        </svg>

        {/* Eyebrow 1: TOGETHER WITH / OUR FAMILIES */}
        <p className="mt-[1.3cqw] font-['Cinzel',Georgia,serif] text-[2.65cqw] font-semibold uppercase leading-[1.7] tracking-[0.18em] text-[#3d1420] [text-shadow:0_1px_0_rgba(255,248,236,0.65)]">
          {copy.familyIntroLines.map((line) => (
            <span key={line} data-hero-families-line className="block whitespace-nowrap">
              {line}
            </span>
          ))}
        </p>

        {/* Eyebrow 2: WE JOYFULLY INVITE YOU / TO THE CELEBRATION OF OUR */}
        <p className="mt-[1.8cqw] font-['Cinzel',Georgia,serif] text-[2.25cqw] font-semibold uppercase leading-[1.65] tracking-[0.13em] text-[#4b1a27] [text-shadow:0_1px_0_rgba(255,248,236,0.65)]">
          {copy.invitationLines.map((line) => (
            <span key={line} data-hero-invite-line className="block whitespace-nowrap">
              {line}
            </span>
          ))}
        </p>
      </div>

      {/* Main Couple Display Names in Ethereal (x=53.5% spans open sky below both lanterns) */}
      <h1
        aria-label={`${groomDisplayName} and ${brideDisplayName}`}
        className="absolute flex -translate-x-1/2 flex-col items-center text-center"
        style={{
          left: '53.5%',
          top: '28.3%',
          width: '78cqw',
        }}
      >
        {/* Groom Display Name with Sweeping Sunlit Aperture Reveal & Sheen */}
        <span data-hero-name-reveal="groom" className="relative inline-block overflow-hidden px-[1.6cqw] py-[0.5cqw]">
          <motion.span
            whileHover={{ scale: 1.018 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="hero-couple-name relative block whitespace-nowrap text-[8.5cqw] leading-[1.06] tracking-[-0.01em]"
          >
            {groomDisplayName}
          </motion.span>
          <span
            data-hero-name-sheen="groom"
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-[30%] opacity-0 mix-blend-screen"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255, 248, 220, 0.72) 50%, transparent 100%)',
            }}
          />
        </span>

        {/* Ornate Italic Serif Ampersand */}
        <span aria-hidden="true" className="my-[0.5cqw] flex justify-center">
          <span
            data-hero-amp
            className="font-['Cormorant_Garamond',Georgia,serif] text-[4.15cqw] font-semibold italic leading-none text-[#5d1a2c] [text-shadow:0_1px_0_rgba(255,245,232,0.65)]"
          >
            &amp;
          </span>
        </span>

        {/* Bride Display Name with Mirrored Sweeping Reveal & Sheen */}
        <span data-hero-name-reveal="bride" className="relative inline-block overflow-hidden px-[1.6cqw] py-[0.5cqw]">
          <motion.span
            whileHover={{ scale: 1.018 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="hero-couple-name relative block whitespace-nowrap text-[8.5cqw] leading-[1.06] tracking-[-0.01em]"
          >
            {brideDisplayName}
          </motion.span>
          <span
            data-hero-name-sheen="bride"
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-[30%] opacity-0 mix-blend-screen"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255, 248, 220, 0.72) 50%, transparent 100%)',
            }}
          />
        </span>
      </h1>
    </div>
  );
};
