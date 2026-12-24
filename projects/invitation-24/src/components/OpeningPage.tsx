import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ButterflySprite } from './ButterflySprite';
import { clampUnit, useParallaxSensors } from '../utils/sensorParallax';
import './opening-page.css';

export interface OpeningPageProps {
  groomName?: string;
  brideName?: string;
  isOpened?: boolean;
  onOpen: () => void;
}

const OPENING_ASSETS = {
  sky: '/invitation-24/assets/opening/sky.webp',
  clouds: '/invitation-24/assets/opening/clouds.png',
  temple: '/invitation-24/assets/opening/temple-courtyard.png',
  branches: '/invitation-24/assets/opening/foreground-branches.png',
  plaque: '/invitation-24/assets/opening/lotus-plaque.webp',
  heartSwoosh: '/invitation-24/assets/opening/heart-swoosh.webp',
} as const;

/** Shared 719 × 1600 aspect ratio with ~14% overscan to conceal deeper 3D gyro tilt, drift & foreground parallax edges. */
const STAGE_OVERSCAN_STYLE: React.CSSProperties = {
  width: 'calc(max(100cqw, 44.9375cqh) * 1.14)',
  height: 'calc(max(100cqh, 222.5313cqw) * 1.14)',
};

/** Center of the sunlit gopuram archway entrance in the 719 × 1600 painting for camera push-in. */
const TEMPLE_ENTRANCE_ORIGIN = '81.5% 83.5%';

interface OpeningButterflyConfig {
  id: number;
  startXPct: number;
  startYPct: number;
  size: number;
  variant: 'cream-gold' | 'blush-coral';
  cadence: 'gentle' | 'lively' | 'dreamy';
  dx1: number;
  dy1: number;
  rot1: number;
  dx2: number;
  dy2: number;
  rot2: number;
  duration: number;
  delay: number;
}

const OPENING_BUTTERFLIES: readonly OpeningButterflyConfig[] = [
  { id: 1, startXPct: 19, startYPct: 18, size: 28, variant: 'cream-gold', cadence: 'lively', dx1: 48, dy1: -16, rot1: 16, dx2: -14, dy2: 20, rot2: -12, duration: 9.2, delay: 0.0 },
  { id: 2, startXPct: 76, startYPct: 15, size: 23, variant: 'blush-coral', cadence: 'gentle', dx1: -56, dy1: 22, rot1: -18, dx2: -94, dy2: -10, rot2: -8, duration: 10.8, delay: 0.8 },
  { id: 3, startXPct: 28, startYPct: 61, size: 24, variant: 'cream-gold', cadence: 'dreamy', dx1: 68, dy1: -26, rot1: 18, dx2: 118, dy2: 12, rot2: 10, duration: 11.8, delay: 1.6 },
];

interface QuickToBank {
  sceneRotY: gsap.QuickToFunc;
  sceneRotX: gsap.QuickToFunc;
  skyX: gsap.QuickToFunc;
  skyY: gsap.QuickToFunc;
  cloudsX: gsap.QuickToFunc;
  cloudsY: gsap.QuickToFunc;
  templeX: gsap.QuickToFunc;
  templeY: gsap.QuickToFunc;
  branchesX: gsap.QuickToFunc;
  branchesY: gsap.QuickToFunc;
  branchesRotZ: gsap.QuickToFunc;
  butterfliesX: gsap.QuickToFunc;
  butterfliesY: gsap.QuickToFunc;
  uiX: gsap.QuickToFunc;
  uiY: gsap.QuickToFunc;
  uiRotY: gsap.QuickToFunc;
  ctaX: gsap.QuickToFunc;
  ctaY: gsap.QuickToFunc;
}

function preloadAndDecode(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = src;
    const done = () => resolve();

    if (img.complete && img.naturalWidth > 0) {
      if (typeof img.decode === 'function') {
        img.decode().then(done).catch(done);
      } else {
        done();
      }
      return;
    }

    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(done).catch(done);
      } else {
        done();
      }
    };
    img.onerror = done;
  });
}

