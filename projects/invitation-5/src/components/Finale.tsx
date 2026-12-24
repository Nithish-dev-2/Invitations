import React from 'react';
import { motion } from 'framer-motion';
import { ChevronUp } from 'lucide-react';

// Lord Ganesha Gold Line Art Emblem with perfectly centered bounding box
const GaneshaOutline: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg
    viewBox="6 2 32 31"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} filter drop-shadow-[0_2px_8px_rgba(212,175,55,0.45)]`}
  >
    <defs>
      <linearGradient id="ganeshaGoldFinale" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFF9E6" />
        <stop offset="35%" stopColor="#F5DF9E" />
        <stop offset="70%" stopColor="#D4AF37" />
        <stop offset="100%" stopColor="#9E7822" />
      </linearGradient>
    </defs>
    {/* Crown (Mukut) */}
    <path
      d="M18.5 10L22 4.5L25.5 10L24 13.5H20L18.5 10Z"
      stroke="url(#ganeshaGoldFinale)"
      strokeWidth="1.1"
      strokeLinejoin="round"
      fill="none"
    />
    <circle cx="22" cy="4.5" r="1.1" fill="#FFF9E6" />
    {/* Head Arch & Tilak */}
    <path
      d="M16 14.5C18.5 13.5 25.5 13.5 28 14.5M22 12V16.5M20.5 14.5H23.5"
      stroke="url(#ganeshaGoldFinale)"
      strokeWidth="0.95"
      strokeLinecap="round"
    />
    {/* Left Ear */}
    <path
      d="M17 14.5C12.5 14.5 10 18 11.5 22.5C12.5 25 16 24.5 17 21"
      stroke="url(#ganeshaGoldFinale)"
      strokeWidth="1.15"
      strokeLinecap="round"
      fill="none"
    />
    {/* Right Ear */}
    <path
      d="M27 14.5C31.5 14.5 34 18 32.5 22.5C31.5 25 28 24.5 27 21"
      stroke="url(#ganeshaGoldFinale)"
      strokeWidth="1.15"
      strokeLinecap="round"
      fill="none"
    />
    {/* Trunk curving gracefully with Modak */}
    <path
      d="M21 17.5C21.5 22 22 25.5 19.5 29C18 31 15 30.5 14.5 28C14 26 15.5 25 17.5 25.5"
      stroke="url(#ganeshaGoldFinale)"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    {/* Modak */}
    <circle cx="17.5" cy="25.5" r="1.1" fill="url(#ganeshaGoldFinale)" />
    {/* Small Tusk */}
    <path d="M24.5 20L25.8 22" stroke="url(#ganeshaGoldFinale)" strokeWidth="1" strokeLinecap="round" />
  </svg>
);

// Delicate Lotus Flourish Icon
const LotusIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-3' }) => (
  <svg viewBox="0 0 24 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path
      d="M12 1C12 1 14.5 5.5 14.5 9.5C14.5 12.5 12 14 12 14C12 14 9.5 12.5 9.5 9.5C9.5 5.5 12 1 12 1Z"
      stroke="#E5C378"
      strokeWidth="0.9"
      fill="none"
    />
    <path
      d="M12 14C10.5 13.5 7.5 11 7 7.5C6.5 4.5 8.5 2.5 8.5 2.5C8.5 2.5 8.8 6.5 10.5 9.5C11.3 10.8 12 14 12 14Z"
      stroke="#E5C378"
      strokeWidth="0.85"
      fill="none"
    />
    <path
      d="M12 14C13.5 13.5 16.5 11 17 7.5C17.5 4.5 15.5 2.5 15.5 2.5C15.5 2.5 15.2 6.5 13.5 9.5C12.7 10.8 12 14 12 14Z"
      stroke="#E5C378"
      strokeWidth="0.85"
      fill="none"
    />
    <path
      d="M8 14.5C9.5 15.5 14.5 15.5 16 14.5"
      stroke="#E5C378"
      strokeWidth="0.85"
      strokeLinecap="round"
    />
  </svg>
);

export const Finale: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="finale"
      className="relative w-full bg-[#050D18] flex items-center justify-center overflow-hidden select-none"
    >
      {/* Master Frame with refined height for balanced spacing */}
      <div className="relative w-full max-w-[500px] aspect-[9/16] mx-auto overflow-hidden">
        {/* Layer 0: Seamless High-Resolution South Indian Wedding Aisle Backdrop */}
        <motion.img
          src="/invitation-5/assets/south_indian_wedding_aisle_finale_backdrop.png"
          alt="South Indian Wedding Aisle Celebration Finale"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none drop-shadow-[0_8px_30px_rgba(0,0,0,0.9)]"
        />

        {/* Ambient Top Shadow Vignette to ensure maximum typography readability */}
        <div className="absolute inset-x-0 top-0 h-[42%] bg-gradient-to-b from-[#020A16]/80 via-[#020A16]/45 to-transparent pointer-events-none" />

        {/* Ambient Bottom Shadow Vignette for footer button & signature */}
        <div className="absolute inset-x-0 bottom-0 h-[28%] bg-gradient-to-t from-[#020A16] via-[#020A16]/85 to-transparent pointer-events-none" />

        {/* Divine Golden Breathing Halo radiating over Lord Ganesha line-art emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: [0.35, 0.7, 0.35], scale: [0.96, 1.08, 0.96] }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
          className="absolute top-[11%] sm:top-[12%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120px] h-[120px] rounded-full bg-[radial-gradient(circle,rgba(247,231,196,0.36)_0%,rgba(197,160,89,0.12)_50%,transparent_72%)] pointer-events-none blur-md z-10"
        />

        {/* ========================================================== */}
        {/* 1. TOP TYPOGRAPHY & INVITATION BLESSINGS (Centered in Upper Canopy) */}
        {/* ========================================================== */}
        <div className="absolute top-[6%] sm:top-[7%] inset-x-0 flex flex-col items-center text-center px-5 sm:px-8 z-10 select-none">
          {/* Lord Ganesha Line-Art Emblem with Flanking Flourishes (Precisely Centered) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.84, y: -8 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center gap-2 mb-2 sm:mb-2.5"
          >
            {/* Left Flourish Line */}
            <div className="flex items-center">
              <div className="h-[0.75px] w-6 sm:w-10 bg-gradient-to-r from-transparent to-[#D4AF37]" />
              <span className="text-[#E5C378] text-[7.5px] leading-none select-none mx-1.5 drop-shadow-[0_0_4px_rgba(229,195,120,0.6)]">✦</span>
              <div className="h-[0.75px] w-3 sm:w-5 bg-[#D4AF37]" />
            </div>

            <GaneshaOutline className="w-8 h-8 sm:w-9 sm:h-9" />

            {/* Right Flourish Line */}
            <div className="flex items-center">
              <div className="h-[0.75px] w-3 sm:w-5 bg-[#D4AF37]" />
              <span className="text-[#E5C378] text-[7.5px] leading-none select-none mx-1.5 drop-shadow-[0_0_4px_rgba(229,195,120,0.6)]">✦</span>
              <div className="h-[0.75px] w-6 sm:w-10 bg-gradient-to-l from-transparent to-[#D4AF37]" />
            </div>
          </motion.div>

          {/* Main Blessing Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="font-playfair text-[23px] min-[360px]:text-[26px] sm:text-[29px] text-[#FFFDF8] font-normal leading-tight m-0 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] tracking-[0.015em]"
          >
            Your Gracious Presence
          </motion.h2>

          {/* Streamlined Subtitle Message */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className="font-cormorant italic text-[14.5px] min-[360px]:text-[16px] sm:text-[17.5px] text-[#EADDCF] leading-snug mt-1.5 mb-0 drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)] max-w-[340px]"
          >
            will add warmth and blessings to our celebration.
          </motion.p>

          {/* Golden Lotus Divider */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.7 }}
            whileInView={{ opacity: 0.9, scaleX: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.58, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center gap-2.5 w-36 sm:w-44 my-3 sm:my-3.5"
          >
            <div className="h-[0.75px] flex-1 bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-[#D4AF37]" />
            <img
              src="/invitation-5/assets/ornate_lotus_flower.png"
              alt="Lotus"
              className="w-4.5 sm:w-5 h-auto object-contain filter drop-shadow-[0_2px_6px_rgba(212,175,55,0.5)]"
            />
            <div className="h-[0.75px] flex-1 bg-gradient-to-l from-transparent via-[#D4AF37]/60 to-[#D4AF37]" />
          </motion.div>

          {/* Family Heading */}
          <motion.h3
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-playfair text-[20px] min-[360px]:text-[23px] sm:text-[25px] text-[#FFFDF8] font-normal leading-tight m-0 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] tracking-[0.03em]"
          >
            Gupta <span className="font-cormorant italic text-[#E5C378] mx-1 font-light">&amp;</span> Balarama Families
          </motion.h3>
        </div>

        {/* ========================================================== */}
        {/* 2. BOTTOM NAVY FOOTER STRIP & BACK TO TOP BUTTON           */}
        {/* ========================================================== */}
        <div className="absolute bottom-[1.2%] sm:bottom-[1.5%] inset-x-0 flex flex-col items-center justify-center px-4 z-10 select-none pb-0.5">
          {/* Interactive Back To Top Pill Button (moved down into the clean dark vignette) */}
          <motion.button
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.82, ease: [0.16, 1, 0.3, 1] }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="mb-1.5 sm:mb-2 flex items-center justify-center gap-1.5 px-5 sm:px-6 py-1.5 rounded-full border border-[#D4AF37]/80 bg-[#050D18]/90 hover:bg-[#D4AF37]/25 active:scale-95 text-[#E5C378] text-[9px] min-[360px]:text-[10px] sm:text-[11px] font-cinzel uppercase tracking-[0.24em] transition-all duration-300 shadow-[0_4px_16px_rgba(0,0,0,0.85)] backdrop-blur-sm cursor-pointer group"
          >
            <span>BACK TO TOP</span>
            <ChevronUp className="w-3.5 h-3.5 text-[#E5C378] group-hover:-translate-y-0.5 transition-transform" />
          </motion.button>

          {/* Footer Signature with Lotus Flourish Line */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center justify-center"
          >
            {/* Subtle Lotus Flourish Line */}
            <div className="flex items-center justify-center gap-2 w-28 sm:w-36 mb-1 opacity-80 pointer-events-none">
              <div className="h-[0.75px] flex-1 bg-gradient-to-r from-transparent to-[#D4AF37]" />
              <LotusIcon className="w-3 h-2 text-[#E5C378]" />
              <div className="h-[0.75px] flex-1 bg-gradient-to-l from-transparent to-[#D4AF37]" />
            </div>

            {/* Footer Signature */}
            <p className="font-cinzel text-[7.5px] min-[360px]:text-[8px] sm:text-[9px] uppercase tracking-[0.24em] text-[#CBB998] font-medium m-0 leading-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] pointer-events-none">
              Crafted with love for Amit &amp; Ishwary • <span className="font-numbers font-medium">2026</span>
            </p>
          </motion.div>
        </div>
      </div>

      {/* Semantic Accessibility & SEO Content */}
      <div className="sr-only">
        <h2>Your Gracious Presence</h2>
        <p>will add warmth and blessings to our celebration.</p>
        <p>Gupta &amp; Balarama Families</p>
        <p>Crafted with love for Amit &amp; Ishwary • 2026</p>
      </div>
    </footer>
  );
};

export default Finale;
