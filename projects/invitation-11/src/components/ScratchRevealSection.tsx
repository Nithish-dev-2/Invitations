import React, { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import confetti from 'canvas-confetti';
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

      // Festive celebration confetti shower
      try {
        confetti({
          particleCount: 90,
          spread: 75,
          origin: { y: 0.55 },
          colors: ['#640D17', '#B68B49', '#E5BA76', '#FAF6EE', '#FFFFFF'],
        });
      } catch {
        // Confetti fallback
      }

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
      className="relative pt-10 pb-20 sm:pt-14 sm:pb-24 px-4 sm:px-6 overflow-hidden flex flex-col items-center justify-start select-none"
      style={{
        backgroundColor: '#FAF3E7',
        backgroundImage: "url('/invitation-11/assets/date-reveal/ivory-paper.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Smooth continuous color transition: Top meets WelcomeSection at #FAF3E7; Bottom meets SacredAnnouncement at #FAF7F2 */}
      <div
        className="absolute inset-x-0 top-0 h-20 sm:h-28 pointer-events-none z-10"
        style={{
          background:
            'linear-gradient(to bottom, #FAF3E7 0%, rgba(250, 243, 231, 0.75) 45%, transparent 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-24 sm:h-32 pointer-events-none z-10"
        style={{
          background:
            'linear-gradient(to bottom, transparent 0%, rgba(250, 247, 242, 0.65) 55%, #FAF7F2 100%)',
        }}
      />

      {/* Decorative Jasmine Corner Ornaments with Diagonal Bloom Reveal */}
      {/* 1. Upper-Left Jasmine Ornament (~24% width, gently framing the top-left) */}
      <motion.img
        initial={{ opacity: 0, x: -35, y: -35, rotate: -18 }}
        whileInView={{ opacity: 0.9, x: 0, y: 0, rotate: 0 }}
        viewport={{ once: true, margin: '-20px' }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        src="/invitation-11/assets/date-reveal/floral-top-left.png"
        alt=""
        aria-hidden="true"
        className="absolute top-0 left-0 w-[24%] max-w-[180px] pointer-events-none select-none z-10"
      />

      {/* 2. Lower-Right Jasmine Ornament (~28% width) */}
      <motion.img
        initial={{ opacity: 0, x: 35, y: 35, rotate: 18 }}
        whileInView={{ opacity: 0.9, x: 0, y: 0, rotate: 0 }}
        viewport={{ once: true, margin: '-20px' }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        src="/invitation-11/assets/date-reveal/floral-bottom-right.png"
        alt=""
        aria-hidden="true"
        className="absolute bottom-0 right-0 w-[28%] max-w-[210px] pointer-events-none select-none z-10"
      />

      {/* Screen Reader ARIA Announcement */}
      <div aria-live="polite" className="sr-only">
        {ariaStatus}
      </div>

      {/* Fluid Centered Portrait Content Column (~390px on mobile, capped around 520px) */}
      <div className="relative z-20 w-full max-w-[390px] sm:max-w-[450px] md:max-w-[500px] mx-auto flex flex-col items-center text-center px-2 sm:px-4 pt-1 sm:pt-2 pb-4 sm:pb-6">
        
        {/* GROUP 1: Eyebrow and Calligraphy Title with Tracking & Scale Reveal */}
        <div ref={headerRef} className="flex flex-col items-center text-center w-full">
          {/* 1. A LITTLE SURPRISE — small spaced gold capitals with letter-spacing expand */}
          <motion.p
            initial={{ opacity: 0, y: -12, letterSpacing: '0.16em' }}
            whileInView={{ opacity: 1, y: 0, letterSpacing: '0.28em' }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.95, ease: 'easeOut' }}
            className="font-cormorant uppercase text-[11px] sm:text-[12px] font-semibold text-[#B68B49] mb-1.5 sm:mb-2 drop-shadow-2xs"
          >
            A LITTLE SURPRISE
          </motion.p>

          {/* 2. Large Burgundy Calligraphy Title (Scale & Soft Drop) */}
          <motion.h2
            initial={{ opacity: 0, scale: 0.92, y: 22 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 1.05, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="font-montecarlo text-[#640D17] leading-[1.08] tracking-normal my-1.5 sm:my-2.5 drop-shadow-xs"
            style={{
              fontSize: 'clamp(3.3rem, 9.8vw, 4.9rem)',
            }}
          >
            <span className="block">Our</span>
            <span className="block mt-[-0.08em]">wedding date</span>
          </motion.h2>
        </div>

        {/* GROUP 2: Instruction and Three Square Scratch Cards with Staggered 3D Tilt */}
        <div ref={cardsRef} className="flex flex-col items-center w-full mt-4 sm:mt-5">
          {/* 3. Instruction: Scratch each card to reveal */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.85, delay: 0.2 }}
            className="font-cormorant italic text-[14px] sm:text-[15.5px] text-[#75501F] font-normal mb-3.5 sm:mb-4.5"
          >
            Scratch each card to reveal
          </motion.p>

          {/* 4. Three Separate Equal Square Scratch Cards with Staggered Spring Entrances */}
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
            className="w-full grid grid-cols-3 gap-3 xs:gap-3.5 sm:gap-4.5 my-1.5 sm:my-2.5"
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

        {/* GROUP 3: Understated Text Button (Tap to reveal all / Date revealed - View Popup) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          ref={buttonRef}
          className="h-9 flex items-center justify-center my-3.5 sm:my-4.5"
        >
          {allRevealed ? (
            <button
              type="button"
              onClick={() => setShowPopup(true)}
              className="inline-flex items-center gap-1.5 font-cormorant text-xs sm:text-[13px] tracking-[0.2em] uppercase text-[#B68B49] hover:text-[#640D17] font-semibold underline underline-offset-4 decoration-[#B68B49]/70 hover:decoration-[#640D17] transition-colors cursor-pointer select-none"
              title="Click to view Save The Date popup"
            >
              <span>✦ View Save The Date</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleRevealAll}
              className="font-cormorant text-xs sm:text-[13px] tracking-[0.2em] uppercase text-[#75501F] hover:text-[#640D17] underline underline-offset-4 decoration-[#B68B49]/70 hover:decoration-[#640D17] transition-colors cursor-pointer select-none"
            >
              Tap to reveal all
            </button>
          )}
        </motion.div>

        {/* GROUP 4: Decorative Horizontal Gold Divider with Expanding ScaleX */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.95, ease: 'easeOut' }}
          className="w-full flex items-center justify-center my-4 sm:my-5"
        >
          <img
            src="/invitation-11/assets/date-reveal/gold-divider.svg"
            alt=""
            aria-hidden="true"
            className="w-full max-w-[280px] sm:max-w-[340px] pointer-events-none select-none opacity-90"
          />
        </motion.div>

        {/* GROUP 5: Live Countdown Section with Staggered Spring Counters */}
        <div ref={countdownRef} className="flex flex-col items-center text-center w-full mt-3 sm:mt-4">
          {/* 9. Counting down — burgundy calligraphy in MonteCarlo */}
          <motion.h3
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="font-montecarlo text-[#640D17] text-3xl xs:text-4xl sm:text-[42px] leading-tight my-1 drop-shadow-2xs"
          >
            Counting down
          </motion.h3>

          {/* 10. TO OUR SPECIAL DAY — small gold capitals with letter-spacing expand */}
          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.16em' }}
            whileInView={{ opacity: 1, letterSpacing: '0.26em' }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.85, delay: 0.2 }}
            className="font-cormorant uppercase text-[10.5px] sm:text-[11.5px] font-semibold text-[#B68B49] mb-4 sm:mb-5"
          >
            TO OUR SPECIAL DAY
          </motion.p>

          {/* 11. Four Equal Countdown Columns with Spring Bounce Entrance */}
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
            className="w-full max-w-[330px] sm:max-w-[370px] mx-auto flex items-center justify-between px-1 sm:px-2"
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
                  className="flex-1 flex flex-col items-center justify-center"
                >
                  <span className="font-montecarlo font-normal text-[#640D17] text-3xl xs:text-4xl sm:text-[42px] leading-none drop-shadow-xs">
                    {col.value}
                  </span>
                  <span className="font-cormorant uppercase tracking-[0.22em] text-[9.5px] sm:text-[10.5px] font-semibold text-[#B68B49] mt-2 sm:mt-2.5">
                    {col.label}
                  </span>
                </motion.div>

                {idx < arr.length - 1 && (
                  <motion.div
                    variants={{
                      hidden: { scaleY: 0, opacity: 0 },
                      visible: { scaleY: 1, opacity: 1, transition: { duration: 0.6 } },
                    }}
                    className="h-7 sm:h-8 w-[1px] bg-[#B68B49]/40 self-center shrink-0 origin-center"
                  />
                )}
              </React.Fragment>
            ))}
          </motion.div>
        </div>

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
                9:30 AM &bull; Immaculate Heart of Mary Parish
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
