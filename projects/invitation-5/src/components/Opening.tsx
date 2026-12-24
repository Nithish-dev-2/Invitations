import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { audioManager } from '../utils/audioManager';

interface OpeningProps {
  onEnter: () => void;
  onOpeningStart?: () => void;
}

export const Opening: React.FC<OpeningProps> = ({ onEnter, onOpeningStart }) => {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    audioManager.play();
    if (onOpeningStart) {
      onOpeningStart();
    }
    window.setTimeout(onEnter, 700);
  };

  // Subtle floating celestial golden motes
  const particles = [
    { id: 1, top: '15%', left: '15%', size: 2.5, delay: 0, duration: 6 },
    { id: 2, top: '25%', left: '82%', size: 2, delay: 1.2, duration: 7 },
    { id: 3, top: '45%', left: '10%', size: 3, delay: 2.4, duration: 5.5 },
    { id: 4, top: '65%', left: '88%', size: 2.5, delay: 0.8, duration: 6.8 },
    { id: 5, top: '80%', left: '20%', size: 2, delay: 1.8, duration: 5.8 },
    { id: 6, top: '35%', left: '50%', size: 1.5, delay: 3.1, duration: 8 },
  ];

  return (
    <motion.div
      className="fixed inset-0 z-[1000] w-full h-[100dvh] overflow-hidden select-none flex flex-col items-center justify-between"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(10px)', scale: 1.04 }}
      transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* ============================================================ */}
      {/* 1. Fullscreen Ornate Navy and Gold Diwali Backdrop          */}
      {/* ============================================================ */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden bg-[#0A1322]">
        <img
          src="/invitation-5/assets/ornate_navy_gold_diwali_backdrop.png"
          alt="Ornate Navy and Gold Diwali Backdrop"
          className="w-full h-full object-cover object-center pointer-events-none select-none"
        />

        {/* Ambient floating golden dust particles */}
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full pointer-events-none"
            style={{
              top: p.top,
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: '#F7E7C4',
              boxShadow: '0 0 6px 1.5px rgba(247, 231, 196, 0.75)',
            }}
            animate={{
              y: [-8, 8, -8],
              x: [-4, 4, -4],
              opacity: [0.2, 0.85, 0.2],
              scale: [0.8, 1.25, 0.8],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* ============================================================ */}
      {/* 2. Main Foreground Elements                                 */}
      {/* ============================================================ */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={
          opening
            ? { opacity: 0, scale: 1.03, y: -16, filter: 'blur(6px)' }
            : { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }
        }
        transition={{ duration: opening ? 0.7 : 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[440px] h-full flex flex-col items-center justify-between px-6 pt-8 min-[390px]:pt-10 sm:pt-12 pb-6 min-[390px]:pb-8 sm:pb-10 text-center"
      >
        {/* ========================================================== */}
        {/* A. Top Header: THE ENGAGEMENT                              */}
        {/* ========================================================== */}
        <div className="flex flex-col items-center pointer-events-none shrink-0">
          <h1 className="font-cinzel text-[11px] min-[390px]:text-[12.5px] sm:text-[13.5px] uppercase tracking-[0.42em] sm:tracking-[0.48em] font-normal text-[#CBB998] m-0 leading-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            THE ENGAGEMENT
          </h1>
        </div>

        {/* ========================================================== */}
        {/* B. Centerpiece: Ganesha + Names + Date + Action Button     */}
        {/* Unified in one flow so elements never overlap               */}
        {/* ========================================================== */}
        <div className="relative flex flex-col items-center justify-center my-auto shrink-0 w-full">
          {/* Luminous Golden Halo Ring behind Ganesha's head */}
          <div className="absolute top-[5%] left-1/2 -translate-x-1/2 w-[170px] h-[170px] min-[390px]:w-[195px] min-[390px]:h-[195px] sm:w-[225px] sm:h-[225px] rounded-full border border-[#E5C378]/55 shadow-[0_0_24px_rgba(229,195,120,0.35)] pointer-events-none z-0" />
          <div className="absolute top-[5%] left-1/2 -translate-x-1/2 w-[170px] h-[170px] min-[390px]:w-[195px] min-[390px]:h-[195px] sm:w-[225px] sm:h-[225px] rounded-full bg-[#E5C378]/5 blur-md pointer-events-none z-0" />

          {/* Ganesha Statue Cutout */}
          <motion.img
            src="/invitation-5/assets/ganesha_statue.png"
            alt="Golden seated Lord Ganesha statue"
            className="relative z-10 w-[175px] min-[390px]:w-[200px] sm:w-[235px] max-h-[265px] object-contain drop-shadow-[0_16px_28px_rgba(0,0,0,0.9)] select-none pointer-events-none"
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
          />

          {/* Soft Ground Shadow beneath Ganesha */}
          <div className="w-[135px] min-[390px]:w-[160px] sm:w-[185px] h-3.5 bg-black/75 rounded-full blur-md -mt-2 pointer-events-none z-0" />

          {/* ======================================================== */}
          {/* C. Couple Typography: Amit & Ishwary                     */}
          {/* ======================================================== */}
          <div className="flex flex-col items-center mt-3 min-[390px]:mt-3.5 sm:mt-4 text-center select-none pointer-events-none">
            {/* "Amit" */}
            <span className="font-playfair text-[40px] min-[390px]:text-[46px] sm:text-[54px] font-normal text-[#FFF7EC] tracking-normal leading-none drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
              Amit
            </span>

            {/* "&" */}
            <span className="font-playfair italic text-[24px] min-[390px]:text-[28px] sm:text-[32px] font-normal text-[#E8D6B7] leading-none my-1.5 min-[390px]:my-2 sm:my-2.5 drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
              &amp;
            </span>

            {/* "Ishwary" */}
            <span className="font-playfair text-[40px] min-[390px]:text-[46px] sm:text-[54px] font-normal text-[#FFF7EC] tracking-normal leading-none drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
              Ishwary
            </span>
          </div>

          {/* ======================================================== */}
          {/* D. Date: 18 NOVEMBER 2026                                */}
          {/* ======================================================== */}
          <p className="font-cinzel text-[10px] min-[390px]:text-[11px] sm:text-[12px] uppercase tracking-[0.34em] sm:tracking-[0.38em] text-[#CBB998] font-normal mt-3.5 min-[390px]:mt-4 sm:mt-5 mb-0 leading-tight drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)]">
            <span className="font-numbers font-medium tracking-normal">18</span> NOVEMBER <span className="font-numbers font-medium tracking-normal">2026</span>
          </p>

          {/* ======================================================== */}
          {/* E. Action Button: Open invitation  →                     */}
          {/* Follows naturally below the date with guaranteed gap     */}
          {/* ======================================================== */}
          <div className="w-full flex justify-center mt-5 min-[390px]:mt-6 sm:mt-7 z-20">
            <button
              onClick={handleOpen}
              disabled={opening}
              aria-label="Open invitation"
              className="group relative cursor-pointer flex items-center justify-center gap-2.5 px-8 py-3.5 sm:py-4 rounded-[14px] border border-[#C5A059]/70 bg-[#0B1524]/55 hover:bg-[#C5A059]/15 hover:border-[#E5C378] active:scale-95 backdrop-blur-md shadow-[0_4px_24px_rgba(0,0,0,0.6)] transition-all duration-300"
            >
              <span className="font-playfair text-[15px] min-[390px]:text-[16px] sm:text-[17px] text-[#FFF7EC] font-normal tracking-wide">
                {opening ? 'Opening invitation' : 'Open invitation'}
              </span>

              {/* Elegant Right Arrow */}
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 text-[#E8D6B7] transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="4" y1="12" x2="20" y2="12" />
                <polyline points="14 6 20 12 14 18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Empty bottom balancer for perfect optical centering */}
        <div className="h-2 pointer-events-none shrink-0" />
      </motion.div>
    </motion.div>
  );
};
