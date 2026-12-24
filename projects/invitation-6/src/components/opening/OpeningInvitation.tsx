import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useReducedMotion } from 'framer-motion';

export interface OpeningScreenProps {
  bride?: string;
  groom?: string;
  onComplete?: () => void;
  autoPlay?: boolean;
  assetBase?: string;
  heroReady?: Promise<any>;
  onOpenStart?: () => void;
  onOpenComplete?: () => void;
}

export const OpeningScreen: React.FC<OpeningScreenProps> = ({
  bride = 'Jasmine',
  groom = 'Peter',
  onComplete,
  autoPlay = false,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [isReady, setIsReady] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  // Dynamic layout measurements for the responsive gold arch frame
  const [frameDimensions, setFrameDimensions] = useState({ w: 358, h: 812 });

  // Container refs for measuring dimensions
  const frameContainerRef = useRef<HTMLDivElement>(null);
  const cornerFoliageRef = useRef<HTMLDivElement>(null);

  // Animation timeline state
  const animFrameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  // Element DOM refs for zero-overhead direct property updates (60fps)
  const curtainWrapperRef = useRef<HTMLDivElement>(null);
  const sealBtnRef = useRef<HTMLButtonElement>(null);
  const sealMotionRef = useRef<HTMLDivElement>(null);
  const sealHaloRef = useRef<HTMLDivElement>(null);
  const flowerLeftRef = useRef<HTMLDivElement>(null);
  const flowerRightRef = useRef<HTMLDivElement>(null);
  const foliageLeftRef = useRef<HTMLDivElement>(null);
  const foliageRightRef = useRef<HTMLDivElement>(null);
  const ribbonLeftRef = useRef<HTMLDivElement>(null);
  const ribbonRightRef = useRef<HTMLDivElement>(null);
  const textGroupRef = useRef<HTMLDivElement>(null);
  const frameGroupRef = useRef<SVGElement | null>(null);
  const tapTextRef = useRef<HTMLParagraphElement>(null);
  const cloudLayerRef = useRef<HTMLDivElement>(null);

  // SVG filter & mask dynamic control refs
  const dissolveFuncARef = useRef<SVGFEFuncAElement | null>(null);
  const maskStop1Ref = useRef<SVGStopElement | null>(null);
  const maskStop2Ref = useRef<SVGStopElement | null>(null);

  // Preload and decode all opening assets and hero assets
  useEffect(() => {
    const openingAssets = [
      '/invitation-6/assets/opening/opening-background.png',
      '/invitation-6/assets/opening/opening-leaves-top-left.png',
      '/invitation-6/assets/opening/opening-leaves-bottom-right.png',
      '/invitation-6/assets/opening/opening-ribbon-left-v2.png',
      '/invitation-6/assets/opening/opening-ribbon-right-v2.png',
      '/invitation-6/assets/opening/opening-flowers-left.png',
      '/invitation-6/assets/opening/opening-flowers-right.png',
      '/invitation-6/assets/opening/opening-seal.png',
      '/invitation-6/assets/opening/opening-clouds.png',
    ];

    const heroAssets = [
      '/invitation-6/assets/hero/sky.png',
      '/invitation-6/assets/hero/clouds.png',
      '/invitation-6/assets/hero/church.png',
      '/invitation-6/assets/hero/tree-left.png',
      '/invitation-6/assets/hero/tree-right.png',
      '/invitation-6/assets/hero/foreground.png',
    ];

    let isMounted = true;

    const preloadList = (urls: string[]) =>
      urls.map((url) => {
        return new Promise<void>((resolve) => {
          const img = new Image();
          img.src = url;
          if (typeof img.decode === 'function') {
            img.decode().then(() => resolve()).catch(() => resolve());
          } else {
            img.onload = () => resolve();
            img.onerror = () => resolve();
          }
        });
      });

    Promise.all([...preloadList(openingAssets), ...preloadList(heroAssets)]).then(() => {
      if (isMounted) {
        setIsReady(true);
      }
    });

    // Lock body scrolling while opening overlay is displayed
    const originalBodyOverflow = document.body.style.overflow;
    const originalDocOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    return () => {
      isMounted = false;
      document.body.style.overflow = originalBodyOverflow;
      document.documentElement.style.overflow = originalDocOverflow;
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, []);

  // Measure and update frame path on resize/mount
  useEffect(() => {
    const updateSizes = () => {
      if (frameContainerRef.current) {
        const rect = frameContainerRef.current.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          setFrameDimensions({
            w: Math.round(rect.width),
            h: Math.round(rect.height),
          });
        }
      }
    };

    updateSizes();

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => updateSizes());
      if (frameContainerRef.current) ro.observe(frameContainerRef.current);
    }

    window.addEventListener('resize', updateSizes);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', updateSizes);
    };
  }, []);

  // Compute exact arched gold frame path with semicircular dome top and rounded bottom corners
  const archFramePath = useMemo(() => {
    const w = frameDimensions.w;
    const h = frameDimensions.h;
    if (w <= 0 || h <= 0) return '';
    const m = 1;
    const x1 = m;
    const x2 = w - m;
    const y1 = m;
    const y2 = h - m;
    const rBottom = 18;
    const rArch = (x2 - x1) / 2;
    const yArchEnd = y1 + rArch;

    return [
      `M ${x1} ${yArchEnd}`,
      `A ${rArch} ${rArch} 0 0 1 ${x2} ${yArchEnd}`,
      `V ${y2 - rBottom}`,
      `Q ${x2} ${y2} ${x2 - rBottom} ${y2}`,
      `H ${x1 + rBottom}`,
      `Q ${x1} ${y2} ${x1} ${y2 - rBottom}`,
      'Z',
    ].join(' ');
  }, [frameDimensions.w, frameDimensions.h]);

  const handleFinish = useCallback(() => {
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
    setIsCompleted(true);
    onComplete?.();

    // Shift keyboard focus smoothly to hero heading without scrolling
    setTimeout(() => {
      const heroHeading = document.getElementById('hero-heading');
      if (heroHeading) {
        heroHeading.focus({ preventScroll: true });
      }
    }, 50);
  }, [onComplete]);

  // Main 5-second coordinated animation loop
  const startTimeline = useCallback(() => {
    if (isOpening || isCompleted) return;
    setIsOpening(true);

    if (shouldReduceMotion) {
      if (curtainWrapperRef.current) {
        curtainWrapperRef.current.style.transition = 'opacity 0.8s ease';
        curtainWrapperRef.current.style.opacity = '0';
      }
      setTimeout(handleFinish, 800);
      return;
    }

    startTimeRef.current = performance.now();

    const TOTAL_DURATION = 5.0; // 5.0 seconds total

    const tick = (now: number) => {
      if (!startTimeRef.current) startTimeRef.current = now;
      const elapsed = (now - startTimeRef.current) / 1000; // seconds

      // -----------------------------------------------------------------------
      // STAGE 1: 0.00–0.45s — SEAL GLOW & SCALE (Halo glow, scale 1.0 -> 1.04 -> 1.0)
      // -----------------------------------------------------------------------
      if (elapsed <= 0.45) {
        const glowPhase = Math.sin((elapsed / 0.45) * Math.PI); // 0 -> 1 -> 0
        const scaleVal = 1.0 + 0.04 * glowPhase;
        if (sealMotionRef.current) {
          sealMotionRef.current.style.transform = `scale(${scaleVal})`;
        }
        if (sealHaloRef.current) {
          sealHaloRef.current.style.opacity = (glowPhase * 0.85).toString();
          sealHaloRef.current.style.transform = `scale(${1.05 + 0.25 * glowPhase})`;
        }
      } else if (elapsed <= 0.55 && sealHaloRef.current) {
        sealHaloRef.current.style.opacity = '0';
      }

      // -----------------------------------------------------------------------
      // STAGE 2: 0.30–2.30s — SEAL FALL & PROCEDURAL SVG NOISE DISSOLVE
      // -----------------------------------------------------------------------
      if (elapsed >= 0.30 && elapsed <= 2.30) {
        const fallT = (elapsed - 0.30) / 2.0; // 0 -> 1
        const fallEase = fallT * fallT; // slight gravity acceleration
        const fallY = fallEase * 145; // CSS px fall
        const flutterX = Math.sin(fallT * 3.5 * Math.PI) * 14 * (1 - fallT * 0.35);
        const flutterZ = Math.sin(fallT * 3.0 * Math.PI) * 9 * (1 - fallT * 0.25);
        const flutterRotateX = Math.sin(fallT * 4.0 * Math.PI) * 16;
        const flutterRotateY = Math.cos(fallT * 3.0 * Math.PI) * 10;

        if (sealMotionRef.current) {
          sealMotionRef.current.style.transform = `translate3d(${flutterX.toFixed(2)}px, ${fallY.toFixed(2)}px, 0) rotateX(${flutterRotateX.toFixed(1)}deg) rotateY(${flutterRotateY.toFixed(1)}deg) rotateZ(${flutterZ.toFixed(1)}deg)`;
        }

        // Dissolve in latter half of fall (1.30s to 2.30s)
        if (elapsed >= 1.30) {
          const dissolveT = (elapsed - 1.30) / 1.00; // 0 -> 1
          const intercept = -3.6 * dissolveT;
          if (dissolveFuncARef.current) {
            dissolveFuncARef.current.setAttribute('intercept', intercept.toFixed(2));
          }
          const sealOpacity = Math.max(0, 1.0 - Math.pow(dissolveT, 1.2));
          if (sealMotionRef.current) {
            sealMotionRef.current.style.opacity = sealOpacity.toFixed(3);
          }
        }
      } else if (elapsed > 2.30 && sealMotionRef.current) {
        sealMotionRef.current.style.opacity = '0';
        sealMotionRef.current.style.pointerEvents = 'none';
      }

      // -----------------------------------------------------------------------
      // STAGE 3: 0.45–1.90s — FLOWERS AND FOLIAGE SEPARATE & FADE
      // Stagger starts by roughly 100ms: Left 0.45s, Right 0.55s
      // -----------------------------------------------------------------------
      if (elapsed >= 0.45 && elapsed <= 1.90) {
        const leftFlowerT = Math.min(1, (elapsed - 0.45) / 1.40);
        const leftFlowerEase = 1 - Math.pow(1 - leftFlowerT, 2);
        const rot = -20 * leftFlowerEase;
        const shiftX = -48 * leftFlowerEase;
        const shiftY = 14 * leftFlowerEase;
        const opacity = Math.max(0, 1 - leftFlowerEase);
        if (flowerLeftRef.current) {
          flowerLeftRef.current.style.transform = `translate3d(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg)`;
          flowerLeftRef.current.style.opacity = opacity.toFixed(3);
        }
      } else if (elapsed > 1.90 && flowerLeftRef.current) {
        flowerLeftRef.current.style.opacity = '0';
      }

      if (elapsed >= 0.55 && elapsed <= 1.95) {
        const rightFlowerT = Math.min(1, (elapsed - 0.55) / 1.35);
        const rightFlowerEase = 1 - Math.pow(1 - rightFlowerT, 2);
        const rot = 20 * rightFlowerEase;
        const shiftX = 48 * rightFlowerEase;
        const shiftY = 14 * rightFlowerEase;
        const opacity = Math.max(0, 1 - rightFlowerEase);
        if (flowerRightRef.current) {
          flowerRightRef.current.style.transform = `translate3d(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg)`;
          flowerRightRef.current.style.opacity = opacity.toFixed(3);
        }
      } else if (elapsed > 1.95 && flowerRightRef.current) {
        flowerRightRef.current.style.opacity = '0';
      }

      // Foliage shift toward outer edges and fade (0.45s to 1.85s)
      if (elapsed >= 0.45 && elapsed <= 1.85) {
        const folT = (elapsed - 0.45) / 1.40;
        const folEase = folT * folT;
        const leftShift = -36 * folEase;
        const rightShift = 36 * folEase;
        const folOpacity = Math.max(0, 1 - folT);
        if (foliageLeftRef.current) {
          foliageLeftRef.current.style.transform = `translate3d(${leftShift.toFixed(1)}px, 0, 0)`;
          foliageLeftRef.current.style.opacity = folOpacity.toFixed(3);
        }
        if (foliageRightRef.current) {
          foliageRightRef.current.style.transform = `translate3d(${rightShift.toFixed(1)}px, 0, 0)`;
          foliageRightRef.current.style.opacity = folOpacity.toFixed(3);
        }
      } else if (elapsed > 1.85) {
        if (foliageLeftRef.current) foliageLeftRef.current.style.opacity = '0';
        if (foliageRightRef.current) foliageRightRef.current.style.opacity = '0';
      }

      // -----------------------------------------------------------------------
      // STAGE 4: 0.60–2.10s — RIBBONS PULL APART TO CLEAR VIEWPORT
      // -----------------------------------------------------------------------
      if (elapsed >= 0.60 && elapsed <= 2.10) {
        const ribT = (elapsed - 0.60) / 1.50;
        const ribEase = ribT < 0.5 ? 2 * ribT * ribT : 1 - Math.pow(-2 * ribT + 2, 2) / 2;
        const leftRibbonX = -130 * ribEase;
        const rightRibbonX = 130 * ribEase;
        const leftRibbonRot = -6 * ribEase;
        const rightRibbonRot = 6 * ribEase;
        const ribOpacity = Math.max(0, 1 - Math.pow(ribT, 1.4));

        if (ribbonLeftRef.current) {
          ribbonLeftRef.current.style.transform = `translate3d(${leftRibbonX.toFixed(1)}%, 0, 0) rotate(${leftRibbonRot.toFixed(1)}deg)`;
          ribbonLeftRef.current.style.opacity = ribOpacity.toFixed(3);
        }
        if (ribbonRightRef.current) {
          ribbonRightRef.current.style.transform = `translate3d(${rightRibbonX.toFixed(1)}%, 0, 0) rotate(${rightRibbonRot.toFixed(1)}deg)`;
          ribbonRightRef.current.style.opacity = ribOpacity.toFixed(3);
        }
      } else if (elapsed > 2.10) {
        if (ribbonLeftRef.current) ribbonLeftRef.current.style.opacity = '0';
        if (ribbonRightRef.current) ribbonRightRef.current.style.opacity = '0';
      }

      // -----------------------------------------------------------------------
      // STAGE 5: 1.00–1.80s — TEXT, CROSS, FRAME & CORNERS FADE GENTLY
      // -----------------------------------------------------------------------
      if (elapsed >= 1.00 && elapsed <= 1.80) {
        const textT = (elapsed - 1.00) / 0.80;
        const textOpacity = Math.max(0, 1 - textT);
        if (textGroupRef.current) textGroupRef.current.style.opacity = textOpacity.toFixed(3);
        if (frameGroupRef.current) frameGroupRef.current.style.opacity = textOpacity.toFixed(3);
        if (tapTextRef.current) tapTextRef.current.style.opacity = textOpacity.toFixed(3);
        if (cornerFoliageRef.current) cornerFoliageRef.current.style.opacity = textOpacity.toFixed(3);
      } else if (elapsed > 1.80) {
        if (textGroupRef.current) textGroupRef.current.style.opacity = '0';
        if (frameGroupRef.current) frameGroupRef.current.style.opacity = '0';
        if (tapTextRef.current) tapTextRef.current.style.opacity = '0';
        if (cornerFoliageRef.current) cornerFoliageRef.current.style.opacity = '0';
      }

      // -----------------------------------------------------------------------
      // STAGE 6: 1.60–4.50s — BOTTOM-TO-TOP REVEAL (Stage curtain lifting upward)
      // -----------------------------------------------------------------------
      if (elapsed >= 1.60 && elapsed <= 4.50) {
        const revealT = (elapsed - 1.60) / 2.90;
        const liftEase = revealT < 0.5 ? 2 * revealT * revealT : 1 - Math.pow(-2 * revealT + 2, 2) / 2;

        const cutoffPct = 105 - liftEase * 115;
        const featherPct = 8;
        const stop1 = Math.max(0, Math.min(100, cutoffPct - featherPct));
        const stop2 = Math.max(0, Math.min(100, cutoffPct));

        const cssMask = `linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) ${stop1.toFixed(1)}%, rgba(0,0,0,0) ${stop2.toFixed(1)}%, rgba(0,0,0,0) 100%)`;

        if (curtainWrapperRef.current) {
          curtainWrapperRef.current.style.maskImage = cssMask;
          curtainWrapperRef.current.style.webkitMaskImage = cssMask;
          curtainWrapperRef.current.style.opacity = (1.0 - liftEase * 0.15).toFixed(3);
        }

        if (maskStop1Ref.current && maskStop2Ref.current) {
          maskStop1Ref.current.setAttribute('offset', `${stop1.toFixed(1)}%`);
          maskStop2Ref.current.setAttribute('offset', `${stop2.toFixed(1)}%`);
        }
      } else if (elapsed > 4.50 && curtainWrapperRef.current) {
        curtainWrapperRef.current.style.opacity = '0';
        curtainWrapperRef.current.style.display = 'none';
      }

      // -----------------------------------------------------------------------
      // STAGE 7: 2.00–5.00s — CLOUD HANDOFF
      // -----------------------------------------------------------------------
      if (elapsed >= 2.00 && elapsed <= 5.00) {
        const cloudT = (elapsed - 2.00) / 3.00;
        let cloudOpacity = 0;
        if (cloudT <= 0.45) {
          cloudOpacity = (cloudT / 0.45) * 0.55;
        } else {
          cloudOpacity = 0.55 * (1 - (cloudT - 0.45) / 0.55);
        }
        const cloudDriftY = -32 * cloudT;

        if (cloudLayerRef.current) {
          cloudLayerRef.current.style.transform = `translate3d(0, ${cloudDriftY.toFixed(1)}px, 0)`;
          cloudLayerRef.current.style.opacity = Math.max(0, cloudOpacity).toFixed(3);
        }
      } else if (elapsed > 5.00 && cloudLayerRef.current) {
        cloudLayerRef.current.style.opacity = '0';
      }

      if (elapsed >= TOTAL_DURATION) {
        handleFinish();
        return;
      }

      animFrameRef.current = requestAnimationFrame(tick);
    };

    animFrameRef.current = requestAnimationFrame(tick);
  }, [isOpening, isCompleted, shouldReduceMotion, handleFinish]);

  useEffect(() => {
    if (autoPlay && isReady && !isOpening) {
      startTimeline();
    }
  }, [autoPlay, isReady, isOpening, startTimeline]);

  const handleSealKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      startTimeline();
    }
  };

  if (isCompleted) {
    return null;
  }

  return (
    <section
      className="fixed inset-0 z-50 w-full h-[100vh] h-[100dvh] overflow-hidden isolate select-none pointer-events-auto"
      aria-label="Wedding Invitation Opening Screen"
      role="region"
    >
      {/* Hidden Procedural SVG Filters and Luminance Masks */}
      <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
        <defs>
          <filter id="seal-dissolve-filter" x="-25%" y="-25%" width="150%" height="150%">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" seed="42" />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0"
              in="noise"
              result="alphaNoise"
            />
            <feComponentTransfer in="alphaNoise" result="thresholded">
              <feFuncA ref={dissolveFuncARef} type="linear" slope="6" intercept="0" />
            </feComponentTransfer>
            <feComposite in="SourceGraphic" in2="thresholded" operator="in" />
          </filter>

          <linearGradient id="revealMaskGrad" x1="0" y1="0" x2="0" y2="1">
            <stop ref={maskStop1Ref} offset="100%" stopColor="#ffffff" />
            <stop ref={maskStop2Ref} offset="100%" stopColor="#000000" />
          </linearGradient>
          <mask id="openingCurtainMask">
            <rect x="0" y="0" width="100%" height="100%" fill="url(#revealMaskGrad)" />
          </mask>
        </defs>
      </svg>

      {/* Main Full-Viewport Animated Curtain Wrapper */}
      <div
        ref={curtainWrapperRef}
        className="relative w-full h-full overflow-hidden"
        style={{
          mask: 'url(#openingCurtainMask)',
          WebkitMask: 'url(#openingCurtainMask)',
          willChange: 'mask-image, opacity',
        }}
      >
        {/* Layer 1: Continuous Royal-Blue Watercolor Background */}
        <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
          <img
            src="/invitation-6/assets/opening/opening-background.png"
            alt=""
            className="w-full h-full object-cover select-none"
            loading="eager"
            draggable={false}
          />
        </div>

        {/* Layer 2: Ethereal Floating Cloud Drift Overlay */}
        <div
          ref={cloudLayerRef}
          className="absolute inset-0 w-full h-full pointer-events-none z-[1] opacity-45"
          style={{ willChange: 'transform, opacity' }}
          aria-hidden="true"
        >
          <img
            src="/invitation-6/assets/opening/opening-clouds.png"
            alt=""
            className="w-full h-full object-cover select-none"
            loading="eager"
            draggable={false}
          />
        </div>

        {/* Layer 3: Arched Gold Frame (SVG) with consistent viewport insets */}
        <div
          ref={frameContainerRef}
          className="absolute pointer-events-none z-[2]"
          style={{
            top: 'calc(2.5vh + env(safe-area-inset-top, 0px))',
            bottom: 'calc(2.5vh + env(safe-area-inset-bottom, 0px))',
            left: 'calc(4.5vw + env(safe-area-inset-left, 0px))',
            right: 'calc(4.5vw + env(safe-area-inset-right, 0px))',
          }}
        >
          <svg
            ref={(node) => {
              frameGroupRef.current = node;
            }}
            className="w-full h-full overflow-visible"
            viewBox={`0 0 ${frameDimensions.w} ${frameDimensions.h}`}
            fill="none"
            aria-hidden="true"
            style={{ willChange: 'opacity' }}
          >
            <defs>
              <linearGradient id="openingFrameGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#dfb758" />
                <stop offset="35%" stopColor="#ffe3ae" />
                <stop offset="70%" stopColor="#c59e4e" />
                <stop offset="100%" stopColor="#ba8240" />
              </linearGradient>
            </defs>
            <path
              d={archFramePath}
              stroke="url(#openingFrameGold)"
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>

        {/* Layer 4: Corner Leaves (Top-Left & Bottom-Right, 22-26% visible width) */}
        <div
          ref={cornerFoliageRef}
          className="absolute inset-0 pointer-events-none z-[4] overflow-hidden"
          style={{ willChange: 'opacity' }}
          aria-hidden="true"
        >
          {/* Top-Left Corner Leaves */}
          <div
            className="absolute top-0 left-0 pointer-events-none"
            style={{
              width: 'clamp(85px, 24vw, 130px)',
              aspectRatio: '1 / 1',
            }}
          >
            <img
              src="/invitation-6/assets/opening/opening-leaves-top-left.png"
              alt=""
              draggable={false}
              className="w-full h-full object-contain pointer-events-none select-none"
            />
          </div>

          {/* Bottom-Right Corner Leaves */}
          <div
            className="absolute bottom-0 right-0 pointer-events-none"
            style={{
              width: 'clamp(85px, 24vw, 130px)',
              aspectRatio: '1 / 1',
            }}
          >
            <img
              src="/invitation-6/assets/opening/opening-leaves-bottom-right.png"
              alt=""
              draggable={false}
              className="w-full h-full object-contain pointer-events-none select-none"
            />
          </div>
        </div>

        {/* =====================================================================
            UNIFIED VIEWPORT COMPOSITION SYSTEM
            ===================================================================== */}

        {/* REGION 1: Top Typography & Invitation Text Block */}
        <div
          ref={textGroupRef}
          className="absolute left-1/2 -translate-x-1/2 w-[90%] max-w-[390px] flex flex-col items-center text-center select-none pointer-events-none z-[10]"
          style={{
            top: 'calc(8.5vh + env(safe-area-inset-top, 0px))',
            willChange: 'opacity',
          }}
        >
          {/* Introduction Line (~17% vh) */}
          <p className="font-['Montserrat',sans-serif] text-[11px] sm:text-[12px] uppercase tracking-[0.24em] font-medium text-[#f7eedf] leading-none mb-1.5 sm:mb-2">
            With all our hearts,
          </p>

          {/* Script Title (~24–33% vh) */}
          <h1
            className="font-['Great_Vibes',cursive] text-[48px] sm:text-[56px] text-[#fffdf7] leading-[1.04] font-normal my-0.5 drop-shadow-[0_2px_12px_rgba(0,0,0,0.18)]"
            style={{ fontFamily: "'Great Vibes', 'Gabrielle', cursive" }}
          >
            You are invited
          </h1>

          {/* Supporting Line (~36% vh) */}
          <p className="font-['Cormorant_Garamond',Georgia,serif] text-[15.5px] sm:text-[17px] italic tracking-[0.03em] font-normal text-[#f7eedf] leading-tight my-1">
            to celebrate our wedding
          </p>

          {/* Names (~41–45% vh) */}
          <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-[33px] sm:text-[37px] tracking-[0.04em] text-[#ffffff] font-normal leading-tight mt-1 mb-2">
            {bride} &amp; {groom}
          </h2>

          {/* Small Gold Divider (~47% vh) */}
          <div className="w-[120px] sm:w-[135px] h-auto">
            <svg viewBox="0 0 400 32" fill="none" className="w-full h-auto" aria-hidden="true">
              <path d="M0 16H170M230 16H400" stroke="#dfb758" strokeWidth="1.6" />
              <path d="M200 1L214 16L200 31L186 16Z" fill="#ffe3ae" stroke="#c59e4e" strokeWidth="1" />
            </svg>
          </div>
        </div>

        {/* =====================================================================
            REGION 2: SHARED CENTERED DECORATION CONTAINER (Below text divider)
            width: min(84vw, 340px) | aspect-ratio: 2.1 / 1
            ===================================================================== */}
        <div
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 z-[20]"
          style={{
            top: 'calc(47.4% + 22px)',
            width: 'min(84vw, 340px)',
            aspectRatio: '2.1 / 1',
          }}
        >
          <div className="relative w-full h-full">
            {/* Layer 1: Ribbon Tails behind flowers and seal (z-[1]) */}
            <div className="absolute inset-0 pointer-events-none z-[1]">
              {/* Left Ribbon Outer Positioning Wrapper */}
              <div
                className="absolute pointer-events-none"
                style={{
                  left: '-24%',
                  top: '0%',
                  width: '85%',
                  height: '100%',
                }}
              >
                <div
                  ref={ribbonLeftRef}
                  className="h-full w-full origin-left"
                  style={{ willChange: 'transform, opacity' }}
                >
                  <img
                    src="/invitation-6/assets/opening/opening-ribbon-left-v2.png"
                    alt=""
                    draggable={false}
                    className="h-full w-full object-contain pointer-events-none select-none"
                  />
                </div>
              </div>

              {/* Right Ribbon Outer Positioning Wrapper */}
              <div
                className="absolute pointer-events-none"
                style={{
                  right: '-24%',
                  top: '0%',
                  width: '85%',
                  height: '100%',
                }}
              >
                <div
                  ref={ribbonRightRef}
                  className="h-full w-full origin-right"
                  style={{ willChange: 'transform, opacity' }}
                >
                  <img
                    src="/invitation-6/assets/opening/opening-ribbon-right-v2.png"
                    alt=""
                    draggable={false}
                    className="h-full w-full object-contain pointer-events-none select-none"
                  />
                </div>
              </div>
            </div>

            {/* Preserved Animation Loop Hook Refs for Foliage */}
            <div ref={foliageLeftRef} className="hidden" aria-hidden="true" />
            <div ref={foliageRightRef} className="hidden" aria-hidden="true" />

            {/* Layer 2: Left Flowers (around 44% width, tucked slightly behind seal) */}
            <div
              className="absolute pointer-events-none z-[2]"
              style={{
                left: '6%',
                top: '5%',
                width: '44%',
                aspectRatio: '1 / 1',
              }}
            >
              <div
                ref={flowerLeftRef}
                className="h-full w-full origin-center"
                style={{ willChange: 'transform, opacity' }}
              >
                <img
                  src="/invitation-6/assets/opening/opening-flowers-left.png"
                  alt=""
                  draggable={false}
                  className="h-full w-full object-contain pointer-events-none select-none"
                />
              </div>
            </div>

            {/* Layer 2: Right Flowers (around 44% width, tucked slightly behind seal) */}
            <div
              className="absolute pointer-events-none z-[2]"
              style={{
                right: '6%',
                top: '5%',
                width: '44%',
                aspectRatio: '1 / 1',
              }}
            >
              <div
                ref={flowerRightRef}
                className="h-full w-full origin-center"
                style={{ willChange: 'transform, opacity' }}
              >
                <img
                  src="/invitation-6/assets/opening/opening-flowers-right.png"
                  alt=""
                  draggable={false}
                  className="h-full w-full object-contain pointer-events-none select-none"
                />
              </div>
            </div>

            {/* Layer 3: Central Interactive Embossed Seal (~28.5% width, centered, ~58% down) */}
            <div
              className="pointer-events-auto absolute z-[5] -translate-x-1/2 -translate-y-1/2"
              style={{
                left: '50%',
                top: '58%',
                width: '28.5%',
                aspectRatio: '1 / 1',
              }}
            >
              <button
                ref={sealBtnRef}
                type="button"
                onClick={startTimeline}
                onKeyDown={handleSealKeyDown}
                disabled={!isReady || isOpening}
                aria-label="Tap gold seal to open wedding invitation"
                className="relative m-0 h-full w-full cursor-pointer touch-manipulation rounded-full border-0 bg-transparent p-0 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#ffe3ae] disabled:cursor-default"
              >
                <div
                  ref={sealHaloRef}
                  className="pointer-events-none absolute inset-0 rounded-full opacity-0"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(255,222,130,.75) 0%, rgba(220,170,45,.4) 45%, transparent 72%)',
                    filter: 'blur(10px)',
                    willChange: 'transform, opacity',
                  }}
                  aria-hidden="true"
                />
                <div
                  ref={sealMotionRef}
                  className="flex h-full w-full items-center justify-center [perspective:800px]"
                  style={{ willChange: 'transform, opacity', transformOrigin: '50% 50%' }}
                >
                  <img
                    src="/invitation-6/assets/opening/opening-seal.png"
                    alt=""
                    draggable={false}
                    className="pointer-events-none h-full w-full object-contain drop-shadow-[0_6px_16px_rgba(0,0,0,0.45)]"
                    style={{ filter: 'url(#seal-dissolve-filter)' }}
                  />
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* REGION 3: Bottom Instruction ("Tap the seal to open") */}
        <div
          className="absolute left-1/2 -translate-x-1/2 pointer-events-none select-none z-[10] w-full text-center px-4"
          style={{
            top: 'calc(47.4% + 22px + min(40vw, 162px) + 26px)',
          }}
        >
          <p
            ref={tapTextRef}
            className="text-center text-[15px] sm:text-[16.5px] italic text-[#ffeed0] tracking-[0.04em] font-['Cormorant_Garamond',Georgia,serif] m-0"
            style={{ willChange: 'opacity' }}
          >
            Tap the seal to open
          </p>
        </div>
      </div>
    </section>
  );
};

export const OpeningInvitation = OpeningScreen;
export default OpeningScreen;
