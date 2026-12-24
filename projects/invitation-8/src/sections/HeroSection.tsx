import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { weddingData } from '../data/weddingData';

interface HeroSectionProps {
  isStarted?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ isStarted = true }) => {
  const { couple } = weddingData;

  const scrollToNext = () => {
    const nextSection = document.getElementById('story');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative w-full h-[var(--app-h,100vh)] overflow-hidden select-none bg-[#321D20]"
      aria-label="Wedding Hero"
    >
      {/* =========================================================================
          Layer 1: Dreamy Golden Hour Wedding Arch (Background - fills full screen height)
          ========================================================================= */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <motion.img decoding="async"
          src="/invitation-8/assets/hero-bg-arch.webp"
          alt="Golden hour wedding arch background"
          className="w-full h-full object-cover object-center filter brightness-[1.02]"
          initial={{ scale: 1.06, opacity: 0.8 }}
          animate={isStarted ? { scale: 1, opacity: 1 } : { scale: 1.06, opacity: 0.8 }}
          transition={{ duration: 1.8, ease: 'easeOut' }}
          loading="eager"
        />
      </div>

      {/* =========================================================================
          Layer 2: Romantic Wedding Embrace Cutout (Foreground Couple)
          Proportionately centered so faces and embrace are naturally framed
          ========================================================================= */}
      <div className="absolute bottom-16 sm:bottom-20 left-1/2 -translate-x-1/2 w-full max-w-[480px] aspect-[941/1672] max-h-full pointer-events-none z-5">
        <motion.img decoding="async"
          src="/invitation-8/assets/hero-couple-cutout.webp"
          alt={`${couple.combinedNames} Wedding Couple Cutout`}
          className="w-full h-full object-contain object-bottom scale-[0.96] origin-bottom"
          initial={{ opacity: 0, y: 35 }}
          animate={isStarted ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          loading="eager"
        />
      </div>

      {/* =========================================================================
          Layer 3: Responsive Burgundy Watercolor Splash Backdrop
          Spans full width across all screen widths, adapting dynamically without distortion
          ========================================================================= */}
      <div className="absolute bottom-0 left-0 right-0 w-full h-[50%] sm:h-[52%] max-h-[520px] pointer-events-none z-10 overflow-hidden">
        <motion.img decoding="async"
          src="/invitation-8/assets/hero-watercolor-splash-cropped.webp"
          alt="Burgundy watercolor splash"
          className="w-full h-full object-cover object-top"
          initial={{ opacity: 0, y: 30 }}
          animate={isStarted ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1.2, delay: 0.35, ease: 'easeOut' }}
          loading="eager"
        />
      </div>

      {/* =========================================================================
          Layer 4: Botanical Corner Florals (Bottom-Left Bouquet & Right Sprig)
          ========================================================================= */}
      {/* Bottom-Left Floral Bouquet */}
      <motion.div
        className="absolute -left-2 sm:-left-4 bottom-0 w-[54%] sm:w-[48%] max-w-[340px] pointer-events-none z-15"
        initial={{ opacity: 0, scale: 0.88, x: -15, y: 15 }}
        animate={isStarted ? { opacity: 1, scale: 1, x: 0, y: 0 } : { opacity: 0, scale: 0.88, x: -15, y: 15 }}
        transition={{ duration: 1.2, delay: 0.45, ease: 'easeOut' }}
      >
        <img decoding="async"
          src="/invitation-8/assets/hero-botanical-corner.webp"
          alt="Burgundy rose and blush botanical corner"
          className="w-full h-auto object-contain object-bottom-left drop-shadow-[0_4px_14px_rgba(0,0,0,0.35)]"
        />
      </motion.div>

      {/* Right Botanical Sprig */}
      <motion.div
        className="absolute -right-3 sm:-right-4 bottom-[15%] sm:bottom-[17%] w-[26%] sm:w-[28%] max-w-[190px] pointer-events-none z-15"
        initial={{ opacity: 0, x: 25, scale: 0.9 }}
        animate={isStarted ? { opacity: 0.9, x: 0, scale: 1 } : { opacity: 0, x: 25, scale: 0.9 }}
        transition={{ duration: 1.2, delay: 0.55, ease: 'easeOut' }}
      >
        <img decoding="async"
          src="/invitation-8/assets/hero-botanical-sprig-right.webp"
          alt="Burgundy and gold botanical sprig"
          className="w-full h-auto object-contain object-right opacity-90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.25)]"
        />
      </motion.div>

      {/* =========================================================================
          Layer 5: Typography & Content — names + scroll only
          ========================================================================= */}
      <div className="absolute bottom-[9%] sm:bottom-[10%] left-0 right-0 z-20 w-full px-5 text-center flex flex-col items-center gap-3">
        {/* Couple Names: Arjun (left) & Kiara (right) */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={isStarted ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 24, scale: 0.96 }}
          transition={{ duration: 1.0, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-xs sm:max-w-sm flex flex-col items-center"
        >
          {/* Arjun - moved more left */}
          <h1 className="font-walker text-[54px] sm:text-[68px] font-normal tracking-[0.03em] text-white leading-none [text-shadow:0_2px_14px_rgba(0,0,0,0.6)] -translate-x-7 sm:-translate-x-9">
            {couple.groom}
          </h1>

          {/* & Kiara row - moved slightly left to avoid hitting the right leaf */}
          <div className="relative flex items-center justify-center -mt-1 sm:-mt-2 translate-x-2 sm:translate-x-3">
            {/* Bold Champagne Gold Ampersand */}
            <span className="font-walker text-[44px] sm:text-[54px] text-[#D8B17C] font-normal leading-none mr-1.5 select-none [text-shadow:0_2px_8px_rgba(0,0,0,0.45)]">
              &amp;
            </span>

            {/* Kiara */}
            <span className="font-walker text-[54px] sm:text-[68px] font-normal tracking-[0.03em] text-white leading-none [text-shadow:0_2px_14px_rgba(0,0,0,0.6)]">
              {couple.bride}
            </span>
          </div>
        </motion.div>

        {/* Circular Down Chevron Button */}
        <motion.button
          type="button"
          onClick={scrollToNext}
          initial={{ opacity: 0, y: 15 }}
          animate={isStarted ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.92 }}
          className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#D8B17C]/90 bg-[#321D20]/40 backdrop-blur-xs flex items-center justify-center text-[#D8B17C] hover:bg-[#D8B17C] hover:text-[#321D20] transition-all cursor-pointer focus-visible:ring-1 focus-visible:ring-[#D8B17C] shadow-sm"
          aria-label="Scroll to invitation letter"
        >
          <motion.div
            animate={{ y: [0, 2.5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-3.5 h-3.5" />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
};

export default HeroSection;
