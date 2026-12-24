/**
 * OpeningPage.tsx
 * Twin maroon temple doors with gold kolam corners framed by the carved ivory
 * jasmine archway & peacock brass lamps.
 *
 * Unique Royal Temple Portal Opening Animation (GSAP-exclusive refs so React
 * re-renders never override animation state):
 *  1. Tactile gold plaque glow + smooth upward dissolve (`autoAlpha: 0`) so
 *     the button & copy vanish cleanly BEFORE the doors separate.
 *  2. Warm sunlit temple seam beam ignites down the center parting line.
 *  3. Left & right carved doors swing smoothly open in 3D perspective (`rotateY`
 *     + horizontal glide) accompanied by delicate floating jasmine petals.
 *  4. Carved archway dollies gently past the camera (`scale: 1.24, autoAlpha: 0`),
 *     ushering the guest smoothly into the golden mandapam Hero.
 */
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap, prefersReducedMotion } from '../gsap';
import { ASSETS } from '../weddingDetails';
import { GoldMaskedLogo, Lotus } from './ui';

interface OpeningPageProps {
  isOpen: boolean;
  onStartReveal?: () => void;
  onOpen: () => void;
  onStartAudio?: () => void;
}

const PORTAL_PETALS = [
  { id: 1, x: '48%', y: '34%', dx: -70, dy: 180, rot: -110, size: 11, delay: 0.25 },
  { id: 2, x: '52%', y: '32%', dx: 68, dy: 195, rot: 95, size: 10, delay: 0.28 },
  { id: 3, x: '46%', y: '44%', dx: -95, dy: 210, rot: -150, size: 9, delay: 0.34 },
  { id: 4, x: '54%', y: '42%', dx: 88, dy: 220, rot: 140, size: 11, delay: 0.36 },
  { id: 5, x: '50%', y: '26%', dx: -36, dy: 250, rot: -80, size: 12, delay: 0.32 },
  { id: 6, x: '49%', y: '52%', dx: 42, dy: 185, rot: 120, size: 9, delay: 0.42 },
  { id: 7, x: '44%', y: '38%', dx: -115, dy: 170, rot: -95, size: 10, delay: 0.45 },
  { id: 8, x: '56%', y: '37%', dx: 112, dy: 165, rot: 115, size: 10, delay: 0.46 },
];

