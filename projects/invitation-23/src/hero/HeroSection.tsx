import React, { useCallback, useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { HeroTypography } from './HeroTypography';
import { WaterShimmer } from './WaterShimmer';
import { WindParticles } from './WindParticles';

interface HeroSectionProps {
  /** Becomes true as soon as the opening screen dissolve hands off into the Hero. */
  isActive: boolean;
}

const PRELOAD_HERO_ASSETS = [
  '/invitation-23/assets/hero/bougainvillea-wedding-by-the-sunset-lake.png',
  '/invitation-23/assets/hero/flower-03.png',
  '/invitation-23/assets/hero/flower-06.png',
  '/invitation-23/assets/hero/petal-01.png',
  '/invitation-23/assets/hero/petal-02.png',
  '/invitation-23/assets/hero/petal-04.png',
  '/invitation-23/assets/hero/petal-05.png',
  '/invitation-23/assets/hero/petal-07.png',
  '/invitation-23/assets/hero/petal-08.png',
  '/invitation-23/assets/hero/petal-09.png',
  '/invitation-23/assets/hero/petal-10.png',
  '/invitation-23/assets/hero/petal-foreground.png',
] as const;

/**
 * Full-screen mobile-first wedding Hero section (100svh).
 * Uses the tall 841x1870 (9:20) hand-painted artwork so tall mobile screens show the full scene
 * (both pink doors, brass handles, welcoming arms, boat, couple, flowers & marble steps)
 * naturally at full height, while pairing it with continuous coastal wind & water shimmer.
 */
export const HeroSection: React.FC<HeroSectionProps> = ({ isActive }) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const reduced = Boolean(useReducedMotion());

  useEffect(() => {
    const imgs = PRELOAD_HERO_ASSETS.map((src) => {
      const img = new Image();
      img.src = src;
      return img;
    });
    return () => {
      void imgs;
    };
  }, []);

  const scrollToWelcome = useCallback(() => {
    document.getElementById('welcome')?.scrollIntoView({
      behavior: reduced ? 'auto' : 'smooth',
      block: 'start',
    });
  }, [reduced]);

  return (
    <section
      id="hero"
      aria-label="Wedding invitation hero for Adam and Eve"
      className="relative isolate grid min-h-[100svh] w-full place-items-center overflow-hidden bg-transparent"
    >
      <div
        ref={stageRef}
        className="relative h-[100svh] min-h-[100svh] w-full overflow-hidden [container-type:size] bg-[#f4b5ba]"
      >
        {/* Fixed 841:1870 artwork cover box; centered on tall phones, anchored at 20% on 9:16 desktop */}
        <div className="pointer-events-none absolute left-1/2 top-[20%] z-[1] h-[max(100cqh,222.3543cqw)] w-[max(100cqw,44.9733cqh)] -translate-x-1/2 -translate-y-[20%] [container-type:size] portrait-tall:top-1/2 portrait-tall:-translate-y-1/2">
          <motion.img
            src="/invitation-23/assets/hero/bougainvillea-wedding-by-the-sunset-lake.png"
            alt="Bride and groom walking hand in hand down sunlit stone steps beside pink doors, turquoise water, a lakeside boat, and blooming bougainvillea"
            draggable={false}
            decoding="async"
            initial={reduced ? false : { opacity: 0.72, scale: 1.055 }}
            animate={
              reduced || isActive
                ? { opacity: 1, scale: 1 }
                : { opacity: 0.72, scale: 1.055 }
            }
            transition={{ duration: reduced ? 0.01 : 2.35, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-0 block h-full w-full select-none object-fill will-change-transform"
            style={{ transformOrigin: '50% 42%' }}
          />

          {/* Slow sunlit pearl mist clearing gently as Hero typography rises */}
          {!reduced && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0.65 }}
              animate={isActive ? { opacity: 0 } : { opacity: 0.65 }}
              transition={{ duration: 2.1, ease: 'easeOut' }}
              className="pointer-events-none absolute inset-0 z-[2]"
              style={{
                background:
                  'radial-gradient(ellipse 92% 72% at 50% 34%, rgba(255, 240, 228, 0.82) 0%, rgba(250, 206, 214, 0.45) 54%, rgba(245, 185, 188, 0) 88%)',
              }}
            />
          )}

          <WaterShimmer stageRef={stageRef} isActive={isActive} reducedMotion={reduced} />

          {/* Live HTML/CSS typography locked to the sky coordinates of the artwork */}
          <HeroTypography isActive={isActive} reducedMotion={reduced} />
        </div>

        {/* Continuous multi-depth coastal wind spanning the entire 100svh viewport */}
        <WindParticles stageRef={stageRef} isActive={isActive} reducedMotion={reduced} />

        {/* Minimal pastel watercolor merge fade into the Lantern Welcome section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[11] h-[11%]"
          style={{
            background:
              'linear-gradient(to bottom, rgba(245, 185, 188, 0) 0%, rgba(245, 185, 188, 0.14) 24%, rgba(245, 185, 188, 0.46) 54%, rgba(245, 185, 188, 0.84) 82%, #f5b9bc 97%, #f5b9bc 100%)',
          }}
        />

        {/* Accessible scroll cue fading in gracefully after Hero typography settles */}
        <motion.button
          type="button"
          onClick={scrollToWelcome}
          aria-label="Scroll down to view wedding story and schedule"
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={reduced || isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: reduced ? 0.01 : 1.05, delay: 2.65, ease: 'easeOut' }}
          className="absolute bottom-[2.2%] left-1/2 z-[13] inline-flex h-7 w-7 -translate-x-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-1 text-[#9B103B] transition-opacity hover:opacity-80 focus:outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-1 focus-visible:outline-[#9B103B]"
        >
          <svg
            aria-hidden="true"
            className="h-auto w-3 [filter:drop-shadow(0_1px_6px_rgba(255,244,242,0.9))] animate-terrace-chevron motion-reduce:animate-none"
            viewBox="0 0 18 11"
            fill="none"
          >
            <path
              d="M2 2L9 9L16 2"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.button>
      </div>
    </section>
  );
};
