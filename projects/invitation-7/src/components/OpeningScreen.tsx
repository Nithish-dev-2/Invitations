import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useReducedMotion } from 'framer-motion';

export interface OpeningScreenProps {
  bride?: string;
  groom?: string;
  onComplete?: () => void;
  onStart?: () => void;
  onRevealStart?: () => void;
  autoPlay?: boolean;
}

export const OpeningScreen: React.FC<OpeningScreenProps> = ({
  bride = 'Grace',
  groom = 'Daniel',
  onComplete,
  onStart,
  onRevealStart,
  autoPlay = false,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [isOpening, setIsOpening] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  // Dynamic layout measurements
  const [frameDimensions, setFrameDimensions] = useState({ w: 358, h: 812 });
  const [stageWidth, setStageWidth] = useState(390);
  const stageRef = useRef<HTMLElement>(null);
  const artScale = stageWidth / 928;

  // Container refs for measuring dimensions
  const frameContainerRef = useRef<HTMLDivElement>(null);
  const cornerFoliageRef = useRef<HTMLDivElement>(null);

  // Animation timeline state
  const animFrameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const hasTriggeredRevealRef = useRef(false);

  // Element DOM refs for zero-overhead direct property updates (60fps)
  const curtainWrapperRef = useRef<HTMLDivElement>(null);
  const sealBtnRef = useRef<HTMLButtonElement>(null);
  const sealMotionRef = useRef<HTMLDivElement>(null);
  const sealHaloRef = useRef<HTMLDivElement>(null);
  const sealImgRef = useRef<HTMLImageElement>(null);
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

  // Non-blocking background warmup for upcoming hero assets (deferred so opening screen loads instantly)
  useEffect(() => {
    const timer = setTimeout(() => {
      const heroAssets = [
        '/invitation-7/assets/hero/sky.webp',
        '/invitation-7/assets/hero/clouds.webp',
        '/invitation-7/assets/hero/church.webp',
        '/invitation-7/assets/hero/tree-left.webp',
        '/invitation-7/assets/hero/tree-right.webp',
        '/invitation-7/assets/hero/foreground.webp',
      ];
      heroAssets.forEach((url) => {
        const img = new Image();
        img.src = url;
      });
    }, 1200);

    // Lock body scrolling while opening overlay is displayed
    const originalBodyOverflow = document.body.style.overflow;
    const originalDocOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = originalBodyOverflow;
      document.documentElement.style.overflow = originalDocOverflow;
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, []);

  // Measure the actual viewport width. Art uses one stable 928px reference grid.
  // Its scale is independent of available flex height, preventing a tiny bouquet.
  useEffect(() => {
    const updateSizes = () => {
      if (stageRef.current) {
        const { width } = stageRef.current.getBoundingClientRect();
        if (width > 0) setStageWidth((old) => old === width ? old : width);
      }
      if (frameContainerRef.current) {
        const { width, height } = frameContainerRef.current.getBoundingClientRect();
        if (width > 0 && height > 0) {
          const w = Math.round(width), h = Math.round(height);
          setFrameDimensions((old) => old.w === w && old.h === h ? old : { w, h });
        }
      }
    };
    updateSizes();
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateSizes) : null;
    if (stageRef.current) observer?.observe(stageRef.current);
    if (frameContainerRef.current) observer?.observe(frameContainerRef.current);
    window.addEventListener('resize', updateSizes);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', updateSizes);
    };
  }, []);

  // Compute exact arched gold frame path from container dimensions
  const archFramePath = useMemo(() => {
    const w = frameDimensions.w;
    const h = frameDimensions.h;
    if (w <= 0 || h <= 0) return '';
    const m = 1;
    const x1 = m;
    const x2 = w - m;
    const wSpan = x2 - x1;
    const y1 = m;
    const y2 = h - m;
    const rBottom = Math.min(22, wSpan * 0.08);
    const archH = Math.min(wSpan * 0.30, h * 0.24);
    const cx = w / 2;
    const yLeft = y1 + archH;

    return [
      'M', x1, yLeft,
      'C', x1, y1 + archH * 0.35, cx - wSpan * 0.28, y1, cx, y1,
      'C', cx + wSpan * 0.28, y1, x2, y1 + archH * 0.35, x2, yLeft,
      'V', y2 - rBottom,
      'Q', x2, y2, x2 - rBottom, y2,
      'H', x1 + rBottom,
      'Q', x1, y2, x1, y2 - rBottom,
      'Z',
    ].join(' ');
  }, [frameDimensions.w, frameDimensions.h]);

  const handleFinish = useCallback(() => {
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    if (!hasTriggeredRevealRef.current) {
      hasTriggeredRevealRef.current = true;
      onRevealStart?.();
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
  }, [onComplete, onRevealStart]);

  // Main coordinated animation loop (2.0s crisp, cinematic transition)
  const startTimeline = useCallback(() => {
    if (isOpening || isCompleted) return;
    setIsOpening(true);
    onStart?.();

    if (shouldReduceMotion) {
      if (!hasTriggeredRevealRef.current) {
        hasTriggeredRevealRef.current = true;
        onRevealStart?.();
      }
      // Accessible reduced motion: gentle 0.6s crossfade
      if (curtainWrapperRef.current) {
        curtainWrapperRef.current.style.transition = 'opacity 0.6s ease';
        curtainWrapperRef.current.style.opacity = '0';
      }
      setTimeout(handleFinish, 600);
      return;
    }

    startTimeRef.current = performance.now();
    hasTriggeredRevealRef.current = false;

    const TOTAL_DURATION = 2.6; // Slightly slower, stately 2.6s reveal

    const tick = (now: number) => {
      if (!startTimeRef.current) startTimeRef.current = now;
      const elapsed = (now - startTimeRef.current) / 1000; // seconds

      // -----------------------------------------------------------------------
      // TRIGGER: 0.50s — HERO SECTION REVEAL STARTS AS CURTAIN OPENS
      // -----------------------------------------------------------------------
      if (elapsed >= 0.50 && !hasTriggeredRevealRef.current) {
        hasTriggeredRevealRef.current = true;
        onRevealStart?.();
      }

      // -----------------------------------------------------------------------
      // STAGE 1: 0.00–0.24s — SEAL GLOW & SCALE (Halo glow, scale 1.0 -> 1.04 -> 1.0)
      // -----------------------------------------------------------------------
      if (elapsed <= 0.24) {
        const glowPhase = Math.sin((elapsed / 0.24) * Math.PI); // 0 -> 1 -> 0
        const scaleVal = 1.0 + 0.04 * glowPhase;
        if (sealMotionRef.current) {
          sealMotionRef.current.style.transform = `scale(${scaleVal})`;
        }
        if (sealHaloRef.current) {
          sealHaloRef.current.style.opacity = (glowPhase * 0.85).toString();
          sealHaloRef.current.style.transform = `scale(${1.05 + 0.25 * glowPhase})`;
        }
      } else if (elapsed <= 0.32 && sealHaloRef.current) {
        sealHaloRef.current.style.opacity = '0';
      }

      // -----------------------------------------------------------------------
      // STAGE 2: 0.20–1.35s — SEAL FALL & PROCEDURAL SVG NOISE DISSOLVE
      // -----------------------------------------------------------------------
      if (elapsed >= 0.20 && elapsed <= 1.35) {
        const fallT = (elapsed - 0.20) / 1.15; // 0 -> 1
        const fallEase = fallT * fallT; // slight gravity acceleration
        const fallY = fallEase * 155; // CSS px fall
        const flutterX = Math.sin(fallT * 3.5 * Math.PI) * 14 * (1 - fallT * 0.35);
        const flutterZ = Math.sin(fallT * 3.0 * Math.PI) * 9 * (1 - fallT * 0.25);
        const flutterRotateX = Math.sin(fallT * 4.0 * Math.PI) * 16;
        const flutterRotateY = Math.cos(fallT * 3.0 * Math.PI) * 10;

        if (sealMotionRef.current) {
          sealMotionRef.current.style.transform = `translate3d(${flutterX.toFixed(2)}px, ${fallY.toFixed(2)}px, 0) rotateX(${flutterRotateX.toFixed(1)}deg) rotateY(${flutterRotateY.toFixed(1)}deg) rotateZ(${flutterZ.toFixed(1)}deg)`;
        }

        // Dissolve in latter half of fall (0.60s to 1.35s)
        // ponytail: SVG noise-dissolve filter removed (re-rasterised every frame = lag on phones); opacity fade only
        if (elapsed >= 0.60) {
          const dissolveT = (elapsed - 0.60) / 0.75; // 0 -> 1
          const sealOpacity = Math.max(0, 1.0 - Math.pow(dissolveT, 1.2));
          if (sealMotionRef.current) {
            sealMotionRef.current.style.opacity = sealOpacity.toFixed(3);
          }
        }
      } else if (elapsed > 1.35 && sealMotionRef.current) {
        sealMotionRef.current.style.opacity = '0';
        sealMotionRef.current.style.pointerEvents = 'none';
      }

      // -----------------------------------------------------------------------
      // STAGE 3: 0.22–1.15s — FLOWERS AND FOLIAGE SEPARATE & FADE
      // -----------------------------------------------------------------------
      if (elapsed >= 0.22 && elapsed <= 1.15) {
        const leftFlowerT = Math.min(1, (elapsed - 0.22) / 0.93);
        const leftFlowerEase = 1 - Math.pow(1 - leftFlowerT, 2);
        const rot = -20 * leftFlowerEase;
        const shiftX = -38 * leftFlowerEase;
        const shiftY = 12 * leftFlowerEase;
        const opacity = Math.max(0, 1 - leftFlowerEase);
        if (flowerLeftRef.current) {
          flowerLeftRef.current.style.transform = `translate3d(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg)`;
          flowerLeftRef.current.style.opacity = opacity.toFixed(3);
        }
      } else if (elapsed > 1.15 && flowerLeftRef.current) {
        flowerLeftRef.current.style.opacity = '0';
      }

      if (elapsed >= 0.26 && elapsed <= 1.20) {
        const rightFlowerT = Math.min(1, (elapsed - 0.26) / 0.94);
        const rightFlowerEase = 1 - Math.pow(1 - rightFlowerT, 2);
        const rot = 20 * rightFlowerEase;
        const shiftX = 38 * rightFlowerEase;
        const shiftY = 12 * rightFlowerEase;
        const opacity = Math.max(0, 1 - rightFlowerEase);
        if (flowerRightRef.current) {
          flowerRightRef.current.style.transform = `translate3d(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg)`;
          flowerRightRef.current.style.opacity = opacity.toFixed(3);
        }
      } else if (elapsed > 1.20 && flowerRightRef.current) {
        flowerRightRef.current.style.opacity = '0';
      }

      // Foliage shift toward outer edges and fade (0.24s to 1.10s)
      if (elapsed >= 0.24 && elapsed <= 1.10) {
        const folT = (elapsed - 0.24) / 0.86;
        const folEase = folT * folT;
        const leftShift = -32 * folEase;
        const rightShift = 32 * folEase;
        const folOpacity = Math.max(0, 1 - folT);
        if (foliageLeftRef.current) {
          foliageLeftRef.current.style.transform = `translate3d(${leftShift.toFixed(1)}px, 0, 0)`;
          foliageLeftRef.current.style.opacity = folOpacity.toFixed(3);
        }
        if (foliageRightRef.current) {
          foliageRightRef.current.style.transform = `translate3d(${rightShift.toFixed(1)}px, 0, 0)`;
          foliageRightRef.current.style.opacity = folOpacity.toFixed(3);
        }
      } else if (elapsed > 1.10) {
        if (foliageLeftRef.current) foliageLeftRef.current.style.opacity = '0';
        if (foliageRightRef.current) foliageRightRef.current.style.opacity = '0';
      }

      // -----------------------------------------------------------------------
      // STAGE 4: 0.26–1.20s — RIBBONS PULL APART TO CLEAR VIEWPORT
      // -----------------------------------------------------------------------
      if (elapsed >= 0.26 && elapsed <= 1.20) {
        const ribT = (elapsed - 0.26) / 0.94;
        const ribEase = ribT < 0.5 ? 2 * ribT * ribT : 1 - Math.pow(-2 * ribT + 2, 2) / 2;
        const leftRibbonX = -120 * ribEase;
        const rightRibbonX = 120 * ribEase;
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
      } else if (elapsed > 1.20) {
        if (ribbonLeftRef.current) ribbonLeftRef.current.style.opacity = '0';
        if (ribbonRightRef.current) ribbonRightRef.current.style.opacity = '0';
      }

      // -----------------------------------------------------------------------
      // STAGE 5: 0.24–0.88s — TEXT, CROSS, FRAME & CORNERS FADE GENTLY
      // -----------------------------------------------------------------------
      if (elapsed >= 0.24 && elapsed <= 0.88) {
        const textT = (elapsed - 0.24) / 0.64;
        const textOpacity = Math.max(0, 1 - textT);
        if (textGroupRef.current) textGroupRef.current.style.opacity = textOpacity.toFixed(3);
        if (frameGroupRef.current) frameGroupRef.current.style.opacity = textOpacity.toFixed(3);
        if (tapTextRef.current) tapTextRef.current.style.opacity = textOpacity.toFixed(3);
        if (cornerFoliageRef.current) cornerFoliageRef.current.style.opacity = textOpacity.toFixed(3);
      } else if (elapsed > 0.88) {
        if (textGroupRef.current) textGroupRef.current.style.opacity = '0';
        if (frameGroupRef.current) frameGroupRef.current.style.opacity = '0';
        if (tapTextRef.current) tapTextRef.current.style.opacity = '0';
        if (cornerFoliageRef.current) cornerFoliageRef.current.style.opacity = '0';
      }

      // -----------------------------------------------------------------------
      // STAGE 6: 0.55–2.20s — BOTTOM-TO-TOP REVEAL (Stage curtain lifting upward)
      // -----------------------------------------------------------------------
      if (elapsed >= 0.55 && elapsed <= 2.20) {
        const revealT = (elapsed - 0.55) / 1.65;
        const liftEase = revealT < 0.5 ? 2 * revealT * revealT : 1 - Math.pow(-2 * revealT + 2, 2) / 2;

        // GPU-only curtain lift: a static feathered mask set once, then the layer is translated up.
        // (Rewriting mask-image every frame forced a full-screen repaint = the opening lag.)
        const el = curtainWrapperRef.current;
        if (el) {
          if (!el.style.maskImage) {
            const featherMask = 'linear-gradient(to bottom, #000 0%, #000 90%, transparent 100%)';
            el.style.maskImage = featherMask;
            el.style.webkitMaskImage = featherMask;
          }
          el.style.transform = `translate3d(0, ${(-liftEase * 112).toFixed(2)}%, 0)`;
          el.style.opacity = (1.0 - liftEase * 0.15).toFixed(3);
        }
      } else if (elapsed > 2.20 && curtainWrapperRef.current) {
        curtainWrapperRef.current.style.opacity = '0';
        curtainWrapperRef.current.style.display = 'none';
      }

      // -----------------------------------------------------------------------
      // STAGE 7: 0.80–2.50s — CLOUD HANDOFF
      // -----------------------------------------------------------------------
      if (elapsed >= 0.80 && elapsed <= 2.50) {
        const cloudT = (elapsed - 0.80) / 1.70;
        let cloudOpacity = 0;
        if (cloudT <= 0.45) {
          cloudOpacity = (cloudT / 0.45) * 0.55;
        } else {
          cloudOpacity = 0.55 * (1 - (cloudT - 0.45) / 0.55);
        }
        const cloudDriftY = -34 * cloudT;

        if (cloudLayerRef.current) {
          cloudLayerRef.current.style.transform = `translate3d(0, ${cloudDriftY.toFixed(1)}px, 0)`;
          cloudLayerRef.current.style.opacity = Math.max(0, cloudOpacity).toFixed(3);
        }
      } else if (elapsed > 2.50 && cloudLayerRef.current) {
        cloudLayerRef.current.style.opacity = '0';
      }

      if (elapsed >= TOTAL_DURATION) {
        handleFinish();
        return;
      }

      animFrameRef.current = requestAnimationFrame(tick);
    };

    animFrameRef.current = requestAnimationFrame(tick);
  }, [isOpening, isCompleted, shouldReduceMotion, handleFinish, onRevealStart]);

  useEffect(() => {
    if (autoPlay && !isOpening) {
      startTimeline();
    }
  }, [autoPlay, isOpening, startTimeline]);

  const handleSealKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      startTimeline();
    }
  };

  if (isCompleted) {
    return null;
  }

  // Reusable sizing helpers for the fixed reference artwork grid.
  const scaled = (designPx: number) => `${designPx * artScale}px`;

  return (
    <section
      ref={stageRef}
      onClick={startTimeline}
      className="fixed top-0 left-1/2 -translate-x-1/2 z-50 h-[var(--app-h,100svh)] w-[var(--app-w)] overflow-hidden isolate select-none cursor-pointer touch-manipulation"
      aria-label="Wedding Invitation Opening Screen — Tap anywhere to open"
      role="button"
      tabIndex={0}
      onKeyDown={handleSealKeyDown}
    >
      {/* Keep this separate from the curtain for the original cloud handoff. */}
      <div ref={cloudLayerRef}
        className="pointer-events-none absolute inset-0 z-20 opacity-0"
        style={{ willChange: 'opacity, transform' }} aria-hidden="true">
        <img decoding="async" src="/invitation-7/assets/opening/opening-clouds.webp" alt="" draggable={false}
          className="h-full w-full object-cover" />
      </div>

      <div ref={curtainWrapperRef}
        className="relative z-10 h-full w-full overflow-hidden"
        style={{ willChange: 'transform, opacity' }}>
        <img decoding="async" src="/invitation-7/assets/opening/opening-background.webp" alt="" draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center animate-opening-bg" />
        <img decoding="async" src="/invitation-7/assets/opening/opening-clouds.webp" alt="" draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-screen animate-opening-clouds" />

        {/* Gold frame: reference insets ~4.7% horizontally and 3% vertically. */}
        <div ref={frameContainerRef} className="pointer-events-none absolute z-[2]"
          style={{
            top: 'calc(3% + env(safe-area-inset-top, 0px))',
            bottom: 'calc(3% + env(safe-area-inset-bottom, 0px))',
            left: 'calc(4.7% + env(safe-area-inset-left, 0px))',
            right: 'calc(4.7% + env(safe-area-inset-right, 0px))',
          }}>
          <svg ref={(node) => { frameGroupRef.current = node; }}
            className="h-full w-full overflow-visible" fill="none"
            viewBox={`0 0 ${frameDimensions.w} ${frameDimensions.h}`}
            aria-hidden="true" style={{ willChange: 'opacity' }}>
            <defs>
              <linearGradient id="openingFrameGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#dfb758" />
                <stop offset="35%" stopColor="#ffe3ae" />
                <stop offset="70%" stopColor="#c59e4e" />
                <stop offset="100%" stopColor="#ba8240" />
              </linearGradient>
            </defs>
            <path d={archFramePath} stroke="url(#openingFrameGold)"
              strokeWidth="1.8" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>

        {/* Decorative corner leaves: Top-Left & Bottom-Right */}
        <div
          ref={cornerFoliageRef}
          className="pointer-events-none absolute inset-0 z-[4]"
          style={{ willChange: 'opacity' }}
          aria-hidden="true"
        >
          {/* Top-Left Corner Leaves (22-26% visible width, facing natural direction) */}
          <div
            className="absolute top-0 left-0 pointer-events-none"
            style={{
              width: 'clamp(85px, 24vw, 130px)',
              aspectRatio: '1 / 1',
            }}
          >
            <div className="w-full h-full animate-opening-leaf-tl origin-top-left">
              <img decoding="async"
                src="/invitation-7/assets/opening/opening-leaves-top-left.webp"
                alt=""
                draggable={false}
                className="h-full w-full object-contain pointer-events-none select-none"
              />
            </div>
          </div>

          {/* Bottom-Right Corner Leaves (22-26% visible width, facing natural direction) */}
          <div
            className="absolute bottom-0 right-0 pointer-events-none"
            style={{
              width: 'clamp(85px, 24vw, 130px)',
              aspectRatio: '1 / 1',
            }}
          >
            <div className="w-full h-full animate-opening-leaf-br origin-bottom-right">
              <img decoding="async"
                src="/invitation-7/assets/opening/opening-leaves-bottom-right.webp"
                alt=""
                draggable={false}
                className="h-full w-full object-contain pointer-events-none select-none"
              />
            </div>
          </div>
        </div>

        {/* =====================================================================
            SHARED CENTERED DECORATION CONTAINER (Below text divider)
            width: min(84vw, 340px) | aspect-ratio: 2.1 / 1
            ===================================================================== */}
        <div
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 z-[6]"
          style={{
            top: 'calc(47.4% + clamp(14px, 2.5vh, 22px))',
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
                  <div className="w-full h-full animate-opening-ribbon-l origin-right">
                    <img decoding="async"
                      src="/invitation-7/assets/opening/opening-ribbon-left-v2.webp"
                      alt=""
                      draggable={false}
                      className="h-full w-full object-contain pointer-events-none select-none"
                    />
                  </div>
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
                  <div className="w-full h-full animate-opening-ribbon-r origin-left">
                    <img decoding="async"
                      src="/invitation-7/assets/opening/opening-ribbon-right-v2.webp"
                      alt=""
                      draggable={false}
                      className="h-full w-full object-contain pointer-events-none select-none"
                    />
                  </div>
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
                <div className="w-full h-full animate-opening-flower-l origin-right">
                  <img decoding="async"
                    src="/invitation-7/assets/opening/opening-flowers-left.webp"
                    alt=""
                    draggable={false}
                    className="h-full w-full object-contain pointer-events-none select-none"
                  />
                </div>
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
                <div className="w-full h-full animate-opening-flower-r origin-left">
                  <img decoding="async"
                    src="/invitation-7/assets/opening/opening-flowers-right.webp"
                    alt=""
                    draggable={false}
                    className="h-full w-full object-contain pointer-events-none select-none"
                  />
                </div>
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
                disabled={isOpening}
                aria-label="Tap gold seal to open wedding invitation"
                className="relative m-0 h-full w-full cursor-pointer touch-manipulation rounded-full border-0 bg-transparent p-0 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#ffe3ae] disabled:cursor-default"
              >
                <div
                  ref={sealHaloRef}
                  className="pointer-events-none absolute inset-0 rounded-full opacity-0"
                  style={{
                    background: 'radial-gradient(circle, rgba(255,222,130,.75) 0%, rgba(220,170,45,.4) 45%, transparent 72%)',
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
                  <img decoding="async"
                    ref={sealImgRef}
                    src="/invitation-7/assets/opening/opening-seal.webp"
                    alt=""
                    draggable={false}
                    className="pointer-events-none h-full w-full object-contain drop-shadow-[0_6px_16px_rgba(0,0,0,0.45)]"
                    style={{ filter: 'none' }}
                  />
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* A single reference-positioned typographic layer: no justify-between. */}
        <div ref={textGroupRef}
          className="pointer-events-none absolute inset-0 z-[9] select-none text-center text-[#fffdf7]"
          style={{ willChange: 'opacity' }}>
          <p className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-['Montserrat',sans-serif] uppercase"
            style={{ top: '18%', fontSize: scaled(28), letterSpacing: scaled(6), color: '#f7eedf' }}>
            With all our hearts,
          </p>
          <h1 className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-normal"
            style={{
              top: '28.8%', fontFamily: "'Gabrielle', cursive, Georgia, serif",
              fontSize: scaled(155), lineHeight: 1.15,
              textShadow: '0 2px 12px rgba(0,0,0,.13)'
            }}>
            You are invited
          </h1>
          <p className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap italic font-['Cormorant_Garamond',Georgia,serif]"
            style={{ top: '36.5%', fontSize: scaled(43), color: '#f7eedf' }}>
            to celebrate our wedding
          </p>
          <h2 className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-normal font-['Cormorant_Garamond',Georgia,serif]"
            style={{ top: '42.4%', fontSize: scaled(95), lineHeight: 1.08, letterSpacing: scaled(2) }}>
            {groom} &amp; {bride}
          </h2>
          <svg className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ top: '47.4%', width: scaled(298), height: scaled(22) }}
            viewBox="0 0 400 32" fill="none" aria-hidden="true">
            <path d="M0 16H170M230 16H400" stroke="#ffe3ae" strokeWidth="2" />
            <path d="M200 1L214 16L200 31L186 16Z" fill="#ffe3ae" stroke="#c59e4e" />
          </svg>
        </div>

        {/* Tap Instruction (Interactive so tapping text also opens the invitation) */}
        <p
          ref={tapTextRef}
          onClick={startTimeline}
          className="pointer-events-auto cursor-pointer absolute left-1/2 z-[9] -translate-x-1/2 whitespace-nowrap text-center italic font-['Cormorant_Garamond',Georgia,serif] select-none touch-manipulation"
          style={{
            top: 'calc(47.4% + clamp(14px, 2.5vh, 22px) + min(38vw, 155px) + clamp(16px, 2.8vh, 26px))',
            fontSize: scaled(41),
            color: '#ffeed0',
            willChange: 'opacity',
          }}
        >
          Tap the seal to open
        </p>
      </div>
    </section>
  );
};

export default OpeningScreen;
