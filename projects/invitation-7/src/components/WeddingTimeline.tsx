import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion';

export interface TimelineEventItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  illustration: string;
  alt: string;
  side: 'left' | 'right'; // 'left' = illustration on left, text on right; 'right' = text on left, illustration on right
}

export interface WeddingTimelineProps {
  bgImage?: string;
  headerFlowersImage?: string;
  cornerRibbonImage?: string;
  travellingFlowerImage?: string;
  events?: TimelineEventItem[];
}

export const DEFAULT_TIMELINE_EVENTS: TimelineEventItem[] = [
  {
    id: 'ceremony',
    number: '01',
    title: 'Wedding ceremony',
    subtitle: 'Time to be announced',
    illustration: '/invitation-7/assets/wedding-journey/journey-church.webp',
    alt: 'Watercolor Ivory Church Scene with Cypress and Jasmine',
    side: 'left', // Ceremony illustration left, text right
  },
  {
    id: 'portraits',
    number: '02',
    title: 'Family portraits',
    subtitle: 'After the ceremony',
    illustration: '/invitation-7/assets/wedding-journey/journey-portraits.webp',
    alt: 'Watercolor Wedding Couple with Vintage Camera',
    side: 'right', // Portraits illustration right, text left
  },
  {
    id: 'reception',
    number: '03',
    title: 'Wedding reception',
    subtitle: 'Details to follow',
    illustration: '/invitation-7/assets/wedding-journey/journey-reception.webp',
    alt: 'Jasmine Champagne Coupes on Ivory Linen Tablecloth',
    side: 'left', // Reception illustration left, text right
  },
  {
    id: 'dinner',
    number: '04',
    title: 'Dinner & celebration',
    subtitle: 'Details to follow',
    illustration: '/invitation-7/assets/wedding-journey/journey-dinner.webp',
    alt: 'Watercolor Dinner Table Setting with Candle and Jasmine',
    side: 'right', // Dinner illustration right, text left
  },
];

// Constants for flower size and blossom center offset
// Visible flower is ~33px inside 1254x1254 canvas (60.6% visible content ratio)
// Full SVG image width = 54px. Blossom core center sits at (49.3%, 48.6%) -> (26.6px, 26.2px)
const FLOWER_RENDER_SIZE = 54;
const FLOWER_OFFSET_X = 26.6;
const FLOWER_OFFSET_Y = 26.2;

