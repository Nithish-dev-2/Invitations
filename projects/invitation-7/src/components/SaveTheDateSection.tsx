import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useScroll, useReducedMotion } from 'framer-motion';

export interface WeddingDateConfig {
  day?: string;
  month?: string;
  year?: string;
  weekday?: string;
  subtitle?: string;
  location?: string;
}

export interface SaveTheDateSectionProps {
  backgroundImage?: string;
  carImage?: string;
  greeneryImage?: string;
  garlandImage?: string;
  weddingDate?: WeddingDateConfig;
  brideName?: string;
  groomName?: string;
  scrollDistanceVh?: number;
}

export const SaveTheDateSection: React.FC<SaveTheDateSectionProps> = ({
  backgroundImage = '/invitation-7/assets/save-the-date/background.webp',
  carImage = '/invitation-7/assets/save-the-date/car.webp',
  greeneryImage = '/invitation-7/assets/save-the-date/car-greenery.webp',
  garlandImage = '/invitation-7/assets/save-the-date/jasmine-garland.webp',
  weddingDate = {
    day: '24th',
    month: 'April',
    year: '2027',
    weekday: 'Saturday',
    subtitle: 'For the wedding celebration of',
    location: "St. Mary's Cathedral",
  },
  brideName = 'Grace',
  groomName = 'Daniel',
  scrollDistanceVh = 165,
}) => {
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isReducedMotion = Boolean(shouldReduceMotion);

  // Scroll tracking across the pinned section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const [carProgress, setCarProgress] = useState(0);
  const carProgressRef = useRef(0);
  const animFrameIdRef = useRef<number | null>(null);
  const currentDirectionRef = useRef<'down' | 'up' | 'idle'>('idle');
  const prevScrollYProgressRef = useRef(0);

  // Smooth bidirectional driving animation: smooth cubic ease for both DOWN and UP
  const driveTo = useCallback((targetProgress: number) => {
    const currentP = carProgressRef.current;
    if (Math.abs(currentP - targetProgress) < 0.005) {
      carProgressRef.current = targetProgress;
      setCarProgress(targetProgress);
      currentDirectionRef.current = 'idle';
      return;
    }

    const direction = targetProgress > currentP ? 'down' : 'up';
    if (currentDirectionRef.current === direction) {
      return; // Already actively driving in this direction
    }
    currentDirectionRef.current = direction;

    if (animFrameIdRef.current !== null) {
      cancelAnimationFrame(animFrameIdRef.current);
      animFrameIdRef.current = null;
    }

    const startP = currentP;
    const distance = Math.abs(targetProgress - startP);
    const duration = 1400 * distance; // Proportional 1.4s journey matching natural scroll
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const p = Math.min(elapsed / Math.max(duration, 300), 1);
      // Smooth cubic ease-in-out
      const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      const nextP = startP + (targetProgress - startP) * eased;
      carProgressRef.current = nextP;
      setCarProgress(nextP);

      if (p < 1) {
        animFrameIdRef.current = requestAnimationFrame(tick);
      } else {
        carProgressRef.current = targetProgress;
        setCarProgress(targetProgress);
        currentDirectionRef.current = 'idle';
        animFrameIdRef.current = null;
      }
    };

    animFrameIdRef.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    if (isReducedMotion) {
      setCarProgress(1);
      return;
    }

    // Only measure layout when the section is near the screen: reading getBoundingClientRect on
    // every touchmove while the hero animates forced a layout per frame (scroll jank on phones).
    let isNear = false;
    const nearObserver = new IntersectionObserver(([e]) => { isNear = e.isIntersecting; }, { rootMargin: '50% 0px' });
    if (containerRef.current) nearObserver.observe(containerRef.current);

    const checkAndTrigger = (down: boolean) => {
      if (!isNear || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;

      if (down) {
        if (rect.top <= 80 && rect.bottom > window.innerHeight * 0.2) {
          driveTo(1);
        }
      }
      // Reverse (car driving back on scroll-up) disabled — forward-only animation.
      // } else {
      //   if (rect.bottom > window.innerHeight * 0.15) {
      //     driveTo(0);
      //   }
      // }
    };

    // Initial check on mount
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      if (rect.top <= 20 && rect.bottom > window.innerHeight * 0.3) {
        driveTo(1);
      }
    }

    // 1. Scroll progress listener (smooth directional tracking)
    const unsubscribeScroll = scrollYProgress.on('change', (latest) => {
      const prev = prevScrollYProgressRef.current;
      const delta = latest - prev;
      prevScrollYProgressRef.current = latest;

      if (latest >= 0.005 && delta > 0.001) {
        // User scrolling down into / through section
        driveTo(1);
      }
      // Reverse (car driving back on scroll-up) disabled — forward-only animation.
      // else if (delta < -0.001) {
      //   if (latest <= 0.85) {
      //     driveTo(0);
      //   }
      // } else if (latest <= 0.002 && carProgressRef.current > 0.01) {
      //   driveTo(0);
      // }

      // Guarantee car finishes arrival before the pinned section unpins
      if (latest >= 0.70 && carProgressRef.current < 0.98) {
        carProgressRef.current = 1;
        setCarProgress(1);
      }
    });

    // 2. Wheel event: bidirectional trigger
    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY > 5) {
        checkAndTrigger(true);
      } else if (e.deltaY < -5) {
        checkAndTrigger(false);
      }
    };

    // 3. Touch event for mobile swipe
    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        touchStartY = e.touches[0].clientY;
      }
    };
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const delta = touchStartY - e.touches[0].clientY;
        if (delta > 5) {
          checkAndTrigger(true);
        } else if (delta < -5) {
          checkAndTrigger(false);
        }
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    return () => {
      nearObserver.disconnect();
      unsubscribeScroll();
      if (animFrameIdRef.current !== null) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [scrollYProgress, isReducedMotion, driveTo]);

  // Car progress driven smoothly (bidirectional)
  const carEase = isReducedMotion ? 1 : carProgress;
  const carRaw = carEase;

  // Car starts parked at 2% and drives down to 63.5% (nestled beautifully between bottom bouquets)
  const carStartTopPercent = 2.0;
  const carEndTopPercent = 63.5;
  const carCurrentTop =
    carStartTopPercent + (carEndTopPercent - carStartTopPercent) * carEase;

  // "Save the date" wipe boundary tracking directly in front of the car
  const carPassY = 16 + carEase * 84;

  // Wedding details reveal boundary tracking behind the car
  const carRevealY = carEase >= 0.88 ? 100 : Math.max(carCurrentTop + 3.0, 4.0);

  return (
    <section
      ref={containerRef}
      style={{ height: `${scrollDistanceVh}vh` }}
      className="relative z-20 w-full bg-transparent overflow-visible select-none"
      aria-label="Save The Date Animated Journey"
    >
      <style>{`
        @keyframes std-car-idle {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -1.8px, 0); }
        }
      `}</style>

      {/* Jasmine Garland across Hero-SaveTheDate Join (Section Connector - Shown only once) */}
      <img decoding="async"
        src={garlandImage}
        alt=""
        aria-hidden="true"
        className="absolute top-0 left-0 w-full h-auto pointer-events-none z-40"
        style={{
          transform: 'translateY(-50%)',
        }}
        loading="lazy"
      />

      {/* Sticky Viewport Container: locks section in view under user's eye */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden bg-transparent z-20">
        {/* Full-width Responsive Canvas filling container with zero side gaps */}
        <div className="relative w-full h-full max-h-screen mx-auto overflow-hidden isolate select-none">
          {/* =====================================================================
              1. BACKGROUND (Layer 1, z-0)
              Soft Sky-Blue Wedding Background matching Hero sky & blending
              smoothly into The Invitation with continuous azure silk tones.
              Feathers softly at the bottom so the center under the car dissolves
              seamlessly into the invitation sky without a horizontal cut.
              ===================================================================== */}
          <div
            className="absolute inset-0 w-full h-full pointer-events-none z-0"
            style={{
              WebkitMaskImage:
                'linear-gradient(to bottom, black 0%, black calc(100% - 150px), rgba(0,0,0,0.5) calc(100% - 50px), transparent 100%)',
              maskImage:
                'linear-gradient(to bottom, black 0%, black calc(100% - 150px), rgba(0,0,0,0.5) calc(100% - 50px), transparent 100%)',
            }}
          >
            <div
              className="absolute inset-0 w-full h-full pointer-events-none"
              style={{
                background: 'linear-gradient(to bottom, #307bb5 0%, #2976b3 40%, #358bc7 70%, #5baae8 100%)',
              }}
              aria-hidden="true"
            />
            <img decoding="async"
              src={backgroundImage}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              style={{
                WebkitMaskImage:
                  'linear-gradient(to bottom, black 0%, black calc(100% - 180px), rgba(0,0,0,0.6) calc(100% - 80px), transparent 100%)',
                maskImage:
                  'linear-gradient(to bottom, black 0%, black calc(100% - 180px), rgba(0,0,0,0.6) calc(100% - 80px), transparent 100%)',
              }}
              loading="lazy"
            />

            {/* Seamless Watercolor Blend into Invitation Section Below */}
            <div
              className="absolute inset-x-0 bottom-0 h-52 sm:h-64 pointer-events-none"
              style={{
                background:
                  'linear-gradient(to bottom, transparent 0%, rgba(91, 170, 232, 0.4) 35%, rgba(91, 170, 232, 0.85) 70%, #5baae8 100%)',
              }}
              aria-hidden="true"
            />
          </div>

          {/* Center Smooth Radial Blend below car into Invitation sky (Leaves on sides at z-10 remain 100% sharp) */}
          <div
            className="absolute inset-x-0 bottom-0 h-44 sm:h-56 pointer-events-none z-[2]"
            style={{
              background:
                'radial-gradient(ellipse 75% 100% at 50% 100%, #5baae8 0%, rgba(91, 170, 232, 0.8) 45%, transparent 100%)',
            }}
            aria-hidden="true"
          />

          {/* =====================================================================
              2. CAR GREENERY (Layer 2, z-10)
              Corner florals and foliage framing the canvas on left and right.
              Kept 100% fully visible with ZERO fade, zero opacity drop, and
              refined bottom clearance so natural botanical tips are never sliced.
              ===================================================================== */}
          <div
            className="absolute inset-x-0 top-0 bottom-[clamp(10px,2vh,22px)] w-full pointer-events-none z-10"
            aria-hidden="true"
          >
            <img decoding="async"
              src={greeneryImage}
              alt=""
              className="w-full h-full object-fill pointer-events-none"
            />
          </div>

          {/* =====================================================================
              3. VERTICAL "Save the date" CALLIGRAPHY (Layer 3, z-20)
              Prominent, large luxury calligraphy positioned comfortably down.
              Wipes away cleanly as car touches and drives past it.
              ===================================================================== */}
          {carRaw < 0.98 && (
            <div
              className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-20"
              style={{
                WebkitMaskImage: `linear-gradient(to bottom, transparent ${carPassY - 4}%, black ${carPassY + 2}%)`,
                maskImage: `linear-gradient(to bottom, transparent ${carPassY - 4}%, black ${carPassY + 2}%)`,
                opacity: isReducedMotion ? 0 : Math.max(0, 1 - carRaw * 1.25),
              }}
            >
              <div
                className="text-white [text-shadow:0_4px_18px_rgba(2,10,25,0.85)] tracking-wider whitespace-nowrap"
                style={{
                  fontFamily: "'Gabrielle', cursive, Georgia, serif",
                  fontSize: 'clamp(3.4rem, 7.5vh, 5.2rem)',
                  transform: 'translate3d(0, 7.5vh, 0) rotate(90deg)',
                  transformOrigin: 'center center',
                }}
              >
                Save the date
              </div>
            </div>
          )}

          {/* =====================================================================
              4. WEDDING DETAILS (Layer 4, z-25)
              Revealed in the wake behind the moving car.
              Positioned comfortably down with larger luxury typography,
              well above the car's bottom position (63.5%).
              ===================================================================== */}
          <div
            className="absolute inset-0 w-full h-full flex flex-col items-center text-center px-4 pt-[82px] sm:pt-[94px] pointer-events-none z-25"
            style={{
              WebkitMaskImage: `linear-gradient(to bottom, black ${carRevealY - 2.5}%, transparent ${carRevealY + 1.5}%)`,
              maskImage: `linear-gradient(to bottom, black ${carRevealY - 2.5}%, transparent ${carRevealY + 1.5}%)`,
              opacity: isReducedMotion ? 1 : Math.min(1, carRaw * 2.5),
            }}
          >
            {/* Date Breakdown */}
            <div className="font-['Cormorant_Garamond',serif] text-[#ffffff] text-[3.2rem] sm:text-[3.8rem] font-normal leading-none [text-shadow:0_4px_18px_rgba(2,10,25,0.92)]">
              {weddingDate.day || '24th'}
            </div>
            <div className="font-['Montserrat',sans-serif] tracking-[0.35em] text-[#f5c542] text-[13.5px] sm:text-[15px] uppercase font-bold mt-2 [text-shadow:0_2px_8px_rgba(2,10,25,0.85)]">
              {weddingDate.month || 'April'} {weddingDate.year || '2027'}
            </div>
            {weddingDate.weekday && (
              <div className="font-['Montserrat',sans-serif] tracking-[0.26em] text-[#ffffff] text-[11px] sm:text-[12px] uppercase font-medium mt-1 [text-shadow:0_2px_6px_rgba(2,10,25,0.8)]">
                {weddingDate.weekday}
              </div>
            )}

            {/* Subtitle */}
            <div className="font-['Cormorant_Garamond',serif] italic text-[#ffffff] text-[15px] sm:text-[17px] leading-relaxed max-w-[280px] mx-auto mt-2.5 mb-1 [text-shadow:0_2px_8px_rgba(2,10,25,0.85)]">
              {weddingDate.subtitle || 'For the wedding celebration of'}
            </div>

            {/* Couple Names */}
            {groomName && brideName && (
              <>
                <div
                  className="text-[#ffffff] text-[2.8rem] sm:text-[3.2rem] font-normal leading-[1.08] [text-shadow:0_4px_18px_rgba(2,10,25,0.95)]"
                  style={{ fontFamily: "'Gabrielle', cursive, Georgia, serif" }}
                >
                  {groomName}
                </div>
                <div className="font-['Montserrat',sans-serif] text-[#f5c542] text-[11px] sm:text-[12px] uppercase tracking-[0.35em] my-0.5 font-semibold [text-shadow:0_2px_6px_rgba(2,10,25,0.85)]">
                  &amp;
                </div>
                <div
                  className="text-[#ffffff] text-[2.8rem] sm:text-[3.2rem] font-normal leading-[1.08] [text-shadow:0_4px_18px_rgba(2,10,25,0.95)]"
                  style={{ fontFamily: "'Gabrielle', cursive, Georgia, serif" }}
                >
                  {brideName}
                </div>
              </>
            )}

            {weddingDate.location && (
              <div className="font-['Montserrat',sans-serif] tracking-[0.26em] text-[#ffffff] text-[11.5px] sm:text-[12.5px] uppercase font-medium mt-2 [text-shadow:0_2px_8px_rgba(2,10,25,0.85)]">
                {weddingDate.location}
              </div>
            )}
          </div>

          {/* =====================================================================
              5. WEDDING CAR (Layer 5, z-30)
              Drives smoothly down from 2% down to 63.5%.
              Sits comfortably BELOW all details, perfectly framed by bottom foliage!
              ===================================================================== */}
          {/* Full-size layer moved with transform (GPU) instead of `top` (re-layout every frame).
              translateY % of this full-height layer == % of the canvas, so positions are unchanged. */}
          <div
            className="absolute inset-0 flex justify-center items-start pointer-events-none z-30 overflow-visible will-change-transform"
            style={{
              transform: `translate3d(0, ${carCurrentTop}%, 0)`,
            }}
          >
            <motion.div className="w-[54%] max-w-[240px] pointer-events-none animate-[std-car-idle_3.6s_ease-in-out_infinite] will-change-transform">
              <img decoding="async"
                src={carImage}
                alt="Ivory Floral Wedding Convertible"
                className="w-full h-auto drop-shadow-[0_14px_24px_rgba(0,0,0,0.30)]"
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SaveTheDateSection;

