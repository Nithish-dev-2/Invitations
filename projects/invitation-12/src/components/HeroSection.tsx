import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { WEDDING_DATA } from '../data/invitationData';

interface HeroSectionProps {
  isOpen?: boolean;
  isPlaying?: boolean;
  onToggleAudio?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ isOpen = true }) => {
  const containerRef = useRef<HTMLElement>(null);

  // Parallax and smooth scroll-linked dissolve as user scrolls away from Hero
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], ['0px', '-50px']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);

  const scrollToNext = () => {
    const next = document.getElementById('the-invitation') || document.getElementById('couple-shutter') || document.getElementById('upper-quotes');
    if (next) {
      next.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[100svh] min-h-[640px] max-h-[1020px] overflow-hidden select-none bg-[#0B0908] flex flex-col items-center text-center justify-between"
    >
      {/* ── 1. BACKGROUND: Monochrome Moorish Archway Elegance with subtle parallax scale ── */}
      <motion.div
        style={{ scale: bgScale }}
        className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden will-change-transform"
      >
        <img
          src="/invitation-12/assets/hero/monochrome_moorish_archway.png"
          alt="Monochrome Moorish Archway Elegance"
          className="w-full h-full object-cover object-center"
          loading="eager"
        />

        {/* Smooth, deep bottom gradient to seamlessly transition into the next invitation frame */}
        <div
          className="absolute inset-x-0 bottom-0 h-[32%] pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, #0B0908 0%, #0B0908 12%, rgba(11, 9, 8, 0.98) 28%, rgba(11, 9, 8, 0.85) 50%, rgba(11, 9, 8, 0.5) 75%, transparent 100%)',
          }}
        />
      </motion.div>

      {/* ── 2. TOP HEADING PILL ("THE NIKKAH & WEDDING OF") ── */}
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        className="relative z-10 pt-[4.5svh] sm:pt-[5.5svh] translate-y-4 sm:translate-y-5 px-4 flex flex-col items-center flex-shrink-0"
      >
        <div className="flex items-center gap-2.5 px-5 sm:px-6 py-1.5 rounded-full bg-[#0D0B0A]/60 backdrop-blur-md border border-white/45 shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
          <span className="text-[10px] text-white/80">❖</span>
          <span className="font-cinzel text-[8.5px] sm:text-[9.5px] uppercase tracking-[0.24em] sm:tracking-[0.28em] text-[#FFFFFF] font-medium drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)] whitespace-nowrap">
            THE NIKKAH &amp; WEDDING OF
          </span>
          <span className="text-[10px] text-white/80">❖</span>
        </div>

        {/* Tiny glowing star/dot directly above the peak of the ogee arch */}
        <div className="w-1.5 h-1.5 rounded-full bg-white/90 shadow-[0_0_6px_rgba(255,255,255,0.8)] mt-2" />
      </motion.div>

      {/* ── 3. MAIN CONTENT WRAPPER: Positioned centered inside dark central arch with scroll parallax ── */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 w-full max-w-[340px] sm:max-w-[380px] px-3 flex flex-col items-center text-center mt-[clamp(145px,27.5svh,275px)] mb-auto will-change-transform"
      >
        {/* Top 4-petal floral motif */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={isOpen ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.7 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-sm text-white/85 mb-2.5 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
        >
          ❖
        </motion.div>

        {/* ── GROOM BLOCK ── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.85, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center w-full"
        >
          <span className="font-cinzel text-[clamp(0.58rem,1.8vw,0.6875rem)] uppercase tracking-[0.32em] text-[#C2BCB4] font-medium drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
            GROOM
          </span>
          <h1 className="font-cormorant text-[clamp(1.85rem,5.8vw,2.65rem)] text-white font-normal tracking-wide drop-shadow-[0_3px_12px_rgba(0,0,0,0.95)] leading-tight mt-1">
            {WEDDING_DATA.groom.fullName}
          </h1>
        </motion.div>

        {/* ── WEDS DIVIDER WITH GRADUAL FADING FLANKING LINES ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={isOpen ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
          transition={{ duration: 0.8, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center gap-3 w-full max-w-[210px] my-3 sm:my-3.5"
        >
          {/* Left line: expands from center */}
          <motion.span
            initial={{ scaleX: 0 }}
            animate={isOpen ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.7, delay: 0.52 }}
            className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-white/25 to-white/50 origin-right"
          />
          <span className="font-cormorant italic text-[clamp(1.15rem,3.8vw,1.4rem)] text-[#E8DEC8] drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] leading-none">
            weds
          </span>
          {/* Right line: expands from center */}
          <motion.span
            initial={{ scaleX: 0 }}
            animate={isOpen ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.7, delay: 0.52 }}
            className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-white/25 to-white/50 origin-left"
          />
        </motion.div>

        {/* ── BRIDE BLOCK ── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.85, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center w-full"
        >
          <span className="font-cinzel text-[clamp(0.58rem,1.8vw,0.6875rem)] uppercase tracking-[0.32em] text-[#C2BCB4] font-medium drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
            BRIDE
          </span>
          <h2 className="font-cormorant text-[clamp(1.85rem,5.8vw,2.65rem)] text-white font-normal tracking-wide drop-shadow-[0_3px_12px_rgba(0,0,0,0.95)] leading-tight mt-1">
            {WEDDING_DATA.bride.fullName}
          </h2>
        </motion.div>

        {/* ── MINIMAL SYMMETRICAL FLOWER DIVIDER WITH GRADUAL FADING LINES ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={isOpen ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.88 }}
          transition={{ duration: 0.7, delay: 0.75 }}
          className="flex items-center justify-center gap-2.5 w-full max-w-[170px] my-3 sm:my-3.5"
        >
          {/* Left line */}
          <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-white/20 to-white/40" />
          <span className="text-[6px] text-white/60">●</span>
          <span className="text-[9px] text-white/80">❖</span>
          <span className="text-[6px] text-white/60">●</span>
          {/* Right line */}
          <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-white/20 to-white/40" />
        </motion.div>

        {/* ── DATE, EVENT & TIMINGS BLOCK ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.85, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center w-full"
        >
          {/* Date */}
          <p className="font-cinzel text-[clamp(0.75rem,2.5vw,0.9rem)] tracking-[0.32em] text-[#EAE2D5] font-semibold drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] leading-none my-1.5">
            2 4  •  0 7  •  2 0 2 7
          </p>

          {/* Event title */}
          <p className="font-silian text-[clamp(0.55rem,1.8vw,0.65rem)] uppercase tracking-[0.24em] text-[#C8BFB5] mt-2 mb-2 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] leading-none">
            LUNCHTIME RECEPTION  •  NIKKAH
          </p>

          {/* Timings */}
          <div className="flex items-center justify-center gap-3 w-full max-w-[200px] mt-1.5">
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-white/25 to-white/45" />
            <span className="font-cinzel text-[clamp(0.7rem,2.3vw,0.82rem)] font-bold tracking-[0.2em] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] leading-none whitespace-nowrap">
              12:30 PM &bull; 2 PM
            </span>
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-white/25 to-white/45" />
          </div>
        </motion.div>
      </motion.div>

      {/* ── 4. BOTTOM CONTROLS & SCROLL PROMPT ── */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: 0.9, delay: 1.05 }}
        className="relative z-10 w-full px-5 pb-[3svh] sm:pb-[4svh] flex items-center justify-between pointer-events-none flex-shrink-0"
      >
        {/* Left spacer */}
        <div className="w-12 sm:w-16 hidden sm:block" />

        {/* Centered Scroll Indicator */}
        <button
          onClick={scrollToNext}
          className="mx-auto flex flex-col items-center gap-1 text-[#C8BFB5] hover:text-white transition-colors cursor-pointer group pointer-events-auto"
          aria-label="Scroll to celebrate"
        >
          <span className="font-cinzel text-[8.5px] uppercase tracking-[0.26em] group-hover:tracking-[0.3em] transition-all drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
            SCROLL TO CELEBRATE
          </span>
          <ChevronDown className="w-4 h-4 text-white/70 group-hover:text-white transition-colors animate-bounce" />
        </button>

        {/* Right spacer for symmetrical centering */}
        <div className="w-12 sm:w-16 hidden sm:block" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