export const WeddingTimeline: React.FC<WeddingTimelineProps> = ({
  bgImage = '/invitation-7/assets/wedding-journey/journey-background.webp',
  headerFlowersImage: _headerFlowersImage = '/invitation-7/assets/wedding-journey/journey-header-flowers.webp',
  cornerRibbonImage = '/invitation-7/assets/wedding-journey/journey-corner-ribbon.webp',
  travellingFlowerImage = '/invitation-7/assets/wedding-journey/journey-travelling-flower.webp',
  events = DEFAULT_TIMELINE_EVENTS,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const isReducedMotion = Boolean(shouldReduceMotion);

  // References for container, anchors, and SVG path elements
  const eventsContainerRef = useRef<HTMLDivElement>(null);
  const circleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const basePathRef = useRef<SVGPathElement>(null);
  const progressPathRef = useRef<SVGPathElement>(null);
  // HTML <img> moved with a GPU transform (an SVG <image> with x/y forced a repaint of the whole SVG every frame)
  const flowerImageRef = useRef<HTMLImageElement>(null);
  const placeFlower = (pt: { x: number; y: number }) => {
    if (flowerImageRef.current) {
      flowerImageRef.current.style.transform = `translate3d(${(pt.x - FLOWER_OFFSET_X).toFixed(1)}px, ${(pt.y - FLOWER_OFFSET_Y).toFixed(1)}px, 0)`;
    }
  };

  // SVG viewBox and layout dimensions
  const [svgDimensions, setSvgDimensions] = useState<{ width: number; height: number }>({
    width: 390,
    height: 1000,
  });

  // Generated SVG curve path data
  const [pathD, setPathD] = useState<string>('');
  const totalLengthRef = useRef<number>(1000);
  const [totalLengthState, setTotalLengthState] = useState<number>(1000);

  // Stop activation thresholds (cumulative distance / totalLength)
  const [thresholds, setThresholds] = useState<number[]>([0.08, 0.38, 0.68, 0.95]);

  // Reached boolean state for each stop
  const [reachedStates, setReachedStates] = useState<boolean[]>([
    false,
    false,
    false,
    false,
  ]);

  // Keys to force re-render expanding-ring shimmer when reached
  const [shimmerKeys, setShimmerKeys] = useState<number[]>([0, 0, 0, 0]);

  // Track scroll progress targeting path's bounds with offsets ['start 70%', 'end 70%']
  const { scrollYProgress } = useScroll({
    target: eventsContainerRef,
    offset: ['start 70%', 'end 70%'],
  });

  // Clamped progress between 0 and 1
  // Forward-only: the path never un-draws when scrolling back up.
  const maxProgressRef = useRef(0);
  const progress = useTransform(scrollYProgress, (v) => {
    maxProgressRef.current = Math.max(maxProgressRef.current, Math.min(1, Math.max(0, v)));
    return maxProgressRef.current;
  });

  // Measure anchors, build smooth SVG curve through the 4 numbered stops, and calculate thresholds
  const measureAndRebuildPath = useCallback(() => {
    if (!eventsContainerRef.current) return;
    const containerRect = eventsContainerRef.current.getBoundingClientRect();
    const cWidth = Math.max(1, containerRect.width);
    const cHeight = Math.max(1, containerRect.height);

    setSvgDimensions({ width: cWidth, height: cHeight });

    const centers: { x: number; y: number }[] = [];
    for (let i = 0; i < events.length; i++) {
      const el = circleRefs.current[i];
      if (el) {
        const rect = el.getBoundingClientRect();
        centers.push({
          x: rect.left + rect.width / 2 - containerRect.left,
          y: rect.top + rect.height / 2 - containerRect.top,
        });
      }
    }

    if (centers.length === events.length) {
      const [p0, p1, p2, p3] = centers;

      // Construct a continuous, flowing gold S-curve passing directly through all 4 stops
      // Lead-in above Stop 01 with graceful entry
      const startX = p0.x - 16;
      const startY = Math.max(2, p0.y - 48);

      let d = `M ${startX.toFixed(1)} ${startY.toFixed(1)}`;
      d += ` C ${(p0.x - 10).toFixed(1)} ${(p0.y - 28).toFixed(1)}, ${p0.x.toFixed(1)} ${(p0.y - 14).toFixed(1)}, ${p0.x.toFixed(1)} ${p0.y.toFixed(1)}`;

      // Gentle horizontal swing in the 80-120px clear space between rows
      const swing = Math.min(16, cWidth * 0.04);

      // Stop 0 -> Stop 1
      const dy01 = p1.y - p0.y;
      d += ` C ${(p0.x + swing).toFixed(1)} ${(p0.y + dy01 * 0.38).toFixed(1)}, ${(p1.x - swing).toFixed(1)} ${(p1.y - dy01 * 0.38).toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;

      // Stop 1 -> Stop 2
      const dy12 = p2.y - p1.y;
      d += ` C ${(p1.x - swing).toFixed(1)} ${(p1.y + dy12 * 0.38).toFixed(1)}, ${(p2.x + swing).toFixed(1)} ${(p2.y - dy12 * 0.38).toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;

      // Stop 2 -> Stop 3
      const dy23 = p3.y - p2.y;
      d += ` C ${(p2.x + swing).toFixed(1)} ${(p2.y + dy23 * 0.38).toFixed(1)}, ${(p3.x - swing).toFixed(1)} ${(p3.y - dy23 * 0.38).toFixed(1)}, ${p3.x.toFixed(1)} ${p3.y.toFixed(1)}`;

      // Lead-out below Stop 04
      const endX = p3.x + 18;
      const endY = Math.min(cHeight - 4, p3.y + 52);
      d += ` C ${p3.x.toFixed(1)} ${(p3.y + 20).toFixed(1)}, ${(p3.x + 14).toFixed(1)} ${(p3.y + 38).toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`;

      setPathD(d);

      // Recalculate path length & stop thresholds using a temporary path element if needed
      requestAnimationFrame(() => {
        if (!basePathRef.current) return;
        const totalLen = basePathRef.current.getTotalLength();
        if (totalLen > 0) {
          totalLengthRef.current = totalLen;
          setTotalLengthState(totalLen);

          // Calculate each stop's activation threshold from its cumulative distance along the path
          const newThresholds: number[] = [];
          const SAMPLES = 500;

          for (let i = 0; i < centers.length; i++) {
            const target = centers[i];
            let bestDist = 0;
            let minD2 = Infinity;

            for (let s = 0; s <= SAMPLES; s++) {
              const dist = (s / SAMPLES) * totalLen;
              const pt = basePathRef.current.getPointAtLength(dist);
              const d2 = (pt.x - target.x) ** 2 + (pt.y - target.y) ** 2;
              if (d2 < minD2) {
                minD2 = d2;
                bestDist = dist;
              }
            }

            // Local fine refinement
            const step = totalLen / SAMPLES;
            const startD = Math.max(0, bestDist - step);
            const endD = Math.min(totalLen, bestDist + step);
            for (let s = 0; s <= 30; s++) {
              const dist = startD + (s / 30) * (endD - startD);
              const pt = basePathRef.current.getPointAtLength(dist);
              const d2 = (pt.x - target.x) ** 2 + (pt.y - target.y) ** 2;
              if (d2 < minD2) {
                minD2 = d2;
                bestDist = dist;
              }
            }

            newThresholds.push(bestDist / totalLen);
          }

          setThresholds(newThresholds);

          // Update position and reached states immediately with current progress
          const currentP = Math.max(0, Math.min(1, progress.get()));
          const currentDist = currentP * totalLen;

          placeFlower(basePathRef.current.getPointAtLength(currentDist));

          if (progressPathRef.current) {
            progressPathRef.current.setAttribute(
              'stroke-dashoffset',
              String(totalLen - currentDist)
            );
          }

          setReachedStates(newThresholds.map((t) => currentP >= t));
        }
      });
    }
  }, [events.length, progress]);

  // Synchronize layout on mount, resize, font load, and layout changes
  useEffect(() => {
    measureAndRebuildPath();

    const rafId = requestAnimationFrame(measureAndRebuildPath);
    const timer = setTimeout(measureAndRebuildPath, 350);

    if (document.fonts) {
      document.fonts.ready.then(measureAndRebuildPath);
    }

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && eventsContainerRef.current) {
      resizeObserver = new ResizeObserver(() => {
        measureAndRebuildPath();
      });
      resizeObserver.observe(eventsContainerRef.current);
    }

    window.addEventListener('resize', measureAndRebuildPath);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timer);
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener('resize', measureAndRebuildPath);
    };
  }, [measureAndRebuildPath]);

  // Continuously update travelling flower position, stroke fill, and stop reached state
  useMotionValueEvent(progress, 'change', (latest) => {
    if (isReducedMotion) return;

    const totalLen = totalLengthRef.current;
    if (totalLen <= 0 || !basePathRef.current) return;

    const clampedP = Math.max(0, Math.min(1, latest));
    const travelledDistance = clampedP * totalLen;

    // 1. Precise flower positioning along the SVG curve
    placeFlower(basePathRef.current.getPointAtLength(travelledDistance));

    // 2. Synchronized gold progress line reveal
    if (progressPathRef.current) {
      progressPathRef.current.setAttribute(
        'stroke-dashoffset',
        String(totalLen - travelledDistance)
      );
    }

    // 3. Update reached states ONLY when a stop's activation status changes
    if (thresholds.length >= events.length) {
      const newReached = thresholds.map((t) => clampedP >= t);
      setReachedStates((prev) => {
        const hasChanged = prev.some((val, idx) => val !== newReached[idx]);
        if (!hasChanged) return prev;

        // Trigger shimmer animation for newly reached stops
        setShimmerKeys((keys) =>
          keys.map((k, idx) => (!prev[idx] && newReached[idx] ? k + 1 : k))
        );

        return newReached;
      });
    }
  });

  return (
    <section
      aria-label="Our Wedding Day Storybook Journey"
      id="wedding-journey"
      className="relative w-full overflow-visible select-none pt-12 pb-6 sm:pt-14 sm:pb-8"
    >
      {/* =====================================================================
          1. CONTINUOUS WATERCOLOR BACKGROUND TEXTURE (Matching other sections)
          Seamless tall pale-blue watercolor backdrop covering section seamlessly.
          Starts -40px up with a soft cross-fade to melt into countdown background
          without any cut line, while keeping ribbon and ring layers 100% visible.
          ===================================================================== */}
      <img decoding="async"
        src={bgImage}
        alt=""
        aria-hidden="true"
        className="absolute -top-[40px] left-0 w-full h-[calc(100%+40px)] object-fill pointer-events-none -z-10"
        style={{
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 20px, black 40px, black 100%)',
          maskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 20px, black 40px, black 100%)',
        }}
        loading="lazy"
      />

      {/* =====================================================================
          CORNER ORNAMENT: Delicate Ivory Silk Corner Ribbon shifted to the far right
          ===================================================================== */}
      <img decoding="async"
        src={cornerRibbonImage}
        alt=""
        aria-hidden="true"
        className="absolute -top-1 -right-[84px] sm:-right-[96px] w-[115px] sm:w-[130px] h-auto object-contain pointer-events-none opacity-95 drop-shadow-[0_4px_12px_rgba(20,52,94,0.12)] z-10"
        onLoad={measureAndRebuildPath}
        loading="lazy"
      />

      {/* =====================================================================
          2. CENTERED MOBILE ARTBOARD COMPOSITION (max-w-[430px])
          ===================================================================== */}
      <div className="relative w-full max-w-[430px] mx-auto px-3.5 sm:px-4">
        {/* ===================================================================
            HEADER: Eyebrow, Title, & Gold Divider matching Gallery Section
            =================================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center mb-8 sm:mb-10 px-2"
        >
          {/* Eyebrow: OUR WEDDING DAY */}
          <span className="font-['Montserrat',sans-serif] text-[12px] sm:text-[13px] tracking-[0.28em] uppercase text-[#8a5f0f] font-bold mb-1 drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]">
            OUR WEDDING DAY
          </span>

          {/* Main Title: A Day to Treasure */}
          <h2 className="font-['Cormorant_Garamond',serif] font-bold text-[34px] sm:text-[42px] leading-tight text-[#071830] tracking-[-0.01em] mt-1 mb-2 drop-shadow-[0_1px_2px_rgba(255,255,255,0.85)]">
            A Day to Treasure
          </h2>

          {/* Delicate Gold Divider: — ◆ — */}
          <div className="flex items-center justify-center gap-2.5 w-[140px] sm:w-[170px] my-1.5">
            <div className="h-[0.85px] flex-1 bg-gradient-to-r from-transparent via-[#8a5f0f]/80 to-[#8a5f0f]" />
            <div className="w-1.5 h-1.5 rotate-45 bg-[#8a5f0f]" />
            <div className="h-[0.85px] flex-1 bg-gradient-to-l from-transparent via-[#8a5f0f]/80 to-[#8a5f0f]" />
          </div>

          {/* Subtitle: The celebration of our love, step by step. */}
          <p className="font-['Cormorant_Garamond',serif] text-[16px] sm:text-[18px] text-[#0f2c52] italic font-semibold leading-relaxed max-w-[340px] drop-shadow-[0_1px_2px_rgba(255,255,255,0.85)]">
            The celebration of our love, step by step.
          </p>
        </motion.div>

        {/* ===================================================================
            3. EVENTS CONTAINER WITH CONNECTING SVG CURVE & TRAVELLING FLOWER
            =================================================================== */}
        <div ref={eventsContainerRef} className="relative w-full">
          {/* =================================================================
              SVG OVERLAY FOR THE FLOWING GOLD CURVE & FLOWER
              Synchronized 1:1 with rendered container bounds
              ================================================================= */}
          {pathD && (
            <>
              {/* Path layer: sits underneath the numbered circles (z-index: 5) */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox={`0 0 ${svgDimensions.width} ${svgDimensions.height}`}
                style={{ zIndex: 5 }}
              >
                <defs>
                  <filter id="gold-glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="2" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Faint gold base path */}
                <path
                  ref={basePathRef}
                  d={pathD}
                  fill="none"
                  stroke="#d4af37"
                  strokeWidth="1.75"
                  strokeOpacity="0.28"
                  strokeLinecap="round"
                />

                {/* Progress richer gold stroke */}
                <path
                  ref={progressPathRef}
                  d={pathD}
                  fill="none"
                  stroke="#dfb758"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={`${totalLengthState} ${totalLengthState}`}
                  strokeDashoffset={isReducedMotion ? 0 : totalLengthState}
                  // glow filter removed: it re-rendered the full-height SVG on every scroll frame (Safari lag)
                />
              </svg>

              {/* Travelling jasmine flower: sits on top of numbered milestone circles (z-index: 20) */}
              {!isReducedMotion && (
                <img
                  ref={flowerImageRef}
                  src={travellingFlowerImage}
                  alt=""
                  aria-hidden="true"
                  decoding="async"
                  width={FLOWER_RENDER_SIZE}
                  height={FLOWER_RENDER_SIZE}
                  className="absolute left-0 top-0 object-contain pointer-events-none will-change-transform drop-shadow-[0_4px_10px_rgba(20,52,94,0.22)]"
                  style={{ zIndex: 20, width: FLOWER_RENDER_SIZE, height: FLOWER_RENDER_SIZE }}
                />
              )}
            </>
          )}

          {/* =================================================================
              4. ALTERNATING EVENT ROWS IN NORMAL DOCUMENT FLOW
              - Ceremony: illustration left, text right
              - Portraits: text left, illustration right
              - Reception: illustration left, text right
              - Dinner: text left, illustration right
              - Generous 80-120px clear vertical space between successive groups
              ================================================================= */}
          <div className="flex flex-col">
            {events.map((evt, idx) => {
              const isReached = isReducedMotion ? true : reachedStates[idx];
              const isCeremonyOrReception = evt.side === 'left';

              return (
                <motion.div
                  key={evt.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="relative w-full flex items-center justify-between mb-16 sm:mb-20 last:mb-0 min-h-[135px] sm:min-h-[150px]"
                >
                  {isCeremonyOrReception ? (
                    /* =======================================================
                       LEFT: Large watercolor illustration (50% width)
                       RIGHT: Numbered marker + Event text (50% width)
                       ======================================================= */
                    <>
                      {/* Left: Illustration (slightly larger) */}
                      <div className="w-[50%] flex items-center justify-center pr-1">
                        <motion.div
                          animate={
                            !isReducedMotion && isReached
                              ? { y: -5, opacity: 1 }
                              : { y: 0, opacity: 0.92 }
                          }
                          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                          className="w-full flex items-center justify-center"
                        >
                          <img decoding="async"
                            src={evt.illustration}
                            alt={evt.alt}
                            className="w-full h-auto max-h-[155px] sm:max-h-[180px] object-contain select-none pointer-events-none drop-shadow-[0_6px_14px_rgba(20,52,94,0.09)]"
                            onLoad={measureAndRebuildPath}
                            loading="lazy"
                          />
                        </motion.div>
                      </div>

                      {/* Right: Numbered Circle + Event Text (slightly larger) */}
                      <div className="w-[50%] flex items-start pl-1">
                        <div className="flex items-start gap-2.5 sm:gap-3">
                          {/* Numbered stop circle marker (z-10 so digits stay readable above flower) */}
                          <div className="pt-0.5 shrink-0 relative z-10">
                            <div
                              ref={(el) => {
                                circleRefs.current[idx] = el;
                              }}
                              className={`relative w-[36px] h-[36px] sm:w-[38px] sm:h-[38px] rounded-full flex items-center justify-center transition-all duration-300 select-none ${
                                isReached
                                  ? 'bg-[#dfb758] border border-[#dfb758] shadow-[0_0_12px_rgba(223,183,88,0.45)]'
                                  : 'bg-[#fdfbf7] border border-[#d4af37]/75 shadow-[0_2px_6px_rgba(20,52,94,0.06)]'
                              }`}
                            >
                              <span
                                className={`font-['Montserrat',sans-serif] text-[13px] sm:text-[14px] font-bold tracking-tight transition-colors duration-300 ${
                                  isReached ? 'text-[#0a1e38]' : 'text-[#0d2240]'
                                }`}
                              >
                                {evt.number}
                              </span>

                              {/* Subtle expanding-ring shimmer when reached */}
                              {isReached && !isReducedMotion && (
                                <motion.span
                                  key={`shimmer-${idx}-${shimmerKeys[idx]}`}
                                  initial={{ scale: 1, opacity: 0.85 }}
                                  animate={{ scale: 1.7, opacity: 0 }}
                                  transition={{ duration: 0.7, ease: 'easeOut' }}
                                  className="absolute inset-0 rounded-full border border-[#dfb758] pointer-events-none"
                                />
                              )}
                            </div>
                          </div>

                          {/* Event Text (slightly increased size) */}
                          <div className="flex flex-col text-left">
                            <h4 className="font-['Cormorant_Garamond',Georgia,serif] font-semibold text-[26px] sm:text-[29px] text-[#0d2240] leading-[1.12] m-0 tracking-tight">
                              {evt.title}
                            </h4>

                            {/* Fine gold decorative divider */}
                            <div
                              className="flex items-center gap-1.5 my-1.5"
                              aria-hidden="true"
                            >
                              <div className="h-[1px] w-9 sm:w-11 bg-gradient-to-r from-[#c59e4e]/85 to-transparent" />
                              <div className="w-1.5 h-1.5 rotate-45 bg-[#c59e4e]/85" />
                              <div className="h-[1px] w-3.5 bg-[#c59e4e]/35" />
                            </div>

                            {/* Supporting text (slightly increased size) */}
                            <p className="font-['Cormorant_Garamond',Georgia,serif] font-normal text-[16px] sm:text-[17.5px] text-[#18365e] leading-snug m-0">
                              {evt.subtitle}
                            </p>
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    /* =======================================================
                       LEFT: Event text + Numbered marker (50% width)
                       RIGHT: Large watercolor illustration (50% width)
                       ======================================================= */
                    <>
                      {/* Left: Event Text + Numbered Circle (slightly larger) */}
                      <div className="w-[50%] flex items-start justify-end pr-1">
                        <div className="flex items-start justify-end gap-2.5 sm:gap-3 text-right">
                          {/* Event Text (slightly increased size) */}
                          <div className="flex flex-col items-end text-right">
                            <h4 className="font-['Cormorant_Garamond',Georgia,serif] font-semibold text-[26px] sm:text-[29px] text-[#0d2240] leading-[1.12] m-0 tracking-tight">
                              {evt.title}
                            </h4>

                            {/* Fine gold decorative divider (aligned right) */}
                            <div
                              className="flex items-center justify-end gap-1.5 my-1.5"
                              aria-hidden="true"
                            >
                              <div className="h-[1px] w-3.5 bg-[#c59e4e]/35" />
                              <div className="w-1.5 h-1.5 rotate-45 bg-[#c59e4e]/85" />
                              <div className="h-[1px] w-9 sm:w-11 bg-gradient-to-l from-[#c59e4e]/85 to-transparent" />
                            </div>

                            {/* Supporting text (slightly increased size) */}
                            <p className="font-['Cormorant_Garamond',Georgia,serif] font-normal text-[16px] sm:text-[17.5px] text-[#18365e] leading-snug m-0">
                              {evt.subtitle}
                            </p>
                          </div>

                          {/* Numbered stop circle marker (z-10 so digits stay readable above flower) */}
                          <div className="pt-0.5 shrink-0 relative z-10">
                            <div
                              ref={(el) => {
                                circleRefs.current[idx] = el;
                              }}
                              className={`relative w-[36px] h-[36px] sm:w-[38px] sm:h-[38px] rounded-full flex items-center justify-center transition-all duration-300 select-none ${
                                isReached
                                  ? 'bg-[#dfb758] border border-[#dfb758] shadow-[0_0_12px_rgba(223,183,88,0.45)]'
                                  : 'bg-[#fdfbf7] border border-[#d4af37]/75 shadow-[0_2px_6px_rgba(20,52,94,0.06)]'
                              }`}
                            >
                              <span
                                className={`font-['Montserrat',sans-serif] text-[13px] sm:text-[14px] font-bold tracking-tight transition-colors duration-300 ${
                                  isReached ? 'text-[#0a1e38]' : 'text-[#0d2240]'
                                }`}
                              >
                                {evt.number}
                              </span>

                              {/* Subtle expanding-ring shimmer when reached */}
                              {isReached && !isReducedMotion && (
                                <motion.span
                                  key={`shimmer-${idx}-${shimmerKeys[idx]}`}
                                  initial={{ scale: 1, opacity: 0.85 }}
                                  animate={{ scale: 1.7, opacity: 0 }}
                                  transition={{ duration: 0.7, ease: 'easeOut' }}
                                  className="absolute inset-0 rounded-full border border-[#dfb758] pointer-events-none"
                                />
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right: Illustration (slightly larger) */}
                      <div className="w-[50%] flex items-center justify-center pl-1">
                        <motion.div
                          animate={
                            !isReducedMotion && isReached
                              ? { y: -5, opacity: 1 }
                              : { y: 0, opacity: 0.92 }
                          }
                          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                          className="w-full flex items-center justify-center"
                        >
                          <img decoding="async"
                            src={evt.illustration}
                            alt={evt.alt}
                            className="w-full h-auto max-h-[155px] sm:max-h-[180px] object-contain select-none pointer-events-none drop-shadow-[0_6px_14px_rgba(20,52,94,0.09)]"
                            onLoad={measureAndRebuildPath}
                            loading="lazy"
                          />
                        </motion.div>
                      </div>
                    </>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WeddingTimeline;
