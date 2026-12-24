import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MonogramLogo } from './MonogramLogo';

// Target date: Wednesday, 18 November 2026 at 6:30 PM (18:30:00) Malaysia Time (UTC+8)
const TARGET_DATE = new Date('2026-11-18T18:30:00+08:00');

// Small decorative gold diamond divider
const GoldDivider: React.FC<{ className?: string }> = ({ className = 'my-2.5 sm:my-3' }) => (
  <div className={`flex items-center justify-center gap-2.5 w-36 sm:w-44 mx-auto opacity-80 ${className}`}>
    <div className="h-[0.75px] flex-1 bg-gradient-to-r from-transparent to-[#D4AF37]" />
    <div className="w-1.5 h-1.5 rotate-45 bg-[#F5DF9E] shadow-[0_0_6px_#D4AF37]" />
    <div className="h-[0.75px] flex-1 bg-gradient-to-l from-transparent to-[#D4AF37]" />
  </div>
);

export const CountdownSection: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState(() => Math.max(0, TARGET_DATE.getTime() - Date.now()));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(Math.max(0, TARGET_DATE.getTime() - Date.now()));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);

  const formatNumber = (num: number) => String(num).padStart(2, '0');

  return (
    <section
      id="countdown"
      className="relative w-full bg-[#050D18] flex items-center justify-center overflow-hidden select-none"
    >
      {/* Master 9:16 Aspect-Ratio Locked Frame matching Hero & SacredBeginning */}
      <div className="relative w-full max-w-[500px] aspect-[9/16] mx-auto overflow-hidden">
        {/* Layer 0: Seamless High-Resolution Backdrop Image */}
        <picture className="absolute inset-0 w-full h-full pointer-events-none select-none">
          <source srcSet="/invitation-5/assets/navy_jasmine_countdown_bg.webp" type="image/webp" />
          <motion.img
            src="/invitation-5/assets/navy_jasmine_countdown_bg.png"
            alt="Navy Jasmine Wedding Invitation Frame Backdrop"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full object-cover object-center pointer-events-none select-none drop-shadow-[0_8px_30px_rgba(0,0,0,0.9)]"
          />
        </picture>

        {/* Soft radial golden sheen over center to elevate text contrast */}
        <div className="absolute inset-0 bg-radial from-[#00142C]/10 via-transparent to-[#000A1A]/40 pointer-events-none" />

        {/* ========================================================== */}
        {/* Content Container with Choreographed Hero-Style Reveal     */}
        {/* ========================================================== */}
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-between py-8 sm:py-10 px-6 sm:px-8 select-none pointer-events-none">
          {/* --- Top Area: Monogram & Heading --- */}
          <div className="w-full flex flex-col items-center text-center pt-2 sm:pt-4">
            {/* Plain & Simple Monogram Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="flex justify-center mb-3 sm:mb-3.5 transform hover:scale-105 transition-transform duration-300 pointer-events-auto"
            >
              <MonogramLogo size="md" />
            </motion.div>

            {/* Overline Eyebrow */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="font-cinzel text-[10px] min-[360px]:text-[11px] sm:text-[12px] uppercase tracking-[0.38em] font-medium text-[#CBB998] mb-0.5"
            >
              UNTIL FOREVER BEGINS
            </motion.p>

            {/* Gold Decorative Divider */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0.7 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              <GoldDivider className="my-2 sm:my-2.5" />
            </motion.div>

            {/* Main Serif + Script Titles */}
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className="font-playfair text-[32px] min-[360px]:text-[36px] sm:text-[42px] text-[#FFF9EE] font-normal leading-[1.05] m-0 drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)] tracking-wide">
                Counting the
              </h2>
              <span className="block font-cormorant italic text-[40px] min-[360px]:text-[46px] sm:text-[54px] text-[#E5C378] font-normal leading-[0.95] mt-0.5 mb-1.5 drop-shadow-[0_2px_12px_rgba(212,175,55,0.45)]">
                moments
              </span>
            </motion.div>

            {/* Romantic Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="font-cormorant text-[15px] min-[360px]:text-[16.5px] sm:text-[17.5px] text-[#EADDCF] leading-snug max-w-[320px] mx-auto"
            >
              Every passing moment brings us closer to celebrating with you.
            </motion.p>

            {/* Gold Decorative Divider */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0.7 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              <GoldDivider className="my-2.5 sm:my-3" />
            </motion.div>
          </div>

          {/* --- Middle Area: 4-Column Live Plaque Timer with Star Separators --- */}
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[380px] mx-auto py-1 sm:py-2"
          >
            <div className="grid grid-cols-7 items-center justify-items-center">
              {/* 1. Days */}
              <div className="flex flex-col items-center justify-center">
                <span className="font-numbers text-[34px] min-[360px]:text-[38px] sm:text-[44px] font-normal text-[#FFF9EE] leading-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)] tracking-tight">
                  {formatNumber(days)}
                </span>
                <span className="font-cinzel text-[8.5px] min-[360px]:text-[9.5px] sm:text-[10px] uppercase tracking-[0.24em] text-[#CBB998] mt-1.5 font-medium">
                  DAYS
                </span>
              </div>

              {/* Separator 1 (Vertical line fading at tip and bottom) */}
              <div className="relative flex flex-col items-center justify-center h-12 min-[360px]:h-14 sm:h-16 w-full">
                <div className="w-[1.5px] h-full rounded-full bg-gradient-to-b from-transparent via-[#E5C378] to-transparent shadow-[0_0_5px_rgba(212,175,55,0.4)]" />
                <div className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[#FFF9E6] shadow-[0_0_6px_#D4AF37]" />
              </div>

              {/* 2. Hours */}
              <div className="flex flex-col items-center justify-center">
                <span className="font-numbers text-[34px] min-[360px]:text-[38px] sm:text-[44px] font-normal text-[#FFF9EE] leading-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)] tracking-tight">
                  {formatNumber(hours)}
                </span>
                <span className="font-cinzel text-[8.5px] min-[360px]:text-[9.5px] sm:text-[10px] uppercase tracking-[0.24em] text-[#CBB998] mt-1.5 font-medium">
                  HOURS
                </span>
              </div>

              {/* Separator 2 (Vertical line fading at tip and bottom) */}
              <div className="relative flex flex-col items-center justify-center h-12 min-[360px]:h-14 sm:h-16 w-full">
                <div className="w-[1.5px] h-full rounded-full bg-gradient-to-b from-transparent via-[#E5C378] to-transparent shadow-[0_0_5px_rgba(212,175,55,0.4)]" />
                <div className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[#FFF9E6] shadow-[0_0_6px_#D4AF37]" />
              </div>

              {/* 3. Minutes */}
              <div className="flex flex-col items-center justify-center">
                <span className="font-numbers text-[34px] min-[360px]:text-[38px] sm:text-[44px] font-normal text-[#FFF9EE] leading-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)] tracking-tight">
                  {formatNumber(minutes)}
                </span>
                <span className="font-cinzel text-[8.5px] min-[360px]:text-[9.5px] sm:text-[10px] uppercase tracking-[0.24em] text-[#CBB998] mt-1.5 font-medium">
                  MINUTES
                </span>
              </div>

              {/* Separator 3 (Vertical line fading at tip and bottom) */}
              <div className="relative flex flex-col items-center justify-center h-12 min-[360px]:h-14 sm:h-16 w-full">
                <div className="w-[1.5px] h-full rounded-full bg-gradient-to-b from-transparent via-[#E5C378] to-transparent shadow-[0_0_5px_rgba(212,175,55,0.4)]" />
                <div className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[#FFF9E6] shadow-[0_0_6px_#D4AF37]" />
              </div>

              {/* 4. Seconds */}
              <div className="flex flex-col items-center justify-center">
                <span className="font-numbers text-[34px] min-[360px]:text-[38px] sm:text-[44px] font-normal text-[#E5C378] leading-none drop-shadow-[0_2px_10px_rgba(212,175,55,0.5)] tracking-tight">
                  {formatNumber(seconds)}
                </span>
                <span className="font-cinzel text-[8.5px] min-[360px]:text-[9.5px] sm:text-[10px] uppercase tracking-[0.24em] text-[#CBB998] mt-1.5 font-medium">
                  SECONDS
                </span>
              </div>
            </div>
          </motion.div>

          {/* --- Bottom Area: Date & Event Details --- */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className="w-full flex flex-col items-center text-center pb-2 sm:pb-3"
          >
            {/* Gold Decorative Divider */}
            <GoldDivider className="my-2.5 sm:my-3" />

            {/* Date Stamp with Diamonds */}
            <p className="font-numbers text-[22px] min-[360px]:text-[26px] sm:text-[28px] tracking-[0.16em] text-[#E5C378] font-normal leading-none drop-shadow-[0_2px_8px_rgba(212,175,55,0.4)]">
              18 <span className="text-[13px] align-middle text-[#D4AF37]">◆</span> 11 <span className="text-[13px] align-middle text-[#D4AF37]">◆</span> 2026
            </p>

            {/* Venue & Schedule */}
            <p className="font-cinzel text-[9px] min-[360px]:text-[9.5px] sm:text-[10.5px] text-[#CBB998] tracking-[0.22em] uppercase mt-2 font-medium leading-relaxed">
              WEDNESDAY <span className="text-[7.5px] align-middle text-[#D4AF37]">◆</span> <span className="font-numbers tracking-tight font-normal">6:30</span> PM ONWARDS <span className="text-[7.5px] align-middle text-[#D4AF37]">◆</span> GRAND BALLROOM
            </p>

            {/* Bottom Flourish Accent */}
            <div className="flex items-center justify-center gap-2 w-24 mx-auto mt-2.5 opacity-60">
              <div className="h-[0.75px] flex-1 bg-gradient-to-r from-transparent to-[#D4AF37]" />
              <div className="w-1 h-1 rotate-45 bg-[#E5C378]" />
              <div className="h-[0.75px] flex-1 bg-gradient-to-l from-transparent to-[#D4AF37]" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CountdownSection;
