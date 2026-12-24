import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import confetti from 'canvas-confetti';
import { IS_LITE } from '../utils/lite';

interface ZivaRibbonSplashProps {
  isOpen: boolean;
  onOpen: () => void;
  onOpeningStart?: () => void;
}

interface StageDimensions {
  width: number;
  height: number;
  left: number;
  top: number;
}

// Native dimensions of the supplied layered images
const NATIVE_WIDTH = 941;
const NATIVE_HEIGHT = 1672;
const NATIVE_ASPECT = NATIVE_WIDTH / NATIVE_HEIGHT; // ~0.5628

// Exact pixel coordinates of the ribbon intersection knot
// 554px / 941px = 58.87%, 620px / 1672px = 37.08%
const KNOT_X_PCT = 58.87;
const KNOT_Y_PCT = 37.08;

export const ZivaRibbonSplash: React.FC<ZivaRibbonSplashProps> = ({ isOpen, onOpen, onOpeningStart }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const bowInnerRef = useRef<HTMLDivElement | null>(null);
  const storeOverlayRef = useRef<HTMLDivElement | null>(null);
  const vertRibbonTopRef = useRef<HTMLDivElement | null>(null);
  const vertRibbonBottomRef = useRef<HTMLDivElement | null>(null);
  const horizRibbonLeftRef = useRef<HTMLDivElement | null>(null);
  const horizRibbonRightRef = useRef<HTMLDivElement | null>(null);
  const idleTimelineRef = useRef<gsap.core.Timeline | null>(null);

  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // --------------------------------------------------------------------------
  // 1. DYNAMIC COVER CALCULATION (ZERO BLACK GAPS, IDENTICAL SCALING FOR BOTH LAYERS)
  // --------------------------------------------------------------------------
  const [stage, setStage] = useState<StageDimensions>({
    width: NATIVE_WIDTH,
    height: NATIVE_HEIGHT,
    left: 0,
    top: 0,
  });

  const updateStage = useCallback(() => {
    if (typeof window === 'undefined') return;

    const viewportW = window.innerWidth;
    const viewportH = window.innerHeight;
    const viewportAspect = viewportW / viewportH;

    let width: number;
    let height: number;
    let left: number;
    let top: number;

    if (viewportAspect > NATIVE_ASPECT) {
      // Screen is wider than 941:1672 (e.g. tablet / desktop)
      width = viewportW;
      height = viewportW / NATIVE_ASPECT;
      left = 0;
      // Align with a gentle upward bias on widescreen so the ribbon & logo remain prominently framed
      const maxVerticalOverflow = viewportH - height;
      top = Math.max(maxVerticalOverflow, Math.min(0, maxVerticalOverflow * 0.28));
    } else {
      // Screen is narrower/taller than 941:1672 (e.g. modern mobile devices)
      height = viewportH;
      width = viewportH * NATIVE_ASPECT;
      left = (viewportW - width) / 2;
      top = 0;
    }

    setStage({ width, height, left, top });
  }, []);

  useEffect(() => {
    updateStage();
    window.addEventListener('resize', updateStage, { passive: true });
    window.addEventListener('orientationchange', updateStage, { passive: true });
    return () => {
      window.removeEventListener('resize', updateStage);
      window.removeEventListener('orientationchange', updateStage);
    };
  }, [updateStage]);

  // --------------------------------------------------------------------------
  // 2. GENTLE IDLE WIND ANIMATION (BOW ONLY, ANCHORED KNOT, 5-7s REPEATING LOOP)
  // --------------------------------------------------------------------------
  useEffect(() => {
    if (shouldReduceMotion || IS_LITE || !bowInnerRef.current) return;

    // Use GSAP context for reliable cleanup on unmount
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        repeat: -1,
        yoyo: true,
      });

      // Smooth 6.0-second repeating loop with subtle rotation & skew around the knot
      tl.to(bowInnerRef.current, {
        duration: 3.0,
        rotate: 0.9,
        skewY: 0.65,
        skewX: -0.35,
        scaleY: 1.008,
        scaleX: 0.996,
        ease: 'sine.inOut',
      }).to(bowInnerRef.current, {
        duration: 3.0,
        rotate: -0.7,
        skewY: -0.5,
        skewX: 0.3,
        scaleY: 0.994,
        scaleX: 1.006,
        ease: 'sine.inOut',
      });

      idleTimelineRef.current = tl;
    });

    return () => {
      ctx.revert();
    };
  }, [shouldReduceMotion]);

  // --------------------------------------------------------------------------
  // 3. OPENING SEQUENCE ORCHESTRATION
  // --------------------------------------------------------------------------
  const triggerCelebrationConfetti = () => {
    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#FAF6EF', '#134D3C', '#F3E5AB'],
      });
    } catch {
      // Graceful fallback if confetti cannot run
    }
  };

  const handleOpenClick = () => {
    if (isAnimating || isOpen) return;
    setIsAnimating(true);

    // Stop idle bow animation immediately before the opening transition begins
    if (idleTimelineRef.current) {
      idleTimelineRef.current.pause();
      idleTimelineRef.current.kill();
      idleTimelineRef.current = null;
    }

    if (shouldReduceMotion) {
      // Immediate clean crossfade for users requesting reduced motion
      setIsFadingOut(true);
      setTimeout(() => {
        triggerCelebrationConfetti();
        onOpen();
      }, 300);
      return;
    }

    // Step 1: Fade out ZIVA logo, headline, and button using Framer Motion
    setIsFadingOut(true);

    // Step 2: After UI fades out (~0.35s), trigger the physical GSAP opening
    setTimeout(() => {
      const openTl = gsap.timeline({
        onComplete: () => {
          onOpeningStart?.();
          triggerCelebrationConfetti();
          onOpen();
        },
      });

      // 1. Gently shrink and fade the bow
      if (bowInnerRef.current) {
        openTl.to(bowInnerRef.current, {
          scale: 0.5,
          opacity: 0,
          duration: 0.45,
          ease: 'power2.inOut',
        });
      }

      // 2. Vertical Stripe: Vertical Mask Animation (unmasks vertically outward from knot)
      if (vertRibbonTopRef.current) {
        openTl.to(
          vertRibbonTopRef.current,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            yPercent: -12,
            duration: 0.75,
            ease: 'power3.inOut',
          },
          '-=0.3'
        );
      }
      if (vertRibbonBottomRef.current) {
        openTl.to(
          vertRibbonBottomRef.current,
          {
            clipPath: 'inset(100% 0% 0% 0%)',
            yPercent: 12,
            duration: 0.75,
            ease: 'power3.inOut',
          },
          '<'
        );
      }

      // 3. Horizontal Stripe: Horizontal Mask Animation (unmasks horizontally outward from knot)
      if (horizRibbonLeftRef.current) {
        openTl.to(
          horizRibbonLeftRef.current,
          {
            clipPath: 'inset(0% 100% 0% 0%)',
            xPercent: -12,
            duration: 0.75,
            ease: 'power3.inOut',
          },
          '<'
        );
      }
      if (horizRibbonRightRef.current) {
        openTl.to(
          horizRibbonRightRef.current,
          {
            clipPath: 'inset(0% 0% 0% 100%)',
            xPercent: 12,
            duration: 0.75,
            ease: 'power3.inOut',
          },
          '<'
        );
      }

      // 4. Hide the store image with full emerald color, and move the cloth a little to the right as it hides
      if (storeOverlayRef.current) {
        openTl.to(
          storeOverlayRef.current,
          {
            opacity: 1,
            duration: 0.65,
            ease: 'power2.out',
          },
          '-=0.55'
        );
      }

      if (panelRef.current) {
        openTl.to(
          panelRef.current,
          {
            xPercent: 18,
            opacity: 0,
            duration: 0.85,
            ease: 'power2.inOut',
          },
          '-=0.45'
        );
      }

      // 5. Clean luxury crossfade of the splash screen into the boutique invitation hero
      if (containerRef.current) {
        openTl.call(() => onOpeningStart?.(), [], '-=0.45');
        openTl.to(
          containerRef.current,
          {
            opacity: 0,
            duration: 0.55,
            ease: 'power2.inOut',
          },
          '-=0.25'
        );
      }
    }, 360);
  };

  if (isOpen) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 w-full h-[var(--app-h,100vh)] min-h-[var(--app-h,100vh)] bg-[#070D0A] overflow-hidden select-none m-0 p-0"
      role="dialog"
      aria-modal="true"
      aria-label="ZIVA Store Opening Invitation"
    >
      {/* =========================================================================
          STAGE CONTAINER: Identical cover scaling calculation for both store & green layers
          Zero black gaps on mobile (short, tall, narrow) and desktop.
          ========================================================================= */}
      <div
        className="absolute will-change-transform"
        style={{
          width: `${stage.width}px`,
          height: `${stage.height}px`,
          left: `${stage.left}px`,
          top: `${stage.top}px`,
        }}
      >
        {/* ================= LAYER 1: STORE BACKGROUND ================= */}
        <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
          <img decoding="async"
            src="/invitation-9/assets/store-bg.webp"
            alt="Warm luxury jewelry boutique interior"
            className="w-full h-full object-cover select-none pointer-events-none"
            loading="eager"
          />
          {/* Emerald color veil: opacity 0 before click, animates to hide the store image and keep it full colored on opening */}
          <div
            ref={storeOverlayRef}
            className="absolute inset-0 w-full h-full pointer-events-none bg-[#092218]"
            style={{ opacity: 0 }}
          />
        </div>

        {/* ================= LAYER 2: EMERALD DRAPED CLOTH (CURTAIN) ================= */}
        {/* Animated exclusively with GSAP (slides left to reveal the store) */}
        <div
          ref={panelRef}
          className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none will-change-transform z-10"
        >
          <img decoding="async"
            src="/invitation-9/assets/emerald-draped-cloth.webp"
            alt="Emerald green curtain with boutique cutout"
            className="w-full h-full object-cover select-none pointer-events-none"
            loading="eager"
          />
        </div>

        {/* ================= LAYER 3: HORIZONTAL RIBBON STRIPE ================= */}
        {/* Split into left & right at the knot (58.87%) for horizontal mask animation */}
        <div className="absolute inset-0 w-full h-full pointer-events-none z-12">
          {/* Left half: wipes horizontally to the left on open */}
          <div
            ref={horizRibbonLeftRef}
            className="absolute inset-0 w-full h-full pointer-events-none will-change-transform"
            style={{ clipPath: 'inset(0% 41.0% 0% 0%)' }}
          >
            <img decoding="async"
              src="/invitation-9/assets/emerald-ribbon-horizontal.webp"
              alt="Horizontal satin ribbon band left"
              className="w-full h-full object-cover select-none pointer-events-none"
              loading="eager"
            />
          </div>
          {/* Right half: wipes horizontally to the right on open */}
          <div
            ref={horizRibbonRightRef}
            className="absolute inset-0 w-full h-full pointer-events-none will-change-transform"
            style={{ clipPath: 'inset(0% 0% 0% 58.7%)' }}
          >
            <img decoding="async"
              src="/invitation-9/assets/emerald-ribbon-horizontal.webp"
              alt="Horizontal satin ribbon band right"
              className="w-full h-full object-cover select-none pointer-events-none"
              loading="eager"
            />
          </div>
        </div>

        {/* ================= LAYER 4: VERTICAL RIBBON STRIPE ================= */}
        {/* Split into top & bottom at the knot (37.08%) for vertical mask animation */}
        <div className="absolute inset-0 w-full h-full pointer-events-none z-14">
          {/* Top half: wipes vertically up on open */}
          <div
            ref={vertRibbonTopRef}
            className="absolute inset-0 w-full h-full pointer-events-none will-change-transform"
            style={{ clipPath: 'inset(0% 0% 62.8% 0%)' }}
          >
            <img decoding="async"
              src="/invitation-9/assets/emerald-ribbon-vertical.webp"
              alt="Vertical satin ribbon band top"
              className="w-full h-full object-cover select-none pointer-events-none"
              loading="eager"
            />
          </div>
          {/* Bottom half: wipes vertically down on open */}
          <div
            ref={vertRibbonBottomRef}
            className="absolute inset-0 w-full h-full pointer-events-none will-change-transform"
            style={{ clipPath: 'inset(36.9% 0% 0% 0%)' }}
          >
            <img decoding="async"
              src="/invitation-9/assets/emerald-ribbon-vertical.webp"
              alt="Vertical satin ribbon band bottom"
              className="w-full h-full object-cover select-none pointer-events-none"
              loading="eager"
            />
          </div>
        </div>

        {/* ================= LAYER 3: REDUCED BOW (28% REDUCTION, ANCHORED KNOT) ================= */}
        {/*
          Outer Wrapper: Handles layout positioning & ~28% size reduction (scale: 0.72).
                         Its transform is NEVER overwritten by GSAP.
          Inner Wrapper: Handles GSAP animations (gentle idle wind & opening shrink/fade).
        */}
        <div
          className="absolute w-full h-full pointer-events-none z-20"
          style={{
            top: '7.2%', // Moved down more as requested
            left: '2.0%', // Moved a little right
            transformOrigin: `${KNOT_X_PCT}% ${KNOT_Y_PCT}%`,
            transform: 'scale(0.68) rotate(2deg)', // Little reduced size + slight clockwise rotation
          }}
        >
          <div
            ref={bowInnerRef}
            className="w-full h-full pointer-events-none will-change-transform"
            style={{
              transformOrigin: `${KNOT_X_PCT}% ${KNOT_Y_PCT}%`,
            }}
          >
            <img decoding="async"
              src="/invitation-9/assets/emerald-bow-cutout.webp"
              alt="Emerald satin bow with gold edging"
              className="w-full h-full object-cover select-none pointer-events-none"
              loading="eager"
            />
          </div>
        </div>

        {/* ================= LAYER 4: UI CONTENT OVERLAY ================= */}
        {/* Animated exclusively with Framer Motion */}
        <div className="absolute inset-0 z-30 pointer-events-none">
          {/* UPPER SECTION: Centered ZIVA Logo above horizontal ribbon */}
          <motion.div
            className="absolute top-[8%] sm:top-[9%] left-[8.5%] sm:left-[7%] w-[45%] max-w-[210px] flex items-center justify-center pointer-events-auto"
            initial={{ opacity: 0, y: -12 }}
            animate={{
              opacity: isFadingOut ? 0 : 1,
              y: isFadingOut ? -8 : 0,
            }}
            transition={{ duration: 0.45, ease: 'easeOut', delay: isFadingOut ? 0 : 0.15 }}
          >
            <img decoding="async"
              src="/invitation-9/assets/ziva-logo.webp"
              alt="ZIVA Fine Jewellery"
              className="w-full max-h-[110px] sm:max-h-[130px] object-contain drop-shadow-[0_4px_18px_rgba(0,0,0,0.65)]"
              loading="eager"
            />
          </motion.div>

          {/* LOWER SECTION: Headline & Button below the horizontal ribbon */}
          <motion.div
            className="absolute top-[70%] sm:top-[71%] left-[10%] sm:left-[8.5%] w-[46%] max-w-[220px] flex flex-col items-start pointer-events-auto"
            initial={{ opacity: 0, y: 14 }}
            animate={{
              opacity: isFadingOut ? 0 : 1,
              y: isFadingOut ? 8 : 0,
            }}
            transition={{ duration: 0.45, ease: 'easeOut', delay: isFadingOut ? 0 : 0.28 }}
          >
            {/* "The Wait Ends Soon." Headline */}
            <div className="leading-tight mb-5 sm:mb-6 select-none">
              <div className="flex items-baseline gap-2 text-[#FAF6EF] overflow-visible pt-1">
                <span className="font-montserrat text-2xl sm:text-3xl font-light tracking-wide">
                  The
                </span>
                <span className="font-carattere text-5xl sm:text-6xl animate-text-shine font-normal ml-0.5 pr-2 pt-3 -mt-3 leading-none overflow-visible">
                  Wait
                </span>
              </div>
              <div className="font-montserrat text-2xl sm:text-3xl font-light tracking-wide text-[#FAF6EF] -mt-1.5 sm:-mt-2">
                Ends Soon<span className="text-[#D4AF37]">.</span>
              </div>
            </div>

            {/* Elegant Luxury Button with Shining Light Sweep */}
            <motion.button
              type="button"
              onClick={handleOpenClick}
              disabled={isAnimating}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group relative overflow-hidden inline-flex items-center justify-center gap-2.5 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full border-[1.25px] border-[#E2BF7D]/85 bg-[#04160F]/80 backdrop-blur-md text-[#FAF6EF] shadow-[0_4px_25px_rgba(0,0,0,0.65),0_0_16px_rgba(226,191,125,0.2),inset_0_1px_2px_rgba(255,255,255,0.12)] hover:border-[#FFF1C7] hover:shadow-[0_4px_30px_rgba(0,0,0,0.8),0_0_28px_rgba(226,191,125,0.45)] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
              aria-label="Click to Open"
            >
              {/* Button Diagonal Shine Sweep Effect */}
              <div
                className="absolute inset-0 pointer-events-none rounded-full overflow-hidden"
                aria-hidden="true"
              >
                <div className="absolute top-0 bottom-0 left-0 w-[55%] bg-gradient-to-r from-transparent via-[#FFE8AC]/35 via-white/20 to-transparent pointer-events-none animate-button-sweep" />
              </div>

              {/* Text: uppercase with refined tracking */}
              <span className="relative z-10 font-montserrat text-[10.5px] sm:text-[11.5px] font-normal tracking-[0.18em] uppercase text-[#F8EED6] group-hover:text-white transition-colors whitespace-nowrap drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                Click to Open
              </span>

              {/* Thin crisp golden chevron arrow */}
              <svg
                width="8"
                height="13"
                viewBox="0 0 9 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="relative z-10 text-[#F8EED6] group-hover:text-white transform group-hover:translate-x-0.5 transition-all shrink-0"
                aria-hidden="true"
              >
                <path
                  d="M1.5 1.5L7.5 7.5L1.5 13.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ZivaRibbonSplash;
