import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { audioManager } from '../utils/audioManager';

interface OpeningProps {
  onEnter: () => void;
}

export const Opening: React.FC<OpeningProps> = ({ onEnter }) => {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    audioManager.play();
    window.setTimeout(onEnter, 1300);
  };

  return (
    <motion.div
      className="fixed inset-0 bg-[#0C1E32] z-[1000] flex flex-col items-center justify-center p-3 sm:p-4 overflow-y-auto overflow-x-hidden select-none"
      exit={{ opacity: 0 }}
      transition={{ duration: 1.1 }}
    >
      {/* ============================================================ */}
      {/* Seamless Midnight Navy Backdrop with Elegant Vertical Stripes */}
      {/* Matches user reference image: NO vertical center dividing line */}
      {/* ============================================================ */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(20, 50, 78, 0.45) 0%, rgba(10, 24, 40, 0.95) 100%), repeating-linear-gradient(90deg, #0C1E32 0px, #0C1E32 18px, rgba(255, 255, 255, 0.038) 18px, rgba(255, 255, 255, 0.038) 19.5px)',
        }}
        aria-hidden="true"
      />

      {/* Parting Curtain Left Panel - completely seamless (no borders/shadows at center) */}
      <motion.div
        className="fixed inset-y-0 left-0 w-[51%] z-40 bg-[#0C1E32] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(20, 50, 78, 0.45) 0%, rgba(10, 24, 40, 0.95) 100%), repeating-linear-gradient(90deg, #0C1E32 0px, #0C1E32 18px, rgba(255, 255, 255, 0.038) 18px, rgba(255, 255, 255, 0.038) 19.5px)',
        }}
        animate={{ x: opening ? '-100%' : '0%' }}
        transition={{ duration: 1.35, ease: [0.77, 0, 0.175, 1] }}
      />

      {/* Parting Curtain Right Panel - completely seamless (no borders/shadows at center) */}
      <motion.div
        className="fixed inset-y-0 right-0 w-[51%] z-40 bg-[#0C1E32] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(20, 50, 78, 0.45) 0%, rgba(10, 24, 40, 0.95) 100%), repeating-linear-gradient(90deg, #0C1E32 0px, #0C1E32 18px, rgba(255, 255, 255, 0.038) 18px, rgba(255, 255, 255, 0.038) 19.5px)',
        }}
        animate={{ x: opening ? '100%' : '0%' }}
        transition={{ duration: 1.35, ease: [0.77, 0, 0.175, 1] }}
      />

      {/* Radiant Golden Dawn Light Beam upon opening */}
      {opening && (
        <motion.div
          className="fixed inset-y-0 left-1/2 -translate-x-1/2 w-36 bg-gradient-to-r from-transparent via-[#F7E7C4]/45 to-transparent z-45 pointer-events-none"
          initial={{ opacity: 0, scaleX: 0.1 }}
          animate={{ opacity: [0, 1, 0.8, 0], scaleX: [0.1, 4, 10, 16] }}
          transition={{ duration: 1.25, ease: 'easeOut' }}
        />
      )}

      {/* Main Container wrapping Top Logo Header & Royal Invitation Card */}
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.97 }}
        animate={
          opening
            ? { opacity: 0, y: -24, scale: 1.04, filter: 'blur(4px)' }
            : { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }
        }
        transition={{ duration: opening ? 0.75 : 1, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-50 flex flex-col items-center w-full max-w-[340px] sm:max-w-[370px] my-auto py-2"
      >
        {/* ============================================================ */}
        {/* Top Header: Flanked Gold Lines, Diamonds, and VP Monogram Logo */}
        {/* ============================================================ */}
        <div className="flex flex-col items-center justify-center mb-3 sm:mb-4 w-full">
          <div className="flex items-center justify-center gap-2.5 sm:gap-3 w-full px-2">
            {/* Left rule with diamond */}
            <div className="flex items-center gap-1.5 flex-1 justify-end max-w-[105px]">
              <div className="h-[1px] w-full bg-gradient-to-r from-transparent to-[#C5A059]" />
              <span className="text-[#C5A059] text-[8px] sm:text-[9px] leading-none select-none">◆</span>
              <div className="h-[1px] w-6 bg-[#C5A059]" />
            </div>

            {/* Central Gold VP Monogram Logo */}
            <div className="relative px-2 flex flex-col items-center">
              <img
                src="/invitation-3/logo-gold.png"
                alt="VP Monogram"
                className="w-16 h-12 sm:w-20 sm:h-14 object-contain filter drop-shadow-[0_2px_8px_rgba(212,175,55,0.45)]"
              />
            </div>

            {/* Right rule with diamond */}
            <div className="flex items-center gap-1.5 flex-1 justify-start max-w-[105px]">
              <div className="h-[1px] w-6 bg-[#C5A059]" />
              <span className="text-[#C5A059] text-[8px] sm:text-[9px] leading-none select-none">◆</span>
              <div className="h-[1px] w-full bg-gradient-to-l from-transparent to-[#C5A059]" />
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* Royal Ivory Invitation Card Frame (card-bg.png)              */}
        {/* ============================================================ */}
        <div className="relative w-full aspect-[911/1516] max-h-[82vh] shadow-[0_20px_60px_rgba(2,7,14,0.95),0_0_40px_rgba(197,160,89,0.2)]">
          {/* Card background frame */}
          <img
            src="/invitation-3/card-bg.png"
            alt="Royal Invitation Card with Gold Trim"
            className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none z-0"
          />

          {/* Card Content Overlay - strictly inset inside the gold borders & corner brackets */}
          <div className="relative z-10 w-full h-full flex flex-col justify-between items-center px-[8.5%] pt-[7.5%] pb-[18%] sm:pb-[19%] text-center">
            {/* 1. Kicker */}
            <p className="font-manrope text-[8.5px] sm:text-[9.5px] uppercase tracking-[0.32em] font-semibold text-[#B89047] m-0 pt-4 sm:pt-5">
              TOGETHER WITH THEIR FAMILIES
            </p>

            {/* 2. Couple Names */}
            <div className="flex flex-col items-center my-0.5 sm:my-1 w-full">
              <h1 className="font-playfair text-[26px] sm:text-[32px] leading-[1.05] text-[#0C1B2E] font-medium tracking-tight m-0 whitespace-nowrap">
                Venkatesh Prabhu
              </h1>
              <i className="font-cormorant italic text-[#C5A059] text-[24px] sm:text-[30px] my-0.5 font-normal leading-none">
                &amp;
              </i>
              <h1 className="font-playfair text-[26px] sm:text-[32px] leading-[1.05] text-[#0C1B2E] font-medium tracking-tight m-0 whitespace-nowrap">
                Priyanka
              </h1>
            </div>

            {/* 3. Gold Divider with Diamond */}
            <div className="flex items-center justify-center gap-3 my-0.5" aria-hidden="true">
              <div className="w-14 sm:w-16 h-[1px] bg-gradient-to-r from-transparent via-[#C5A059] to-[#C5A059]" />
              <div className="w-2.5 h-2.5 border border-[#C5A059] rotate-45 flex items-center justify-center">
                <div className="w-1 h-1 bg-[#C5A059]" />
              </div>
              <div className="w-14 sm:w-16 h-[1px] bg-gradient-to-l from-transparent via-[#C5A059] to-[#C5A059]" />
            </div>

            {/* 4. Date Block */}
            <div className="flex items-center justify-center gap-3.5 my-0 sm:my-0.5 -mt-1 sm:-mt-1.5">
              <span className="font-didot text-[46px] sm:text-[54px] text-[#0C1B2E] font-normal leading-none pr-0.5 inline-block -translate-y-0.5">
                25
              </span>
              <div className="w-[1.5px] h-10 bg-[#C5A059]" />
              <div className="flex flex-col text-left">
                <span className="font-manrope text-[10px] sm:text-[11px] font-bold tracking-[0.28em] text-[#0C1B2E] uppercase leading-tight">
                  OCTOBER
                </span>
                <span className="font-manrope text-[13px] sm:text-[15px] font-bold tracking-[0.22em] text-[#0C1B2E] leading-tight mt-0.5">
                  2026
                </span>
              </div>
            </div>

            {/* 5. Venue Info */}
            <div className="flex flex-col items-center gap-1 my-0.5 sm:my-1">
              <strong className="font-didot text-[15px] sm:text-[17px] font-semibold tracking-[0.32em] text-[#0C1B2E] uppercase leading-tight">
                SM PALACE
              </strong>
              <small className="font-manrope text-[10px] sm:text-[11.5px] font-semibold tracking-[0.36em] text-[#B89047] uppercase leading-tight">
                KOVILPATTI
              </small>
            </div>

            {/* 6. Framed Button: OPEN INVITATION → */}
            <motion.button
              type="button"
              onClick={handleOpen}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              aria-label="Open Invitation"
              className="relative w-full py-2.5 sm:py-3 px-4 bg-[#081524] text-[#F3DEAC] border-2 border-[#C5A059] shadow-[0_6px_16px_rgba(5,15,26,0.35)] flex items-center justify-center gap-2.5 cursor-pointer group transition-all"
            >
              {/* Inset Accent Border inside Button */}
              <div className="absolute inset-1 border border-[#C5A059]/40 pointer-events-none" />

              <span className="relative z-10 font-manrope font-bold text-[10.5px] sm:text-[11.5px] tracking-[0.26em] uppercase text-[#F3DEAC] group-hover:text-white transition-colors">
                OPEN INVITATION
              </span>
              <span className="relative z-10 text-xs font-semibold text-[#C5A059] group-hover:translate-x-1 transition-transform duration-300">
                →
              </span>
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
