import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Calendar as CalendarIcon, ChevronRight, Check, X, Download } from 'lucide-react';
import { getGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

// Subtle golden sparks floating gently over the sacred fire
const DUST_PARTICLES = [
  { id: 1, x: 18, y: 35, size: 2.2, duration: 4.8, delay: 0.2, driftY: -16 },
  { id: 2, x: 28, y: 48, size: 2.8, duration: 5.5, delay: 1.1, driftY: -22 },
  { id: 3, x: 42, y: 28, size: 1.8, duration: 4.2, delay: 0.7, driftY: -14 },
  { id: 4, x: 74, y: 38, size: 3.0, duration: 6.0, delay: 1.8, driftY: -24 },
  { id: 5, x: 84, y: 52, size: 2.0, duration: 5.0, delay: 0.4, driftY: -18 },
  { id: 6, x: 22, y: 68, size: 2.5, duration: 5.2, delay: 1.4, driftY: -20 },
  { id: 7, x: 78, y: 72, size: 2.2, duration: 4.6, delay: 0.9, driftY: -15 },
];

export const SaveTheDateSection: React.FC = () => {
  const [showOptions, setShowOptions] = useState(false);
  const [added, setAdded] = useState(false);
  const [bgLoaded, setBgLoaded] = useState(false);

  // Live Countdown to November 5, 2026 09:30 AM IST
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const target = new Date('2026-11-05T09:30:00+05:30').getTime();

    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = target - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleAddCalendar = () => {
    setShowOptions(true);
  };

  const handleGoogleCalendar = () => {
    window.open(getGoogleCalendarUrl(), '_blank', 'noopener,noreferrer');
    setAdded(true);
    setTimeout(() => {
      setShowOptions(false);
      setAdded(false);
    }, 1800);
  };

  const handleIcsDownload = () => {
    downloadIcsFile();
    setAdded(true);
    setTimeout(() => {
      setShowOptions(false);
      setAdded(false);
    }, 1800);
  };

  // Motion animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.05,
      },
    },
  };

  const childFadeVariants: Variants = {
    hidden: { opacity: 0, y: 14, filter: 'blur(3px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="save-the-date-section"
      className="save-date-section relative w-full min-h-[100svh] overflow-hidden select-none -mt-[36px] sm:-mt-[48px] z-[3] m-0 p-0 max-w-none"
      style={{
        background: 'transparent',
      }}
    >
      {/* ── Background: 100% Fully Visible Artwork (Bride and groom beside sacred fire) ── */}
      <div
        className="save-date-image absolute inset-0 w-full h-full pointer-events-none -z-10"
        style={{
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0px, rgba(0,0,0,0.2) 12px, rgba(0,0,0,0.65) 26px, black 38px)',
          maskImage:
            'linear-gradient(to bottom, transparent 0px, rgba(0,0,0,0.2) 12px, rgba(0,0,0,0.65) 26px, black 38px)',
        }}
      >
        <picture>
          <source srcSet="/invitation-11/assets/save-the-date/bride-groom-beside-sacred-fire.webp" type="image/webp" />
          <img
            src="/invitation-11/assets/save-the-date/Bride and groom beside sacred fire.png"
            alt="Bride and groom beside sacred fire"
            onLoad={() => setBgLoaded(true)}
            className={`w-full h-full block object-cover object-center transition-opacity duration-1000 ${
              bgLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            draggable={false}
          />
        </picture>

        {/* Floating Golden Sparks from Sacred Fire */}
        {DUST_PARTICLES.map((particle) => (
          <motion.div
            key={particle.id}
            animate={{
              y: [0, particle.driftY, 0],
              opacity: [0.2, 0.85, 0.2],
              scale: [0.85, 1.25, 0.85],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full pointer-events-none"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              backgroundColor: '#FDE49E',
              boxShadow: `0 0 ${particle.size * 2}px rgba(246, 211, 109, 0.8)`,
            }}
          />
        ))}

        {/* Soft bottom dark gradient to ensure smooth transition and high contrast for countdown */}
        <div
          className="absolute inset-x-0 bottom-0 h-36 sm:h-44 pointer-events-none"
          style={{
            background:
              'linear-gradient(to bottom, transparent 0%, rgba(48, 3, 0, 0.40) 30%, rgba(48, 3, 0, 0.85) 70%, #300300 100%)',
          }}
        />
      </div>

      {/* ── 1. TOP HEADER BLOCK: SAVE THE DATE & WEEKLY CALENDAR ── */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="absolute top-[5.5%] sm:top-[6%] left-1/2 -translate-x-1/2 w-[min(90%,420px)] flex flex-col items-center text-center z-10"
      >
        {/* "SAVE THE DATE" Spaced Roman Header */}
        <motion.p
          variants={childFadeVariants}
          className="font-cinzel uppercase text-center select-none mb-2 sm:mb-2.5"
          style={{
            fontFamily: "'Cinzel', Georgia, serif",
            fontWeight: 500,
            fontSize: 'clamp(14px, 3.8vw, 19px)',
            letterSpacing: '0.34em',
            color: '#E2BF7A',
            textShadow: '0 2px 6px rgba(0,0,0,0.85)',
          }}
        >
          SAVE THE DATE
        </motion.p>

        {/* "N O V E M B E R" Tracked Sub-heading */}
        <motion.p
          variants={childFadeVariants}
          className="font-cinzel uppercase text-center select-none mb-2 sm:mb-2.5"
          style={{
            fontFamily: "'Cinzel', Georgia, serif",
            fontWeight: 600,
            fontSize: 'clamp(10.5px, 2.7vw, 13.5px)',
            letterSpacing: '0.42em',
            color: '#DCA44E',
            textShadow: '0 2px 6px rgba(0,0,0,0.8)',
          }}
        >
          NOVEMBER
        </motion.p>

        {/* 7-Day Single Week Calendar Strip */}
        <motion.div
          variants={childFadeVariants}
          className="w-full max-w-[320px] sm:max-w-[360px] grid grid-cols-7 text-center items-center select-none mb-2.5 sm:mb-3.5"
        >
          {/* Weekday Row (Italic) */}
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, idx) => (
            <span
              key={idx}
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontStyle: 'italic',
                fontWeight: 500,
                fontSize: 'clamp(13px, 3.5vw, 16px)',
                color: '#FFF1D6',
                textShadow: '0 1px 4px rgba(0,0,0,0.85)',
              }}
            >
              {day}
            </span>
          ))}

          {/* Date Numbers Row with Golden Heart on 5 */}
          {[1, 2, 3, 4, 5, 6, 7].map((num) => {
            const isWeddingDay = num === 5;
            return (
              <div
                key={num}
                onClick={isWeddingDay ? handleAddCalendar : undefined}
                className={`relative flex items-center justify-center mt-1 sm:mt-1.5 h-8 sm:h-9 ${
                  isWeddingDay ? 'cursor-pointer group' : ''
                }`}
              >
                {isWeddingDay ? (
                  <div className="relative flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9">
                    {/* Romantic Golden Heart Outline encircling 5 */}
                    <svg
                      viewBox="0 0 44 40"
                      className="absolute inset-0 translate-y-[2.5px] sm:translate-y-[3px] w-full h-full pointer-events-none drop-shadow-[0_0_8px_rgba(246,211,109,0.55)] group-hover:scale-110 transition-transform duration-300"
                      fill="none"
                    >
                      <path
                        d="M 22 37 C 21 36, 4 25, 4 14.5 C 4 8.5, 8.8 4, 15 4 C 18.5 4, 21 5.8, 22 7.5 C 23 5.8, 25.5 4, 29 4 C 35.2 4, 40 8.5, 40 14.5 C 40 25, 23 36, 22 37 Z"
                        stroke="#E5BE6C"
                        strokeWidth="1.8"
                      />
                    </svg>
                    <span
                      className="relative z-10 pt-0.5"
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                        fontWeight: 600,
                        fontSize: 'clamp(15px, 4.2vw, 19px)',
                        color: '#FFF6DC',
                        textShadow: '0 1px 5px rgba(0,0,0,0.95)',
                      }}
                    >
                      {num}
                    </span>
                  </div>
                ) : (
                  <span
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontWeight: 400,
                      fontSize: 'clamp(14px, 4vw, 18px)',
                      color: '#FFF1D6',
                      opacity: 0.9,
                      textShadow: '0 1px 4px rgba(0,0,0,0.85)',
                    }}
                  >
                    {num}
                  </span>
                )}
              </div>
            );
          })}
        </motion.div>

        {/* "05 NOV 2026" Large Classical Serif Date (Positioned after the calendar line) */}
        <motion.h2
          variants={childFadeVariants}
          onClick={handleAddCalendar}
          className="font-cinzel text-center select-none leading-none cursor-pointer hover:opacity-95 transition-opacity mt-3 sm:mt-4"
          title="Click to add to calendar"
          style={{
            fontFamily: "'Cinzel', 'Playfair Display', Georgia, serif",
            fontWeight: 400,
            fontSize: 'clamp(34px, 10vw, 54px)',
            letterSpacing: '0.04em',
            color: '#FFF6DC',
            textShadow: '0 2px 10px rgba(0,0,0,0.9), 0 0 25px rgba(232,190,90,0.25)',
          }}
        >
          05 NOV 2026
        </motion.h2>

        {/* Elegant "Add to Calendar" Action Pill (Positioned right below 05 NOV 2026) */}
        <motion.button
          variants={childFadeVariants}
          onClick={handleAddCalendar}
          className="mt-3 sm:mt-3.5 group inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#D4AF37]/55 hover:border-[#F6D36D] bg-[#2A0F05]/85 hover:bg-[#2A0F05]/95 transition-all duration-300 cursor-pointer shadow-[0_2px_14px_rgba(0,0,0,0.85)]"
          aria-label="Add to Calendar"
        >
          <CalendarIcon className="w-3.5 h-3.5 text-[#F6D36D] transition-transform group-hover:scale-110" />
          <span className="font-cinzel text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-[#FFF2CC] select-none font-medium">
            Add to Calendar
          </span>
        </motion.button>
      </motion.div>

      {/* ── 2. BOTTOM COUNTDOWN BLOCK: Moved Down Away from Sacred Fire into Deep Vignette ── */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="absolute bottom-[1.8%] sm:bottom-[2.4%] left-1/2 -translate-x-1/2 w-[min(92%,440px)] flex flex-col items-center text-center z-10"
      >
        {/* Localized contrast vignette behind countdown so all text is 100% visible */}
        <div
          className="absolute -inset-x-8 -inset-y-4 pointer-events-none rounded-[40px] -z-10"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(48,3,0,0.72) 0%, rgba(48,3,0,0.40) 65%, transparent 100%)',
            filter: 'blur(10px)',
          }}
        />

        {/* "THE CELEBRATION BEGINS IN" */}
        <motion.p
          variants={childFadeVariants}
          className="font-cinzel uppercase text-center select-none mb-1.5 sm:mb-2"
          style={{
            fontFamily: "'Cinzel', Georgia, serif",
            fontWeight: 600,
            fontSize: 'clamp(10px, 2.6vw, 13px)',
            letterSpacing: '0.28em',
            color: '#E2BF7A',
            textShadow: '0 2px 8px rgba(0,0,0,0.95), 0 0 12px rgba(0,0,0,0.85)',
          }}
        >
          THE CELEBRATION BEGINS IN
        </motion.p>

        {/* Minimalist 4-Column Countdown with Crisp Roman Numerals in Cinzel */}
        <motion.div
          variants={childFadeVariants}
          className="w-full max-w-[320px] sm:max-w-[380px] flex items-center justify-center select-none"
        >
          {[
            { label: 'DAYS', value: timeLeft.days },
            { label: 'HOURS', value: timeLeft.hours },
            { label: 'MINUTES', value: timeLeft.minutes },
            { label: 'SECONDS', value: timeLeft.seconds },
          ].map((item, idx) => (
            <React.Fragment key={idx}>
              {idx > 0 && (
                <div className="w-[1px] h-6 sm:h-8 bg-gradient-to-b from-transparent via-[#C9A64D]/75 to-transparent mx-2 sm:mx-3.5 flex-shrink-0" />
              )}
              <div className="flex-1 flex flex-col items-center justify-center text-center">
                <span
                  className="leading-none select-none font-semibold"
                  style={{
                    fontFamily: "'Cinzel', 'Playfair Display', Georgia, serif",
                    fontWeight: 600,
                    fontSize: 'clamp(23px, 6.4vw, 33px)',
                    fontVariantNumeric: 'tabular-nums lining-nums',
                    letterSpacing: '0.04em',
                    color: '#FFF6DC',
                    textShadow:
                      '0 2px 8px rgba(0,0,0,0.95), 0 0 14px rgba(232,190,90,0.25)',
                  }}
                >
                  {String(item.value).padStart(2, '0')}
                </span>
                <span
                  className="font-cinzel uppercase leading-none mt-1 sm:mt-1.5 select-none"
                  style={{
                    fontFamily: "'Cinzel', Georgia, serif",
                    fontWeight: 500,
                    fontSize: 'clamp(8px, 2.1vw, 10px)',
                    letterSpacing: '0.22em',
                    color: '#E8D5B5',
                    textShadow: '0 1px 4px rgba(0,0,0,0.95)',
                  }}
                >
                  {item.label}
                </span>
              </div>
            </React.Fragment>
          ))}
        </motion.div>
      </motion.div>

      {/* ── 3. CALENDAR OPTIONS MODAL (GOOGLE CALENDAR & APPLE/OUTLOOK .ICS) ── */}
      <AnimatePresence>
        {showOptions && (
          <>
            {/* Backdrop Dimmer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowOptions(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-[4px] z-40"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.94 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[88%] max-w-[320px] p-4 rounded-2xl border border-[#E8CB75] shadow-[0_16px_48px_rgba(0,0,0,0.95),_0_0_24px_rgba(232,203,117,0.35)] z-50 flex flex-col gap-2.5"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(42,16,8,0.98) 0%, rgba(18,6,3,0.98) 100%)',
              }}
            >
              {/* Header with Title and Close */}
              <div className="flex items-center justify-between pb-2 border-b border-[#E8CB75]/30">
                <div className="flex items-center gap-1.5 text-[#FCE59F]">
                  <CalendarIcon className="w-4 h-4 text-[#FCE59F]" />
                  <span className="font-cinzel font-semibold text-xs sm:text-sm tracking-wider uppercase">
                    Save The Date
                  </span>
                </div>
                <button
                  onClick={() => setShowOptions(false)}
                  className="p-1 text-[#E8CB75]/70 hover:text-[#FFF4D0] cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {added ? (
                <div className="py-4 flex flex-col items-center justify-center gap-1 text-[#FFEAB0]">
                  <div className="w-8 h-8 rounded-full bg-[#E8CB75]/20 flex items-center justify-center text-[#FCE59F] mb-1">
                    <Check className="w-5 h-5" />
                  </div>
                  <span className="font-cinzel font-bold text-sm tracking-wide text-[#FFF4D0]">
                    Wedding Date Saved!
                  </span>
                  <span className="font-cormorant text-xs text-[#E8CB75]/80">
                    November 5, 2026 • Ram &amp; Sita
                  </span>
                </div>
              ) : (
                <div className="flex flex-col gap-2 pt-1">
                  {/* Google Calendar */}
                  <button
                    onClick={handleGoogleCalendar}
                    className="w-full py-2.5 px-3.5 rounded-xl border border-[#E8CB75]/45 hover:border-[#E8CB75] hover:bg-[#E8CB75]/15 text-[#FFF4D0] font-cinzel text-xs tracking-wider uppercase flex items-center justify-between cursor-pointer transition-all duration-200 group"
                  >
                    <div className="flex items-center gap-2">
                      <CalendarIcon className="w-4 h-4 text-[#FCE59F] transition-transform group-hover:scale-110" />
                      <span>Google Calendar</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#FCE59F] transition-transform group-hover:translate-x-0.5" />
                  </button>

                  {/* Apple / Outlook (.ics) */}
                  <button
                    onClick={handleIcsDownload}
                    className="w-full py-2.5 px-3.5 rounded-xl border border-[#E8CB75]/45 hover:border-[#E8CB75] hover:bg-[#E8CB75]/15 text-[#FFF4D0] font-cinzel text-xs tracking-wider uppercase flex items-center justify-between cursor-pointer transition-all duration-200 group"
                  >
                    <div className="flex items-center gap-2">
                      <Download className="w-4 h-4 text-[#FCE59F] transition-transform group-hover:scale-110" />
                      <span>Apple / Outlook (.ics)</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#FCE59F] transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
};

export default SaveTheDateSection;
