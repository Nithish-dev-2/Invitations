import React, { useRef, useEffect, useCallback } from 'react';
import { motion, useScroll, useTransform, useReducedMotion, useInView } from 'framer-motion';
import { IS_LITE } from '../utils/lite';
import { useCountdown, DEFAULT_WEDDING_DATETIME } from '../hooks/useCountdown';

export interface InvitationCountdownSceneProps {
  targetDatetime?: string;
  bgImage?: string;
  ribbonImage?: string;
  floralJoinImage?: string;
  ringsImage?: string;
  petalsImage?: string;
  upperRightVineImage?: string;
  goldCrossImage?: string;
}

export const InvitationCountdownScene: React.FC<InvitationCountdownSceneProps> = ({
  targetDatetime = DEFAULT_WEDDING_DATETIME,
  bgImage = '/invitation-7/assets/countdown/invitation-countdown-bg.webp',
  ribbonImage = '/invitation-7/assets/countdown/countdown-ribbon.webp',
  floralJoinImage = '/invitation-7/assets/countdown/ribbon-floral-join.webp',
  ringsImage = '/invitation-7/assets/countdown/countdown-rings.webp',
  petalsImage = '/invitation-7/assets/countdown/countdown-petals.webp',
}) => {
  const sceneRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isReducedMotion = Boolean(shouldReduceMotion);
  // Endless ambient loops run on the main thread — only run them while this scene is on screen.
  const isSceneVisible = useInView(sceneRef, { margin: '100px' });
  const ambient = !isReducedMotion && !IS_LITE && isSceneVisible;

  // Live countdown timer hook
  const { days, hours, minutes, seconds } = useCountdown(targetDatetime);

  // Scroll tracking across the entire scene
  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ['start end', 'end start'],
  });

  // Subtle petal parallax (6-10px)
  const petalsParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, isReducedMotion ? 0 : 8]
  );

  // Curated ethereal floating blossom petals drifting through the Countdown Section
  const countdownFloatingPetals = [
    { left: '20%', top: '8%', size: 9, duration: 8.5, delay: 0, xOffset: 16, rotate: 25, isBlueTint: false },
    { left: '78%', top: '14%', size: 11, duration: 9.6, delay: 1.8, xOffset: -20, rotate: -32, isBlueTint: true },
    { left: '12%', top: '42%', size: 8, duration: 8.0, delay: 3.2, xOffset: 15, rotate: 42, isBlueTint: false },
    { left: '85%', top: '46%', size: 12, duration: 9.2, delay: 0.9, xOffset: -18, rotate: -22, isBlueTint: false },
    { left: '26%', top: '65%', size: 9, duration: 8.2, delay: 2.5, xOffset: 20, rotate: 50, isBlueTint: true },
    { left: '72%', top: '72%', size: 10, duration: 8.8, delay: 4.0, xOffset: -16, rotate: -15, isBlueTint: false },
    { left: '44%', top: '82%', size: 8, duration: 7.6, delay: 1.4, xOffset: 14, rotate: 30, isBlueTint: false },
  ];

  const countdownSectionRef = useRef<HTMLElement>(null);

  // Automatic smooth and slow ribbon mask reveal from top
  // Starts ONLY when the countdown section is fully visible in screen view (plays once)
  const isCountdownInView = useInView(countdownSectionRef, {
    once: true,
    amount: 0.65,
  });
  // Mask is written straight to the DOM (no React re-render of the whole scene per frame)
  const ribbonRef = useRef<HTMLDivElement>(null);
  const setRibbonMaskProgress = (pct: number) => {
    const el = ribbonRef.current;
    if (!el) return;
    const mask =
      pct >= 100
        ? 'none'
        : pct === 0
          ? 'linear-gradient(to bottom, transparent 0%, transparent 100%)'
          : `linear-gradient(to bottom, black 0%, black ${pct}%, transparent ${Math.min(100, pct + 7)}%)`;
    el.style.webkitMaskImage = mask;
    el.style.maskImage = mask;
  };
  const isRevealingRef = useRef(false);
  const hasRevealedRef = useRef(false);

  const runRibbonAutoReveal = useCallback(() => {
    if (isRevealingRef.current || hasRevealedRef.current) return;
    isRevealingRef.current = true;
    hasRevealedRef.current = true;

    const startTime = performance.now();
    const duration = 2800; // 2.8s smooth, slow and majestic ribbon unroll

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const p = Math.min(elapsed / duration, 1);
      // Luxurious ease-out cubic
      const eased = 1 - Math.pow(1 - p, 3);
      // Ribbon pixels begin at ~42.3%, so mapping eased progress smoothly reveals from the top of the ribbon
      const currentPct = 40 + eased * 60;
      setRibbonMaskProgress(currentPct);

      if (p < 1) {
        requestAnimationFrame(tick);
      } else {
        isRevealingRef.current = false;
        setRibbonMaskProgress(100);
      }
    };

    requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    if (isReducedMotion) {
      setRibbonMaskProgress(100);
      return;
    }
    if (isCountdownInView && !hasRevealedRef.current) {
      runRibbonAutoReveal();
    }
  }, [isCountdownInView, isReducedMotion, runRibbonAutoReveal]);

  return (
    <div
      ref={sceneRef}
      className="relative isolate w-full aspect-[724/2172] overflow-visible select-none -mt-12 sm:-mt-14 z-10"
    >
      {/* =====================================================================
          LAYER 1: BACKGROUND (100% width, top: 0, left: 0)
          Seamless tall azure-to-powder blue silk watercolor.
          Delicate, balanced blue crown in the top center alone.
          ===================================================================== */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[72%] max-w-[340px] h-32 sm:h-40 pointer-events-none z-[1]"
        style={{
          background:
            'radial-gradient(ellipse 75% 100% at 50% 0%, #5baae8 0%, rgba(91, 170, 232, 0.6) 35%, rgba(91, 170, 232, 0.18) 70%, transparent 100%)',
        }}
        aria-hidden="true"
      />
      <img decoding="async"
        src={bgImage}
        alt=""
        aria-hidden="true"
        className="absolute top-0 left-0 w-full h-full object-fill pointer-events-none z-0"
        style={{
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.4) 20px, black 60px)',
          maskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.4) 20px, black 60px)',
        }}
        loading="lazy"
      />

      {/* =====================================================================
          LAYER 2: FLORAL JOIN (Behind ribbon bow)
          Floral join sits at width: 66%, left: 0, top: 5.5% behind the bow.
          ===================================================================== */}
      <img decoding="async"
        src={floralJoinImage}
        alt=""
        aria-hidden="true"
        className="absolute pointer-events-none z-15"
        style={{
          width: '66%',
          left: '0%',
          top: '5.5%',
          height: 'auto',
        }}
      />

      {/* =====================================================================
          LAYER 3: IVORY SILK RIBBON WITH BOW (100% width, top: 0, left: 0)
          Automatic smooth & slow mask reveal from top to bottom (plays once)
          ===================================================================== */}
      <div
        ref={ribbonRef}
        className="absolute top-0 left-0 w-full h-full pointer-events-none z-20"
        style={
          isReducedMotion
            ? undefined
            : {
                WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, transparent 100%)',
                maskImage: 'linear-gradient(to bottom, transparent 0%, transparent 100%)',
              }
        }
      >
        <img decoding="async"
          src={ribbonImage}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-fill pointer-events-none"
          loading="lazy"
        />
      </div>

      {/* =====================================================================
          LAYER 4: RINGS AND PETALS (CONTINUOUS FLOATING ANIMATIONS)
          Rings: Ethereal floating levitation resting on lower-right ribbon fold
          Petals: Ambient organic drift + subtle scroll parallax (6-10px)
          ===================================================================== */}
      {/* Wedding Rings: Organic luxury floating levitation */}
      <motion.div
        className="absolute pointer-events-none z-25"
        style={{
          width: '66%',
          left: '31%',
          top: '34%',
          height: 'auto',
        }}
        animate={
          !ambient
            ? { y: 0, x: 0, rotate: 0 }
            : {
                y: [0, -8, 2, -5, 0],
                x: [0, 2.5, -2, 1, 0],
                rotate: [0, 1.4, -0.8, 0.5, 0],
              }
        }
        transition={{
          duration: 5.4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <img decoding="async"
          src={ringsImage}
          alt=""
          aria-hidden="true"
          className="w-full h-auto drop-shadow-[0_10px_16px_rgba(0,0,0,0.20)]"
        />
      </motion.div>

      {/* Petals with subtle scroll parallax + continuous organic ambient drift */}
      <motion.div
        style={{ y: petalsParallaxY }}
        className="absolute top-0 left-0 w-full h-full pointer-events-none z-26"
        aria-hidden="true"
      >
        <motion.div
          className="w-full h-full"
          animate={
            !ambient
              ? { y: 0, x: 0, rotate: 0 }
              : {
                  y: [0, -10, 3, -7, 0],
                  x: [0, 5, -4, 2, 0],
                  rotate: [0, 0.8, -0.6, 0.4, 0],
                }
          }
          transition={{
            duration: 6.8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <img decoding="async"
            src={petalsImage}
            alt=""
            className="w-full h-full object-fill pointer-events-none"
          />
        </motion.div>
      </motion.div>

      {/* =====================================================================
          LAYER 5: LIVE TEXT (HTML)
          Section A: The Wedding Invitation (Top half)
          Section B: The Wedding Countdown (Lower half)
          ===================================================================== */}

      {/* SECTION A: INVITATION - Line-by-line staggered entry with distinct animations based on importance */}
      <section
        aria-label="Wedding Invitation Section"
        className="absolute top-[8.5%] sm:top-[9%] inset-x-0 z-30 flex justify-center pointer-events-none px-4"
      >
        {/* Pure Elegant Gold Frame: Translucent cathedral arch */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-[90%] max-w-[355px] pt-10 sm:pt-11 pb-10 px-5 sm:px-7 rounded-t-full rounded-b-2xl bg-white/[0.04] backdrop-blur-[0.5px] border-[1.5px] border-[#d4af37]/85 shadow-[0_8px_28px_rgba(0,0,0,0.06)] flex flex-col items-center text-center"
        >
          {/* Inner Fine Gold Hairline Arch */}
          <div className="absolute inset-2 sm:inset-2.5 border border-[#d4af37]/45 rounded-t-full rounded-b-xl pointer-events-none" />

          {/* 1. Title: "THE INVITATION" - Reduced letter width / condensed tracking as requested */}
          <motion.div
            initial={{ opacity: 0, y: -10, letterSpacing: '0.22em' }}
            whileInView={{ opacity: 1, y: 0, letterSpacing: '0.12em' }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <h2 className="font-['Montserrat',sans-serif] text-[#091e38] font-bold text-[11.5px] sm:text-[12.5px] uppercase tracking-[0.12em] leading-none mt-0.5 drop-shadow-sm">
              THE INVITATION
            </h2>
          </motion.div>

          {/* Delicate Gold Ornament Divider: Lines unfurl outward from spinning diamond */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: 0.22, duration: 0.5 }}
            className="flex items-center gap-1.5 my-2.5 w-20 opacity-75"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: 0.26, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{ originX: 1 }}
              className="h-px flex-1 bg-gradient-to-r from-transparent to-[#d4af37]"
            />
            <motion.div
              initial={{ scale: 0, rotate: -45 }}
              whileInView={{ scale: 1, rotate: 45 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: 0.22, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
              className="w-1.5 h-1.5 bg-[#d4af37]"
            />
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: 0.26, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{ originX: 0 }}
              className="h-px flex-1 bg-gradient-to-l from-transparent to-[#d4af37]"
            />
          </motion.div>

          {/* 2. Headline: Line-by-Line Rising Stagger (slightly increased) */}
          <div className="flex flex-col items-center justify-center font-['Cormorant_Garamond',serif] font-medium text-[#0b213f] leading-[1.24] text-[19px] sm:text-[21.5px] mb-0.5 drop-shadow-sm">
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              Your presence will
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              make our day
            </motion.span>
          </div>

          {/* 3. Grand Script: "unforgettable." (PEAK IMPORTANCE) - Blooming zoom reveal + ambient float */}
          <motion.div
            initial={{ opacity: 0, scale: 0.82, y: 14 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.95, delay: 0.64, ease: [0.16, 1, 0.3, 1] }}
            className="text-[#081930] font-normal leading-none text-[41px] sm:text-[47px] my-1.5 drop-shadow-[0_4px_14px_rgba(8,25,48,0.18)]"
            style={{ fontFamily: "'Gabrielle', cursive, Georgia, serif" }}
          >
            <motion.span
              animate={ambient ? { y: [0, -2, 0] } : { y: 0 }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 1.6 }}
              className="inline-block"
            >
              unforgettable.
            </motion.span>
          </motion.div>

          {/* 4. Message: Line-by-Line Staggered Ceremony Invitation */}
          <div className="font-['Cormorant_Garamond',serif] font-medium text-[#0f2a4e] text-[14px] sm:text-[15.5px] leading-[1.46] tracking-[0.01em] my-2 max-w-[92%] drop-shadow-sm flex flex-col items-center">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: 0.84, ease: [0.22, 1, 0.36, 1] }}
              className="m-0"
            >
              With our families' blessings,
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: 0.98, ease: [0.22, 1, 0.36, 1] }}
              className="m-0"
            >
              we invite you to celebrate
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: 1.12, ease: [0.22, 1, 0.36, 1] }}
              className="m-0 font-semibold text-[#0a2344]"
            >
              our wedding
            </motion.p>
          </div>

          {/* 5. Closing Script: Line-by-Line Heartfelt Sign-Off */}
          <div
            className="text-[#081930] font-normal leading-[1.1] text-[31px] sm:text-[36px] flex flex-col items-center mt-0.5 drop-shadow-sm"
            style={{ fontFamily: "'Gabrielle', cursive, Georgia, serif" }}
          >
            <motion.span
              initial={{ opacity: 0, y: 10, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: 1.28, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              With all our
            </motion.span>
            <motion.span
              initial={{ opacity: 0, scale: 0.85, y: 8 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.8, delay: 1.42, ease: [0.16, 1, 0.3, 1] }}
              className="block text-[#061528] drop-shadow-[0_2px_8px_rgba(8,25,48,0.18)]"
            >
              hearts
            </motion.span>
          </div>
        </motion.div>
      </section>

      {/* SECTION B: COUNTDOWN */}
      <section
        ref={countdownSectionRef}
        aria-label="Wedding Countdown Section"
        className="absolute inset-x-0 bottom-0 top-[52%] z-30 pointer-events-none"
      >
        {/* Delicate floating blossom petals drifting through Countdown section */}
        {!isReducedMotion &&
          countdownFloatingPetals.map((petal, i) => (
            <motion.div
              key={i}
              className="absolute pointer-events-none z-20"
              style={{
                left: petal.left,
                top: petal.top,
                width: petal.size,
                height: petal.size * 1.4,
              }}
              animate={ambient ? {
                y: [0, 45, 95],
                x: [0, petal.xOffset, petal.xOffset * -0.5],
                rotate: [petal.rotate, petal.rotate + 110, petal.rotate + 230],
                opacity: [0, 0.85, 0],
                scale: [0.85, 1.05, 0.9],
              } : { opacity: 0 }}
              transition={{
                duration: petal.duration,
                repeat: Infinity,
                delay: petal.delay,
                ease: 'easeInOut',
              }}
            >
              <div
                className={`w-full h-full rounded-full shadow-[0_2px_6px_rgba(0,0,0,0.08)] ${
                  petal.isBlueTint
                    ? 'bg-gradient-to-br from-[#ffffff] via-[#ebf4fd] to-[#b6d7f7] opacity-90'
                    : 'bg-gradient-to-br from-[#ffffff] via-[#fffbf2] to-[#e4eef9] opacity-90'
                }`}
                style={{
                  clipPath: 'polygon(50% 0%, 82% 30%, 88% 70%, 50% 100%, 12% 70%, 18% 30%)',
                }}
              />
            </motion.div>
          ))}
        {/* 1. Heading & Date: Optically centered in open sky between ribbon on left and right edge */}
        <div className="absolute top-[18%] inset-x-0 flex flex-col items-center text-center pl-8 sm:pl-10 pr-2 pointer-events-none">
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-['Cormorant_Garamond',serif] font-medium tracking-[0.04em] text-[26px] sm:text-[30px] text-[#102a4e] leading-tight"
          >
            Counting down
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="text-[#102a4e] leading-none text-[46px] sm:text-[54px] -mt-1 mb-3.5 drop-shadow-sm"
            style={{ fontFamily: "'Gabrielle', cursive, Georgia, serif" }}
          >
            to forever
          </motion.div>

          {/* 2. Date: Right beneath heading */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center gap-3"
          >
            <div className="h-px w-6 sm:w-8 bg-[#c59e4e] opacity-60" />
            <time
              dateTime="2027-04-24"
              className="font-['Montserrat',sans-serif] text-[12px] sm:text-[13.5px] font-semibold tracking-[0.26em] uppercase text-[#13325c]"
            >
              24 APRIL 2027
            </time>
            <div className="h-px w-6 sm:w-8 bg-[#c59e4e] opacity-60" />
          </motion.div>
        </div>

        {/* 3. Timer: placed centered over the broad horizontal ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-[51.4%] inset-x-4 sm:inset-x-8 flex justify-center"
        >
          <div className="w-full max-w-[350px] grid grid-cols-4 items-center text-center">
            {/* DAYS */}
            <div className="relative flex flex-col items-center justify-center">
              <span className="font-['Cormorant_Garamond',serif] text-[36px] sm:text-[42px] font-semibold text-[#0d2240] leading-none [font-variant-numeric:lining-nums_tabular-nums] tracking-tight">
                {days}
              </span>
              <span className="font-['Montserrat',sans-serif] text-[9px] sm:text-[10px] font-semibold tracking-[0.22em] uppercase text-[#183a66] mt-1">
                DAYS
              </span>
              <div className="absolute right-0 top-[20%] h-[60%] w-[1px] bg-[#c59e4e]/45" />
            </div>

            {/* HOURS */}
            <div className="relative flex flex-col items-center justify-center">
              <span className="font-['Cormorant_Garamond',serif] text-[36px] sm:text-[42px] font-semibold text-[#0d2240] leading-none [font-variant-numeric:lining-nums_tabular-nums] tracking-tight">
                {hours}
              </span>
              <span className="font-['Montserrat',sans-serif] text-[9px] sm:text-[10px] font-semibold tracking-[0.22em] uppercase text-[#183a66] mt-1">
                HOURS
              </span>
              <div className="absolute right-0 top-[20%] h-[60%] w-[1px] bg-[#c59e4e]/45" />
            </div>

            {/* MINUTES */}
            <div className="relative flex flex-col items-center justify-center">
              <span className="font-['Cormorant_Garamond',serif] text-[36px] sm:text-[42px] font-semibold text-[#0d2240] leading-none [font-variant-numeric:lining-nums_tabular-nums] tracking-tight">
                {minutes}
              </span>
              <span className="font-['Montserrat',sans-serif] text-[9px] sm:text-[10px] font-semibold tracking-[0.22em] uppercase text-[#183a66] mt-1">
                MINUTES
              </span>
              <div className="absolute right-0 top-[20%] h-[60%] w-[1px] bg-[#c59e4e]/45" />
            </div>

            {/* SECONDS */}
            <div className="relative flex flex-col items-center justify-center">
              <span className="font-['Cormorant_Garamond',serif] text-[36px] sm:text-[42px] font-semibold text-[#0d2240] leading-none [font-variant-numeric:lining-nums_tabular-nums] tracking-tight">
                {seconds}
              </span>
              <span className="font-['Montserrat',sans-serif] text-[9px] sm:text-[10px] font-semibold tracking-[0.22em] uppercase text-[#183a66] mt-1">
                SECONDS
              </span>
            </div>
          </div>
        </motion.div>

        {/* 4. Closing Line: Optically centered in the open sky above and left of the wedding rings */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-[70.5%] inset-x-0 text-center pr-8 sm:pr-10 pl-2"
        >
          <p className="font-['Cormorant_Garamond',serif] italic font-medium text-[20px] sm:text-[23px] text-[#0d2240] tracking-[0.03em] m-0 drop-shadow-sm">
            Until we say I do.
          </p>
        </motion.div>
      </section>
    </div>
  );
};

export default InvitationCountdownScene;
