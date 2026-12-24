import { useState, useEffect, useRef } from 'react';

export interface CountdownProps {
  targetDate?: string;
  monthYearLabel?: string;
  highlightDay?: number;
  className?: string;
}

export function Countdown({
  targetDate = '2026-11-20T15:00:00',
  monthYearLabel = 'November 2026',
  highlightDay = 20,
  className = '',
}: CountdownProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 50,
    hours: 18,
    minutes: 23,
    seconds: 50,
  });

  // Calculate live countdown
  useEffect(() => {
    const target = new Date(targetDate).getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = target - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        // Fallback to static celebratory numbers if target passed
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  // Activate subtle scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // November 2026 calendar days:
  // Starts on Sunday (Nov 1) and ends on Monday (Nov 30)
  const calendarDays = Array.from({ length: 30 }, (_, i) => i + 1);

  return (
    <section
      ref={containerRef}
      className={`relative w-full h-[100svh] bg-[#0a1c33] select-none flex items-center justify-center overflow-hidden ${className}`}
      aria-label="Save The Date Countdown & Calendar"
    >
      <style>{`
        @keyframes sacred-floral-sway-left {
          0%, 100% {
            transform: rotate(0deg) translate3d(0, 0, 0);
          }
          50% {
            transform: rotate(0.4deg) translate3d(1.5px, -1px, 0);
          }
        }
      `}</style>
      {/* 9:16 Responsive Luxury Canvas Container matching Save the Date section */}
      <div
        className="relative aspect-[9/16] h-full max-h-[100svh] w-auto max-w-full overflow-hidden bg-[#0a1c33] shadow-[0_0_80px_rgba(0,0,0,0.8)] flex flex-col items-center justify-between py-2 sm:py-3 px-3 sm:px-5 text-center select-none"
      >
        {/* Layer 0: High-Resolution Textured Navy Background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src="/invitation-6/assets/countdown/bg.webp"
            alt="Midnight Navy Textured Background"
            className="w-full h-full object-cover object-center pointer-events-none"
            loading="eager"
          />
          {/* Smooth seamless color transitions with adjacent sections */}
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#09111b] via-[#0a1c33]/70 to-transparent pointer-events-none z-20" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07182d] via-[#0a1c33]/70 to-transparent pointer-events-none z-20" />
        </div>

        {/* Content Container (Layered above background) */}
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-between pt-1 pb-1">
          {/* 1. Top Section: Grand Floral Garland Arch & Heading */}
          <div className="w-full flex flex-col items-center">
            {/* Top Floral Garland Arch */}
            <div
              className="w-[94%] max-w-[440px] -mt-1 -mb-1 pointer-events-none will-change-transform"
              style={{
                transformOrigin: '50% 0%',
                animation: isVisible ? 'sacred-floral-sway-left 8.4s ease-in-out infinite' : 'none',
              }}
            >
              <img
                src="/invitation-6/assets/countdown/top-floral.webp"
                alt="Blush & Ivory Rose Garland Arch"
                className="w-full h-auto object-contain drop-shadow-[0_8px_20px_rgba(0,0,0,0.55)] pointer-events-none"
                loading="eager"
              />
            </div>

            {/* Delicate Golden Divider */}
            <div className="flex items-center justify-center gap-2.5 my-1 opacity-90">
              <span className="w-10 sm:w-14 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/80 to-[#d4af37]/40" />
              <span className="text-[#d4af37] text-xs">✦</span>
              <span className="w-10 sm:w-14 h-[1px] bg-gradient-to-l from-transparent via-[#d4af37]/80 to-[#d4af37]/40" />
            </div>

            {/* SAVE THE DATE - Protected with whitespace-nowrap */}
            <h2 className="font-['Ivory_Cormorant'] text-[14px] sm:text-[16px] font-medium tracking-[0.26em] uppercase text-[#edd9a4] whitespace-nowrap drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] mt-0.5 mb-0.5">
              SAVE THE DATE
            </h2>

            {/* The Countdown Begins */}
            <div className="font-['Ananda'] text-[26px] sm:text-[30px] text-[#f7c5cb] font-normal tracking-wide drop-shadow-[0_2px_12px_rgba(247,197,203,0.35)] -mt-0.5 mb-1">
              The Countdown Begins
            </div>
          </div>

          {/* 2. Middle Section: Giant Metallic Gold Days & Countdown Units */}
          <div className="w-full flex flex-col items-center my-1">
            {/* Giant Metallic Gold Number with Calligraphic Swashes */}
            <div className="relative flex items-center justify-center my-0">
              {/* Calligraphic Flourish Swash SVG Overlay */}
              <svg
                className="absolute -inset-x-10 -inset-y-3 w-[calc(100%+5rem)] h-[calc(100%+1.5rem)] pointer-events-none overflow-visible z-0 opacity-85"
                viewBox="0 0 320 160"
                fill="none"
              >
                <defs>
                  <linearGradient id="swashGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f3e5ab" stopOpacity="0.3" />
                    <stop offset="35%" stopColor="#d4af37" stopOpacity="0.95" />
                    <stop offset="70%" stopColor="#ffe599" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#b38634" stopOpacity="0.3" />
                  </linearGradient>
                </defs>
                <path
                  d="M 15 110 C 65 105, 110 50, 160 85 C 210 120, 260 55, 305 75"
                  stroke="url(#swashGoldGrad)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>

              {/* Enormous Metallic Gold Digits */}
              <div
                className="relative z-10 font-['Wedding_Numbers'] text-[68px] sm:text-[80px] font-normal leading-none tracking-normal drop-shadow-[0_8px_24px_rgba(0,0,0,0.85)]"
                style={{
                  background: 'linear-gradient(135deg, #fff2cc 0%, #ecd08c 35%, #d4af37 65%, #a67c1e 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {timeLeft.days}
              </div>
            </div>

            {/* DAYS TO GO */}
            <div className="font-['Ivory_Cormorant'] text-[12px] sm:text-[14px] font-semibold tracking-[0.32em] uppercase text-[#edd9a4] whitespace-nowrap drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] -mt-0.5 mb-1.5">
              DAYS TO GO
            </div>

            {/* Delicate Golden Divider */}
            <div className="flex items-center justify-center gap-2 mb-2 opacity-90">
              <span className="w-10 sm:w-14 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/80 to-[#d4af37]/40" />
              <span className="text-[#d4af37] text-xs">✦</span>
              <span className="w-10 sm:w-14 h-[1px] bg-gradient-to-l from-transparent via-[#d4af37]/80 to-[#d4af37]/40" />
            </div>

            {/* 3 Unit Countdown Cards: HRS, MINS, SEC */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5 w-full max-w-[290px] mx-auto">
              {/* Hours Card */}
              <div className="flex flex-col items-center justify-center py-2 px-1.5 rounded-xl bg-[#0d223f]/55 border border-[#d4af37]/45 backdrop-blur-md shadow-[0_4px_16px_rgba(0,0,0,0.4)]">
                <div className="font-['Wedding_Numbers'] text-xl sm:text-2xl text-[#fef5ec] font-normal leading-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                  {String(timeLeft.hours).padStart(2, '0')}
                </div>
                <div className="font-['Ivory_Cormorant'] text-[9.5px] sm:text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#edd9a4] mt-1 leading-none">
                  HRS
                </div>
              </div>

              {/* Minutes Card */}
              <div className="flex flex-col items-center justify-center py-2 px-1.5 rounded-xl bg-[#0d223f]/55 border border-[#d4af37]/45 backdrop-blur-md shadow-[0_4px_16px_rgba(0,0,0,0.4)]">
                <div className="font-['Wedding_Numbers'] text-xl sm:text-2xl text-[#fef5ec] font-normal leading-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </div>
                <div className="font-['Ivory_Cormorant'] text-[9.5px] sm:text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#edd9a4] mt-1 leading-none">
                  MINS
                </div>
              </div>

              {/* Seconds Card */}
              <div className="flex flex-col items-center justify-center py-2 px-1.5 rounded-xl bg-[#0d223f]/55 border border-[#d4af37]/45 backdrop-blur-md shadow-[0_4px_16px_rgba(0,0,0,0.4)]">
                <div className="font-['Wedding_Numbers'] text-xl sm:text-2xl text-[#fef5ec] font-normal leading-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </div>
                <div className="font-['Ivory_Cormorant'] text-[9.5px] sm:text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#edd9a4] mt-1 leading-none">
                  SEC
                </div>
              </div>
            </div>
          </div>

          {/* 3. Bottom Section: Month Calendar & Bottom Floral Accent */}
          <div className="w-full flex flex-col items-center mt-1">
            {/* Month & Year Title */}
            <h3 className="font-['Ivory_Cormorant'] text-[18px] sm:text-[20px] text-[#fef5ec] font-normal tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] m-0 mb-0.5">
              {monthYearLabel}
            </h3>

            {/* Delicate Golden Divider */}
            <div className="flex items-center justify-center gap-2 mb-1.5 opacity-85">
              <span className="w-8 sm:w-10 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/80 to-[#d4af37]/40" />
              <span className="text-[#d4af37] text-xs">✦</span>
              <span className="w-8 sm:w-10 h-[1px] bg-gradient-to-l from-transparent via-[#d4af37]/80 to-[#d4af37]/40" />
            </div>

            {/* Calendar Grid Container */}
            <div className="w-full max-w-[290px] sm:max-w-[310px] mx-auto px-1">
              {/* Days of Week Header */}
              <div className="grid grid-cols-7 gap-1 text-center mb-1">
                {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((day) => (
                  <div
                    key={day}
                    className="font-['Ivory_Cormorant'] text-[8.5px] sm:text-[9.5px] tracking-[0.12em] font-semibold text-[#edd9a4]/90"
                  >
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar Date Numbers (All 30 days fully displayed in luxury lining numbers) */}
              <div className="grid grid-cols-7 gap-y-1 gap-x-1 text-center">
                {calendarDays.map((day) => {
                  const isHighlighted = day === highlightDay;
                  return (
                    <div
                      key={day}
                      className={`relative flex items-center justify-center h-5 sm:h-6 font-['Wedding_Numbers'] text-[13px] sm:text-[14px] transition-all duration-300 ${
                        isHighlighted
                          ? 'text-[#ffe599] font-semibold'
                          : 'text-[#f5eedf]/90 font-normal hover:text-[#ffe599]'
                      }`}
                    >
                      {/* Subtle golden halo ring around the special wedding day */}
                      {isHighlighted && (
                        <span className="absolute inset-0 m-auto w-5 h-5 sm:w-6 sm:h-6 rounded-full border border-[#d4af37]/70 bg-[#d4af37]/15 shadow-[0_0_10px_rgba(212,175,55,0.4)] pointer-events-none" />
                      )}
                      <span className="relative z-10">{day}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Floral Flourish Ornament - Guaranteed 100% visible */}
            <div
              className="w-[80%] max-w-[340px] mt-1.5 -mb-1 pointer-events-none will-change-transform"
              style={{
                transformOrigin: '50% 100%',
                animation: isVisible ? 'sacred-floral-sway-right 9s ease-in-out infinite' : 'none',
                animationDelay: '-3s',
              }}
            >
              <img
                src="/invitation-6/assets/countdown/bottom-floral.webp"
                alt="Blush Rose & Golden Leaves Flourish"
                className="w-full h-auto object-contain drop-shadow-[0_4px_14px_rgba(0,0,0,0.5)] pointer-events-none"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Countdown;