/**
 * Interactive fullscreen wedding cover for Karthik & Ananya.
 * Ordered depth layers in a shared 719 × 1600 coordinate stage with gyroscope & pointer parallax,
 * foliage sway, fluttering butterflies, Framer Motion text reveal, and a ~1.5s courtyard push-in.
 */
export const OpeningPage: React.FC<OpeningPageProps> = ({
  groomName = 'Karthik',
  brideName = 'Ananya',
  isOpened = false,
  onOpen,
}) => {
  const prefersReducedMotion = Boolean(useReducedMotion());

  const [assetsReady, setAssetsReady] = useState(false);
  const [showUi, setShowUi] = useState(!isOpened);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);

  // Camera dolly-in wrappers (Layer level — animated exclusively on Tap to Open)
  const skyCamRef = useRef<HTMLDivElement>(null);
  const cloudsCamRef = useRef<HTMLDivElement>(null);
  const templeCamRef = useRef<HTMLDivElement>(null);
  const branchesCamRef = useRef<HTMLDivElement>(null);
  const butterfliesCamRef = useRef<HTMLDivElement>(null);

  // 3D Stage perspective tilt + per-layer parallax wrappers (driven via gsap.quickTo)
  const stage3DTiltRef = useRef<HTMLDivElement>(null);
  const skyTiltRef = useRef<HTMLDivElement>(null);
  const cloudsTiltRef = useRef<HTMLDivElement>(null);
  const templeTiltRef = useRef<HTMLDivElement>(null);
  const branchesTiltRef = useRef<HTMLDivElement>(null);
  const butterfliesTiltRef = useRef<HTMLDivElement>(null);
  const uiTiltRef = useRef<HTMLDivElement>(null);
  const ctaTiltRef = useRef<HTMLDivElement>(null);

  // Environmental ambient animation wrappers (innermost — never touch tilt/camera transforms)
  const cloudsDriftRef = useRef<HTMLDivElement>(null);
  const branchesSwayRef = useRef<HTMLDivElement>(null);
  const butterflyRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lightVeilRef = useRef<HTMLDivElement>(null);

  // Refs avoiding any React state churn on 60Hz sensor/pointer callbacks
  const quickBankRef = useRef<QuickToBank | null>(null);
  const latestNormTiltRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const latestGainRef = useRef(1);
  const parallaxBoostRef = useRef(1);
  const transitionStartedRef = useRef(false);
  const openTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const ambientCtxRef = useRef<gsap.Context | null>(null);

  // 1. Preload & decode all opening artwork assets before triggering entrance
  useEffect(() => {
    let active = true;
    const safetyTimer = window.setTimeout(() => {
      if (active) setAssetsReady(true);
    }, 1800);

    const urls = Object.values(OPENING_ASSETS);
    Promise.all(urls.map(preloadAndDecode)).then(() => {
      if (!active) return;
      window.clearTimeout(safetyTimer);
      setAssetsReady(true);
    });

    return () => {
      active = false;
      window.clearTimeout(safetyTimer);
    };
  }, []);

  // Apply normalized tilt vector [-1, 1] directly via gsap.quickTo (zero React re-renders)
  const applyParallax = useCallback((normX: number, normY: number, gain = latestGainRef.current) => {
    const bank = quickBankRef.current;
    if (!bank) return;

    const clampedX = clampUnit(normX);
    const clampedY = clampUnit(normY);
    latestNormTiltRef.current = { x: clampedX, y: clampedY };
    latestGainRef.current = gain;

    const boost = parallaxBoostRef.current;
    const g = gain;

    // Vivid opposing 5-plane parallax separation:
    // Distant sky & clouds (+X/+Y) drift opposite midground temple & front UI/branches (-X/-Y)
    bank.sceneRotY(clampedX * 4.2 * Math.min(g, 1.48));
    bank.sceneRotX(-clampedY * 3.2 * Math.min(g, 1.48));
    bank.skyX(clampedX * 8 * g);
    bank.skyY(clampedY * 5 * g);
    bank.cloudsX(clampedX * 13 * g);
    bank.cloudsY(clampedY * 7.5 * g);
    bank.templeX(-clampedX * 17 * g);
    bank.templeY(-clampedY * 10 * g);
    bank.branchesX(-clampedX * 29 * g * boost);
    bank.branchesY(-clampedY * 18 * g * boost);
    bank.branchesRotZ(clampedX * 1.3 * g);
    bank.butterfliesX(-clampedX * 24 * g * boost);
    bank.butterfliesY(-clampedY * 14 * g * boost);
    bank.uiX(-clampedX * 25 * g);
    bank.uiY(-clampedY * 14 * g);
    bank.uiRotY(clampedX * 3.6 * g);
    bank.ctaX(-clampedX * 9 * g);
    bank.ctaY(-clampedY * 5 * g);
  }, []);

  // 3. Set up GSAP quickTo interpolators & living painted environment animations
  useLayoutEffect(() => {
    if (prefersReducedMotion) return;

    const stage3DTilt = stage3DTiltRef.current;
    const skyTilt = skyTiltRef.current;
    const cloudsTilt = cloudsTiltRef.current;
    const templeTilt = templeTiltRef.current;
    const branchesTilt = branchesTiltRef.current;
    const butterfliesTilt = butterfliesTiltRef.current;
    const uiTilt = uiTiltRef.current;
    const ctaTilt = ctaTiltRef.current;

    if (
      !stage3DTilt ||
      !skyTilt ||
      !cloudsTilt ||
      !templeTilt ||
      !branchesTilt ||
      !butterfliesTilt ||
      !uiTilt ||
      !ctaTilt
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(stage3DTilt, {
        transformPerspective: 960,
        transformStyle: 'preserve-3d',
        force3D: true,
      });
      gsap.set(
        [skyTilt, cloudsTilt, templeTilt, branchesTilt, butterfliesTilt, uiTilt, ctaTilt],
        { force3D: true },
      );
      const opts: gsap.TweenVars = { duration: 0.28, ease: 'power2.out' };
      quickBankRef.current = {
        sceneRotY: gsap.quickTo(stage3DTilt, 'rotationY', opts),
        sceneRotX: gsap.quickTo(stage3DTilt, 'rotationX', opts),
        skyX: gsap.quickTo(skyTilt, 'x', opts),
        skyY: gsap.quickTo(skyTilt, 'y', opts),
        cloudsX: gsap.quickTo(cloudsTilt, 'x', opts),
        cloudsY: gsap.quickTo(cloudsTilt, 'y', opts),
        templeX: gsap.quickTo(templeTilt, 'x', opts),
        templeY: gsap.quickTo(templeTilt, 'y', opts),
        branchesX: gsap.quickTo(branchesTilt, 'x', opts),
        branchesY: gsap.quickTo(branchesTilt, 'y', opts),
        branchesRotZ: gsap.quickTo(branchesTilt, 'rotation', opts),
        butterfliesX: gsap.quickTo(butterfliesTilt, 'x', opts),
        butterfliesY: gsap.quickTo(butterfliesTilt, 'y', opts),
        uiX: gsap.quickTo(uiTilt, 'x', opts),
        uiY: gsap.quickTo(uiTilt, 'y', opts),
        uiRotY: gsap.quickTo(uiTilt, 'rotationY', opts),
        ctaX: gsap.quickTo(ctaTilt, 'x', opts),
        ctaY: gsap.quickTo(ctaTilt, 'y', opts),
      };

      // Subtle drifting sunlit clouds (confined cleanly inside extra overscan buffer)
      if (cloudsDriftRef.current) {
        gsap.fromTo(
          cloudsDriftRef.current,
          { x: -13, y: -3 },
          {
            x: 13,
            y: 3,
            duration: 18,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            force3D: true,
          },
        );
      }

      // Gentle foliage breeze pivoted at upper-left tree trunk anchor
      if (branchesSwayRef.current) {
        gsap.set(branchesSwayRef.current, { transformOrigin: '4% 12%', force3D: true });
        gsap.to(branchesSwayRef.current, {
          rotation: 1.85,
          x: 4,
          y: 3.2,
          duration: 4.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      // Flying butterflies fluttering naturally near the white blossoms & courtyard sky
      OPENING_BUTTERFLIES.forEach((b, idx) => {
        const el = butterflyRefs.current[idx];
        if (!el) return;

        const bTl = gsap.timeline({ repeat: -1, yoyo: true, delay: b.delay });
        bTl
          .set(el, { x: 0, y: 0, rotation: b.rot2 * 0.5, scale: 0.94, force3D: true })
          .to(el, {
            x: b.dx1,
            y: b.dy1,
            rotation: b.rot1,
            scale: 1.04,
            duration: b.duration * 0.48,
            ease: 'sine.inOut',
          })
          .to(el, {
            x: b.dx2,
            y: b.dy2,
            rotation: b.rot2,
            scale: 0.96,
            duration: b.duration * 0.52,
            ease: 'sine.inOut',
          });
      });
    });

    ambientCtxRef.current = ctx;

    return () => {
      quickBankRef.current = null;
      ctx.revert();
      ambientCtxRef.current = null;
    };
  }, [prefersReducedMotion]);

  // 4. Shared gimbal-free DeviceOrientation + DeviceMotion fallback + touch/cursor parallax
  useParallaxSensors({
    disabled: prefersReducedMotion || isTransitioning,
    enableTouchDrag: true,
    getBounds: () => sectionRef.current?.getBoundingClientRect(),
    getTouchTarget: () => sectionRef.current,
    sensorGain: 1.45,
    cursorGain: 1.48,
    onTilt: applyParallax,
  });

  // Cleanup active GSAP open timeline on unmount
  useEffect(() => {
    return () => {
      openTimelineRef.current?.kill();
      openTimelineRef.current = null;
    };
  }, []);

  // 5. Tap to Open (~1.5s cinematic push-in toward sunlit temple archway + sunlit portal dissolve)
  const handleTapToOpen = useCallback(() => {
    if (transitionStartedRef.current) return;
    transitionStartedRef.current = true;
    setIsTransitioning(true);
    setShowUi(false);

    if (prefersReducedMotion) {
      onOpen();
      return;
    }

    openTimelineRef.current?.kill();
    let openedTriggered = false;
    const triggerOpenOnce = () => {
      if (openedTriggered) return;
      openedTriggered = true;
      onOpen();
    };

    const proxy = { boost: 1 };
    const tl = gsap.timeline({
      onComplete: triggerOpenOnce,
    });
    openTimelineRef.current = tl;

    // Slightly amplify foreground parallax while camera dollies toward temple gateway
    tl.to(
      proxy,
      {
        boost: 1.55,
        duration: 0.9,
        ease: 'power2.out',
        onUpdate: () => {
          parallaxBoostRef.current = proxy.boost;
          const { x, y } = latestNormTiltRef.current;
          applyParallax(x, y);
        },
      },
      0,
    );

    if (skyCamRef.current) {
      tl.to(
        skyCamRef.current,
        {
          scale: 1.12,
          transformOrigin: TEMPLE_ENTRANCE_ORIGIN,
          duration: 1.18,
          ease: 'power2.in',
          force3D: true,
        },
        0,
      );
    }

    if (cloudsCamRef.current) {
      tl.to(
        cloudsCamRef.current,
        {
          scale: 1.24,
          x: 20,
          transformOrigin: TEMPLE_ENTRANCE_ORIGIN,
          duration: 1.18,
          ease: 'power2.in',
          force3D: true,
        },
        0,
      );
    }

    if (templeCamRef.current) {
      tl.to(
        templeCamRef.current,
        {
          scale: 2.38,
          transformOrigin: TEMPLE_ENTRANCE_ORIGIN,
          duration: 1.18,
          ease: 'power2.in',
          force3D: true,
        },
        0,
      );
    }

    if (branchesCamRef.current) {
      tl.to(
        branchesCamRef.current,
        {
          scale: 2.18,
          x: -115,
          y: -88,
          opacity: 0,
          transformOrigin: TEMPLE_ENTRANCE_ORIGIN,
          duration: 1.05,
          ease: 'power2.in',
          force3D: true,
        },
        0,
      );
    }

    if (butterfliesCamRef.current) {
      tl.to(
        butterfliesCamRef.current,
        {
          scale: 1.48,
          opacity: 0.6,
          transformOrigin: TEMPLE_ENTRANCE_ORIGIN,
          duration: 1.18,
          ease: 'power2.in',
          force3D: true,
        },
        0,
      );
    }

    // Soft sunlit golden-daylight archway glow peaking cleanly as camera enters doorway
    if (lightVeilRef.current) {
      tl.fromTo(
        lightVeilRef.current,
        { opacity: 0 },
        {
          opacity: 0.94,
          duration: 0.48,
          ease: 'power2.inOut',
        },
        0.7,
      );
    }

    // Hand over while forward camera momentum is still active for a continuous lens dissolve
    tl.call(triggerOpenOnce, [], 1.04);
  }, [applyParallax, onOpen, prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label={`Opening wedding invitation cover for ${groomName} and ${brideName}`}
      className="relative h-[100dvh] w-full overflow-hidden bg-[#1e88e5] select-none [container-type:size]"
    >
      {/* Shared 719 × 1600 Proportional Cover Stage with ~12% Overscan & 3D Diorama Perspective */}
      <div
        className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500 ${
          assetsReady ? 'opacity-100' : 'opacity-0'
        }`}
        style={STAGE_OVERSCAN_STYLE}
      >
        <div ref={stage3DTiltRef} className="relative h-full w-full will-change-transform">
        {/* LAYER 1: Sky & Clouds Background (ordered back to front) */}
        <div ref={skyCamRef} className="absolute inset-0 z-10 will-change-transform">
          <div ref={skyTiltRef} className="h-full w-full will-change-transform">
            <img
              src={OPENING_ASSETS.sky}
              alt=""
              aria-hidden="true"
              draggable={false}
              className="h-full w-full scale-[1.03] object-fill"
            />
          </div>
        </div>

        <div ref={cloudsCamRef} className="absolute inset-0 z-[15] will-change-transform">
          <div ref={cloudsTiltRef} className="h-full w-full will-change-transform">
            <div ref={cloudsDriftRef} className="h-full w-full scale-[1.06] will-change-transform">
              <img
                src={OPENING_ASSETS.clouds}
                alt=""
                aria-hidden="true"
                draggable={false}
                className="h-full w-full object-fill"
              />
            </div>
          </div>
        </div>

        {/* LAYER 2: South Indian Temple Architecture & Courtyard */}
        <div ref={templeCamRef} className="absolute inset-0 z-20 will-change-transform">
          <div ref={templeTiltRef} className="h-full w-full will-change-transform">
            <img
              src={OPENING_ASSETS.temple}
              alt="Sunlit carved South Indian temple gopuram and courtyard"
              draggable={false}
              className="h-full w-full scale-[1.04] object-fill"
            />
          </div>
        </div>

        {/* LAYER 3: Foreground Tree Branches & White Flowers (overscan-bled from top-left trunk) */}
        <div ref={branchesCamRef} className="absolute inset-0 z-30 will-change-[transform,opacity]">
          <div ref={branchesTiltRef} className="h-full w-full will-change-transform">
            <div ref={branchesSwayRef} className="h-full w-full will-change-transform">
              <img
                src={OPENING_ASSETS.branches}
                alt=""
                aria-hidden="true"
                draggable={false}
                className="h-full w-full origin-[50%_20%] scale-[1.11] object-fill"
              />
            </div>
          </div>
        </div>

        {/* LAYER 4: Fluttering Butterflies Near Blossoms & Courtyard */}
        <div
          ref={butterfliesCamRef}
          aria-hidden="true"
          className="absolute inset-0 z-40 overflow-hidden will-change-transform"
        >
          <div ref={butterfliesTiltRef} className="relative h-full w-full will-change-transform">
            {!prefersReducedMotion &&
              OPENING_BUTTERFLIES.map((bf, idx) => (
                <div
                  key={bf.id}
                  ref={(el) => {
                    butterflyRefs.current[idx] = el;
                  }}
                  className="absolute will-change-transform"
                  style={{
                    left: `${bf.startXPct}%`,
                    top: `${bf.startYPct}%`,
                  }}
                >
                  <ButterflySprite
                    size={bf.size}
                    variant={bf.variant}
                    cadence={bf.cadence}
                  />
                </div>
              ))}
          </div>
        </div>

        {/* LAYER 5 & 6: Wedding Invitation Typography & Tap to Open Button (clear below upper canopy leaves)
            Outer positioning wrapper holds -translate-x-1/2 so GSAP quickTo on inner uiTiltRef never overwrites it */}
        <div className="pointer-events-auto absolute left-[50.2%] top-[28.2%] z-50 w-[96%] max-w-[445px] -translate-x-1/2">
          <div
            ref={uiTiltRef}
            className="flex w-full flex-col items-center text-center will-change-transform"
          >
            <AnimatePresence>
              {showUi && (
                <motion.div
                  key="invitation-hero-ui"
                  initial={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -14, transition: { duration: 0.45, ease: [0.32, 0, 0.67, 0] } }
                  }
                  className="flex w-full flex-col items-center"
                >
                  <motion.p
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0, y: 10, letterSpacing: '0.38em', filter: 'blur(5px)' }
                    }
                    animate={
                      assetsReady
                        ? { opacity: 1, y: 0, letterSpacing: '0.22em', filter: 'blur(0px)' }
                        : undefined
                    }
                    transition={{ duration: 0.86, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                    className="opening-editorial-shadow m-0 font-[family-name:var(--font-serif-editorial)] text-[clamp(15px,4.4cqw,19.5px)] font-semibold uppercase text-[#072416] will-change-[transform,opacity,filter]"
                  >
                    Wedding Invitation
                  </motion.p>

                  <h1 className="opening-names-shadow m-0 mt-[clamp(10px,2.8cqw,16px)] flex items-center justify-center whitespace-nowrap px-1 font-[family-name:var(--font-angely)] text-[clamp(39px,13.2cqw,58px)] font-normal leading-[1.16] tracking-normal text-[#062312]">
                    <motion.span
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, x: -20, y: 10, rotate: -1.8, scale: 0.94, filter: 'blur(6px)' }
                      }
                      animate={
                        assetsReady
                          ? { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1, filter: 'blur(0px)' }
                          : undefined
                      }
                      transition={{ duration: 0.9, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-block will-change-[transform,opacity,filter]"
                    >
                      {groomName}
                    </motion.span>

                    {/* Intertwined calligraphic heart swoosh joining both names on a single line */}
                    <motion.span
                      role="img"
                      aria-label="and"
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, scale: 0.45, rotate: -10, filter: 'blur(4px)' }
                      }
                      animate={
                        assetsReady
                          ? { opacity: 1, scale: 1, rotate: 0, filter: 'blur(0px)' }
                          : undefined
                      }
                      transition={{ duration: 0.78, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="mx-[clamp(2px,0.7cqw,5px)] translate-y-[0.04em] inline-flex shrink-0 items-center justify-center will-change-[transform,opacity,filter]"
                    >
                      <img
                        src={OPENING_ASSETS.heartSwoosh}
                        alt=""
                        aria-hidden="true"
                        draggable={false}
                        className="pointer-events-none h-[0.72em] w-auto select-none object-contain drop-shadow-[0_1px_10px_rgba(255,255,255,0.34)]"
                      />
                    </motion.span>

                    <motion.span
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, x: 20, y: 10, rotate: 1.8, scale: 0.94, filter: 'blur(6px)' }
                      }
                      animate={
                        assetsReady
                          ? { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1, filter: 'blur(0px)' }
                          : undefined
                      }
                      transition={{ duration: 0.9, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-block will-change-[transform,opacity,filter]"
                    >
                      {brideName}
                    </motion.span>
                  </h1>

                  {/* LAYER 6: Ornate Carved Golden Lotus Plaque Button in closer Z-plane */}
                  <div ref={ctaTiltRef} className="relative z-[60] will-change-transform">
                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, y: 22, scale: 0.85, rotateX: 16, filter: 'blur(6px) brightness(1.14)' }
                      }
                      animate={
                        assetsReady
                          ? { opacity: 1, y: 0, scale: 1, rotateX: 0, filter: 'blur(0px) brightness(1)' }
                          : undefined
                      }
                      transition={{ duration: 0.96, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
                      style={{ transformPerspective: 720 }}
                      className="relative mt-[clamp(22px,5.6cqw,32px)] inline-flex items-center justify-center will-change-[transform,opacity,filter]"
                    >
                      <div className="opening-plaque-float relative inline-flex items-center justify-center">
                        {/* Subtle sunlit warm-gold aura hugging the plaque silhouette */}
                        <span
                          aria-hidden="true"
                          className="opening-btn-halo pointer-events-none absolute inset-x-[8%] inset-y-[16%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,236,170,0.52)_0%,rgba(218,162,62,0.22)_56%,transparent_76%)] blur-[6px]"
                        />

                        <motion.button
                          type="button"
                          onClick={handleTapToOpen}
                          disabled={isTransitioning}
                          whileHover={
                            prefersReducedMotion
                              ? undefined
                              : { scale: 1.045, y: -3, filter: 'brightness(1.04)' }
                          }
                          whileTap={
                            prefersReducedMotion
                              ? undefined
                              : { scale: 0.955, y: 1.5, filter: 'brightness(0.97)' }
                          }
                          transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                          aria-label={`Tap to open the wedding invitation for ${groomName} and ${brideName}`}
                          className="group relative inline-flex w-[clamp(222px,61cqw,282px)] aspect-[1080/403] cursor-pointer items-center justify-center rounded-2xl bg-transparent p-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#062312] focus-visible:ring-offset-2 focus-visible:ring-offset-[#89c9f5] disabled:cursor-default"
                        >
                          <img
                            src={OPENING_ASSETS.plaque}
                            alt=""
                            aria-hidden="true"
                            draggable={false}
                            className="pointer-events-none h-full w-full select-none object-contain drop-shadow-[0_10px_20px_rgba(24,48,68,0.28)] transition-[filter] duration-300 group-hover:drop-shadow-[0_14px_24px_rgba(24,48,68,0.36)]"
                          />

                          {/* Pixel-masked warm morning sunlight glint sweeping strictly across the carved gold lotus & border */}
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 overflow-hidden"
                            style={{
                              WebkitMaskImage: `url(${OPENING_ASSETS.plaque})`,
                              maskImage: `url(${OPENING_ASSETS.plaque})`,
                              WebkitMaskSize: '100% 100%',
                              maskSize: '100% 100%',
                              WebkitMaskRepeat: 'no-repeat',
                              maskRepeat: 'no-repeat',
                            }}
                          >
                            <span className="opening-plaque-sheen block h-full w-[42%] bg-gradient-to-r from-transparent via-[#fffbe8]/55 to-transparent" />
                          </span>

                          {/* Centered letterpress label nestled cleanly inside the parchment window */}
                          <motion.span
                            initial={
                              prefersReducedMotion
                                ? false
                                : { opacity: 0, letterSpacing: '0.28em' }
                            }
                            animate={
                              assetsReady
                                ? { opacity: 1, letterSpacing: '0.16em' }
                                : undefined
                            }
                            transition={{ duration: 0.72, delay: 0.92, ease: [0.22, 1, 0.36, 1] }}
                            className="pointer-events-none absolute inset-x-[21%] top-[50%] -translate-y-1/2 text-center font-[family-name:var(--font-serif-editorial)] text-[clamp(12px,3.3cqw,15px)] font-bold uppercase whitespace-nowrap text-[#3f1c02] pl-[0.08em]"
                            style={{
                              textShadow:
                                '0 0.4px 0 rgba(63, 28, 2, 0.32), 0 1px 0 rgba(255, 250, 238, 0.62)',
                            }}
                          >
                            Tap to Open
                          </motion.span>
                        </motion.button>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        </div>
      </div>

      {/* Soft sunlit golden-sky doorway haze bridging into morning sky hero */}
      <div
        ref={lightVeilRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[80] opacity-0 will-change-[opacity]"
        style={{
          background:
            'radial-gradient(circle at 81.5% 83.5%, #fffef6 0%, #fff7e2 44%, rgba(220, 240, 255, 0.92) 100%)',
        }}
      />
    </section>
  );
};
