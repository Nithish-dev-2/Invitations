import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Heart } from 'lucide-react';

interface WeddingFooterProps {
  onReopenEnvelope?: () => void;
}

export const WeddingFooter: React.FC<WeddingFooterProps> = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="wedding-footer"
      className="relative w-full select-none overflow-hidden flex flex-col items-center justify-center -mt-3 sm:-mt-5 bg-[#FBEADC]"
      style={{
        backgroundColor: '#FBEADC',
        backgroundImage: "url('/invitation-10/assets/footer/elegant_gold_arch_with_waves.png')",
        backgroundSize: '100% 100%',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        aspectRatio: '1150 / 1367',
      }}
    >
      {/* 1. Micro Seam Dissolve: Only at the top joining edge without encroaching onto the Arch image */}
      <div
        className="absolute inset-x-0 top-0 h-2.5 sm:h-3.5 pointer-events-none z-10"
        style={{
          background:
            'linear-gradient(to bottom, #FBEADC 0%, rgba(251, 234, 220, 0.5) 60%, transparent 100%)',
        }}
      />

      {/* 2. Inner Content Area precisely aligned within the Arch Background */}
      <div className="absolute inset-x-0 top-[20%] bottom-[13.5%] px-[7%] xs:px-[9%] sm:px-[11%] flex flex-col items-center justify-between text-center z-20">
        
        {/* GROUP 1: Top Eyebrow, Calligraphy Names, Subtitle & Diamond Rule */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          className="w-full flex flex-col items-center text-center"
        >
          {/* Eyebrow: WITH SACRED BLESSINGS & GRATITUDE */}
          <div className="flex flex-col items-center text-center leading-tight">
            <p className="font-cinzel font-semibold text-[10px] xs:text-[11px] sm:text-[12px] uppercase tracking-[0.22em] text-[#640D17]">
              WITH SACRED BLESSINGS &amp;
            </p>
            <p className="font-cinzel font-semibold text-[10px] xs:text-[11px] sm:text-[12px] uppercase tracking-[0.22em] text-[#640D17] mt-0.5">
              GRATITUDE
            </p>
          </div>

          {/* Calligraphy Couple Names: Suthaparan & Krishobana (Contained within arch curves) */}
          <h3 className="font-montecarlo text-[#640D17] text-[28px] xs:text-[32px] sm:text-[37px] leading-[1] my-1 flex items-center justify-center whitespace-nowrap drop-shadow-xs max-w-full">
            <span>Suthaparan</span>
            <span className="font-montecarlo text-[#C69F54] mx-1.5 xs:mx-2 text-[0.95em]">
              &amp;
            </span>
            <span>Krishobana</span>
          </h3>

          {/* Families Subtitle */}
          <p className="font-cormorant italic text-[13px] xs:text-[14px] sm:text-[15.5px] text-[#4A331E] leading-snug">
            From the Yogeshparan &amp; Sandrasures Families
          </p>

          {/* Gold Geometric Diamond Divider: — ◆ ◆ ◆ — */}
          <div className="flex items-center justify-center gap-1.5 xs:gap-2 mt-1.5 mb-0.5">
            <span className="w-8 xs:w-11 sm:w-14 h-[1px] bg-gradient-to-r from-transparent via-[#C69F54]/75 to-[#C69F54]" />
            <span className="text-[#C69F54] text-[6px] select-none translate-y-[-0.5px]">◆</span>
            <span className="text-[#C69F54] text-[10px] select-none">◆</span>
            <span className="text-[#C69F54] text-[6px] select-none translate-y-[-0.5px]">◆</span>
            <span className="w-8 xs:w-11 sm:w-14 h-[1px] bg-gradient-to-l from-transparent via-[#C69F54]/75 to-[#C69F54]" />
          </div>
        </motion.div>

        {/* GROUP 2: Intertwined Rose Gold Wedding Rings (Reduced Size) */}
        <div className="w-full flex items-center justify-center my-auto py-1">
          <motion.img
            initial={{ opacity: 0, scale: 0.92, y: 8 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
            src="/invitation-10/assets/footer/intertwined_rose_gold_wedding_rings.png"
            alt="Intertwined Rose Gold Wedding Rings"
            className="w-[46%] xs:w-[44%] sm:w-[42%] max-w-[210px] h-auto object-contain pointer-events-none select-none drop-shadow-[0_10px_20px_rgba(78,51,23,0.20)]"
            draggable={false}
          />
        </div>

        {/* GROUP 3: Back to Top Button & Crafted with Love Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, delay: 0.3, ease: 'easeOut' }}
          className="w-full flex flex-col items-center text-center"
        >
          {/* Pill Button: ↑ BACK TO TOP with metallic gold rim and glow */}
          <motion.button
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={scrollToTop}
            className="group inline-flex items-center justify-center gap-2 px-6 xs:px-7 sm:px-8 py-2 xs:py-2.5 rounded-full bg-gradient-to-b from-[#801420] via-[#660C16] to-[#500810] text-white border-2 border-[#DDA75E] shadow-[0_6px_20px_rgba(100,13,23,0.4),0_0_12px_rgba(221,167,94,0.35)] hover:shadow-[0_8px_24px_rgba(100,13,23,0.5),0_0_16px_rgba(221,167,94,0.5)] transition-all cursor-pointer select-none mb-2 xs:mb-2.5"
            aria-label="Scroll back to top of invitation"
          >
            <ArrowUp className="w-3.5 h-3.5 text-white stroke-[2.2] group-hover:-translate-y-0.5 transition-transform" />
            <span className="font-cinzel font-medium text-[11px] xs:text-[11.5px] sm:text-[12.5px] tracking-[0.24em] text-white uppercase leading-none">
              BACK TO TOP
            </span>
          </motion.button>

          {/* Tagline: — CRAFTED WITH ❤️ FOR — */}
          <div className="inline-flex items-center justify-center gap-1.5 xs:gap-2 mb-0.5">
            <span className="w-8 xs:w-11 sm:w-14 h-[1px] bg-[#B68B49]/70 shrink-0" />
            <p className="font-cinzel font-semibold text-[8.5px] xs:text-[9.5px] sm:text-[10px] tracking-[0.22em] uppercase text-[#4A331E] flex items-center gap-1.5">
              <span>CRAFTED WITH</span>
              <Heart className="w-2.5 h-2.5 text-[#701520] fill-[#701520] inline-block shrink-0" />
              <span>FOR</span>
            </p>
            <span className="w-8 xs:w-11 sm:w-14 h-[1px] bg-[#B68B49]/70 shrink-0" />
          </div>

          {/* Names: SUTHAPARAN & KRISHOBANA */}
          <p className="font-cinzel font-bold text-[10.5px] xs:text-[11.5px] sm:text-[12.5px] tracking-[0.22em] uppercase text-[#701520]">
            SUTHAPARAN &amp; KRISHOBANA
          </p>
        </motion.div>

      </div>
    </footer>
  );
};

export default WeddingFooter;
