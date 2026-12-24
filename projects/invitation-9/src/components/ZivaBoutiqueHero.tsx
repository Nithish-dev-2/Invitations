import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import gsap from 'gsap';
import { IS_LITE } from '../utils/lite';

export interface ZivaBoutiqueHeroProps {
  /** Whether the invitation is revealed/opened (controls entrance animation) */
  isRevealed?: boolean;
  /** Configurable target date/time for the countdown */
  targetDate?: string | Date;
  /** Optional custom text */
  celebrateText?: string;
  comingSoonText?: string;
  /** Optional callback when countdown / CTA is clicked */
  onCtaClick?: () => void;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export const ZivaBoutiqueHero: React.FC<ZivaBoutiqueHeroProps> = ({
  isRevealed = true,
  targetDate = '2026-12-18T18:00:00',
  celebrateText = 'JOIN US TO CELEBRATE',
  comingSoonText = 'COMING SOON',
  onCtaClick,
}) => {
  const clothRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  // -------------------------------------------------------------
  // 1. CONFIGURABLE LIVE COUNTDOWN
  // -------------------------------------------------------------
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const targetTime = new Date(targetDate).getTime();
      const now = new Date().getTime();
      const difference = targetTime - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  // -------------------------------------------------------------
  // 2. GSAP SUBTLE FABRIC WIND ANIMATION
  // Keep movement gentle so the baked-in ZIVA logo remains 100% readable
  // -------------------------------------------------------------
  useEffect(() => {
    if (shouldReduceMotion || IS_LITE || !clothRef.current) return;

    const ctx = gsap.context(() => {
      // 7.2s smooth continuous sinusoidal loop anchored at building corner (24% 48%)
      const clothTimeline = gsap.timeline({
        repeat: -1,
        yoyo: true,
      });

      clothTimeline
        .to(clothRef.current, {
          duration: 3.5,
          rotate: 0.5,
          skewY: 0.4,
          skewX: -0.2,
          scaleY: 1.005,
          scaleX: 0.998,
          ease: 'sine.inOut',
          transformOrigin: '24% 48%',
        })
        .to(clothRef.current, {
          duration: 3.7,
          rotate: -0.35,
          skewY: -0.3,
          skewX: 0.15,
          scaleY: 0.996,
          scaleX: 1.004,
          ease: 'sine.inOut',
          transformOrigin: '24% 48%',
        });
    });

    return () => {
      ctx.revert();
    };
  }, [shouldReduceMotion]);

  // -------------------------------------------------------------
  // 3. LUXURY EDITORIAL ENTRANCE ANIMATION CHOREOGRAPHY
  // -------------------------------------------------------------
  // High-end luxury cubic-bezier easing curve
  const luxuryEase = [0.16, 1, 0.3, 1] as const;

  // Background slow cinematic settle
  const bgVariants: Variants = {
    hidden: { scale: shouldReduceMotion ? 1 : 1.05, opacity: 0.8 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 1.8, ease: 'easeOut' },
    },
  };