export const OpeningPage: React.FC<OpeningPageProps> = ({
  isOpen,
  onStartReveal,
  onOpen,
  onStartAudio,
}) => {
  const [phase, setPhase] = useState<'idle' | 'opening' | 'done'>('idle');

  const rootRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const archRef = useRef<HTMLDivElement>(null);
  const contentWrapRef = useRef<HTMLDivElement>(null);
  const plaqueGlowRef = useRef<HTMLSpanElement>(null);
  const seamBeamRef = useRef<HTMLDivElement>(null);
  const petalsRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    return () => {
      tlRef.current?.kill();
    };
  }, []);

  const handleOpen = () => {
    if (phase !== 'idle') return;
    setPhase('opening');
    onStartAudio?.();

    if (prefersReducedMotion()) {
      onStartReveal?.();
      setPhase('done');
      onOpen();
      return;
    }

    const petalEls = petalsRef.current
      ? Array.from(petalsRef.current.querySelectorAll<HTMLElement>('[data-petal]'))
      : [];

    const tl = gsap.timeline({
      onComplete: () => {
        setPhase('done');
        onOpen();
      },
    });
    tlRef.current = tl;

    // Step 1 (0.00 - 0.36s): Plaque golden pulse + complete clean hide of content/button
    tl.to(plaqueGlowRef.current, {
      opacity: 0.95,
      scale: 1.18,
      duration: 0.16,
      ease: 'power2.out',
    })
      .to(
        contentWrapRef.current,
        {
          autoAlpha: 0, // sets opacity: 0 AND visibility: hidden so button never stays visible
          y: -22,
          scale: 0.93,
          duration: 0.34,
          ease: 'power3.in',
        },
        0.04
      )
      // Step 2 (0.18 - 0.52s): Vertical sacred golden light slit awakens along door join
      .fromTo(
        seamBeamRef.current,
        { autoAlpha: 0, scaleX: 0.15, scaleY: 0.55 },
        { autoAlpha: 1, scaleX: 1, scaleY: 1, duration: 0.34, ease: 'power2.out' },
        0.16
      )
      // Fade solid dark backdrop smoothly to reveal Hero mandapam glow through the doorway
      .to(
        backdropRef.current,
        {
          autoAlpha: 0,
          duration: 0.72,
          ease: 'power2.out',
        },
        0.24
      )
      // Step 3 (0.28 - 1.52s): 3D Perspective Royal Temple Doors swing inward & part smoothly
      .to(
        leftDoorRef.current,
        {
          xPercent: -102,
          rotateY: 18,
          duration: 1.24,
          ease: 'power3.inOut',
        },
        0.28
      )
      .to(
        rightDoorRef.current,
        {
          xPercent: 102,
          rotateY: -18,
          duration: 1.24,
          ease: 'power3.inOut',
        },
        0.28
      )
      // Seam light expands and gently dissolves once doors part
      .to(
        seamBeamRef.current,
        {
          scaleX: 5.5,
          autoAlpha: 0,
          duration: 0.68,
          ease: 'power2.out',
        },
        0.38
      );

    // Floating jasmine & gold petals scatter from the opening doorway
    petalEls.forEach((el, idx) => {
      const cfg = PORTAL_PETALS[idx];
      if (!cfg) return;
      tl.fromTo(
        el,
        { autoAlpha: 0, x: 0, y: 0, rotation: 0, scale: 0.5 },
        {
          autoAlpha: 0.92,
          x: cfg.dx * 0.45,
          y: cfg.dy * 0.35,
          rotation: cfg.rot * 0.4,
          scale: 1,
          duration: 0.48,
          ease: 'power2.out',
        },
        cfg.delay
      ).to(
        el,
        {
          autoAlpha: 0,
          x: cfg.dx,
          y: cfg.dy,
          rotation: cfg.rot,
          scale: 0.8,
          duration: 0.78,
          ease: 'power1.in',
        },
        cfg.delay + 0.45
      );
    });

    // Step 4 (0.72s): Hero begins revealing inside the portal while doors are still swinging
    tl.call(() => onStartReveal?.(), [], 0.72)
      // Step 5 (1.05 - 1.72s): Camera dollies smoothly THROUGH the carved ivory archway
      .to(
        archRef.current,
        {
          scale: 1.22,
          autoAlpha: 0,
          duration: 0.66,
          ease: 'power2.inOut',
        },
        1.06
      )
      .to(
        rootRef.current,
        {
          autoAlpha: 0,
          duration: 0.24,
          ease: 'power1.out',
        },
        1.56
      );
  };

  if (isOpen && phase === 'done') return null;
  if (isOpen && phase === 'idle') return null;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Open the wedding invitation"
      onClick={handleOpen}
      className={`fixed inset-0 z-50 flex select-none items-center justify-center overflow-hidden ${
        phase === 'opening' ? 'pointer-events-none' : 'cursor-pointer'
      }`}
    >
      {/* Solid dark temple backdrop while doors are closed; fades transparent when doors part */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#1a0508]"
      >
        <img
          src={ASSETS.hero}
          alt=""
          className="hidden sm:block h-full w-full scale-110 object-cover opacity-30 blur-2xl brightness-50"
        />
      </div>

      {/* Centered mobile 9:16 doorway stage with 3D perspective for realistic door swing */}
      <div
        className="relative flex h-[100svh] w-full max-w-[30rem] items-center justify-center overflow-hidden shadow-[0_0_90px_rgba(0,0,0,0.8)]"
        style={{ perspective: '1400px', transformStyle: 'preserve-3d' }}
      >
        {/* Left Maroon Door Leaf with Gold Pulli Kolam */}
        <div
          ref={leftDoorRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full will-change-transform"
          style={{ transformOrigin: '0% 50%' }}
        >
          <img
            src={ASSETS.doorLeft}
            alt=""
            className="h-full w-full object-fill"
            fetchPriority="high"
            loading="eager"
          />
        </div>

        {/* Right Maroon Door Leaf with Gold Pulli Kolam */}
        <div
          ref={rightDoorRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[11] h-full w-full will-change-transform"
          style={{ transformOrigin: '100% 50%' }}
        >
          <img
            src={ASSETS.doorRight}
            alt=""
            className="h-full w-full object-fill"
            fetchPriority="high"
            loading="eager"
          />
        </div>

        {/* Golden sanctuary seam beam emerging down the center parting */}
        <div
          ref={seamBeamRef}
          aria-hidden="true"
          className="pointer-events-none invisible absolute inset-y-[6%] left-1/2 z-[15] w-7 -translate-x-1/2 opacity-0"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255,244,205,0.95) 0%, rgba(235,190,92,0.58) 42%, transparent 78%)',
            filter: 'blur(3px)',
          }}
        />

        {/* Delicate floating jasmine petals emerging on open */}
        <div ref={petalsRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[25]">
          {PORTAL_PETALS.map((p) => (
            <span
              key={p.id}
              data-petal
              className="invisible absolute opacity-0"
              style={{ left: p.x, top: p.y, width: p.size, height: p.size }}
            >
              <svg viewBox="0 0 16 16" className="h-full w-full drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]">
                <path
                  d="M8 1C11 3.5 13 7 11.5 11.5C10.5 14 5.5 14 4.5 11.5C3 7 5 3.5 8 1Z"
                  fill={p.id % 2 === 0 ? '#FFF6DD' : '#F4C968'}
                />
              </svg>
            </span>
          ))}
        </div>

        {/* Carved Ivory Archway with Jasmine Garlands, Peacock Lamps & Kolam Floor */}
        <div
          ref={archRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 h-full w-full will-change-transform"
          style={{ transformOrigin: '50% 48%' }}
        >
          <img
            src={ASSETS.archFrame}
            alt=""
            className="h-full w-full object-fill"
            fetchPriority="high"
            loading="eager"
          />
        </div>

        {/* Outer GSAP-exclusive wrapper for clean exit fade (never touched by Framer Motion!) */}
        <div
          ref={contentWrapRef}
          className="relative z-30 flex w-[86%] max-w-[380px] flex-col items-center text-center"
          style={{ marginTop: 'clamp(8px, 1.5svh, 16px)' }}
        >
          {/* Inner Framer Motion wrapper ONLY handles initial entrance fade */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="flex w-full flex-col items-center text-center"
          >
            {/* HM Monogram — Light Champagne-Gold Emblem matching Scroll Medallion */}
            <div className="relative mb-[1.6svh] flex items-center justify-center">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute h-[7.5svh] w-[7.5svh] rounded-full"
                style={{ background: 'radial-gradient(circle, rgba(212,160,68,0.35) 0%, transparent 72%)' }}
              />
              <GoldMaskedLogo
                alt="Harikumar and Dr. Muvileswari — HM wedding monogram"
                className="relative h-[6.6svh] w-[6.6svh]"
                style={{ maxHeight: 60, maxWidth: 60 }}
                shadow="drop-shadow(0 4px 14px rgba(0, 0, 0, 0.70))"
              />
            </div>

            {/* Top Eyebrow — "WITH ALL OUR HEARTS" */}
            <p className="font-['Cinzel',serif] text-[clamp(11px,min(1.55svh,3.3vw),14px)] font-semibold uppercase tracking-[0.28em] text-[#F4E0B5] [text-shadow:0_2px_8px_rgba(0,0,0,0.9)]">
              With All Our Hearts
            </p>

            {/* Gold Lotus Hairline Divider */}
            <div aria-hidden="true" className="my-[1.4svh] flex w-[21svh] items-center gap-[1svh]">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#DFB96E]/90" />
              <Lotus className="h-[2.4svh] w-[4.6svh] text-[#ECCB82] drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)]" />
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#DFB96E]/90" />
            </div>

            {/* Main Heading — "You are invited" */}
            <h1 className="whitespace-nowrap font-['Cormorant_Garamond',serif] text-[clamp(38px,min(6.3svh,12.6vw),56px)] font-semibold leading-[1.06] tracking-tight text-[#FCF0D2] [text-shadow:0_3px_16px_rgba(0,0,0,0.92)]">
              You are invited
            </h1>

            {/* Sub-heading — "to celebrate our wedding" */}
            <p className="mt-[0.7svh] font-['Cormorant_Garamond',serif] text-[clamp(18px,min(2.7svh,5.6vw),25px)] italic font-normal text-[#F2D59B] [text-shadow:0_2px_10px_rgba(0,0,0,0.85)]">
              to celebrate our wedding
            </p>

            {/* Date — "— 10 | 03 | 2027 —" */}
            <div
              aria-label="10 March 2027"
              className="mt-[2.6svh] flex w-full max-w-[300px] items-center justify-center gap-[1.1svh] text-[#FCE7B8] [text-shadow:0_2px_8px_rgba(0,0,0,0.9)]"
            >
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#DFB96E]/85" />
              <p className="flex items-center gap-[0.9svh] font-['Cinzel',serif] text-[clamp(17px,min(2.4svh,5.1vw),22px)] font-medium tracking-[0.18em]">
                <span>10</span>
                <span className="text-[0.85em] text-[#D4A44C]/80">|</span>
                <span>03</span>
                <span className="text-[0.85em] text-[#D4A44C]/80">|</span>
                <span>2027</span>
              </p>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#DFB96E]/85" />
            </div>

            {/* Ornate Gold Plaque Button — "✦ OPEN INVITATION ✦" */}
            <motion.button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleOpen();
              }}
              disabled={phase !== 'idle'}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group relative mt-[3.2svh] flex h-[6svh] min-h-[48px] w-[min(34svh,310px)] cursor-pointer items-center justify-center drop-shadow-[0_10px_28px_rgba(0,0,0,0.78)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FCE9BF]"
            >
              {/* Subtle golden pulse ring emitted on tap */}
              <span
                ref={plaqueGlowRef}
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 rounded-full opacity-0"
                style={{
                  background: 'radial-gradient(ellipse at center, rgba(255,236,170,0.55) 0%, transparent 70%)',
                }}
              />

              {/* Plaque shape — pill with chamfered ends */}
              <svg
                aria-hidden="true"
                viewBox="0 0 340 60"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full"
              >
                <defs>
                  <linearGradient id="plaqueGoldOp" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FBE7B0" />
                    <stop offset="45%" stopColor="#ECC878" />
                    <stop offset="100%" stopColor="#C9963D" />
                  </linearGradient>
                  <linearGradient id="plaqueGoldInner" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FDF0C8" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#B8862A" stopOpacity="0.3" />
                  </linearGradient>
                </defs>
                <path
                  d="M22,2 L318,2 C323,10 332,16 338,20 L338,40 C332,44 323,50 318,58 L22,58 C17,50 8,44 2,40 L2,20 C8,16 17,10 22,2 Z"
                  fill="url(#plaqueGoldOp)"
                  stroke="#FFF3D0"
                  strokeWidth="1"
                />
                <path
                  d="M24,6 L316,6 C320,12 328,18 334,21 L334,39 C328,42 320,48 316,54 L24,54 C20,48 12,42 6,39 L6,21 C12,18 20,12 24,6 Z"
                  fill="url(#plaqueGoldInner)"
                  stroke="#6E4412"
                  strokeOpacity="0.5"
                  strokeWidth="0.9"
                />
              </svg>

              {/* Sheen sweep */}
              <span aria-hidden="true" className="pointer-events-none absolute inset-[4px] overflow-hidden">
                <span className="animate-sheen absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
              </span>

              {/* Label */}
              <span className="relative z-10 flex items-center justify-center gap-[1.1svh] whitespace-nowrap px-5">
                <span aria-hidden="true" className="font-['Cinzel',serif] text-[min(1.6svh,14px)] text-[#4a1a0a]">✦</span>
                <span className="font-['Cinzel',serif] text-[min(1.45svh,13.5px)] font-bold uppercase tracking-[0.22em] text-[#2d1206]">
                  Open Invitation
                </span>
                <span aria-hidden="true" className="font-['Cinzel',serif] text-[min(1.6svh,14px)] text-[#4a1a0a]">✦</span>
              </span>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
