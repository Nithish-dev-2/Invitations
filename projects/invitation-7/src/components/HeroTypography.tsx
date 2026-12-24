import React from 'react';
import { motion, MotionValue, useReducedMotion } from 'framer-motion';
import { HeroContentConfig } from '../types/hero';

export interface HeroTypographyProps {
  content: HeroContentConfig;
  yMotion: MotionValue<any>;
  scaleMotion?: MotionValue<number>;
  zIndex?: number;
  startReveal?: boolean;
}

export const HeroTypography: React.FC<HeroTypographyProps> = ({
  content,
  yMotion,
  scaleMotion,
  zIndex = 30,
  startReveal = true,
}) => {
  const shouldReduceMotion = useReducedMotion();

  const groom = content.groom || 'Daniel';
  const conjunction = content.conjunction || 'weds';
  const bride = content.bride || 'Grace';

  const groomLetters = groom.split('');
  const brideLetters = bride.split('');

  return (
    <div
      className="absolute inset-0 w-full h-full pointer-events-none select-none flex flex-col items-center justify-center px-4"
      style={{ zIndex }}
      aria-label={`${groom} ${conjunction} ${bride}`}
    >
      {/* Animated Motion Wrapper (moves smoothly from center to top on scroll) */}
      <motion.div
        className="w-full max-w-[390px] mx-auto text-center flex flex-col items-center"
        style={{
          y: yMotion,
          scale: scaleMotion,
          willChange: 'transform',
        }}
      >
        <h1
          id="hero-heading"
          tabIndex={-1}
          className="w-full flex flex-col items-center leading-tight focus:outline-none"
        >
          {/* ========================================================= */}
          {/* 1. GROOM NAME: Letter-by-Letter Calligraphic Reveal        */}
          {/* ========================================================= */}
          <span
            className="inline-flex items-baseline justify-center flex-nowrap whitespace-nowrap text-[3.9rem] sm:text-[4.75rem] md:text-[5.25rem] text-[#fdfbf7] [text-shadow:0_4px_16px_rgba(5,20,45,0.85)] tracking-[0.02em] font-normal leading-none"
            style={{ fontFamily: "'Gabrielle', cursive, Georgia, serif" }}
            aria-label={groom}
          >
            {groomLetters.map((char, index) => (
              <motion.span
                key={`groom-${index}-${char}`}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 24, scale: 0.8, rotate: -4 }
                }
                animate={
                  startReveal
                    ? { opacity: 1, y: 0, scale: 1, rotate: 0 }
                    : shouldReduceMotion
                    ? { opacity: 1, y: 0, scale: 1, rotate: 0 }
                    : { opacity: 0, y: 24, scale: 0.8, rotate: -4 }
                }
                transition={{
                  duration: 1.30,
                  delay: startReveal ? 0.20 + index * 0.16 : 0,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block"
                style={{
                  display: 'inline-block',
                  willChange: 'transform, opacity',
                }}
                aria-hidden="true"
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </span>

          {/* ========================================================= */}
          {/* 2. CONJUNCTION 'weds' WITH FINE FLANKING EXPANDING RULES */}
          {/* ========================================================= */}
          <span
            className="flex items-center justify-center gap-4 my-0.5 sm:my-1 w-full max-w-[170px]"
            aria-label={conjunction}
          >
            {/* Left fine rule expanding from right to left */}
            <motion.span
              className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-[#fdfbf7]/75 to-[#fdfbf7]"
              aria-hidden="true"
              style={{ transformOrigin: 'right center' }}
              initial={shouldReduceMotion ? false : { scaleX: 0, opacity: 0 }}
              animate={
                startReveal
                  ? { scaleX: 1, opacity: 1 }
                  : shouldReduceMotion
                  ? { scaleX: 1, opacity: 1 }
                  : { scaleX: 0, opacity: 0 }
              }
              transition={{
                duration: 1.05,
                delay: startReveal ? 1.18 : 0,
                ease: [0.16, 1, 0.3, 1],
              }}
            />

            {/* Conjunction text with expanding tracking & scale */}
            <motion.span
              className="font-['Montserrat',sans-serif] text-[11px] sm:text-[12px] text-[#fdfbf7]/90 uppercase font-light [text-shadow:0_2px_6px_rgba(5,20,45,0.7)]"
              aria-hidden="true"
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, scale: 0.85, letterSpacing: '0.32em' }
              }
              animate={
                startReveal
                  ? { opacity: 1, scale: 1, letterSpacing: '0.32em' }
                  : shouldReduceMotion
                  ? { opacity: 1, scale: 1, letterSpacing: '0.32em' }
                  : { opacity: 0, scale: 0.85, letterSpacing: '0.32em' }
              }
              transition={{
                duration: 1.05,
                delay: startReveal ? 1.22 : 0,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {conjunction}
            </motion.span>

            {/* Right fine rule expanding from left to right */}
            <motion.span
              className="flex-1 h-[1px] bg-gradient-to-l from-transparent via-[#fdfbf7]/75 to-[#fdfbf7]"
              aria-hidden="true"
              style={{ transformOrigin: 'left center' }}
              initial={shouldReduceMotion ? false : { scaleX: 0, opacity: 0 }}
              animate={
                startReveal
                  ? { scaleX: 1, opacity: 1 }
                  : shouldReduceMotion
                  ? { scaleX: 1, opacity: 1 }
                  : { scaleX: 0, opacity: 0 }
              }
              transition={{
                duration: 1.05,
                delay: startReveal ? 1.18 : 0,
                ease: [0.16, 1, 0.3, 1],
              }}
            />
          </span>

          {/* ========================================================= */}
          {/* 3. BRIDE NAME: Letter-by-Letter Calligraphic Reveal        */}
          {/* ========================================================= */}
          <span
            className="inline-flex items-baseline justify-center flex-nowrap whitespace-nowrap text-[3.9rem] sm:text-[4.75rem] md:text-[5.25rem] text-[#fdfbf7] [text-shadow:0_4px_16px_rgba(5,20,45,0.85)] tracking-[0.02em] font-normal leading-none"
            style={{ fontFamily: "'Gabrielle', cursive, Georgia, serif" }}
            aria-label={bride}
          >
            {brideLetters.map((char, index) => (
              <motion.span
                key={`bride-${index}-${char}`}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 24, scale: 0.8, rotate: 4 }
                }
                animate={
                  startReveal
                    ? { opacity: 1, y: 0, scale: 1, rotate: 0 }
                    : shouldReduceMotion
                    ? { opacity: 1, y: 0, scale: 1, rotate: 0 }
                    : { opacity: 0, y: 24, scale: 0.8, rotate: 4 }
                }
                transition={{
                  duration: 1.30,
                  delay: startReveal ? 1.50 + index * 0.16 : 0,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block"
                style={{
                  display: 'inline-block',
                  willChange: 'transform, opacity',
                }}
                aria-hidden="true"
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </span>
        </h1>
      </motion.div>
    </div>
  );
};

export default HeroTypography;
