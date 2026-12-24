import React from 'react';
import { motion } from 'framer-motion';

interface HeroTypographyProps {
  /** Triggers gentle one-time editorial reveal once the hero is visible. */
  isActive: boolean;
  /** Respects prefers-reduced-motion. */
  reducedMotion: boolean;
}

const CRIMSON = '#9B103B';

/**
 * Hero sky typography block matching hero-reference.webp proportions:
 * - "The Wedding of" (Cormorant Garamond Medium, ~14.5%)
 * - "Adam & Eve" (Corinthia Regular, ~18–26%)
 * - "Join us as we exchange our vows." (Cormorant Garamond Medium)
 *
 * Uses an editorial vertical curtain-ascent reveal
 * (distinct from the Opening Screen's horizontal calligraphy brush sweep).
 */
export const HeroTypography: React.FC<HeroTypographyProps> = ({
  isActive,
  reducedMotion,
}) => {
  const easeCurved = [0.16, 1, 0.3, 1] as const;
  const easeSmooth = [0.22, 1, 0.36, 1] as const;

  return (
    <header
      className="pointer-events-none absolute left-1/2 top-[17.5%] z-[10] flex w-[92%] -translate-x-1/2 flex-col items-center text-center select-none"
      style={{ color: CRIMSON }}
    >
      {/* Overhead descent from the upper bougainvillea canopy */}
      <motion.p
        initial={reducedMotion ? false : { opacity: 0, y: -16, letterSpacing: '0.1em' }}
        animate={
          reducedMotion || isActive
            ? { opacity: 1, y: 0, letterSpacing: '0.025em' }
            : { opacity: 0, y: -16, letterSpacing: '0.1em' }
        }
        transition={{ duration: reducedMotion ? 0.01 : 1.25, delay: 0.32, ease: easeSmooth }}
        className="m-0 font-['Cormorant_Garamond',Georgia,serif] text-[5.35cqw] font-medium leading-[1.15] whitespace-nowrap [text-shadow:0_1px_14px_rgba(255,232,236,0.52)]"
      >
        The Wedding of
      </motion.p>

      {/* Masked bottom-up curtain rise for Corinthia couple script */}
      <div className="mt-[0.8cqw] -my-[3.5cqw] overflow-hidden px-[5cqw] pt-[3.5cqw] pb-[4.2cqw]">
        <motion.h1
          initial={reducedMotion ? false : { opacity: 0, y: '112%', scale: 0.95 }}
          animate={
            reducedMotion || isActive
              ? { opacity: 1, y: '0%', scale: 1 }
              : { opacity: 0, y: '112%', scale: 0.95 }
          }
          transition={{ duration: reducedMotion ? 0.01 : 1.65, delay: 0.92, ease: easeCurved }}
          className="m-0 font-corinthia text-[21.0cqw] font-normal leading-[0.9] tracking-[0.004em] whitespace-nowrap [text-shadow:0_1px_16px_rgba(255,232,236,0.58)] will-change-[transform,opacity]"
        >
          Adam &amp; Eve
        </motion.h1>
      </div>

      {/* Upward poetic settle for ceremony subtitle */}
      <motion.p
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        animate={
          reducedMotion || isActive
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 18 }
        }
        transition={{ duration: reducedMotion ? 0.01 : 1.3, delay: 1.92, ease: easeSmooth }}
        className="m-0 mt-[2.2cqw] font-['Cormorant_Garamond',Georgia,serif] text-[5.15cqw] font-medium leading-[1.2] tracking-[0.015em] whitespace-nowrap [text-shadow:0_1px_14px_rgba(255,232,236,0.56)] will-change-[transform,opacity]"
      >
        Join us as we exchange our vows.
      </motion.p>
    </header>
  );
};