  // Top Tagline "JOIN US TO CELEBRATE"
  const taglineVariants: Variants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : -14,
      letterSpacing: '0.18em',
    },
    visible: {
      opacity: 1,
      y: 0,
      letterSpacing: '0.3em',
      transition: {
        duration: 1.0,
        ease: luxuryEase,
        delay: 0.15,
      },
    },
  };

  // Split-line mask typography for "Grand"
  const line1Variants: Variants = {
    hidden: {
      y: shouldReduceMotion ? 0 : '118%',
      rotate: shouldReduceMotion ? 0 : 2,
      opacity: 0,
    },
    visible: {
      y: '0%',
      rotate: 0,
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: luxuryEase,
        delay: 0.28,
      },
    },
  };

  // Split-line mask typography for "Opening"
  const line2Variants: Variants = {
    hidden: {
      y: shouldReduceMotion ? 0 : '118%',
      rotate: shouldReduceMotion ? 0 : -1.5,
      opacity: 0,
    },
    visible: {
      y: '0%',
      rotate: 0,
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: luxuryEase,
        delay: 0.42,
      },
    },
  };

  // Luxury gold hairline divider ornament
  const dividerVariants: Variants = {
    hidden: { scaleX: 0, opacity: 0 },
    visible: {
      scaleX: 1,
      opacity: 0.85,
      transition: {
        duration: 0.95,
        ease: luxuryEase,
        delay: 0.58,
      },
    },
  };

  // "COMING SOON"
  const comingSoonVariants: Variants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 12,
      letterSpacing: '0.25em',
    },
    visible: {
      opacity: 1,
      y: 0,
      letterSpacing: '0.42em',
      transition: {
        duration: 0.95,
        ease: luxuryEase,
        delay: 0.62,
      },
    },
  };

  // Countdown column variants factory (staggered entrance with blur dissolve)
  const getColVariants = (index: number): Variants => ({
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 24,
      scale: shouldReduceMotion ? 1 : 0.92,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.9,
        ease: luxuryEase,
        delay: 0.7 + index * 0.08,
      },
    },
  });

  // Vertical separator line
  const separatorVariants: Variants = {
    hidden: { scaleY: 0, opacity: 0 },
    visible: {
      scaleY: 1,
      opacity: 0.8,
      transition: {
        duration: 0.8,
        ease: luxuryEase,
        delay: 0.82,
      },
    },
  };

  const currentAnimState = isRevealed ? 'visible' : 'hidden';

  return (
    <section
      className="relative w-full min-h-[var(--app-h,100vh)] flex flex-col justify-between items-center bg-[#FDF3E4] select-none overflow-hidden m-0 p-0"
      aria-label="ZIVA Boutique Grand Opening Hero"
    >
      {/* ================= SHARED CANVAS (941x1672) BACKGROUND & CLOTH LAYERS ================= */}
      {/* Both use identical 941x1672 canvas, scaling, and positioning without stretching */}
      <motion.div
        variants={bgVariants}
        initial="hidden"
        animate={currentAnimState}
        className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
      >
        {/* Layer 1: Corrected Storefront with Gold ZIVA FINE JEWELLERY building signage */}
        <img decoding="async"
          src="/invitation-9/assets/ziva-storefront-bg.webp"
          alt="ZIVA Fine Jewellery flagship boutique storefront"
          className="absolute inset-0 w-full h-full object-cover object-top select-none pointer-events-none z-0"
          loading="eager"
        />

        {/* Layer 2: Transparent Emerald Satin Cloth with baked-in Gold ZIVA insignia */}
        <div
          ref={clothRef}
          className="absolute inset-0 w-full h-full pointer-events-none will-change-transform z-10"
          // ponytail: animated SVG ripple filter removed — it re-rendered the full-screen cloth every
          // frame forever (main lag source on Safari / built-in browsers). Transform-only sway stays.
          style={{ transformOrigin: '24% 48%' }}
        >
          <img decoding="async"
            src="/invitation-9/assets/emerald-cloth-ziva.webp"
            alt="Emerald satin unveiling cloth with gold ZIVA insignia"
            className="w-full h-full object-cover object-top select-none pointer-events-none"
            loading="eager"
          />
        </div>
      </motion.div>

      {/* ================= LAYER 3: STATIONARY HTML CONTENT OVERLAY ================= */}
      <div className="relative z-20 w-full min-h-[var(--app-h,100vh)] flex flex-col justify-between pointer-events-none px-4 xs:px-5 sm:px-6 pt-7 xs:pt-8 sm:pt-9 pb-8 xs:pb-9 sm:pb-10">
        {/* TOP SECTION: "JOIN US TO CELEBRATE" & 80-85% HEADLINE IN ROSEMARTIN FONT */}
        <div className="text-center flex flex-col items-center w-full">
          {/* Small, Centered "JOIN US TO CELEBRATE" with refined tracking expansion */}
          <motion.p
            variants={taglineVariants}
            initial="hidden"
            animate={currentAnimState}
            className="font-montserrat text-[10px] xs:text-[10.5px] sm:text-[11.5px] uppercase tracking-[0.3em] text-[#0A2E23] font-semibold"
          >
            {celebrateText}
          </motion.p>

          {/* Accessible <h1> containing Grand Opening rendered as split-line masked typography */}
          <h1
            className="font-rosemartin text-center text-[#082F24] leading-[0.88] tracking-tight mt-3 xs:mt-4 sm:mt-5 flex flex-col items-center select-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.06)] relative overflow-visible"
          >
            {/* Split Line 1: "Grand" with overflow-hidden mask reveal */}
            <div className="overflow-hidden py-1 px-2">
              <motion.span
                variants={line1Variants}
                initial="hidden"
                animate={currentAnimState}
                className="inline-block text-[54px] xs:text-[64px] sm:text-[74px] md:text-[80px] will-change-transform"
              >
                Grand
              </motion.span>
            </div>

            {/* Split Line 2: "Opening" with staggered mask reveal (generous bottom padding for descenders like 'g' and 'p') */}
            <div className="overflow-hidden pt-1 pb-4 xs:pb-5 sm:pb-6 px-3 -mt-1.5 sm:-mt-2.5 -mb-3 xs:-mb-4 sm:-mb-5">
              <motion.span
                variants={line2Variants}
                initial="hidden"
                animate={currentAnimState}
                className="inline-block text-[54px] xs:text-[64px] sm:text-[74px] md:text-[80px] leading-tight will-change-transform pb-1"
              >
                Opening
              </motion.span>
            </div>

            {/* Subtle Ethereal Gold Sheen Reflection across the headline */}
            <motion.div
              initial={{ x: '-120%', opacity: 0 }}
              animate={
                isRevealed
                  ? { x: '220%', opacity: [0, 0.4, 0] }
                  : { x: '-120%', opacity: 0 }
              }
              transition={{ duration: 1.5, delay: 0.85, ease: 'easeInOut' }}
              className="absolute inset-0 pointer-events-none bg-gradient-to-r from-transparent via-[#E2BF7D]/40 to-transparent mix-blend-overlay rotate-12"
            />
          </h1>

          {/* Delicate Gold Editorial Divider with Diamond Star Accent */}
          <motion.div
            variants={dividerVariants}
            initial="hidden"
            animate={currentAnimState}
            className="flex items-center justify-center gap-2 mt-2.5 xs:mt-3 w-32 xs:w-40 sm:w-48 pointer-events-none"
          >
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#C5A059]/60 to-[#C5A059]" />
            <span className="text-[#C5A059] text-[8px] xs:text-[9px] select-none leading-none">✦</span>
            <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#C5A059]/60 to-[#C5A059]" />
          </motion.div>
        </div>

        {/* BOTTOM SECTION: "COMING SOON" & LARGE HIGH-CONTRAST DISPLAY COUNTDOWN */}
        <div className="text-center flex flex-col items-center w-full">
          {/* "COMING SOON" */}
          <motion.p
            variants={comingSoonVariants}
            initial="hidden"
            animate={currentAnimState}
            className="font-cinzel text-[11px] xs:text-[12px] sm:text-[13px] uppercase tracking-[0.42em] text-[#A37B34] font-semibold mb-3 xs:mb-3.5 sm:mb-4"
          >
            {comingSoonText}
          </motion.p>

          {/* Live Countdown: Rosemartin Numerals with Fine Gold Separators & Staggered Reveal */}
          <motion.div
            className="w-full max-w-[320px] xs:max-w-[340px] sm:max-w-[380px] mx-auto px-1 xs:px-2 grid grid-cols-4 items-center relative cursor-pointer pointer-events-auto group"
            onClick={onCtaClick}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            role="timer"
            aria-live="polite"
            aria-label="Grand opening countdown"
          >
            {/* Column 1: DAYS */}
            <motion.div
              variants={getColVariants(0)}
              initial="hidden"
              animate={currentAnimState}
              className="flex flex-col items-center justify-center text-center w-full will-change-transform"
            >
              <span className="font-rosemartin text-[38px] xs:text-[42px] sm:text-[48px] md:text-[52px] text-[#082F24] leading-none tracking-tight">
                {String(timeLeft.days).padStart(2, '0')}
              </span>
              <span className="text-[8.5px] xs:text-[9.5px] sm:text-[10px] uppercase tracking-[0.24em] text-[#082F24] font-semibold mt-1 xs:mt-1.5">
                DAYS
              </span>
            </motion.div>

            {/* Fine Gold Separator 1 */}
            <motion.div
              variants={separatorVariants}
              initial="hidden"
              animate={currentAnimState}
              style={{ transformOrigin: 'center' }}
              className="absolute left-[25%] top-[6px] xs:top-[7px] sm:top-[8px] h-[28px] xs:h-[32px] sm:h-[36px] w-[1px] bg-[#C5A059] opacity-80 -translate-x-1/2 pointer-events-none"
            />

            {/* Column 2: HOURS */}
            <motion.div
              variants={getColVariants(1)}
              initial="hidden"
              animate={currentAnimState}
              className="flex flex-col items-center justify-center text-center w-full will-change-transform"
            >
              <span className="font-rosemartin text-[38px] xs:text-[42px] sm:text-[48px] md:text-[52px] text-[#082F24] leading-none tracking-tight">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span className="text-[8.5px] xs:text-[9.5px] sm:text-[10px] uppercase tracking-[0.24em] text-[#082F24] font-semibold mt-1 xs:mt-1.5">
                HOURS
              </span>
            </motion.div>

            {/* Fine Gold Separator 2 */}
            <motion.div
              variants={separatorVariants}
              initial="hidden"
              animate={currentAnimState}
              style={{ transformOrigin: 'center' }}
              className="absolute left-[50%] top-[6px] xs:top-[7px] sm:top-[8px] h-[28px] xs:h-[32px] sm:h-[36px] w-[1px] bg-[#C5A059] opacity-80 -translate-x-1/2 pointer-events-none"
            />

            {/* Column 3: MINUTES */}
            <motion.div
              variants={getColVariants(2)}
              initial="hidden"
              animate={currentAnimState}
              className="flex flex-col items-center justify-center text-center w-full will-change-transform"
            >
              <span className="font-rosemartin text-[38px] xs:text-[42px] sm:text-[48px] md:text-[52px] text-[#082F24] leading-none tracking-tight">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              <span className="text-[8.5px] xs:text-[9.5px] sm:text-[10px] uppercase tracking-[0.24em] text-[#082F24] font-semibold mt-1 xs:mt-1.5">
                MINUTES
              </span>
            </motion.div>

            {/* Fine Gold Separator 3 */}
            <motion.div
              variants={separatorVariants}
              initial="hidden"
              animate={currentAnimState}
              style={{ transformOrigin: 'center' }}
              className="absolute left-[75%] top-[6px] xs:top-[7px] sm:top-[8px] h-[28px] xs:h-[32px] sm:h-[36px] w-[1px] bg-[#C5A059] opacity-80 -translate-x-1/2 pointer-events-none"
            />

            {/* Column 4: SECONDS */}
            <motion.div
              variants={getColVariants(3)}
              initial="hidden"
              animate={currentAnimState}
              className="flex flex-col items-center justify-center text-center w-full will-change-transform"
            >
              <span className="font-rosemartin text-[38px] xs:text-[42px] sm:text-[48px] md:text-[52px] text-[#082F24] leading-none tracking-tight">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
              <span className="text-[8.5px] xs:text-[9.5px] sm:text-[10px] uppercase tracking-[0.24em] text-[#082F24] font-semibold mt-1 xs:mt-1.5">
                SECONDS
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ZivaBoutiqueHero;

