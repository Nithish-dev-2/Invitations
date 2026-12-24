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
    window.setTimeout(onEnter, 1200);
  };

  // Subtle floating celestial golden sparkles
  const particles = [
    { id: 1, top: '14%', left: '10%', size: 3, delay: 0, duration: 6 },
    { id: 2, top: '22%', left: '88%', size: 2.5, delay: 1.2, duration: 7 },
    { id: 3, top: '45%', left: '7%', size: 2, delay: 2.4, duration: 5.5 },
    { id: 4, top: '62%', left: '91%', size: 3.5, delay: 0.8, duration: 6.8 },
    { id: 5, top: '80%', left: '14%', size: 2.5, delay: 1.8, duration: 5.8 },
    { id: 6, top: '32%', left: '50%', size: 2, delay: 3.1, duration: 8 },
  ];

  return (
    <motion.div
      className="fixed inset-0 z-[1000] w-full h-[100dvh] overflow-hidden select-none flex flex-col items-center justify-between"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(8px)', scale: 1.02 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* ============================================================ */}
      {/* 1. Fullscreen Fixed Background Image                          */}
      {/* ============================================================ */}
      <div className="fixed inset-0 pointer-events-none select-none z-0 overflow-hidden">
        <img
          src="/invitation-4/assets/midnight_navy_frame.png"
          alt="Midnight Navy Gold Botanical Background"
          className="w-full h-full object-fill sm:object-cover sm:object-center pointer-events-none select-none"
        />

        {/* Ambient floating golden dust motes */}
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full pointer-events-none"
            style={{
              top: p.top,
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: '#F3DEAC',
              boxShadow: '0 0 8px 2px rgba(243, 222, 172, 0.7)',
            }}
            animate={{
              y: [-10, 10, -10],
              x: [-5, 5, -5],
              opacity: [0.25, 0.85, 0.25],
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
      {/* 2. Main Foreground Content (Centered, Responsive, Full Screen) */}
      {/* ============================================================ */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={
          opening
            ? { opacity: 0, scale: 1.04, y: -16, filter: 'blur(6px)' }
            : { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }
        }
        transition={{ duration: opening ? 0.75 : 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-lg h-full flex flex-col items-center justify-between px-4 sm:px-6 py-4 sm:py-6 text-center"
      >
        {/* ========================================================== */}
        {/* A. Top Header: WE ARE INVITING YOU + Diamond Flourish      */}
        {/* ========================================================== */}
        <div className="flex flex-col items-center pt-7 min-[390px]:pt-9 sm:pt-11 pointer-events-none shrink-0">
          {/* "WE ARE" */}
          <p className="font-cinzel text-[10.5px] min-[390px]:text-[12px] sm:text-[13px] uppercase tracking-[0.34em] font-medium text-[#C2B7A3] m-0 leading-tight">
            WE ARE
          </p>

          {/* "INVITING YOU" */}
          <h1 className="font-cinzel text-[19px] min-[390px]:text-[22px] sm:text-[26px] uppercase tracking-[0.20em] font-normal text-[#F3E2C4] mt-1 sm:mt-1.5 mb-1 leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
            INVITING YOU
          </h1>

          {/* Symmetrical Gold Divider with 4-Diamond Cluster */}
          <div className="flex items-center justify-center gap-2.5 w-44 sm:w-56 mt-1">
            <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/60 to-[#C5A059]" />
            {/* 4-Diamond Cluster SVG matching reference image */}
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              className="w-4 h-4 sm:w-5 sm:h-5 text-[#DFBA73] shrink-0"
              aria-hidden="true"
            >
              {/* Top diamond */}
              <polygon points="12,2 15.5,5.5 12,9 8.5,5.5" stroke="currentColor" strokeWidth="1.2" fill="#0C1B2E" />
              {/* Bottom diamond */}
              <polygon points="12,15 15.5,18.5 12,22 8.5,18.5" stroke="currentColor" strokeWidth="1.2" fill="#0C1B2E" />
              {/* Left diamond */}
              <polygon points="5.5,8.5 9,12 5.5,15.5 2,12" stroke="currentColor" strokeWidth="1.2" fill="#0C1B2E" />
              {/* Right diamond */}
              <polygon points="18.5,8.5 22,12 18.5,15.5 15,12" stroke="currentColor" strokeWidth="1.2" fill="#0C1B2E" />
            </svg>
            <div className="flex-1 h-[1px] bg-gradient-to-l from-transparent via-[#C5A059]/60 to-[#C5A059]" />
          </div>
        </div>

        {/* ========================================================== */}
        {/* B. Centerpiece Artwork: Moonlit Golden Arch with Lantern   */}
        {/* ========================================================== */}
        <div className="relative w-full max-w-[340px] min-[390px]:max-w-[370px] sm:max-w-[410px] my-auto flex items-center justify-center pointer-events-none">
          {/* Pulsing Warm Amber Lantern Glow behind the hanging lantern */}
          <motion.div
            className="absolute top-[44%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-20 rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at center, rgba(255,215,90,0.65) 0%, rgba(255,170,40,0.3) 45%, transparent 75%)',
              filter: 'blur(10px)',
            }}
            animate={{
              opacity: [0.65, 1, 0.65],
              scale: [0.92, 1.1, 0.92],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Golden Arch Artwork */}
          <img
            src="/invitation-4/assets/moonlit_golden_arch.png"
            alt="Moonlit Golden Arch with Lantern and Florals"
            className="w-full max-h-[34vh] sm:max-h-[37vh] object-contain block drop-shadow-[0_8px_25px_rgba(0,0,0,0.65)]"
          />
        </div>

        {/* ========================================================== */}
        {/* C. Couple Names, Sacred Ampersand, Divider & Date         */}
        {/* ========================================================== */}
        <div className="flex flex-col items-center pointer-events-none -mt-4 min-[390px]:-mt-6 sm:-mt-7 mb-1 shrink-0">
          {/* Groom Name */}
          <h2 className="font-cormorant font-medium text-[26px] min-[390px]:text-[30px] sm:text-[34px] text-[#F4E4C7] tracking-tight leading-none m-0 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
            M. Asan Abbas
          </h2>

          {/* Sacred Ampersand with Golden Accent Lines */}
          <div className="flex items-center justify-center gap-2.5 my-1 sm:my-1.5">
            <span className="w-9 sm:w-12 h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/70 to-[#C5A059]" />
            <span className="font-cormorant italic text-[22px] min-[390px]:text-[26px] sm:text-[28px] text-[#C5A059] leading-none select-none">
              &amp;
            </span>
            <span className="w-9 sm:w-12 h-[1px] bg-gradient-to-l from-transparent via-[#C5A059]/70 to-[#C5A059]" />
          </div>

          {/* Bride Name */}
          <h2 className="font-cormorant font-medium text-[26px] min-[390px]:text-[30px] sm:text-[34px] text-[#F4E4C7] tracking-tight leading-none m-0 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
            H. Ayisha Safa
          </h2>

          {/* Ornate Diamond Accent Divider */}
          <div className="flex items-center justify-center gap-2.5 my-2 w-48 sm:w-56">
            <span className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/70 to-[#C5A059]" />
            <div className="relative w-3 h-3 flex items-center justify-center">
              <span className="w-2.5 h-2.5 border border-[#C5A059] rotate-45" />
              <span className="absolute w-1 h-1 bg-[#C5A059] rotate-45" />
            </div>
            <span className="flex-1 h-[1px] bg-gradient-to-l from-transparent via-[#C5A059]/70 to-[#C5A059]" />
          </div>

          {/* Wedding Date */}
          <p className="font-cinzel text-[11px] min-[390px]:text-[12.5px] sm:text-[14px] tracking-[0.28em] text-[#C5BEB1] font-medium uppercase m-0 drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
            15 NOVEMBER 2026
          </p>
        </div>

        {/* ========================================================== */}
        {/* D. Bottom Interactive Button: Ornate Gold Floral Medallion */}
        {/* ========================================================== */}
        <div className="w-full max-w-[250px] min-[390px]:max-w-[280px] sm:max-w-[310px] pb-4 min-[390px]:pb-5 sm:pb-6 shrink-0 flex items-center justify-center">
          <motion.button
            type="button"
            onClick={handleOpen}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            aria-label="Open Invitation"
            className="relative w-full cursor-pointer focus:outline-none transition-transform group"
          >
            {/* Idle Breathing Glow behind Medallion */}
            <motion.div
              className="absolute inset-0 rounded-full pointer-events-none opacity-50"
              style={{
                background:
                  'radial-gradient(circle at center, rgba(220,180,90,0.45) 0%, rgba(197,160,89,0.15) 50%, transparent 75%)',
                filter: 'blur(16px)',
              }}
              animate={{
                opacity: [0.4, 0.75, 0.4],
                scale: [0.96, 1.04, 0.96],
              }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />

            {/* The Ornate Floral Button Artwork */}
            <img
              src="/invitation-4/assets/ornate_gold_button.png"
              alt="Open Invitation"
              className="relative z-10 w-full h-auto object-contain block drop-shadow-[0_6px_22px_rgba(0,0,0,0.7)] group-hover:drop-shadow-[0_0_25px_rgba(230,195,105,0.75)] transition-all duration-300"
            />

            {/* Subtle Shimmer Sheen sweep across the center on hover */}
            <div
              className="absolute inset-x-[25%] inset-y-[10%] rounded-full overflow-hidden pointer-events-none z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            >
              <div
                className="w-[200%] h-full -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"
                style={{
                  background:
                    'linear-gradient(115deg, transparent 20%, rgba(255,255,255,0.3) 50%, transparent 80%)',
                }}
              />
            </div>
          </motion.button>
        </div>

        {/* ========================================================== */}
        {/* E. Ethereal Golden Dawn Burst upon Opening                 */}
        {/* ========================================================== */}
        {opening && (
          <motion.div
            className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="w-48 h-48 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,235,180,0.95) 0%, rgba(212,175,55,0.7) 35%, rgba(12,27,46,0.3) 70%, transparent 100%)',
                filter: 'blur(20px)',
              }}
              initial={{ scale: 0.2, opacity: 0 }}
              animate={{ scale: [0.2, 3, 6], opacity: [0, 1, 0] }}
              transition={{ duration: 1.15, ease: 'easeOut' }}
            />
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default Opening;
