import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
};

const ENGAGEMENT_DATE = new Date('2026-10-25T19:00:00+05:30');

export const CountdownSection: React.FC = () => {
  const [time, setTime] = useState(() => Math.max(0, ENGAGEMENT_DATE.getTime() - Date.now()));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTime(Math.max(0, ENGAGEMENT_DATE.getTime() - Date.now()));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const days = Math.floor(time / (1000 * 60 * 60 * 24));
  const hours = Math.floor((time / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((time / (1000 * 60)) % 60);
  const seconds = Math.floor((time / 1000) % 60);

  return (
    <section id="countdown" className="relative w-full bg-[#051B2E] flex justify-center overflow-hidden">
      {/* Background Image: Navy Gold Corner Mandala Background */}
      <img
        src="/invitation-3/assets/countdown_mandala_bg.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none z-0"
      />

      {/* Main Content Container */}
      <motion.div
        {...reveal}
        className="relative z-10 w-full max-w-[420px] mx-auto pt-14 pb-16 sm:pt-18 sm:pb-20 px-5 sm:px-6 flex flex-col items-center text-center select-none"
      >
        {/* ============================================================ */}
        {/* 1. Top Kicker & Headings                                     */}
        {/* ============================================================ */}
        <p className="font-manrope text-[10px] sm:text-[11px] uppercase tracking-[0.32em] font-semibold text-[#D4AF37] mb-2.5">
          UNTIL FOREVER BEGINS
        </p>

        <h2 className="font-playfair text-[36px] sm:text-[44px] text-[#FFFDF9] font-medium leading-[1] tracking-tight m-0">
          Counting the
        </h2>
        <span className="block font-cormorant italic text-[44px] sm:text-[52px] text-[#D4AF37] font-normal leading-[1] mt-1 mb-7 sm:mb-8">
          moments
        </span>

        {/* ============================================================ */}
        {/* 2. Stepped Gold Frame Countdown Plaque Card (Two-Line Border) */}
        {/* ============================================================ */}
        <div className="relative w-full aspect-[560/500] max-w-[360px] min-[390px]:max-w-[370px] mx-auto flex flex-col justify-between bg-[#FAF5EB] border-[1.5px] border-[#C5A059] p-5 sm:p-6 shadow-[0_15px_40px_rgba(0,0,0,0.55)] overflow-hidden">
          {/* Inner Second Line: Inset Double Gold Border */}
          <div className="absolute inset-2 sm:inset-2.5 border border-[#C5A059]/70 pointer-events-none z-0" />

          {/* Classical Geometric Corner Accents between the two lines */}
          <div className="absolute top-1 left-1 w-2.5 h-2.5 border-t border-l border-[#C5A059] pointer-events-none z-0" />
          <div className="absolute top-1 right-1 w-2.5 h-2.5 border-t border-r border-[#C5A059] pointer-events-none z-0" />
          <div className="absolute bottom-1 left-1 w-2.5 h-2.5 border-b border-l border-[#C5A059] pointer-events-none z-0" />
          <div className="absolute bottom-1 right-1 w-2.5 h-2.5 border-b border-r border-[#C5A059] pointer-events-none z-0" />

          {/* Inner Corner Accent Pips */}
          <div className="absolute top-2 left-2 w-1 h-1 bg-[#C5A059]/70 pointer-events-none z-0" />
          <div className="absolute top-2 right-2 w-1 h-1 bg-[#C5A059]/70 pointer-events-none z-0" />
          <div className="absolute bottom-2 left-2 w-1 h-1 bg-[#C5A059]/70 pointer-events-none z-0" />
          <div className="absolute bottom-2 right-2 w-1 h-1 bg-[#C5A059]/70 pointer-events-none z-0" />

          {/* Dynamic Content Inside Frame (z-10) */}
          <div className="relative z-10 w-full h-full flex flex-col justify-between py-1.5 sm:py-2">
            {/* Top Half: Giant Days Counter */}
            <div className="flex flex-col items-center justify-center pt-1">
              <div
                className="font-playfair text-[68px] min-[370px]:text-[76px] sm:text-[84px] font-semibold text-[#0C1B2E] leading-none tracking-tight select-none"
                style={{
                  fontVariantNumeric: 'lining-nums tabular-nums',
                }}
              >
                {days}
              </div>
              <span className="font-manrope text-[10.5px] min-[370px]:text-[11.5px] font-bold uppercase tracking-[0.28em] text-[#B88A3D] mt-1.5">
                DAYS
              </span>
            </div>

            {/* Center Gold Line with Diamond Flourish */}
            <div className="flex items-center justify-center gap-2 my-2.5 min-[370px]:my-3.5 px-6">
              <div className="flex-1 h-[1px] bg-[#C5A059]/60" />
              <div className="w-2 h-2 rotate-45 bg-[#C5A059] shrink-0" />
              <div className="flex-1 h-[1px] bg-[#C5A059]/60" />
            </div>

            {/* Bottom Half: Hours, Minutes, Seconds (Locked to Exact Same Horizontal Baseline) */}
            <div className="w-full flex flex-col justify-end px-1 pb-1">
              {/* Row 1: Numbers strictly locked on the exact same baseline */}
              <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-baseline text-center">
                {/* Hours number */}
                <div
                  className="font-playfair text-[32px] min-[370px]:text-[36px] sm:text-[40px] font-semibold text-[#0C1B2E] leading-none select-none tracking-normal"
                  style={{
                    fontVariantNumeric: 'lining-nums tabular-nums',
                  }}
                >
                  {String(hours).padStart(2, '0')}
                </div>

                {/* Divider 1 */}
                <div className="w-[1px] h-8 sm:h-9 bg-[#C5A059]/60 self-center" />

                {/* Minutes number */}
                <div
                  className="font-playfair text-[32px] min-[370px]:text-[36px] sm:text-[40px] font-semibold text-[#0C1B2E] leading-none select-none tracking-normal"
                  style={{
                    fontVariantNumeric: 'lining-nums tabular-nums',
                  }}
                >
                  {String(minutes).padStart(2, '0')}
                </div>

                {/* Divider 2 */}
                <div className="w-[1px] h-8 sm:h-9 bg-[#C5A059]/60 self-center" />

                {/* Seconds number */}
                <div
                  className="font-playfair text-[32px] min-[370px]:text-[36px] sm:text-[40px] font-semibold text-[#0C1B2E] leading-none select-none tracking-normal"
                  style={{
                    fontVariantNumeric: 'lining-nums tabular-nums',
                  }}
                >
                  {String(seconds).padStart(2, '0')}
                </div>
              </div>

              {/* Row 2: Labels strictly locked on the exact same horizontal line */}
              <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center text-center mt-1.5 min-[370px]:mt-2">
                <span className="font-manrope text-[9px] min-[370px]:text-[9.5px] sm:text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#0C1B2E]">
                  HOURS
                </span>
                <div className="w-[1px] opacity-0" />
                <span className="font-manrope text-[9px] min-[370px]:text-[9.5px] sm:text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#0C1B2E]">
                  MINUTES
                </span>
                <div className="w-[1px] opacity-0" />
                <span className="font-manrope text-[9px] min-[370px]:text-[9.5px] sm:text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#0C1B2E]">
                  SECONDS
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 3. Auspicious Date & Time Info Below Card                    */}
        {/* ============================================================ */}
        <div className="w-full mt-7 flex flex-col items-center">
          {/* Gold Flourish Divider with Diamond and Micro Dots */}
          <div className="flex items-center justify-center gap-2 w-full max-w-[260px] mb-4">
            <div className="flex-1 h-[1px] bg-[#C5A059]/60" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
            <div className="w-2.5 h-2.5 rotate-45 bg-[#C5A059]" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
            <div className="flex-1 h-[1px] bg-[#C5A059]/60" />
          </div>

          <div className="font-playfair text-[18px] sm:text-[21px] font-medium tracking-[0.16em] text-[#FFFDF9] uppercase">
            25 OCTOBER 2026
          </div>
          <div className="font-manrope text-[11px] sm:text-[12px] font-semibold tracking-[0.26em] text-[#D4AF37] uppercase mt-1">
            7:00 PM IST
          </div>
        </div>
      </motion.div>
    </section>
  );
};
