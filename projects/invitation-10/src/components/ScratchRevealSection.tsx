import React, { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { triggerFlyingDoves } from './FlyingDoves';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';
import { ScratchDateCard } from './ScratchDateCard';
import { WEDDING_DATA } from '../data/invitationData';
import { getGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface ScratchRevealSectionProps {
  eventInstantISO?: string | null;
}

export const ScratchRevealSection: React.FC<ScratchRevealSectionProps> = ({
  eventInstantISO = WEDDING_DATA.isoDate || '2027-06-07T09:30:00+05:30',
}) => {
  // Revealed states for each of the 3 independent cards
  const [cardsRevealed, setCardsRevealed] = useState<{ day: boolean; month: boolean; year: boolean }>({
    day: false,
    month: false,
    year: false,
  });

  // Accessible ARIA status announcement
  const [ariaStatus, setAriaStatus] = useState<string>('');

  // Celebratory Save The Date Popup state
  const [showPopup, setShowPopup] = useState<boolean>(false);
  const hasTriggeredPopupRef = useRef<boolean>(false);

  // DOM Refs for scoped GSAP entrance animation
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const countdownRef = useRef<HTMLDivElement>(null);
  const hasAnimatedIn = useRef<boolean>(false);

  // Live countdown state
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  // 1. Calculate Countdown to Confirmed Instant
  useEffect(() => {
    if (!eventInstantISO) {
      console.info('Wedding date reveal: eventInstantISO is not yet set. Displaying neutral dashes.');
      setTimeLeft(null);
      return;
    }

    const targetEpoch = new Date(eventInstantISO).getTime();
    if (isNaN(targetEpoch)) {
      console.warn('Wedding date reveal: Invalid eventInstantISO supplied:', eventInstantISO);
      setTimeLeft(null);
      return;
    }

    const updateCountdown = () => {
      const now = Date.now();
      const difference = Math.max(0, targetEpoch - now);

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        updateCountdown();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [eventInstantISO]);

  // 2. Entrance Animation with Scoped GSAP Timeline (runs once when in view)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || hasAnimatedIn.current) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          const [entry] = entries;
          if (entry.isIntersecting && !hasAnimatedIn.current) {
            hasAnimatedIn.current = true;
            observer.disconnect();

            if (prefersReducedMotion) {
              gsap.set([headerRef.current, cardsRef.current, buttonRef.current, countdownRef.current], {
                opacity: 1,
                y: 0,
              });
              return;
            }

            const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

            tl.fromTo(
              headerRef.current,
              { opacity: 0, y: 35 },
              { opacity: 1, y: 0, duration: 1.0 }
            )
              .fromTo(
                cardsRef.current,
                { opacity: 0, y: 40 },
                { opacity: 1, y: 0, duration: 1.1 },
                '-=0.65'
              )
              .fromTo(
                buttonRef.current,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.8 },
                '-=0.7'
              )
              .fromTo(
                countdownRef.current,
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 1.0 },
                '-=0.6'
              );
          }
        },
        { threshold: 0.15 }
      );

      observer.observe(section);
      return () => observer.disconnect();
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  // 3. Card Reveal Handlers
  const handleCardRevealed = useCallback((id: 'day' | 'month' | 'year') => {
    setCardsRevealed((prev) => {
      if (prev[id]) return prev;
      return { ...prev, [id]: true };
    });

    const values = { day: '07', month: 'June', year: '2027' };
    setAriaStatus(`Revealed ${id}: ${values[id]}`);
  }, []);

  // 4. "Tap to reveal all" Staggered Sequence (0.15s stagger, Day -> Month -> Year)
  const handleRevealAll = useCallback(() => {
    const sequence: Array<'day' | 'month' | 'year'> = ['day', 'month', 'year'];
    const unrevealed = sequence.filter((k) => !cardsRevealed[k]);
    if (unrevealed.length === 0) return;

    unrevealed.forEach((key, index) => {
      setTimeout(() => {
        setCardsRevealed((prev) => ({ ...prev, [key]: true }));
      }, index * 150);
    });

    setAriaStatus('All wedding date cards revealed: Monday, 7 June 2027.');
  }, [cardsRevealed]);

  const allRevealed = cardsRevealed.day && cardsRevealed.month && cardsRevealed.year;

  // 5. Trigger Confetti & Open Save The Date Popup Modal when all 3 cards are revealed
  useEffect(() => {
    if (allRevealed && !hasTriggeredPopupRef.current) {
      hasTriggeredPopupRef.current = true;

      // Ethereal white doves taking flight across the sky
      triggerFlyingDoves();

      // Open popup modal after brief celebratory moment
      const timer = setTimeout(() => {
        setShowPopup(true);
      }, 650);

      return () => clearTimeout(timer);
    }
  }, [allRevealed]);

  return (
    <section
      ref={sectionRef}
      id="wedding-date"
      className="relative pt-12 pb-0 sm:pt-16 sm:pb-0 px-4 sm:px-6 overflow-hidden flex flex-col items-center justify-start select-none bg-[#FBEADC]"
      style={{
        backgroundColor: '#FBEADC',
        backgroundImage: "url('/invitation-10/assets/date-reveal/ivory-paper.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Smooth continuous color transition: Top meets WelcomeSection at #FBEADC; Bottom meets SacredAnnouncement at #FBEADC */}
      <div
        className="absolute inset-x-0 top-0 h-16 sm:h-20 pointer-events-none z-10"
        style={{
          background:
            'linear-gradient(to bottom, #FBEADC 0%, rgba(251, 234, 220, 0.6) 45%, transparent 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-10 sm:h-14 pointer-events-none z-10"
        style={{
          background:
            'linear-gradient(to bottom, transparent 0%, rgba(251, 234, 220, 0.5) 55%, #FBEADC 100%)',
        }}
      />

      {/* Screen Reader ARIA Announcement */}
      <div aria-live="polite" className="sr-only">
        {ariaStatus}
      </div>

      {/* Centered Portrait Content Column */}
      <div className="relative z-20 w-full max-w-[370px] xs:max-w-[400px] sm:max-w-[460px] md:max-w-[500px] mx-auto flex flex-col items-center text-center px-3 sm:px-4 pt-1 sm:pt-2 pb-0">
        
        {/* GROUP 1: Eyebrow, Cross, Calligraphy & Serif Title, Knot Flourish */}
        <div ref={headerRef} className="flex flex-col items-center text-center w-full">
          {/* 1. A LITTLE SURPRISE — gold spaced capitals */}
          <motion.p
            initial={{ opacity: 0, y: -12, letterSpacing: '0.16em' }}
            whileInView={{ opacity: 1, y: 0, letterSpacing: '0.28em' }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.95, ease: 'easeOut' }}
            className="font-cormorant uppercase text-[11px] sm:text-[12px] font-semibold text-[#B68B49] mb-1 drop-shadow-2xs"
          >
            A LITTLE SURPRISE
          </motion.p>

          {/* 2. Elegant Cross with side rules: ── ✝ ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex items-center justify-center gap-2.5 w-32 xs:w-36 sm:w-44 my-1 opacity-85"
          >
            <span className="flex-1 h-[1px] bg-gradient-to-r from-transparent to-[#B68B49]/80" />
            <span className="text-[#B68B49] text-xs sm:text-sm font-serif leading-none select-none">✝</span>
            <span className="flex-1 h-[1px] bg-gradient-to-l from-transparent to-[#B68B49]/80" />
          </motion.div>

          {/* 3. Title: "Our" in Cursive Script + "WEDDING DATE" in Bold Serif Caps */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 1.0, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center my-0.5"
          >
            <span
              className="font-montecarlo text-[#640D17] leading-[0.92] tracking-normal drop-shadow-xs"
              style={{
                fontSize: 'clamp(3.2rem, 9.6vw, 4.6rem)',
              }}
            >
              Our
            </span>
            <h2
              className="font-cinzel font-bold text-[#640D17] tracking-[0.06em] uppercase mt-0.5 sm:mt-1 drop-shadow-xs"
              style={{
                fontSize: 'clamp(1.65rem, 5.0vw, 2.35rem)',
              }}
            >
              Wedding Date
            </h2>
          </motion.div>

          {/* 4. Golden Infinity Knot Flourish */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.22 }}
            className="flex items-center justify-center my-1.5"
          >
            <img
              src="/invitation-10/assets/date-reveal/gold-knot-flourish.png"
              alt=""
              aria-hidden="true"
              className="w-24 xs:w-28 sm:w-32 h-auto pointer-events-none select-none opacity-90"
            />
          </motion.div>
        </div>

        {/* GROUP 2: Instruction and Three Portrait Scratch Cards */}
        <div ref={cardsRef} className="flex flex-col items-center w-full mt-2 sm:mt-3">
          {/* Instruction: Scratch each card to reveal */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.85, delay: 0.2 }}
            className="font-cormorant italic text-[14px] sm:text-[15.5px] text-[#75501F] font-normal mb-3 sm:mb-4"
          >
            Scratch each card to reveal
          </motion.p>

          {/* Three Portrait Scratch Cards with Wax Seal Motif */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.14,
                },
              },
            }}
            className="w-full max-w-[310px] xs:max-w-[335px] sm:max-w-[370px] grid grid-cols-3 gap-2.5 xs:gap-3.5 sm:gap-4 my-1 sm:my-2 mx-auto"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 35, rotateY: -14 },
                visible: {
                  opacity: 1,
                  y: 0,
                  rotateY: 0,
                  transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              <ScratchDateCard
                id="day"
                label="DAY"
                value="07"
                isRevealed={cardsRevealed.day}
                onReveal={() => handleCardRevealed('day')}
              />
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 35, rotateY: -14 },
                visible: {
                  opacity: 1,
                  y: 0,
                  rotateY: 0,
                  transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              <ScratchDateCard
                id="month"
                label="MONTH"
                value="June"
                isRevealed={cardsRevealed.month}
                onReveal={() => handleCardRevealed('month')}
              />
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 35, rotateY: -14 },
                visible: {
                  opacity: 1,
                  y: 0,
                  rotateY: 0,
                  transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              <ScratchDateCard
                id="year"
                label="YEAR"
                value="2027"
                isRevealed={cardsRevealed.year}
                onReveal={() => handleCardRevealed('year')}
              />
            </motion.div>
          </motion.div>
        </div>

        {/* GROUP 3: Ornate Burgundy Cartouche Button with Golden Laurel Branches */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          ref={buttonRef}
          className="flex items-center justify-center gap-1.5 xs:gap-2.5 sm:gap-3 my-4 sm:my-5 w-full px-2"
        >
          {/* Left Laurel Branch */}
          <img
            src="/invitation-10/assets/date-reveal/left_sprig.png"
            alt=""
            aria-hidden="true"
            className="w-5 xs:w-6 sm:w-8 h-auto object-contain pointer-events-none select-none opacity-90 shrink-0"
          />

          {allRevealed ? (
            <button
              type="button"
              onClick={() => setShowPopup(true)}
              className="relative inline-flex items-center justify-center px-4.5 xs:px-6 sm:px-8 py-2 xs:py-2.5 rounded-full bg-[#640D17] border-2 border-[#C5A059] shadow-[0_4px_14px_rgba(100,13,23,0.22)] hover:bg-[#78141F] transition-all cursor-pointer select-none group shrink-0 whitespace-nowrap"
              title="Click to view Save The Date popup"
            >
              <div className="absolute inset-[2px] rounded-full border border-[#E5BA76]/40 pointer-events-none" />
              <span className="font-cinzel font-semibold text-[10px] xs:text-[11.5px] sm:text-[13px] tracking-[0.12em] xs:tracking-[0.16em] sm:tracking-[0.2em] uppercase text-[#FFFDF8] group-hover:text-[#FBE8C4] transition-colors whitespace-nowrap">
                ✦ View Save The Date
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleRevealAll}
              className="relative inline-flex items-center justify-center px-4.5 xs:px-6 sm:px-8 py-2 xs:py-2.5 rounded-full bg-[#640D17] border-2 border-[#C5A059] shadow-[0_4px_14px_rgba(100,13,23,0.22)] hover:bg-[#78141F] transition-all cursor-pointer select-none group shrink-0 whitespace-nowrap"
            >
              <div className="absolute inset-[2px] rounded-full border border-[#E5BA76]/40 pointer-events-none" />
              <span className="font-cinzel font-semibold text-[10px] xs:text-[11.5px] sm:text-[13px] tracking-[0.12em] xs:tracking-[0.16em] sm:tracking-[0.2em] uppercase text-[#FFFDF8] group-hover:text-[#FBE8C4] transition-colors whitespace-nowrap">
                Tap to reveal all
              </span>
            </button>
          )}

          {/* Right Laurel Branch */}
          <img
            src="/invitation-10/assets/date-reveal/right_sprig.png"
            alt=""
            aria-hidden="true"
            className="w-5 xs:w-6 sm:w-8 h-auto object-contain pointer-events-none select-none opacity-90 shrink-0"
          />
        </motion.div>

        {/* GROUP 4: Decorative Horizontal Gold Divider with Center Star */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.95, ease: 'easeOut' }}
          className="w-full flex items-center justify-center gap-2.5 max-w-[240px] xs:max-w-[280px] sm:max-w-[320px] my-3 sm:my-4"
        >
          <span className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/70 to-[#C5A059]" />
          <span className="text-[#C5A059] text-[10px] leading-none select-none">✦</span>
          <span className="flex-1 h-[1px] bg-gradient-to-l from-transparent via-[#C5A059]/70 to-[#C5A059]" />
        </motion.div>

        {/* GROUP 5: Live Countdown Section with Staggered Spring Counters */}
        <div ref={countdownRef} className="flex flex-col items-center text-center w-full mt-2 sm:mt-3">
          {/* Counting Down — burgundy calligraphy in MonteCarlo */}
          <motion.h3
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="font-montecarlo text-[#640D17] text-3xl xs:text-4xl sm:text-[44px] leading-tight my-1 drop-shadow-2xs"
          >
            Counting Down
          </motion.h3>

          {/* TO OUR SPECIAL DAY — small gold capitals with letter-spacing expand */}
          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.16em' }}
            whileInView={{ opacity: 1, letterSpacing: '0.26em' }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.85, delay: 0.2 }}
            className="font-cormorant uppercase text-[10.5px] sm:text-[11.5px] font-semibold text-[#B68B49] mb-4 sm:mb-5"
          >
            TO OUR SPECIAL DAY
          </motion.p>

          {/* Four Equal Countdown Columns with Spring Bounce Entrance */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-30px' }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.08,
                  delayChildren: 0.25,
                },
              },
            }}
            className="w-full max-w-[310px] xs:max-w-[335px] sm:max-w-[370px] mx-auto flex items-center justify-between px-1 sm:px-2"
          >
            {[
              { label: 'DAYS', value: timeLeft ? String(timeLeft.days) : '--' },
              { label: 'HOURS', value: timeLeft ? String(timeLeft.hours).padStart(2, '0') : '--' },
              { label: 'MINUTES', value: timeLeft ? String(timeLeft.minutes).padStart(2, '0') : '--' },
              { label: 'SECONDS', value: timeLeft ? String(timeLeft.seconds).padStart(2, '0') : '--' },
            ].map((col, idx, arr) => (
              <React.Fragment key={col.label}>
                <motion.div
                  variants={{
                    hidden: { opacity: 0, scale: 0.76, y: 18 },
                    visible: {
                      opacity: 1,
                      scale: 1,
                      y: 0,
                      transition: { type: 'spring', damping: 20, stiffness: 280 },
                    },
                  }}
                  className="flex-1 flex flex-col items-center justify-center min-w-0"
                >
                  <span className="font-cormorant italic font-semibold text-[#640D17] text-3xl xs:text-4xl sm:text-[42px] leading-none drop-shadow-xs">
                    {col.value}
                  </span>
                  <span className="font-cormorant uppercase tracking-[0.22em] text-[9.5px] sm:text-[10.5px] font-semibold text-[#B68B49] mt-2 sm:mt-2.5 whitespace-nowrap">
                    {col.label}
                  </span>
                </motion.div>

                {idx < arr.length - 1 && (
                  <motion.div
                    variants={{
                      hidden: { scaleY: 0, opacity: 0 },
                      visible: { scaleY: 1, opacity: 1, transition: { duration: 0.6 } },
                    }}
                    className="h-7 sm:h-8 w-[1px] bg-[#B68B49]/40 self-center shrink-0 origin-center mx-1"
                  />
                )}
              </React.Fragment>
            ))}
          </motion.div>
        </div>

        {/* GROUP 6: Golden Ribbon Bow with Floral Rose Bouquet Accent */}
        <motion.div
          initial={{ opacity: 0, y: 22, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-20px' }}
          transition={{ duration: 1.0, delay: 0.35, ease: 'easeOut' }}
          className="w-full flex justify-center mt-5 sm:mt-6 mb-0"
        >
          <img
            src="/invitation-10/assets/modal/Golden Ribbon Bow with Floral Rose Bouquet.png"
            alt="Golden Ribbon Bow with Floral Rose Bouquet"
            className="w-full max-w-[280px] xs:max-w-[310px] sm:max-w-[360px] pointer-events-none select-none drop-shadow-[0_8px_20px_rgba(100,13,23,0.12)]"
          />
        </motion.div>

      </div>

      {/* 🌟 6. CELEBRATORY "SAVE THE DATE" POPUP MODAL ON REVEAL 🌟 */}
      <AnimatePresence>
        {showPopup && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="save-date-popup-title"
            className="fixed inset-0 z-[1200] flex items-center justify-center p-4 select-none"
          >
            {/* Darkened Luxury Glassmorphism Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPopup(false)}
              className="absolute inset-0 bg-[#1F1510]/65 backdrop-blur-sm cursor-pointer"
            />

            {/* Modal — minimal premium stationery card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.93, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: 'spring', damping: 28, stiffness: 340 }}
              className="relative z-10 w-full max-w-[340px] rounded-2xl bg-[#FFFDF8] border border-[#C69F54]/60 shadow-[0_20px_56px_rgba(100,13,23,0.18),0_0_0_1px_rgba(198,159,84,0.12)] text-center flex flex-col items-center px-7 pt-9 pb-7 overflow-hidden"
            >
              {/* Hairline inner border */}
              <div className="absolute inset-[6px] rounded-xl border border-[#C69F54]/18 pointer-events-none" />

              {/* Close */}
              <button
                type="button"
                onClick={() => setShowPopup(false)}
                className="absolute top-3.5 right-3.5 w-7 h-7 rounded-full flex items-center justify-center text-[#B68B49] hover:text-[#640D17] transition-colors cursor-pointer z-20"
                aria-label="Close popup"
              >
                <X className="w-3.5 h-3.5 stroke-[1.5]" />
              </button>

              {/* Icon ring */}
              <div className="w-11 h-11 rounded-full border border-[#640D17]/25 bg-[#FAF0E6] flex items-center justify-center mb-4 shadow-[0_2px_8px_rgba(100,13,23,0.10)]">
                <Sparkles className="w-5 h-5 text-[#640D17]" strokeWidth={1.4} />
              </div>

              {/* Eyebrow */}
              <p className="font-cormorant font-semibold uppercase tracking-[0.3em] text-[10px] text-[#B68B49] mb-3">
                Save the Date
              </p>

              {/* Date */}
              <h3
                id="save-date-popup-title"
                className="font-cinzel text-[22px] font-semibold text-[#640D17] leading-tight tracking-wide"
              >
                <span className="block">Monday,</span>
                <span className="block">07 June 2027</span>
              </h3>

              {/* Time · Venue */}
              <p className="font-cormorant italic text-[14px] text-[#7A5826] mt-2 leading-snug">
                9:30 AM &bull; Immaculate Heart of Mary Parish, Scarborough
              </p>

              {/* Slim gold rule */}
              <div className="flex items-center gap-2 w-28 my-5">
                <span className="flex-1 h-px bg-gradient-to-r from-transparent to-[#C69F54]/70" />
                <span className="text-[#C69F54] text-[8px]">✦</span>
                <span className="flex-1 h-px bg-gradient-to-l from-transparent to-[#C69F54]/70" />
              </div>

              {/* Action buttons */}
              <div className="w-full flex flex-col gap-2.5 mb-4">
                <a
                  href={getGoogleCalendarUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 rounded-full bg-[#A97A47] hover:bg-[#8F6630] text-[#FFFDF8] font-montserrat text-[8.5px] uppercase tracking-[0.1em] font-semibold text-center shadow-[0_6px_18px_rgba(169,122,71,0.30)] transition-colors cursor-pointer"
                >
                  Add to Google Calendar
                </a>

                <button
                  type="button"
                  onClick={downloadIcsFile}
                  className="w-full py-2.5 rounded-full border border-[#C69F54]/55 bg-transparent hover:bg-[#FAF0E0]/60 text-[#6B4922] font-montserrat text-[8.5px] uppercase tracking-[0.1em] font-semibold text-center transition-colors cursor-pointer"
                >
                  Download Calendar Event (.ics)
                </button>
              </div>

              {/* Ghost link */}
              <button
                type="button"
                onClick={() => setShowPopup(false)}
                className="font-cormorant text-[10.5px] tracking-[0.22em] uppercase text-[#A08660] hover:text-[#640D17] transition-colors cursor-pointer"
              >
                Continue Exploring Invitation
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ScratchRevealSection;
