import React from 'react';
import { motion } from 'framer-motion';

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
};

// 3-Leaf Botanical Floral Ornament for top divider
const ThreeLeafOrnament: React.FC = () => (
  <svg
    className="w-5 h-4 sm:w-6 sm:h-5 text-[#B89047] shrink-0"
    viewBox="0 0 24 20"
    fill="currentColor"
    aria-hidden="true"
  >
    {/* Center upright leaf */}
    <path d="M12 1 C 10.5 5, 10.5 9, 12 14 C 13.5 9, 13.5 5, 12 1 Z" />
    {/* Left curving leaf */}
    <path d="M11.5 13.5 C 8 11.5, 4 12, 2 15 C 5 16.5, 9 15.5, 11.5 13.5 Z" />
    {/* Right curving leaf */}
    <path d="M12.5 13.5 C 16 11.5, 20 12, 22 15 C 19 16.5, 15 15.5, 12.5 13.5 Z" />
    {/* Center tiny stem node */}
    <circle cx="12" cy="15" r="0.8" />
  </svg>
);

// Crisp, refined vector vertical dotted line connector
const VerticalDottedLine: React.FC = () => (
  <svg
    viewBox="0 0 10 38"
    className="w-2.5 h-8 sm:h-9 text-[#B89047] shrink-0 select-none"
    fill="currentColor"
    aria-hidden="true"
  >
    {/* Top solid bead */}
    <circle cx="5" cy="4" r="2.2" />
    {/* Crisp evenly spaced dotted thread */}
    <circle cx="5" cy="11" r="1.1" opacity="0.85" />
    <circle cx="5" cy="16.5" r="1.1" opacity="0.85" />
    <circle cx="5" cy="22" r="1.1" opacity="0.85" />
    <circle cx="5" cy="27.5" r="1.1" opacity="0.85" />
    {/* Bottom solid bead */}
    <circle cx="5" cy="34" r="2.2" />
  </svg>
);


