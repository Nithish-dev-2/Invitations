import React from 'react';
import { motion } from 'framer-motion';

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1] as const },
};

export const Finale: React.FC = () => {
  return (
    <footer id="finale" className="relative w-full bg-[#071626] flex justify-center overflow-hidden">
      {/* Centered Editorial Container matching Canva portrait card */}
      <motion.div
        {...reveal}
        className="relative w-full max-w-[440px] mx-auto flex flex-col select-none shadow-[0_25px_60px_rgba(0,0,0,0.65)]"
      >
        {/* ============================================================ */}
        {/* 1. Upper Section: Courtyard Photo with Sky Gradient & Overlay  */}
        {/* ============================================================ */}
        <div className="relative w-full aspect-[576/818] overflow-hidden">
          {/* Background Image: Newlyweds strolling through a heritage courtyard */}
          <img
            src="/invitation-3/assets/newlyweds_courtyard.png"
            alt="Newlyweds Venkatesh and Priyanka strolling through a heritage courtyard"
            className="absolute inset-0 w-full h-full object-cover object-top block pointer-events-none select-none z-0"
          />

          {/* Dark Royal Navy Gradient Overlay for Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0C1B2E]/95 via-[#0C1B2E]/60 via-45% to-transparent pointer-events-none z-10" />

          {/* Overlay Typography Container */}
          <div className="relative z-20 w-full h-full flex flex-col items-center text-center pt-8 min-[380px]:pt-10 sm:pt-12 px-6 sm:px-8">
            {/* Interlocking Gold VP Monogram */}
            <div className="mb-2 min-[380px]:mb-3 flex items-center justify-center">
              <img
                src="/invitation-3/assets/vp_gold_monogram_2x.png"
                alt="VP Monogram"
                className="w-16 h-16 min-[380px]:w-18 min-[380px]:h-18 sm:w-20 sm:h-20 object-contain filter drop-shadow-[0_2px_10px_rgba(212,175,55,0.45)]"
              />
            </div>

            {/* "Thank You" Subtitle */}
            <span className="font-cormorant italic text-[24px] min-[380px]:text-[28px] sm:text-[32px] text-[#E5C378] font-normal leading-tight mb-2.5 min-[380px]:mb-3">
              Thank You
            </span>

            {/* Headline: "We can’t wait to celebrate our beautiful beginning with you." */}
            <h2 className="font-playfair text-[22px] min-[360px]:text-[24px] min-[390px]:text-[27px] sm:text-[30px] text-[#FFFDF9] font-normal leading-[1.24] tracking-tight m-0 max-w-[340px]">
              We can’t wait to
              <br />
              celebrate our
              <br />
              beautiful beginning
              <br />
              with you.
            </h2>

            {/* Subtext: "TOGETHER WITH OUR FAMILIES" */}
            <p className="font-manrope text-[9.5px] min-[380px]:text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#C0D2E5] font-semibold mt-3.5 min-[380px]:mt-4 sm:mt-5 mb-0">
              TOGETHER WITH OUR FAMILIES
            </p>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 2. Gold Hairline Divider Line                                */}
        {/* ============================================================ */}
        <div className="w-full h-[1.5px] bg-[#C5A059] relative z-20 shadow-[0_1px_4px_rgba(197,160,89,0.35)]" />

        {/* ============================================================ */}
        {/* 3. Lower Section: Deep Royal Navy Card with Kolam & Signature */}
        {/* ============================================================ */}
        <div className="relative w-full bg-[#0E2940] pt-6 pb-7 min-[380px]:pt-7 min-[380px]:pb-8 px-6 text-center flex flex-col items-center justify-center overflow-hidden z-20">
          {/* Traditional Gold Sikku Kolam in Bottom-Left Corner */}
          <img
            src="/invitation-3/assets/footer_corner_kolam_2x.png"
            alt=""
            aria-hidden="true"
            className="absolute bottom-0 left-0 w-16 min-[380px]:w-18 sm:w-20 h-auto pointer-events-none select-none opacity-90"
          />

          {/* "With love," */}
          <span className="font-cormorant italic text-[16px] min-[380px]:text-[18px] text-[#FFFDF9] font-normal leading-snug">
            With love,
          </span>

          {/* "Venkatesh & Priyanka" */}
          <h3 className="font-playfair text-[20px] min-[380px]:text-[23px] sm:text-[25px] text-[#E5C378] font-medium tracking-wide mt-1 mb-2 whitespace-nowrap">
            Venkatesh &amp; Priyanka
          </h3>

          {/* Ornamental Divider: ─── ♥ ─── */}
          <div className="flex items-center justify-center gap-2.5 my-1" aria-hidden="true">
            <span className="w-10 min-[380px]:w-12 h-[1px] bg-[#C5A059]/80" />
            <svg
              viewBox="0 0 16 14"
              className="w-2.5 h-2.5 text-[#C5A059] fill-current"
              aria-hidden="true"
            >
              <path d="M8 13.5l-1.1-1C3 8.3 0 5.6 0 2.8 0 1.2 1.2 0 2.8 0c1.2 0 2.3.6 3.1 1.6C6.7.6 7.8 0 9 0c1.6 0 2.8 1.2 2.8 2.8 0 2.8-3 5.5-6.9 9.7L8 13.5z" />
            </svg>
            <span className="w-10 min-[380px]:w-12 h-[1px] bg-[#C5A059]/80" />
          </div>

          {/* Copyright & Date note */}
          <p className="font-manrope text-[9.5px] min-[380px]:text-[10px] sm:text-[11px] tracking-[0.16em] text-[#8FA5BC] mt-2 mb-0">
            © 2026 Venkatesh &amp; Priyanka
          </p>
        </div>
      </motion.div>
    </footer>
  );
};
