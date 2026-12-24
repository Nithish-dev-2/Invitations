import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { useAudio } from '../utils/audioManager';

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 1, ease: [0.22, 1, 0.36, 1] as const },
};

export const Hero: React.FC = () => {
  const { isPlaying, toggle } = useAudio();
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 60);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative w-full bg-[#FAF7F2] text-[#0C1B2E] pt-4 pb-20 sm:pt-5 sm:pb-24 px-5 sm:px-8 flex justify-center">
      <div className="w-full max-w-[420px] mx-auto flex flex-col">
        {/* ============================================================ */}
        {/* 1. Top Bar: VP Monogram (Left) & Sound Button (Right)        */}
        {/* ============================================================ */}
        <div className="flex items-center justify-between w-full pb-2 sm:pb-2.5 border-b border-[#C5A059]/70 relative">
          <img
            src="/invitation-4/logo.png"
            alt="AA Monogram"
            className="h-7 sm:h-8 w-auto object-contain filter drop-shadow-[0_1px_2px_rgba(12,27,46,0.12)]"
          />

          {/* Placeholder so header layout remains stable when button becomes sticky/fixed */}
          <div className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center">
            <button
              type="button"
              onClick={toggle}
              aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
              title={isPlaying ? 'Mute background music' : 'Play background music'}
              className={`w-7 h-7 sm:w-8 sm:h-8 border border-[#0C1B2E]/60 hover:border-[#0C1B2E] flex items-center justify-center text-[#0C1B2E] cursor-pointer transition-all duration-300 ${
                isSticky
                  ? 'fixed top-3 right-3 sm:top-4 sm:right-5 z-50 bg-[#FAF7F2]/95 backdrop-blur-md shadow-md opacity-100 pointer-events-auto scale-100'
                  : 'relative bg-transparent opacity-100'
              }`}
            >
              {isPlaying ? (
                <Volume2 className="w-3.5 h-3.5 text-[#0C1B2E]" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-[#0C1B2E]/70" />
              )}
            </button>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 2. Hero Content with Animated Reveal                         */}
        {/* ============================================================ */}
        <motion.div {...reveal} className="w-full flex flex-col">

        {/* ============================================================ */}
        {/* 2. Heading Section: Top Quote, Kicker & Couple Names         */}
        {/* ============================================================ */}
        <div className="pt-4.5 sm:pt-5 text-left w-full">
          <p className="font-cormorant italic text-[14.5px] sm:text-[16px] text-[#B89047] font-semibold m-0 mb-1 leading-snug">
            “Two souls, one sacred path”
          </p>

          <p className="font-manrope text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.28em] font-bold text-[#8C6F3E] m-0 mb-2">
            TOGETHER WITH THEIR FAMILIES
          </p>

          <h1 className="font-didot text-[32px] min-[390px]:text-[36px] sm:text-[42px] font-semibold text-[#0C1B2E] leading-[1.08] tracking-tight m-0 whitespace-nowrap">
            M. Asan Abbas
          </h1>

          <h2 className="font-didot text-[32px] min-[390px]:text-[36px] sm:text-[42px] font-semibold text-[#0C1B2E] leading-[1.08] tracking-tight m-0 mt-0.5 whitespace-nowrap flex items-center">
            <span className="font-cormorant italic text-[#C5A059] text-3xl min-[390px]:text-4xl sm:text-5xl font-normal mr-2.5 leading-none">
              &amp;
            </span>
            <span>H. Ayisha Safa</span>
          </h2>
        </div>

        {/* ============================================================ */}
        {/* 3. Framed Photo Card with Overlapping Date Badge & Venue     */}
        {/* ============================================================ */}
        <div className="relative mt-5 sm:mt-6 w-full">
          {/* Framed Photo Card with border matching reference */}
          <div className="relative w-full aspect-[4/5] p-2 bg-white/70 border border-[#C5A059] shadow-sm overflow-hidden">
            <img
              src="/invitation-4/assets/champagne_veil_diamond_ring.png"
              alt="M. Asan Abbas & H. Ayisha Safa — Champagne Veil and Diamond Ring"
              className="w-full h-full object-cover object-center"
              loading="eager"
            />
          </div>

          {/* Overlapping Date Badge (Bottom-Left) */}
          <div className="absolute -bottom-6 -left-2.5 sm:-left-3.5 z-20 w-24 sm:w-28 bg-[#0C1B2E] border border-[#C5A059] p-3 shadow-xl flex flex-col items-center justify-center text-center">
            {/* Inset Gold Border Accent inside Badge */}
            <div className="absolute inset-1 border border-[#C5A059]/40 pointer-events-none" />

            <span className="relative z-10 font-didot text-4xl sm:text-5xl text-[#FFFDF9] font-normal leading-none">
              15
            </span>
            <div className="relative z-10 w-9 h-[1px] bg-[#C5A059]/80 my-1.5" />
            <span className="relative z-10 font-manrope text-[8.5px] sm:text-[9.5px] font-bold tracking-[0.24em] text-[#C5A059] uppercase leading-tight">
              NOVEMBER
            </span>
            <span className="relative z-10 font-manrope text-[11px] sm:text-[12px] font-bold tracking-[0.2em] text-[#FFFDF9] leading-tight mt-0.5">
              2026
            </span>
          </div>
        </div>

        {/* Venue Baseline Rule: Gold Line + PUDUKOTTAI on the right */}
        <div className="flex items-center justify-end w-full pl-26 sm:pl-32 pt-3 sm:pt-4">
          <div className="h-[1px] bg-[#C5A059] flex-1 mr-3" />
          <span className="font-manrope text-[9.5px] sm:text-[10.5px] font-bold tracking-[0.28em] text-[#0C1B2E] uppercase">
            PUDUKOTTAI
          </span>
        </div>

        {/* ============================================================ */}
        {/* 4. Invitation Note Paragraph                                 */}
        {/* ============================================================ */}
        <p className="font-cormorant italic text-[16px] sm:text-[18px] text-[#485A6E] leading-[1.65] text-left mt-8 sm:mt-9 mb-6 font-normal">
          With joyful hearts and the sacred blessings of our parents, we warmly invite you to witness and celebrate the beginning of our forever at our wedding ceremony.
        </p>

        {/* ============================================================ */}
        {/* 5. Bottom Button: DISCOVER OUR CELEBRATION →                 */}
        {/* ============================================================ */}
        <a
          href="#invitation"
          className="relative w-full py-3.5 px-6 bg-[#0C1B2E] text-[#F3DEAC] border border-[#C5A059]/60 shadow-md flex items-center justify-between group hover:bg-[#11243A] transition-all cursor-pointer select-none"
        >
          {/* Subtle Accent Inset */}
          <div className="absolute inset-1 border border-[#C5A059]/25 pointer-events-none" />

          <span className="relative z-10 font-manrope text-[10px] sm:text-[11px] font-bold tracking-[0.28em] uppercase text-[#F3DEAC] group-hover:text-white transition-colors">
            DISCOVER OUR CELEBRATION
          </span>
          <span className="relative z-10 text-[#C5A059] text-base group-hover:translate-x-1.5 transition-transform duration-300">
            →
          </span>
        </a>
      </motion.div>
      </div>
    </section>
  );
};