export const FamilySection: React.FC = () => {
  return (
    <section id="family" className="relative w-full bg-[#FAF7F2] text-[#0C1B2E] py-16 sm:py-20 px-4 sm:px-6 flex justify-center overflow-hidden">
      {/* Background: Ivory Botanical Corner Backdrop */}
      <img
        src="/invitation-3/assets/ivory_botanical_backdrop.png"
        alt="Botanical Corner Backdrop"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none z-0"
      />

      {/* Main Content Card Container */}
      <div className="relative z-10 w-full max-w-[430px] mx-auto flex flex-col items-center text-center">
        {/* ============================================================ */}
        {/* 1. Header Section: Kicker, Heading, Subtitle, Floral Divider */}
        {/* ============================================================ */}
        <motion.div {...reveal} className="w-full flex flex-col items-center">
          <p className="font-manrope text-[10.5px] sm:text-[11.5px] uppercase tracking-[0.32em] font-semibold text-[#B89047] m-0 mb-1">
            TWO FAMILIES
          </p>

          <h2 className="mt-2 mb-2 flex flex-col items-center">
            <span className="font-playfair text-[36px] min-[390px]:text-[40px] sm:text-[44px] font-semibold text-[#0C1B2E] tracking-tight leading-[1.08] m-0">
              One Beautiful
            </span>
            <span className="font-cormorant italic text-[44px] min-[390px]:text-[50px] sm:text-[56px] font-normal text-[#C5A059] leading-[0.92] mt-0.5 m-0">
              Beginning
            </span>
          </h2>

          <p className="font-cormorant italic text-[15px] min-[390px]:text-[16.5px] sm:text-[18px] text-[#2E3F52] leading-[1.4] max-w-[340px] mx-auto mt-2 mb-0">
            With the love, guidance, and blessings of our families,
            <br />
            two lives become one sacred journey.
          </p>

          {/* 3-Leaf Floral Divider Rule */}
          <div className="flex items-center justify-center gap-3 my-4 sm:my-5 w-full max-w-[270px]">
            <div className="flex-1 h-[1px] bg-[#C5A059]/70" />
            <ThreeLeafOrnament />
            <div className="flex-1 h-[1px] bg-[#C5A059]/70" />
          </div>
        </motion.div>

        {/* ============================================================ */}
        {/* 2. The Groom Framed Card                                     */}
        {/* ============================================================ */}
        <motion.div {...reveal} className="relative w-full mt-3 sm:mt-4">
          {/* Overlapping Midnight Navy Badge: The Groom */}
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 bg-[#0C1B2E] border border-[#C5A059]/50 px-6 py-0.5 shadow-md">
            <span className="font-cormorant text-[13px] sm:text-[14px] font-semibold tracking-[0.16em] text-[#F3DEAC] block leading-normal">
              The Groom
            </span>
          </div>

          {/* Card Plaque with Dual Border & Corner Gold Squares */}
          <div className="relative w-full bg-[#FFFDF9]/95 backdrop-blur-xs border-[1.5px] border-[#0C1B2E] pt-7 pb-5 px-4 sm:px-6 shadow-sm">
            {/* Inset Border Line */}
            <div className="absolute inset-1.5 sm:inset-2 border border-[#0C1B2E]/50 pointer-events-none" />

            {/* 4 Corner Gold Squares */}
            <div className="absolute top-1 left-1 sm:top-1.5 sm:left-1.5 w-2 h-2 bg-[#B89047] pointer-events-none" />
            <div className="absolute top-1 right-1 sm:top-1.5 sm:right-1.5 w-2 h-2 bg-[#B89047] pointer-events-none" />
            <div className="absolute bottom-1 left-1 sm:bottom-1.5 sm:left-1.5 w-2 h-2 bg-[#B89047] pointer-events-none" />
            <div className="absolute bottom-1 right-1 sm:bottom-1.5 sm:right-1.5 w-2 h-2 bg-[#B89047] pointer-events-none" />

            {/* Groom Name */}
            <h3 className="relative z-10 font-playfair text-[25px] min-[390px]:text-[28px] sm:text-[32px] font-semibold text-[#0C1B2E] tracking-tight leading-tight m-0 whitespace-nowrap">
              Venkatesh Prabhu K
            </h3>

            {/* Subtitle Divider: —— Beloved son of —— */}
            <div className="relative z-10 flex items-center justify-center gap-2.5 my-2 sm:my-2.5">
              <div className="w-8 sm:w-10 h-[1px] bg-[#C5A059]/70" />
              <span className="font-cormorant italic text-[14px] sm:text-[15.5px] text-[#8C6F3E] leading-none">
                Beloved son of
              </span>
              <div className="w-8 sm:w-10 h-[1px] bg-[#C5A059]/70" />
            </div>

            {/* Groom Parents */}
            <p className="relative z-10 font-playfair text-[17px] min-[390px]:text-[19px] sm:text-[21px] font-semibold text-[#0C1B2E] m-0 flex items-center justify-center leading-normal">
              <span>Krishnasamy A</span>
              <span className="font-cormorant italic text-[#C5A059] text-[20px] sm:text-[22px] font-normal mx-1.5 leading-none">
                &amp;
              </span>
              <span>Jeyalakshmi K</span>
            </p>
          </div>
        </motion.div>

        {/* ============================================================ */}
        {/* 3. Center Connection: Dotted Lines + Monogram in Circle      */}
        {/* ============================================================ */}
        <motion.div {...reveal} className="flex flex-col items-center justify-center my-1.5 sm:my-2">
          {/* Vertical Dotted Line from Groom Card */}
          <VerticalDottedLine />

          {/* VP Monogram in Elegant Circular Gold Frame */}
          <div className="relative my-0.5 flex items-center justify-center w-14 h-14 min-[390px]:w-16 min-[390px]:h-16 sm:w-[72px] sm:h-[72px] rounded-full border-[1.5px] border-[#C5A059] bg-[#FFFDF9]/90 shadow-[0_2px_8px_rgba(184,144,71,0.14)]">
            {/* Delicate Inner Concentric Ring */}
            <div className="absolute inset-1 sm:inset-1.5 rounded-full border border-[#C5A059]/40 pointer-events-none" />

            {/* Central VP Monogram */}
            <img
              src="/invitation-3/logo.png"
              alt="VP Monogram"
              className="h-9 min-[390px]:h-10 sm:h-11 w-auto object-contain relative z-10 filter drop-shadow-[0_1px_2px_rgba(12,27,46,0.1)]"
            />
          </div>

          {/* Vertical Dotted Line to Bride Card */}
          <VerticalDottedLine />
        </motion.div>

        {/* ============================================================ */}
        {/* 4. The Bride Framed Card                                     */}
        {/* ============================================================ */}
        <motion.div {...reveal} className="relative w-full">
          {/* Overlapping Midnight Navy Badge: The Bride */}
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 bg-[#0C1B2E] border border-[#C5A059]/50 px-6 py-0.5 shadow-md">
            <span className="font-cormorant text-[13px] sm:text-[14px] font-semibold tracking-[0.16em] text-[#F3DEAC] block leading-normal">
              The Bride
            </span>
          </div>

          {/* Card Plaque with Dual Border & Corner Gold Squares */}
          <div className="relative w-full bg-[#FFFDF9]/95 backdrop-blur-xs border-[1.5px] border-[#0C1B2E] pt-7 pb-5 px-4 sm:px-6 shadow-sm">
            {/* Inset Border Line */}
            <div className="absolute inset-1.5 sm:inset-2 border border-[#0C1B2E]/50 pointer-events-none" />

            {/* 4 Corner Gold Squares */}
            <div className="absolute top-1 left-1 sm:top-1.5 sm:left-1.5 w-2 h-2 bg-[#B89047] pointer-events-none" />
            <div className="absolute top-1 right-1 sm:top-1.5 sm:right-1.5 w-2 h-2 bg-[#B89047] pointer-events-none" />
            <div className="absolute bottom-1 left-1 sm:bottom-1.5 sm:left-1.5 w-2 h-2 bg-[#B89047] pointer-events-none" />
            <div className="absolute bottom-1 right-1 sm:bottom-1.5 sm:right-1.5 w-2 h-2 bg-[#B89047] pointer-events-none" />

            {/* Bride Name */}
            <h3 className="relative z-10 font-playfair text-[27px] min-[390px]:text-[30px] sm:text-[34px] font-semibold text-[#0C1B2E] tracking-tight leading-tight m-0 whitespace-nowrap">
              Priyanka K
            </h3>

            {/* Subtitle Divider: —— Beloved daughter of —— */}
            <div className="relative z-10 flex items-center justify-center gap-2.5 my-2 sm:my-2.5">
              <div className="w-8 sm:w-10 h-[1px] bg-[#C5A059]/70" />
              <span className="font-cormorant italic text-[14px] sm:text-[15.5px] text-[#8C6F3E] leading-none">
                Beloved daughter of
              </span>
              <div className="w-8 sm:w-10 h-[1px] bg-[#C5A059]/70" />
            </div>

            {/* Bride Parents */}
            <p className="relative z-10 font-playfair text-[17px] min-[390px]:text-[19px] sm:text-[21px] font-semibold text-[#0C1B2E] m-0 flex items-center justify-center leading-normal">
              <span>Kesavan S</span>
              <span className="font-cormorant italic text-[#C5A059] text-[20px] sm:text-[22px] font-normal mx-1.5 leading-none">
                &amp;
              </span>
              <span>Saraswathy S</span>
            </p>
          </div>
        </motion.div>

        {/* ============================================================ */}
        {/* 5. Bottom Closing Divider & Note                             */}
        {/* ============================================================ */}
        <motion.div {...reveal} className="w-full flex flex-col items-center mt-5 sm:mt-6">
          <div className="flex items-center justify-center gap-3 mb-3 w-full max-w-[220px]">
            <div className="flex-1 h-[1px] bg-[#C5A059]/60" />
            <span className="text-[#C5A059] text-[8px] leading-none">◆</span>
            <div className="flex-1 h-[1px] bg-[#C5A059]/60" />
          </div>

          <p className="font-cormorant italic text-[15px] min-[390px]:text-[16px] sm:text-[17.5px] text-[#2E3F52] leading-[1.45] m-0">
            Two families, cherished traditions, and one
            <br />
            eternal promise carried forward.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default FamilySection;
