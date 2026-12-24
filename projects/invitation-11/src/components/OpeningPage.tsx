import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';

interface OpeningPageProps {
  onOpen: () => void;
  onStartOpen?: () => void;
  onToggleMusic?: () => void;
}

export const OpeningPage: React.FC<OpeningPageProps> = ({
  onOpen,
  onStartOpen,
  onToggleMusic,
}) => {
  const [isReady, setIsReady] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  const overlayRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const titleGroupRef = useRef<HTMLDivElement>(null);
  const imageMaskRef = useRef<HTMLDivElement>(null);
  const buttonWrapperRef = useRef<HTMLDivElement>(null);
  const isOpeningRef = useRef(false);
  const idleTweenRef = useRef<gsap.core.Tween | null>(null);

  // 1. Preload assets
  useEffect(() => {
    let isMounted = true;
    const assets = [
      '/invitation-11/assets/opening/moonlit-palace-balcony-reflections.png',
      '/invitation-11/assets/opening/ram-sita-typography.png',
      '/invitation-11/assets/opening/open-invitation-button.png',
    ];

    const loadPromises = assets.map((src) =>
      new Promise<void>((resolve, reject) => {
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
      })
    );

    Promise.all(loadPromises)
      .then(() => {
        if (isMounted) setIsReady(true);
      })
      .catch(() => {
        if (isMounted) {
          setHasFailed(true);
          setIsReady(true);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // 2. Lock body scroll while opening page is active
  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = original;
    };
  }, []);

  // 3. Cinematic Entrance animation — runs once assets are ready
  useEffect(() => {
    if (!isReady || hasFailed) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      if (bgRef.current) gsap.set(bgRef.current, { scale: 1, opacity: 1 });
      if (titleGroupRef.current) gsap.set(titleGroupRef.current, { opacity: 1, y: 0 });
      if (imageMaskRef.current) {
        gsap.set(imageMaskRef.current, {
          opacity: 1,
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          WebkitClipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
        });
      }
      if (buttonWrapperRef.current) gsap.set(buttonWrapperRef.current, { opacity: 1, y: 0 });
      return;
    }

    // Initial setup: subtle scale on BG, mask sealed at center, button hidden
    if (bgRef.current) {
      gsap.set(bgRef.current, { scale: 1.025, opacity: 1 });
    }
    if (titleGroupRef.current) {
      gsap.set(titleGroupRef.current, { opacity: 1, y: 0 });
    }
    if (imageMaskRef.current) {
      gsap.set(imageMaskRef.current, {
        opacity: 0,
        clipPath: 'polygon(50% 0%, 50% 0%, 50% 100%, 50% 100%)',
        WebkitClipPath: 'polygon(50% 0%, 50% 0%, 50% 100%, 50% 100%)',
      });
    }
    if (buttonWrapperRef.current) {
      gsap.set(buttonWrapperRef.current, { opacity: 0, y: 15 });
    }

    const entranceTl = gsap.timeline({ delay: 0.2 });

    // Background: very subtle scale from 1.025 to 1 over 2.2s
    if (bgRef.current) {
      entranceTl.to(
        bgRef.current,
        {
          scale: 1,
          duration: 2.2,
          ease: 'power2.out',
        },
        0
      );
    }

    // Mask in reveal from center to both sides for typography image
    if (imageMaskRef.current) {
      entranceTl.set(imageMaskRef.current, { opacity: 1 }, 0.35);
      entranceTl.to(
        imageMaskRef.current,
        {
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          WebkitClipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          duration: 1.6,
          ease: 'power2.inOut',
        },
        0.35
      );
    }

    // Button: appears smoothly after the title
    if (buttonWrapperRef.current) {
      entranceTl.to(
        buttonWrapperRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          ease: 'power2.out',
        },
        1.1
      );
    }

    // Subtle breathing ambient animation on button
    const pulseTimer = setTimeout(() => {
      if (buttonWrapperRef.current) {
        idleTweenRef.current = gsap.to(buttonWrapperRef.current, {
          scale: 1.018,
          y: -3,
          duration: 2.5,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });
      }
    }, 2000);

    return () => {
      clearTimeout(pulseTimer);
      entranceTl.kill();
      idleTweenRef.current?.kill();
    };
  }, [isReady, hasFailed]);

  // 4. Open Invitation Handler
  const handleOpen = () => {
    if (isOpeningRef.current) return;
    isOpeningRef.current = true;

    if (onStartOpen) onStartOpen();
    if (onToggleMusic) onToggleMusic();
    idleTweenRef.current?.kill();

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.35,
        ease: 'power2.out',
        onComplete: onOpen,
      });
      return;
    }

    const tl = gsap.timeline({ onComplete: onOpen });

    // Micro-interaction on button
    if (buttonWrapperRef.current) {
      tl.to(buttonWrapperRef.current, { scale: 0.98, duration: 0.15, ease: 'power2.out' }, 0);
    }

    // Content gently slides up and fades
    const contentTargets = [titleGroupRef.current, buttonWrapperRef.current].filter(Boolean);
    tl.to(contentTargets, { opacity: 0, y: -20, duration: 0.6, stagger: 0.08, ease: 'power2.inOut' }, 0.15);

    // Background subtle scale & fade
    if (bgRef.current) {
      tl.to(bgRef.current, { scale: 1.05, opacity: 0, duration: 0.75, ease: 'power2.inOut' }, 0.2);
    }

    // Overlay wipe to reveal the palace hero section
    if (overlayRef.current) {
      tl.to(overlayRef.current, { opacity: 0, duration: 0.35, ease: 'power1.out' }, 0.6);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpen();
    }
  };

  return (
    <section
      ref={overlayRef}
      className="opening-page fixed inset-0 z-[1000] w-full h-[100svh] overflow-hidden select-none bg-[#03060C]"
    >
      {/* ── Desktop Ambient Extension (Atmospheric blurred background halo for wide screens) ── */}
      <img
        src="/invitation-11/assets/opening/moonlit-palace-balcony-reflections.png"
        alt=""
        aria-hidden="true"
        className="hidden sm:block absolute inset-0 w-full h-full object-cover filter blur-3xl brightness-[0.35] scale-110 pointer-events-none opacity-50"
      />

      {/* ── Central 9:16 Cinematic Artboard ── */}
      <div className="relative w-full h-full max-w-[calc(100svh*941/1672)] mx-auto overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.85)]">
        
        {/* 1. Background image: Complete Moonlit Palace Balcony Reflections (Uncropped, 100% original composition) */}
        <div
          ref={bgRef}
          className="opening-background absolute inset-0 w-full h-full pointer-events-none"
          style={{ transformOrigin: 'center center' }}
        >
          <img
            src="/invitation-11/assets/opening/moonlit-palace-balcony-reflections.png"
            alt="Moonlit Palace Balcony Reflections"
            className="w-full h-full object-cover object-center pointer-events-none"
            draggable={false}
          />
        </div>

        {/* ── Fallback (If image fails to load) ── */}
        {hasFailed && (
          <div className="absolute inset-0 z-50 flex flex-col items-center justify-center gap-6 px-6 bg-[#03060C]">
            <h1
              className="font-cormorant font-medium text-center"
              style={{
                fontSize: 'clamp(36px, 10vw, 56px)',
                color: '#F6D36D',
              }}
            >
              Ram &amp; Sita
            </h1>
            <button
              onClick={handleOpen}
              className="px-8 py-3 bg-[#650F20] text-[#FFF1B8] font-cormorant text-lg tracking-widest rounded-full border border-[#D9A62E]/40 shadow-lg hover:brightness-110 transition-all"
            >
              Open Invitation
            </button>
          </div>
        )}

        {/* ── Main Overlay Content (Title & Button) ── */}
        {isReady && !hasFailed && (
          <div className="opening-content absolute inset-0 w-full h-full">

            {/* ── TITLE GROUP: In open night-sky area (approx 21% - 28% from top) ── */}
            <div
              ref={titleGroupRef}
              className="couple-title absolute top-[21%] sm:top-[22.5%] inset-x-0 flex flex-col items-center text-center px-4 pointer-events-none z-20"
            >
              <div className="relative flex flex-col items-center justify-center">
                {/* Extremely subtle local gradient behind title only (preserves pure sky everywhere else) */}
                <div
                  className="absolute -inset-x-8 -inset-y-4 pointer-events-none rounded-[36px] -z-10"
                  style={{
                    background:
                      'radial-gradient(ellipse 75% 65% at 50% 50%, rgba(3,10,18,0.40) 0%, rgba(3,10,18,0.15) 55%, transparent 100%)',
                    filter: 'blur(8px)',
                  }}
                />

                {/* Center-to-both-sides Mask Reveal Container */}
                <div
                  ref={imageMaskRef}
                  className="relative inline-block overflow-hidden"
                  style={{
                    opacity: 0,
                    clipPath: 'polygon(50% 0%, 50% 0%, 50% 100%, 50% 100%)',
                    WebkitClipPath: 'polygon(50% 0%, 50% 0%, 50% 100%, 50% 100%)',
                  }}
                >
                  {/* Elegant Gold Ram & Sita Typography Image */}
                  <img
                    src="/invitation-11/assets/opening/ram-sita-typography.png"
                    alt="Ram & Sita"
                    className="w-[230px] sm:w-[275px] max-w-[72vw] h-auto object-contain drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)] filter pointer-events-none select-none"
                    loading="eager"
                    draggable={false}
                  />
                </div>
              </div>
            </div>

            {/* ── OPEN INVITATION BUTTON: Lower palace floor, above lotus pond (approx 13% - 17% from bottom) ── */}
            <div
              ref={buttonWrapperRef}
              className="absolute bottom-[13%] sm:bottom-[15%] inset-x-0 flex flex-col items-center justify-center z-20 px-4 pointer-events-auto"
              style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
            >
              <button
                type="button"
                onClick={handleOpen}
                onKeyDown={handleKeyDown}
                aria-label="Open wedding invitation"
                className="open-invitation-button relative cursor-pointer select-none transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F6D36D] rounded-full group bg-transparent border-0 p-0"
                style={{
                  width: 'clamp(230px, 64vw, 330px)',
                  height: 'auto',
                }}
              >
                {/* Supplied exact button image — clickable, scaled with hover and active states */}
                <img
                  src="/invitation-11/assets/opening/open-invitation-button.png"
                  alt="Open Invitation"
                  className="w-full h-auto object-contain pointer-events-none transition-all duration-300 ease-out group-hover:scale-[1.025] group-hover:brightness-105 group-hover:drop-shadow-[0_0_18px_rgba(246,211,109,0.45)] group-active:scale-[0.98]"
                  loading="eager"
                  draggable={false}
                />
              </button>
            </div>

          </div>
        )}

      </div>
    </section>
  );
};

export default OpeningPage;
