import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CalendarPlus } from 'lucide-react';
import { WEDDING_DETAILS } from '../weddingDetails';
import { WhiteLilyDivider } from './SacredEmblems';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeTimeLeft(targetIso: string): TimeLeft {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

/**
 * Twilight Lake Save the Date & Live Countdown (#save-the-date)
 * Inspired by the deep azure reflections and glowing golden domes of Lake Pichola at dusk.
 */
export const SunsetSaveTheDateSection: React.FC = () => {
  const reduced = useReducedMotion();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    computeTimeLeft(WEDDING_DETAILS.weddingDateISO),
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(WEDDING_DETAILS.weddingDateISO));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const reveal = (delay = 0) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.25 },
          transition: {
            duration: 0.72,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      id="save-the-date"
      aria-label="Save the date and countdown"
      className="relative overflow-hidden bg-[#162344] px-5 pt-10 pb-14 text-center text-[#fff8ee] sm:px-7"
    >
      {/* Smooth blush-rose to midnight-lake atmosphere wash at top */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#fcebf0] via-[#725f89]/55 to-transparent"
      />
      {/* Smooth midnight-lake to warm-sandstone wash at bottom into Events */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent via-[#725f89]/45 to-[#faf3ec]"
      />

      {/* Framed Royal Twilight Medallion Card */}
      <motion.div
        {...reveal(0.05)}
        className="relative z-10 mx-auto max-w-[360px] rounded-[28px] border border-[#e8c474]/45 bg-gradient-to-b from-[#233769]/92 via-[#1c2d57]/95 to-[#152242]/95 px-6 py-8 shadow-[0_18px_48px_rgba(12,18,40,0.45)]"
      >
        <p className="font-['Cinzel',Georgia,serif] text-[10.5px] font-semibold uppercase tracking-[0.28em] text-[#f5d88f]">
          Save the Date
        </p>

        <h2 className="font-['Rosemartin','Playfair_Display',Georgia,serif] mt-2 text-[40px] font-normal leading-none text-[#fffaf2]">
          Sacred Covenant
        </h2>

        <WhiteLilyDivider variant="indigo" className="my-5" />

        {/* Architectural Day | Date | Time lockup */}
        <div className="flex items-center justify-center gap-4 text-[#fff8ee]">
          <span className="border-y border-[#e8c474]/45 py-1.5 font-['Cinzel',Georgia,serif] text-[12px] tracking-[0.18em] uppercase text-[#f6dc9b]">
            {WEDDING_DETAILS.dateDisplay.dayOfWeek}
          </span>
          <span className="font-['Playfair_Display',Georgia,serif] text-[56px] font-semibold leading-none text-[#ffeab3] drop-shadow-[0_2px_12px_rgba(232,196,116,0.35)]">
            {WEDDING_DETAILS.dateDisplay.dayNumber}
          </span>
          <span className="border-y border-[#e8c474]/45 py-1.5 font-['Cinzel',Georgia,serif] text-[12px] tracking-[0.16em] text-[#f6dc9b]">
            {WEDDING_DETAILS.dateDisplay.timeLabel}
          </span>
        </div>

        <p className="mt-2.5 font-['Cinzel',Georgia,serif] text-[15px] font-semibold tracking-[0.22em] uppercase text-[#fff5e4]">
          {WEDDING_DETAILS.dateDisplay.monthYear}
        </p>
        <p className="mt-1 text-[15px] italic text-[#f3cad9]">
          {WEDDING_DETAILS.dateDisplay.weekendLabel}
        </p>

        {/* Ticking Countdown Strip */}
        <div
          className="mt-6 grid grid-cols-4 gap-2"
          aria-label="Countdown to wedding ceremony"
        >
          {[
            { label: 'Days', val: String(timeLeft.days) },
            { label: 'Hours', val: String(timeLeft.hours).padStart(2, '0') },
            { label: 'Mins', val: String(timeLeft.minutes).padStart(2, '0') },
            { label: 'Secs', val: String(timeLeft.seconds).padStart(2, '0') },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-[#e8c474]/30 bg-[#121c38]/70 px-1.5 py-2.5"
            >
              <span className="block font-['Playfair_Display',Georgia,serif] text-[22px] font-semibold tabular-nums leading-none text-[#ffe9b0]">
                {item.val}
              </span>
              <span className="mt-1 block font-['Cinzel',Georgia,serif] text-[9px] uppercase tracking-[0.18em] text-[#d9c7d8]">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <a
          href={WEDDING_DETAILS.dateDisplay.calendarUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#f5d88f] bg-gradient-to-b from-[#ffe7a6] via-[#e4b565] to-[#cc9239] px-5 py-2.5 text-[14px] font-semibold text-[#2d1a0a] shadow-[0_8px_22px_rgba(0,0,0,0.3)] transition hover:brightness-105 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#ffe7a6]"
        >
          <CalendarPlus className="h-4 w-4" aria-hidden="true" />
          <span>Add to Calendar</span>
        </a>
      </motion.div>
    </section>
  );
};
