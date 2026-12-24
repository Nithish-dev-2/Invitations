import React from 'react';
import { motion } from 'framer-motion';

interface HeroProps {
  isRevealed?: boolean;
}

export const Hero: React.FC<HeroProps> = ({ isRevealed = true }) => {
  const scrollToNext = () => {
    const el = document.getElementById('sacred-beginning');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative w-full h-[100dvh] min-h-[640px] max-h-[1050px] bg-[#050D18] overflow-hidden select-none flex items-center justify-center text-center"
    >
      {/* ============================================================ */}
      {/* Master 9:16 Invitation Canvas Frame                          */}
      {/* ============================================================ */}
      <div className="relative w-full max-w-[540px] h-full overflow-hidden select-none">
        {/* ========================================================== */}
        {/* Sole Background Image: Ornate Navy and Gold Temple Backdrop*/}
        {/* Features: Temple arch, jasmine malas, hanging bells,       */}
        {/* Ganesha idol, stone steps, brass deepams, and floor kolam  */}
        {/* ========================================================== */}
        <motion.img
          src="/invitation-5/assets/temple_arch_backdrop.png"
          alt="Ornate Navy and Gold Temple Wedding Backdrop"
          initial={{ opacity: 0 }}
          animate={isRevealed ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none drop-shadow-[0_8px_30px_rgba(0,0,0,0.9)]"
        />

        {/* Divine Golden Breathing Halo radiating over Lord Ganesha at apex (~13.2%) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={
            isRevealed
              ? { opacity: [0.35, 0.75, 0.35], scale: [0.96, 1.08, 0.96] }
              : { opacity: 0, scale: 0.85 }
          }
          transition={
            isRevealed
              ? { duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }
              : { duration: 0.3 }
          }
          className="absolute top-[13.0%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110px] h-[110px] sm:w-[130px] sm:h-[130px] rounded-full bg-[radial-gradient(circle,rgba(247,231,196,0.38)_0%,rgba(197,160,89,0.14)_50%,transparent_72%)] pointer-events-none blur-sm z-10"
        />

        {/* ========================================================== */}
        {/* 1. TOP BLESSINGS HEADER (Exact Y: 21.3% - 28.5%)           */}
        {/* Cleanly positioned beneath Lord Ganesha's glowing feet      */}
        {/* ========================================================== */}
        <div className="absolute top-[21.2%] left-1/2 -translate-x-1/2 w-full px-4 flex flex-col items-center z-20 pointer-events-none">
          {/* Header: WITH THE BLESSINGS OF OUR FAMILIES */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="font-cinzel text-[8.5px] min-[360px]:text-[9.5px] min-[390px]:text-[10.5px] sm:text-[11.5px] uppercase tracking-[0.26em] min-[360px]:tracking-[0.30em] sm:tracking-[0.34em] font-medium text-[#ECEFDC] m-0 leading-none whitespace-nowrap drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]"
          >
            WITH THE BLESSINGS OF OUR FAMILIES
          </motion.p>

          {/* Divider Flourish with Diamond (✦) */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.7 }}
            animate={isRevealed ? { opacity: 0.9, scaleX: 1 } : { opacity: 0, scaleX: 0.7 }}
            transition={{ duration: 0.75, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center gap-2 w-[48%] max-w-[200px] my-1 min-[360px]:my-1.5"
          >
            <div className="h-[0.75px] flex-1 bg-gradient-to-r from-transparent via-[#C5A059]/60 to-[#C5A059]" />
            <span className="text-[#E5C378] text-[7.5px] leading-none select-none">✦</span>
            <div className="h-[0.75px] flex-1 bg-gradient-to-l from-transparent via-[#C5A059]/60 to-[#C5A059]" />
          </motion.div>

          {/* Subtitle: Join us to celebrate our engagement */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="font-cormorant italic text-[14.5px] min-[360px]:text-[16px] min-[390px]:text-[17.5px] sm:text-[19.5px] text-[#FFFDF8] font-normal tracking-wide m-0 leading-tight whitespace-nowrap drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]"
          >
            Join us to celebrate our engagement
          </motion.p>
        </div>

        {/* ========================================================== */}
        {/* 2. COUPLE NAMES CENTERPIECE (Exact Y: 30.4% - 58.0%)       */}
        {/* Grand, Majestic Typography with refined balanced spacing   */}
        {/* ========================================================== */}
        <div className="absolute top-[30.4%] left-1/2 -translate-x-1/2 w-full px-4 h-[27.6%] flex flex-col items-center justify-between z-20 pointer-events-none">
          {/* Groom: Amit */}
          <motion.h1
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={isRevealed ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.9, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="font-playfair text-[60px] min-[360px]:text-[68px] min-[390px]:text-[76px] sm:text-[86px] font-normal text-[#FFFDF8] tracking-[0.01em] leading-[0.88] m-0 drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]"
          >
            Amit
          </motion.h1>

          {/* Groom Surname: —— G U P T A —— (Lines fade gradually at outer ends) */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.85 }}
            animate={isRevealed ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0.85 }}
            transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center gap-2 min-[360px]:gap-2.5 sm:gap-3.5"
          >
            <div className="h-[1.5px] w-10 min-[360px]:w-14 min-[390px]:w-16 sm:w-20 rounded-full bg-gradient-to-r from-transparent via-[#D4AF37]/85 to-[#E5C378] shadow-[0_0_4px_rgba(212,175,55,0.35)]" />
            <span className="font-cinzel text-[9.5px] min-[360px]:text-[10.5px] min-[390px]:text-[11.5px] sm:text-[12.5px] uppercase tracking-[0.36em] min-[360px]:tracking-[0.40em] text-[#F8F4C7] font-semibold whitespace-nowrap">
              G U P T A
            </span>
            <div className="h-[1.5px] w-10 min-[360px]:w-14 min-[390px]:w-16 sm:w-20 rounded-full bg-gradient-to-l from-transparent via-[#D4AF37]/85 to-[#E5C378] shadow-[0_0_4px_rgba(212,175,55,0.35)]" />
          </motion.div>

          {/* Sacred Union Ampersand (&) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.82 }}
            animate={isRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.82 }}
            transition={{ duration: 0.85, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center leading-none"
          >
            <span className="font-playfair italic text-[36px] min-[360px]:text-[42px] sm:text-[50px] text-[#F9F6D3] leading-none drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
              &amp;
            </span>
          </motion.div>

          {/* Bride: Ishwary */}
          <motion.h1
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={isRevealed ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.9, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-playfair text-[60px] min-[360px]:text-[68px] min-[390px]:text-[76px] sm:text-[86px] font-normal text-[#FFFDF8] tracking-[0.01em] leading-[0.88] m-0 drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]"
          >
            Ishwary
          </motion.h1>

          {/* Bride Surname: —— B A L A R A M A —— (Lines fade gradually at outer ends) */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.85 }}
            animate={isRevealed ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0.85 }}
            transition={{ duration: 0.8, delay: 1.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center gap-2 min-[360px]:gap-2.5 sm:gap-3.5"
          >
            <div className="h-[1.5px] w-9 min-[360px]:w-12 min-[390px]:w-14 sm:w-18 rounded-full bg-gradient-to-r from-transparent via-[#D4AF37]/85 to-[#E5C378] shadow-[0_0_4px_rgba(212,175,55,0.35)]" />
            <span className="font-cinzel text-[9.5px] min-[360px]:text-[10.5px] min-[390px]:text-[11.5px] sm:text-[12.5px] uppercase tracking-[0.34em] min-[360px]:tracking-[0.38em] text-[#F6EECA] font-semibold whitespace-nowrap">
              B A L A R A M A
            </span>
            <div className="h-[1.5px] w-9 min-[360px]:w-12 min-[390px]:w-14 sm:w-18 rounded-full bg-gradient-to-l from-transparent via-[#D4AF37]/85 to-[#E5C378] shadow-[0_0_4px_rgba(212,175,55,0.35)]" />
          </motion.div>
        </div>

        {/* ========================================================== */}
        {/* 3. EVENT DETAILS 3-COLUMN BOX (Exact Y: 61.0% - 69.5%)     */}
        {/* Anchored safely ABOVE the stone steps (steps start at 81%) */}
        {/* ========================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.85, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-[61.0%] left-1/2 -translate-x-1/2 w-[88%] max-w-[430px] flex flex-col items-center z-20 pointer-events-none"
        >
          {/* Top Border Line with Diamond (✦) */}
          <div className="flex items-center justify-center gap-2 w-full mb-1 min-[360px]:mb-1.5">
            <div className="h-[0.75px] flex-1 bg-gradient-to-r from-transparent via-[#C5A059]/60 to-[#C5A059]" />
            <span className="text-[#E5C378] text-[7.5px] leading-none select-none">✦</span>
            <div className="h-[0.75px] flex-1 bg-gradient-to-l from-transparent via-[#C5A059]/60 to-[#C5A059]" />
          </div>

          {/* 3 Columns Grid with Delicate Diamond-Pip Vertical Dividers */}
          <div className="w-full flex items-center justify-between text-center py-0.5">
            {/* Column 1: DATE */}
            <div className="flex-1 flex flex-col items-center justify-center px-0.5">
              <span className="font-cinzel text-[7.5px] min-[360px]:text-[8.5px] sm:text-[9.5px] uppercase tracking-[0.24em] text-[#D1BC9D] font-semibold leading-tight whitespace-nowrap">
                DATE
              </span>
              <span className="text-[14px] min-[360px]:text-[16px] sm:text-[18px] text-[#FEFFFF] font-normal leading-tight mt-0.5 whitespace-nowrap">
                <span className="font-numbers tracking-tight font-medium">18</span>{' '}
                <span className="font-playfair font-normal">NOV</span>
              </span>
              <span className="font-numbers text-[11px] min-[360px]:text-[12px] sm:text-[13px] text-[#EADDCF]/90 tracking-wider leading-tight mt-0.5">
                2026
              </span>
            </div>

            {/* Vertical Divider 1 with Central Diamond */}
            <div className="flex flex-col items-center justify-center self-stretch w-px shrink-0">
              <div className="w-[0.75px] flex-1 bg-gradient-to-b from-transparent via-[#C5A059]/50 to-[#C5A059]" />
              <span className="text-[#E5C378] text-[6px] my-0.5 leading-none select-none">✦</span>
              <div className="w-[0.75px] flex-1 bg-gradient-to-t from-transparent via-[#C5A059]/50 to-[#C5A059]" />
            </div>

            {/* Column 2: TIME */}
            <div className="flex-1 flex flex-col items-center justify-center px-0.5">
              <span className="font-cinzel text-[7.5px] min-[360px]:text-[8.5px] sm:text-[9.5px] uppercase tracking-[0.24em] text-[#D1BC9D] font-semibold leading-tight whitespace-nowrap">
                TIME
              </span>
              <span className="text-[14px] min-[360px]:text-[16px] sm:text-[18px] text-[#FEFFFF] font-normal leading-tight mt-0.5 whitespace-nowrap">
                <span className="font-numbers tracking-tight font-medium">6:30</span>{' '}
                <span className="font-playfair font-normal">PM</span>
              </span>
              <span className="font-cinzel text-[7.5px] min-[360px]:text-[8.5px] sm:text-[9px] uppercase tracking-[0.16em] text-[#D1BC9D]/90 leading-tight mt-0.5 whitespace-nowrap">
                ONWARDS
              </span>
            </div>

            {/* Vertical Divider 2 with Central Diamond */}
            <div className="flex flex-col items-center justify-center self-stretch w-px shrink-0">
              <div className="w-[0.75px] flex-1 bg-gradient-to-b from-transparent via-[#C5A059]/50 to-[#C5A059]" />
              <span className="text-[#E5C378] text-[6px] my-0.5 leading-none select-none">✦</span>
              <div className="w-[0.75px] flex-1 bg-gradient-to-t from-transparent via-[#C5A059]/50 to-[#C5A059]" />
            </div>

            {/* Column 3: LOCATION (Aligned on exact same baseline) */}
            <div className="flex-1 flex flex-col items-center justify-center px-0.5">
              <span className="font-cinzel text-[7.5px] min-[360px]:text-[8.5px] sm:text-[9.5px] uppercase tracking-[0.24em] text-[#D1BC9D] font-semibold leading-tight whitespace-nowrap">
                LOCATION
              </span>
              <span className="font-playfair text-[14px] min-[360px]:text-[16px] sm:text-[18px] text-[#FEFFFF] font-normal leading-tight mt-0.5 whitespace-nowrap">
                Shah Alam
              </span>
              <span className="font-cinzel text-[7.5px] min-[360px]:text-[8.5px] sm:text-[9px] uppercase tracking-[0.16em] text-[#D1BC9D]/85 leading-tight mt-0.5 whitespace-nowrap">
                SELANGOR
              </span>
            </div>
          </div>

          {/* Bottom Border Line with Diamond (✦) */}
          <div className="flex items-center justify-center gap-2 w-full mt-1 min-[360px]:mt-1.5">
            <div className="h-[0.75px] flex-1 bg-gradient-to-r from-transparent via-[#C5A059]/60 to-[#C5A059]" />
            <span className="text-[#E5C378] text-[7.5px] leading-none select-none">✦</span>
            <div className="h-[0.75px] flex-1 bg-gradient-to-l from-transparent via-[#C5A059]/60 to-[#C5A059]" />
          </div>
        </motion.div>

        {/* ========================================================== */}
        {/* 4. BOTTOM "Explore the celebration ↓" (Exact Y: 74.8%)     */}
        {/* Elevated cleanly in dark navy space above stone steps      */}
        {/* ========================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 0.8, delay: 1.65, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-[74.8%] left-1/2 -translate-x-1/2 z-20 pointer-events-auto"
        >
          <button
            onClick={scrollToNext}
            aria-label="Explore the celebration"
            className="cursor-pointer flex flex-col items-center justify-center group active:scale-95 transition-all duration-300 px-6 py-0.5"
          >
            <span className="font-cormorant italic text-[14px] min-[360px]:text-[15.5px] sm:text-[17px] text-[#FEFFFD] tracking-wide leading-tight group-hover:text-[#FFF7EC] transition-colors whitespace-nowrap drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              Explore the celebration
            </span>
            <motion.span
              animate={{ y: [0, 3, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="text-[#FFF8C7] text-[13px] min-[360px]:text-[14px] leading-none mt-0.5 select-none"
            >
              ↓
            </motion.span>
          </button>
        </motion.div>

        {/* Invisible Click Target over floor area for seamless scrolling */}
        <button
          onClick={scrollToNext}
          aria-label="Scroll to sacred beginning"
          className="absolute bottom-0 left-0 right-0 h-[15%] z-10 cursor-pointer bg-transparent"
        />
      </div>

      {/* Semantic Content for Accessibility & SEO */}
      <div className="sr-only">
        <h1>WITH THE BLESSINGS OF OUR FAMILIES</h1>
        <p>Join us to celebrate our engagement</p>
        <h2>Amit Gupta &amp; Ishwary Balarama</h2>
        <div>
          <span>DATE: 18 NOV 2026</span>
          <span>TIME: 6:30 PM ONWARDS</span>
          <span>LOCATION: Shah Alam</span>
        </div>
      </div>
    </section>
  );
};

