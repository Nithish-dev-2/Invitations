import React, { useRef, useEffect } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { WeddingHeroProps } from '../types/hero';
import {
  DEFAULT_HERO_CONTENT,
  DEFAULT_HERO_CALIBRATION,
} from '../config/heroConfig';
import { HeroTypography } from './HeroTypography';

export const WeddingHero: React.FC<WeddingHeroProps> = ({
  content: userContent,
  calibration: userCalibration,
  className = '',
  onScrollDistance,
  startReveal = true,
}) => {
  const content = { ...DEFAULT_HERO_CONTENT, ...userContent };
  const calibration = { ...DEFAULT_HERO_CALIBRATION, ...userCalibration };

  const shouldReduceMotion = useReducedMotion();
  const isReducedMotion = Boolean(shouldReduceMotion);

  const heroRef = useRef<HTMLDivElement>(null);

  // Read actual document scrolling via Framer Motion's useScroll()
  const { scrollY } = useScroll();

  useEffect(() => {
    if (!onScrollDistance) return;
    const unsubscribe = scrollY.on('change', (latest) => {
      onScrollDistance(latest);
    });
    return () => unsubscribe();
  }, [scrollY, onScrollDistance]);

  // Preload hero artwork
  useEffect(() => {
    const assetUrls = [
      calibration.layers.sky.src,
      calibration.layers.clouds.src,
      calibration.layers.church.src,
      calibration.layers.treeLeft.src,
      calibration.layers.treeRight.src,
      calibration.layers.foreground.src,
    ];
    assetUrls.forEach((url) => {
      const img = new Image();
      img.src = url;
    });
  }, [calibration]);

  // =========================================================================
  // CONTINUOUS SCROLL-LINKED VERTICAL PARALLAX TRANSFORMS
  // Additional Y offset on top of normal document scrolling:
  // Sky: +0.30 * s
  // Clouds: +0.25 * s
  // Names: +0.65 * s (moves -0.35s on screen)
  // Church: -0.10 * s (moves -1.10s on screen) -> overtakes names by 225px at s=300
  // Trees: 0 (normal document scrolling)
  // Foreground: -0.05 * s
  // =========================================================================

  // Scroll progress for the pinned hero reveal and parallax
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end'],
  });

  // Forward-only: progress never goes back, so scrolling up does NOT reverse the hero animation.
  const maxProgressRef = useRef(0);
  const forwardP = useTransform(scrollYProgress, (v) => {
    maxProgressRef.current = Math.max(maxProgressRef.current, Math.min(1, Math.max(0, v)));
    return maxProgressRef.current;
  });
  // Spring-smoothed so a fast flick glides instead of jumping.
  const heroP = useSpring(forwardP, { stiffness: 70, damping: 22, restDelta: 0.0005 });

  // Church follows the scroll through its own softer spring: it rises gradually across
  // 0.25 -> 0.85 of the (taller) hero, and keeps gliding briefly after the finger stops,
  // so a single drag can no longer complete it and fast/slow scrollers both see smooth motion.
  const churchP = useSpring(forwardP, { stiffness: 38, damping: 20, restDelta: 0.0005 });

  // =========================================================================
  // CINEMATIC STAGGERED PARALLAX CHOREOGRAPHY
  // 1. Initial (progress = 0.0):
  //    - ONLY names alone in vertical and horizontal center of pristine blue sky.
  //    - All leaves, church, and foreground are 100% off-screen.
  // 2. Stage 1: FIRST CAME LEAF (0.0 -> 0.32):
  //    - Foliage canopy branches sweep in gracefully from top/sides.
  //    - Foreground floral garden rises from bottom to establish the base.
  //    - Names glide smoothly from center to top header position.
  //    - Clouds actively drift and move with noticeable scroll parallax!
  //    - Church cathedral is HELD 100% OFF-SCREEN during this entire stage!
  // 3. Stage 2: THEN CAME THE CHURCH (0.30 -> 0.65):
  //    - Cathedral rises majestically from behind the bottom floral garden,
  //      ascending between the framing leafy trees.
  //    - Clouds continue drifting behind the rising spires.
  // 4. Stage 3: RICH MULTIPLANE PARALLAX (0.65 -> 1.0):
  //    - Church spires soar across the typography ("Daniel weds Grace").
  //    - Dynamic parallax across all planes (Sky, Clouds, Typo, Church, Trees, FG).
  //    - Pinned hero unpins cleanly into the Save The Date section with 0px gap!
  // =========================================================================

  // 1. Typography Names: starts in vertical center (0%), rises to top (-33%), then gentle parallax (-37%)
  const typoY = useTransform(
    heroP,
    [0, 0.35, 1.0],
    isReducedMotion ? ['-33%', '-33%', '-33%'] : ['0%', '-33%', '-37%']
  );
  const typoScale = useTransform(
    heroP,
    [0, 0.35, 1.0],
    isReducedMotion ? [1.0, 1.0, 1.0] : [1.06, 1.0, 0.98]
  );

  // 2. Left Tree Foliage: FIRST CAME LEAF (sweeps in from left edge: -45% -> 0% by 0.32)
  const treeLeftX = useTransform(
    heroP,
    [0, 0.32, 0.65, 1.0],
    isReducedMotion ? ['0%', '0%', '0%', '0%'] : ['-45%', '0%', '-4px', '-10px']
  );
  const treeLeftY = useTransform(
    heroP,
    [0, 0.32, 0.65, 1.0],
    isReducedMotion ? ['0px', '0px', '0px', '0px'] : ['0px', '0px', '-10px', '-24px']
  );

  // 3. Right Tree Foliage: FIRST CAME LEAF (sweeps in from right edge: +48% -> 0% by 0.32)
  const treeRightX = useTransform(
    heroP,
    [0, 0.32, 0.65, 1.0],
    isReducedMotion ? ['0%', '0%', '0%', '0%'] : ['48%', '0%', '4px', '10px']
  );
  const treeRightY = useTransform(
    heroP,
    [0, 0.32, 0.65, 1.0],
    isReducedMotion ? ['0px', '0px', '0px', '0px'] : ['0px', '0px', '-10px', '-24px']
  );

  // 4. Foreground Floral Foliage: rises from bottom (+38% -> 0% by 0.30)
  const fgY = useTransform(
    heroP,
    [0, 0.30, 0.65, 1.0],
    isReducedMotion ? ['0%', '0%', '0%', '0%'] : ['38%', '0%', '-12px', '-28px']
  );

  // 5. Church Cathedral: THEN CAME THE CHURCH (held off-screen at 100% until 0.28, then rises to 0% by 0.65)
  const churchY = useTransform(
    churchP,
    [0, 0.25, 0.85, 1.0],
    isReducedMotion ? ['0%', '0%', '0%', '0%'] : ['100%', '100%', '0%', '-20%']
  );
  const churchScale = useTransform(
    churchP,
    [0, 0.25, 0.85, 1.0],
    isReducedMotion ? [1, 1, 1, 1] : [0.97, 0.97, 1.0, 1.02]
  );

  // 6. Clouds Overlay: Moves actively while scrolling for distinct, dramatic parallax!
  const cloudsY = useTransform(
    heroP,
    [0, 0.35, 0.70, 1.0],
    isReducedMotion ? ['0%', '0%', '0%', '0%'] : ['0%', '-15%', '-32%', '-48%']
  );
  const cloudsX = useTransform(
    heroP,
    [0, 0.50, 1.0],
    isReducedMotion ? ['0%', '0%', '0%'] : ['0%', '-3%', '-7%']
  );
  const cloudsScale = useTransform(
    heroP,
    [0, 1.0],
    isReducedMotion ? [1.12, 1.12] : [1.12, 1.20]
  );

  // 7. Sky Background: Subtle deep parallax
  const skyY = useTransform(
    heroP,
    [0, 1.0],
    isReducedMotion ? ['0%', '0%'] : ['0%', '8%']
  );
  const skyScale = useTransform(
    heroP,
    [0, 1.0],
    isReducedMotion ? [1.05, 1.05] : [1.05, 1.12]
  );

  return (
    <section
      ref={heroRef}
      className={`relative w-full bg-transparent ${className}`}
      style={{ height: '300vh' }}
      aria-label="Christian Wedding Invitation Hero"
    >
      {/* Sticky Viewport Container */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden bg-transparent">
        {/* Full-width Responsive Canvas filling container with zero side gaps */}
        <div className="relative w-full h-full max-h-screen mx-auto overflow-hidden isolate select-none">
          {/* =============================================================
              LAYER 1: SKY BACKGROUND (Z-INDEX 10)
              ============================================================= */}
          <div
            className="absolute -inset-4 w-[calc(100%+32px)] h-[calc(100%+32px)] pointer-events-none overflow-hidden"
            style={{
              zIndex: calibration.layers.sky.position.zIndex,
              background: 'transparent',
            }}
          >
            <motion.div
              style={{
                y: skyY,
                scale: skyScale,
                willChange: 'transform',
              }}
              className="w-full h-full"
            >
              <img decoding="async"
                src={calibration.layers.sky.src}
                alt=""
                aria-hidden="true"
                draggable={false}
                className="w-full h-full object-cover object-bottom select-none pointer-events-none block"
              />
            </motion.div>
          </div>

          {/* =============================================================
              LAYER 2: CLOUDS OVERLAY (Z-INDEX 20)
              Active scrolling parallax drift
              ============================================================= */}
          <div
            className="absolute -top-16 -bottom-20 -left-10 -right-10 pointer-events-none overflow-hidden"
            style={{ zIndex: calibration.layers.clouds.position.zIndex }}
          >
            <motion.div
              style={{
                y: cloudsY,
                x: cloudsX,
                scale: cloudsScale,
                willChange: 'transform',
              }}
              className="w-full h-full"
            >
              <img decoding="async"
                src={calibration.layers.clouds.src}
                alt=""
                aria-hidden="true"
                draggable={false}
                className="w-full h-full object-cover object-bottom select-none pointer-events-none block opacity-95"
              />
            </motion.div>
          </div>

          {/* =============================================================
              LAYER 3: WEDDING TYPOGRAPHY (Z-INDEX 30)
              "Daniel weds Grace" alone in Gabrielle font
              ============================================================= */}
          <HeroTypography
            content={content}
            yMotion={typoY}
            scaleMotion={typoScale}
            zIndex={calibration.typography.zIndex}
            startReveal={startReveal}
          />

          {/* =============================================================
              LAYER 4: CHURCH LAYER (Z-INDEX 40)
              Cathedral rising across typography on scroll
              ============================================================= */}
          <div
            className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden"
            style={{ zIndex: calibration.layers.church.position.zIndex }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                transform: `translate(${calibration.layers.church.position.xPercent}%, ${calibration.layers.church.position.yPercent}%) scale(${calibration.layers.church.position.scale})`,
                transformOrigin: calibration.layers.church.position.origin,
              }}
              className="relative w-full h-full"
            >
              <motion.div
                style={{
                  y: churchY,
                  scale: churchScale,
                  willChange: 'transform',
                }}
                className="relative w-full h-full"
              >
                <img decoding="async"
                  src={calibration.layers.church.src}
                  alt={calibration.layers.church.alt}
                  draggable={false}
                  className="w-full h-full object-cover object-bottom select-none pointer-events-none block"
                />
              </motion.div>
            </div>
          </div>

          {/* =============================================================
              LAYER 5A: LEFT TREE FOLIAGE (Z-INDEX 50)
              Enters gracefully from top-left first with parallax
              ============================================================= */}
          <div
            className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden"
            style={{ zIndex: calibration.layers.treeLeft.position.zIndex }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                transform: `translate(${calibration.layers.treeLeft.position.xPercent}%, ${calibration.layers.treeLeft.position.yPercent}%)`,
                transformOrigin: calibration.layers.treeLeft.position.origin,
              }}
              className="relative w-full h-full"
            >
              <div className="w-full h-full animate-wind-left">
                <motion.div
                  style={{
                    y: treeLeftY,
                    x: treeLeftX,
                    willChange: 'transform',
                  }}
                  className="relative w-full h-full"
                >
                  <img decoding="async"
                    src={calibration.layers.treeLeft.src}
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                    className="w-full h-full object-cover object-bottom select-none pointer-events-none block"
                  />
                </motion.div>
              </div>
            </div>
          </div>

          {/* =============================================================
              LAYER 5B: RIGHT TREE FOLIAGE (Z-INDEX 50)
              Enters gracefully from top-right first with parallax
              ============================================================= */}
          <div
            className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden"
            style={{ zIndex: calibration.layers.treeRight.position.zIndex }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                transform: `translate(${calibration.layers.treeRight.position.xPercent}%, ${calibration.layers.treeRight.position.yPercent}%)`,
                transformOrigin: calibration.layers.treeRight.position.origin,
              }}
              className="relative w-full h-full"
            >
              <div className="w-full h-full animate-wind-right">
                <motion.div
                  style={{
                    y: treeRightY,
                    x: treeRightX,
                    willChange: 'transform',
                  }}
                  className="relative w-full h-full"
                >
                  <img decoding="async"
                    src={calibration.layers.treeRight.src}
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                    className="w-full h-full object-cover object-bottom select-none pointer-events-none block"
                  />
                </motion.div>
              </div>
            </div>
          </div>

          {/* =============================================================
              LAYER 6: FOREGROUND FLORAL FOLIAGE (Z-INDEX 60)
              Anchored to bottom, with 80px downward bleed to prevent gap
              ============================================================= */}
          <div
            className="absolute inset-x-0 top-0 h-[calc(100%+80px)] w-full pointer-events-none overflow-hidden"
            style={{ zIndex: calibration.layers.foreground.position.zIndex }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                transform: `translate(${calibration.layers.foreground.position.xPercent}%, ${calibration.layers.foreground.position.yPercent}%) scale(${calibration.layers.foreground.position.scale})`,
                transformOrigin: calibration.layers.foreground.position.origin,
              }}
              className="relative w-full h-full"
            >
              <div className="w-full h-full animate-wind-fg">
                <motion.div
                  style={{
                    y: fgY,
                    willChange: 'transform',
                  }}
                  className="relative w-full h-full"
                >
                  <img decoding="async"
                    src={calibration.layers.foreground.src}
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                    className="w-full h-full object-cover object-bottom select-none pointer-events-none block"
                  />
                </motion.div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
