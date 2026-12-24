import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';

interface EnvelopeOpeningProps {
  isOpen: boolean;
  onOpen: () => void;
  musicSrc?: string;
  onToggleMusic?: () => void;
}

export const EnvelopeOpening: React.FC<EnvelopeOpeningProps> = ({
  isOpen,
  onOpen,
  onToggleMusic,
}) => {
  const [isReady, setIsReady] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  // References for DOM and GSAP scoping
  const overlayRef = useRef<HTMLDivElement>(null);
  const bgContainerRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const flapRef = useRef<HTMLDivElement>(null);
  const waxWrapperRef = useRef<HTMLDivElement>(null);
  const waxInnerRef = useRef<HTMLImageElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);

  // Animation and interaction guards
  const isOpeningRef = useRef(false);
  const idleTimelineRef = useRef<gsap.core.Tween | null>(null);
  const openTimelineRef = useRef<gsap.core.Timeline | null>(null);

  // 1. Preload & Decode Assets before displaying
  useEffect(() => {
    if (isOpen) return;

    let isMounted = true;
    const assets = [
      '/invitation-10/assets/opening/dss.png',
      '/invitation-10/assets/opening/Elegant Ivory V-Point Floral Stationery.png',
      '/invitation-10/assets/opening/Dusty Rose Wax Seal Monogram.png',
    ];

    const loadPromises = assets.map((src) => {
      return new Promise<void>((resolve, reject) => {
        const img = new Image();
        img.src = src;
        if (img.complete && img.naturalWidth !== 0) {
          img.decode ? img.decode().then(resolve).catch(resolve) : resolve();
        } else {
          img.onload = () => {
            img.decode ? img.decode().then(resolve).catch(resolve) : resolve();
          };
          img.onerror = reject;
        }
      });
    });

    Promise.all(loadPromises)
      .then(() => {
        if (isMounted) setIsReady(true);
      })
      .catch((err) => {
        console.error('Failed to preload envelope assets:', err);
        if (isMounted) {
          setHasFailed(true);
          setIsReady(true);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [isOpen]);

  // 2. Lock body scroll while closed
  useEffect(() => {
    if (isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  // 3. Subtle Wax Seal Breathing Idle Animation
  useEffect(() => {
    if (!isReady || isOpen || !waxInnerRef.current) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    idleTimelineRef.current = gsap.to(waxInnerRef.current, {
      scale: 1.018,
      duration: 2.2,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    });

    return () => {
      idleTimelineRef.current?.kill();
    };
  }, [isReady, isOpen]);

  // 4. Open Envelope Sequence (Cinematic, unhurried, with warm golden light burst)
  const handleOpen = () => {
    if (isOpeningRef.current || isOpen) return;
    isOpeningRef.current = true;

    // Trigger audio immediately on user intent
    if (onToggleMusic) {
      onToggleMusic();
    }

    // Stop idle breathing
    idleTimelineRef.current?.kill();

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Reduced motion fallback path
    if (prefersReducedMotion) {
      if (overlayRef.current) {
        gsap.to(overlayRef.current, {
          opacity: 0,
          duration: 0.35,
          ease: 'power2.out',
          onComplete: () => {
            onOpen();
          },
        });
      } else {
        onOpen();
      }
      return;
    }

    // Unhurried Cinema GSAP 3D Sequence with Very Slow Floral Flap Opening (~4.4s)
    const tl = gsap.timeline({
      onComplete: () => {
        onOpen();
      },
    });
    openTimelineRef.current = tl;

    // 0.00s: Fade out CTA button with gentle easing & lock pointer events
    if (ctaRef.current) {
      tl.to(ctaRef.current, { opacity: 0, duration: 0.25, ease: 'power1.out' }, 0);
    }
    if (waxWrapperRef.current) {
      waxWrapperRef.current.style.pointerEvents = 'none';
    }

    // 0.00s: Press inner seal deliberately
    if (waxInnerRef.current) {
      tl.to(waxInnerRef.current, { scale: 0.95, duration: 0.22, ease: 'power1.out' }, 0);

      // 0.22s: Spring seal up to scale 1.07 and lift -14px
      tl.to(
        waxInnerRef.current,
        { scale: 1.07, y: -14, duration: 0.42, ease: 'power2.out' },
        0.22
      );

      // 0.64s: Lift seal further -45px with -7deg tilt, and dissolve
      tl.to(
        waxInnerRef.current,
        { y: -45, rotation: -7, opacity: 0, duration: 0.55, ease: 'power2.in' },
        0.64
      );
    }

    // 0.80s: Warm golden sunlit bloom radiates from behind the opening seal
    if (lightRef.current) {
      tl.fromTo(
        lightRef.current,
        { opacity: 0, scale: 0.65 },
        { opacity: 0.92, scale: 1.4, duration: 1.2, ease: 'power2.out' },
        0.80
      );
      tl.to(
        lightRef.current,
        { opacity: 0, scale: 1.7, duration: 1.4, ease: 'power1.in' },
        2.0
      );
    }

    // 🌟 0.80s: TOP IMAGE (FLORAL FLAP) SLOW 3D OPENING ANIMATION 🌟
    // Smoothly rotates around top edge from 0deg to +104deg in cinematic slow motion
    if (flapRef.current) {
      tl.to(
        flapRef.current,
        {
          rotationX: 104,
          duration: 2.6,
          ease: 'power2.inOut',
        },
        0.80
      );

      // As top flap finishes opening past 90deg, gently fade it out
      tl.to(
        flapRef.current,
        {
          opacity: 0,
          duration: 0.65,
          ease: 'power1.out',
        },
        2.75
      );
    }

    // 🌟 0.80s: WHILE OPENING TOP IMAGE, BG FADES TO REVEAL HERO 🌟
    // The envelope background layers fade smoothly to 0, making the Hero section directly visible
    const bgElements = [bgContainerRef.current, bodyRef.current].filter(Boolean);
    if (bgElements.length > 0) {
      tl.to(
        bgElements,
        {
          opacity: 0,
          duration: 2.2,
          ease: 'power2.inOut',
        },
        0.80
      );
    }

    // 🌟 3.40s: Complete sequence and cleanly unmount overlay
    if (overlayRef.current) {
      tl.to(
        overlayRef.current,
        {
          opacity: 0,
          duration: 0.15,
          ease: 'power1.out',
        },
        3.35
      );
    }
  };

  // Keyboard accessibility
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpen();
    }
  };

  if (isOpen) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[1000] select-none flex items-center justify-center overflow-hidden"
    >
      {/* 🌟 Dedicated Backdrop Layers Container that fades out to reveal Hero 🌟 */}
      <div
        ref={bgContainerRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        {/* Full-bleed envelope backplate */}
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            backgroundImage: "url('/invitation-10/assets/opening/dss.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        />
        {/* Warm Ambient Sunlit Lighting Wash Across Background */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 50% 58%, rgba(255, 238, 205, 0.42) 0%, rgba(250, 225, 185, 0.18) 50%, transparent 78%)',
          }}
        />
        {/* Gentle Diagonal Sunbeam Highlights */}
        <div
          className="absolute inset-0 pointer-events-none opacity-45"
          style={{
            background:
              'linear-gradient(135deg, rgba(255, 255, 255, 0.5) 0%, rgba(255, 235, 195, 0.18) 35%, transparent 70%)',
          }}
        />
      </div>

      {/* Fallback button if local images fail to load */}
      {hasFailed && (
        <div className="relative z-50 flex flex-col items-center gap-4 p-6 bg-white/90 rounded-2xl shadow-xl text-center">
          <p className="font-cormorant text-lg text-[#5B3E26]">Suthaparan &amp; Krishobana</p>
          <button
            onClick={handleOpen}
            className="px-6 py-2.5 rounded-full bg-[#650F20] text-white font-silian text-xs uppercase tracking-widest shadow-md hover:bg-[#4d0b18] transition-colors"
          >
            Open Invitation
          </button>
        </div>
      )}

      {/* Main Shared Portrait Artboard (Ratio: 941 / 1672) */}
      {isReady && !hasFailed && (
        <div
          className="relative w-full h-full max-h-[100svh] overflow-hidden"
          style={{
            aspectRatio: '941 / 1672',
            maxWidth: 'min(100vw, calc(100svh * (941 / 1672)))',
          }}
        >
          {/* 🌟 3. Dynamic Warm Golden Light Burst on Opening */}
          <div
            ref={lightRef}
            className="absolute left-1/2 top-[60%] -translate-x-1/2 -translate-y-1/2 w-[85%] aspect-square rounded-full pointer-events-none opacity-0 z-20"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 240, 205, 0.92) 0%, rgba(248, 220, 165, 0.5) 35%, rgba(240, 195, 130, 0.18) 60%, transparent 80%)',
              filter: 'blur(28px)',
            }}
          />

          {/* LAYER 1: Envelope Body with Gold Fold Seams */}
          <div
            ref={bodyRef}
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{
              backgroundImage: "url('/invitation-10/assets/opening/dss.png')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />

          {/* LAYER 2: 3D Scene with Floral Flap */}
          <div
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{
              perspective: '1400px',
              transformStyle: 'preserve-3d',
            }}
          >
            <div
              ref={flapRef}
              className="absolute inset-0 w-full h-full"
              style={{
                transformOrigin: '50% 0%',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
              }}
            >
              {/* Floral Flap PNG */}
              <img
                src="/invitation-10/assets/opening/Elegant Ivory V-Point Floral Stationery.png"
                alt=""
                className="w-full h-full object-fill pointer-events-none relative"
                style={{
                  top: '-10%',
                }}
                loading="eager"
              />
            </div>
          </div>

          {/* LAYER 3: Wax Button Wrapper & Animated Inner Seal */}
          <div
            ref={waxWrapperRef}
            className="absolute z-30"
            style={{
              left: '50%',
              top: '60.5%',
              width: '41.5%',
              aspectRatio: '1 / 1',
              transform: 'translate(-50%, -50%)',
            }}
          >
            {/* 🌟 4. Ambient Golden Seal Halo Aura */}
            <div className="absolute inset-2 rounded-full bg-[#E5BA76]/35 blur-xl -z-10 pointer-events-none group-hover:bg-[#E5BA76]/55 transition-colors duration-500" />

            <button
              type="button"
              onClick={handleOpen}
              onKeyDown={handleKeyDown}
              aria-label="Open wedding invitation"
              title="Tap wax seal to open invitation"
              className="w-full h-full relative flex items-center justify-center p-0 border-none bg-transparent cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#AA813E] rounded-full group"
            >
              <img
                ref={waxInnerRef}
                src="/invitation-10/assets/opening/Dusty Rose Wax Seal Monogram.png"
                alt=""
                className="w-full h-full object-contain filter drop-shadow-[0_8px_22px_rgba(101,15,32,0.42)] drop-shadow-[0_0_15px_rgba(255,215,140,0.3)] group-hover:brightness-105 transition-all duration-300"
                loading="eager"
              />
            </button>
          </div>

          {/* LAYER 4: "TAP TO REVEAL" HTML CTA Control */}
          <div
            className="absolute z-40"
            style={{
              left: '50%',
              top: '77%',
              transform: 'translate(-50%, -50%)',
            }}
          >
            <button
              ref={ctaRef}
              type="button"
              onClick={handleOpen}
              onKeyDown={handleKeyDown}
              aria-label="Tap to reveal invitation"
              className="font-cormorant uppercase tracking-[0.3em] text-[11px] sm:text-xs font-semibold text-[#85612E] hover:text-[#5C4028] transition-colors cursor-pointer whitespace-nowrap px-4 py-1.5 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#AA813E] rounded-full drop-shadow-[0_1px_3px_rgba(255,255,255,0.9)]"
            >
              TAP TO REVEAL
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EnvelopeOpening;
