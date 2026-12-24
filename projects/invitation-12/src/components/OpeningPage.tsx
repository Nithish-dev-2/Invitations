import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';

interface OpeningPageProps {
  onOpen: () => void;
  onToggleMusic?: () => void;
}

export const OpeningPage: React.FC<OpeningPageProps> = ({ onOpen, onToggleMusic }) => {
  const [isReady, setIsReady] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  // Grouped panel containers
  const leftGroupRef = useRef<HTMLDivElement>(null);
  const rightGroupRef = useRef<HTMLDivElement>(null);

  // Closed envelope texture overlays (for seamless closed-to-open transition)
  const closedLeftRef = useRef<HTMLImageElement>(null);
  const closedRightRef = useRef<HTMLImageElement>(null);

  // Wax seal container & image
  const sealContainerRef = useRef<HTMLDivElement>(null);
  const sealImgRef = useRef<HTMLImageElement>(null);

  // Bottom invitation typography
  const textRef = useRef<HTMLDivElement>(null);

  const isOpeningRef = useRef(false);
  const idleTweenRef = useRef<gsap.core.Tween | null>(null);

  // 1. Preload all essential visual assets
  useEffect(() => {
    let isMounted = true;
    const assets = [
      '/invitation-12/assets/opening/panels/01-upper-left.png',
      '/invitation-12/assets/opening/panels/02-centre-left.png',
      '/invitation-12/assets/opening/panels/03-lower-left.png',
      '/invitation-12/assets/opening/panels/04-right-panel.png',
      '/invitation-12/assets/opening/panels/closed_left.png',
      '/invitation-12/assets/opening/panels/closed_right.png',
      '/invitation-12/assets/opening/antique_gold_as_wax_seal.png',
    ];

    let loadedCount = 0;
    assets.forEach((src) => {
      const img = new Image();
      img.src = src;
      const onDone = () => {
        loadedCount++;
        if (loadedCount >= assets.length && isMounted) {
          setIsReady(true);
        }
      };
      if (img.complete && img.naturalWidth !== 0) {
        onDone();
      } else {
        img.onload = onDone;
        img.onerror = onDone;
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  // 2. Lock body scroll while opening screen is active
  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = original;
    };
  }, []);

  // 3. Subtle breathing idle animation on the antique gold wax seal in Stage 1
  useEffect(() => {
    if (!isReady || !sealImgRef.current) return;

    idleTweenRef.current = gsap.to(sealImgRef.current, {
      scale: 1.025,
      duration: 2.2,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
    });

    return () => {
      idleTweenRef.current?.kill();
    };
  }, [isReady]);

  // 4. Handle Synchronized Three-Stage Opening Sequence
  const handleOpenClick = () => {
    if (isOpeningRef.current) return;
    isOpeningRef.current = true;

    // Trigger audio immediately on user intent
    if (onToggleMusic) {
      onToggleMusic();
    }

    idleTweenRef.current?.kill();

    // Stage dimensions for exact pixel translations
    const stageW = stageRef.current ? stageRef.current.clientWidth : 1080;
    const stageH = stageRef.current ? stageRef.current.clientHeight : 1920;

    // The wax seal starts at exact center (X: 50.0%, Y: 49.0%).
    // In Stage 2, it travels to the right panel's vertex (X: 60.37037%, Y: 51.04167%).
    const deltaX = (112 / 1080) * stageW;
    const deltaY = (39 / 1920) * stageH;

    // ── GSAP CONTINUOUS TIMELINE ──
    // CLOSED ENVELOPE (0s) -> NARROW ZIGZAG OPENING (1s) -> PANELS SLIDE APART (1.8s) -> REVEAL HERO SECTION
    const tl = gsap.timeline({
      onComplete: () => {
        onOpen();
      },
    });

    // ── STAGE 2: FIRST OPENING AFTER CLICKING (Duration: ~1.0s) ──
    // A. Fade out bottom helper text
    if (textRef.current) {
      tl.to(
        textRef.current,
        {
          opacity: 0,
          y: 12,
          duration: 0.35,
          ease: 'power2.out',
        },
        0
      );
    }

    // B. Wax seal moves smoothly from exact center intersection (50%, 49%) to the zigzag vertex (60.37%, 51.04%)
    if (sealContainerRef.current) {
      tl.to(
        sealContainerRef.current,
        {
          x: deltaX,
          y: deltaY,
          duration: 1.0,
          ease: 'power2.inOut',
        },
        0
      );
    }

    // C. The closed envelope texture overlays smoothly dissolve into the panel textures
    // As they dissolve, the warm ivory borders appear and the narrow diagonal zigzag opening reveals the background
    if (closedLeftRef.current && closedRightRef.current) {
      tl.to(
        [closedLeftRef.current, closedRightRef.current],
        {
          opacity: 0,
          duration: 0.85,
          ease: 'power2.inOut',
        },
        0.05
      );
    }

    // D. Left and Right panel groups make a subtle physical separation movement
    if (leftGroupRef.current) {
      tl.fromTo(
        leftGroupRef.current,
        { xPercent: 0 },
        {
          xPercent: -2.5,
          duration: 0.5,
          ease: 'power1.out',
          yoyo: true,
          repeat: 1,
        },
        0
      );
    }

    if (rightGroupRef.current) {
      tl.fromTo(
        rightGroupRef.current,
        { xPercent: 0 },
        {
          xPercent: 2,
          duration: 0.5,
          ease: 'power1.out',
          yoyo: true,
          repeat: 1,
        },
        0
      );
    }

    // ── STAGE 3: FULL SIDEWAYS OPENING (Duration: 1.8s) ──
    // A. Dark backdrop dissolves smoothly to reveal the Hero Section underneath as panels part
    if (backdropRef.current) {
      tl.to(
        backdropRef.current,
        {
          opacity: 0,
          duration: 1.2,
          ease: 'power2.inOut',
        },
        1.0
      );
    }

    // B. Left group (upper-left, centre-left, lower-left panels) moves completely LEFT
    if (leftGroupRef.current) {
      tl.to(
        leftGroupRef.current,
        {
          xPercent: -130, // Exceeds required -125% to guarantee full viewport exit
          duration: 1.8,
          ease: 'power3.inOut',
        },
        1.0
      );
    }

    // C. Right group (right panel) moves completely RIGHT
    if (rightGroupRef.current) {
      tl.to(
        rightGroupRef.current,
        {
          xPercent: 125, // Exceeds required +115% to guarantee full viewport exit
          duration: 1.8,
          ease: 'power3.inOut',
        },
        1.0
      );
    }

    // D. Wax seal moves RIGHT along with the right panel until off-screen
    if (sealContainerRef.current) {
      tl.to(
        sealContainerRef.current,
        {
          x: deltaX + stageW * 1.25,
          duration: 1.8,
          ease: 'power3.inOut',
        },
        1.0
      );
    }
  };

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-transparent select-none pointer-events-auto"
    >
      {/* ── Outer Ambience / Dark Matte Backdrop (Fades out smoothly in Stage 3) ── */}
      <div ref={backdropRef} className="absolute inset-0 bg-[#0A0705]" />

      {/* ── Common 1080 × 1920 Reference Stage Container (Scaled uniformly, never stretched) ── */}
      <div
        ref={stageRef}
        className="relative overflow-hidden select-none"
        style={{
          width: '100%',
          height: '100%',
          aspectRatio: '1080 / 1920',
          maxWidth: 'min(100vw, calc(100svh * (1080 / 1920)))',
          maxHeight: '100svh',
        }}
      >

        {/* ── 2. LEFT GROUP: Upper-Left, Centre-Left, Lower-Left Panels ── */}
        <div
          ref={leftGroupRef}
          className="absolute inset-0 w-full h-full pointer-events-none will-change-transform"
          style={{ zIndex: 10 }}
        >
          {/* 01-upper-left.png */}
          <img
            src="/invitation-12/assets/opening/panels/01-upper-left.png"
            alt=""
            className="absolute inset-0 w-full h-full object-fill pointer-events-none"
            loading="eager"
            draggable={false}
          />

          {/* 02-centre-left.png */}
          <img
            src="/invitation-12/assets/opening/panels/02-centre-left.png"
            alt=""
            className="absolute inset-0 w-full h-full object-fill pointer-events-none"
            loading="eager"
            draggable={false}
          />

          {/* 03-lower-left.png */}
          <img
            src="/invitation-12/assets/opening/panels/03-lower-left.png"
            alt=""
            className="absolute inset-0 w-full h-full object-fill pointer-events-none"
            loading="eager"
            draggable={false}
          />

          {/* Stage 1 Closed Envelope Left Texture Overlay */}
          <img
            ref={closedLeftRef}
            src="/invitation-12/assets/opening/panels/closed_left.png"
            alt=""
            className="absolute inset-0 w-full h-full object-fill pointer-events-none"
            loading="eager"
            draggable={false}
          />
        </div>

        {/* ── 3. RIGHT GROUP: Right Panel + Closed Texture ── */}
        <div
          ref={rightGroupRef}
          className="absolute inset-0 w-full h-full pointer-events-none will-change-transform"
          style={{ zIndex: 15 }}
        >
          {/* 04-right-panel.png */}
          <img
            src="/invitation-12/assets/opening/panels/04-right-panel.png"
            alt=""
            className="absolute inset-0 w-full h-full object-fill pointer-events-none"
            loading="eager"
            draggable={false}
          />

          {/* Stage 1 Closed Envelope Right Texture Overlay */}
          <img
            ref={closedRightRef}
            src="/invitation-12/assets/opening/panels/closed_right.png"
            alt=""
            className="absolute inset-0 w-full h-full object-fill pointer-events-none"
            loading="eager"
            draggable={false}
          />
        </div>

        {/* ── 4. GOLD WAX SEAL (Initially placed at exact dead center intersection) ── */}
        <div
          ref={sealContainerRef}
          className="absolute pointer-events-none will-change-transform"
          style={{
            left: '50.0%',
            top: '49.0%',
            width: '28%',
            maxWidth: '150px',
            aspectRatio: '1 / 1',
            transform: 'translate(-50%, -50%)',
            zIndex: 25,
          }}
        >
          <img
            ref={sealImgRef}
            src="/invitation-12/assets/opening/antique_gold_as_wax_seal.png"
            alt="Antique Gold AS Wax Seal"
            className="w-full h-full object-contain pointer-events-none"
            style={{
              filter:
                'drop-shadow(0 14px 28px rgba(0,0,0,0.88)) drop-shadow(0 4px 10px rgba(0,0,0,0.6))',
            }}
            draggable={false}
          />
        </div>

        {/* ── 5. CLICKABLE TRIGGER LAYER (Click protection & accessibility) ── */}
        <div
          onClick={handleOpenClick}
          className="absolute inset-0 z-30 cursor-pointer pointer-events-auto"
          title="Tap the seal to open"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleOpenClick();
            }
          }}
        />

        {/* ── 6. STAGE 1 BOTTOM TYPOGRAPHY (Matches Second Reference Image) ── */}
        <div
          ref={textRef}
          onClick={handleOpenClick}
          className="absolute inset-x-0 bottom-[8.5%] flex flex-col items-center text-center pointer-events-auto cursor-pointer z-30 group"
        >
          <p
            className="font-cinzel text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.34em] font-medium transition-colors duration-300 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
            style={{ color: '#A89885' }}
          >
            WEDDING INVITATION
          </p>
          <p
            className="font-cormorant text-base sm:text-lg italic font-normal tracking-[0.06em] mt-1 transition-colors duration-300 group-hover:text-[#FFF5CC] drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]"
            style={{ color: '#D2C4B1' }}
          >
            Tap the seal to open
          </p>
        </div>
      </div>
    </div>
  );
};

export default OpeningPage;
