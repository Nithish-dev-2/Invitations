import React from 'react';
import { motion } from 'framer-motion';
import { WEDDING_DATA } from '../data/invitationData';
import { GoldDivider } from './OrnamentalElements';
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
      className="relative bg-[#FAF6EE] text-[#4A331E] pt-14 pb-12 px-4 text-center overflow-hidden select-none"
      style={{
        backgroundImage: "url('/invitation-11/assets/footer/ivory-champagne-gold-wave.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Subtle soft lighting wash letting the champagne gold waves shine through */}
      <div className="absolute inset-0 bg-[#FFFDF9]/25 pointer-events-none" />

      {/* Top feather blend from RSVP section with seamless continuous gradient */}
      <div
        className="absolute inset-x-0 top-0 h-16 pointer-events-none z-10"
        style={{
          background:
            'linear-gradient(to bottom, rgba(250, 246, 238, 0.6) 0%, transparent 100%)',
        }}
      />

      <div className="max-w-[460px] mx-auto relative z-10">
        {/* Eyebrow with Letter-Spacing Expand */}
        <motion.p
          initial={{ opacity: 0, y: 10, letterSpacing: '0.16em' }}
          whileInView={{ opacity: 1, y: 0, letterSpacing: '0.28em' }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.85, delay: 0.1, ease: 'easeOut' }}
          className="font-cormorant font-semibold text-xs sm:text-[12px] uppercase text-[#B68B49] mb-1"
        >
          With Sacred Blessings &amp; Gratitude
        </motion.p>

        {/* Couple Names on One Clean Line with Proper Classical Ampersand & No Awkward Wrap */}
        <motion.h3
          initial={{ opacity: 0, scale: 0.9, filter: 'blur(4px)', y: 18 }}
          whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)', y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 1.0, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-montecarlo text-[#640D17] my-3 leading-tight drop-shadow-xs flex items-center justify-center whitespace-nowrap"
          style={{
            fontSize: 'clamp(1.75rem, 6.2vw, 2.75rem)',
          }}
        >
          <span>{WEDDING_DATA.groomShortName}</span>
          <span className="font-cormorant italic text-[#B68B49] mx-2 sm:mx-2.5 text-[0.88em] font-normal select-none">
            &amp;
          </span>
          <span>{WEDDING_DATA.brideShortName}</span>
        </motion.h3>

        {/* Families Attribution with Glide Up */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.85, delay: 0.3, ease: 'easeOut' }}
          className="font-cormorant italic text-sm sm:text-base text-[#6B4E28] max-w-xs mx-auto mt-1"
        >
          From the Yogeshparan &amp; Sandrasures Families
        </motion.p>

        {/* Horizontal Gold Divider with ScaleX Animation */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.85, delay: 0.38, ease: 'easeOut' }}
          className="origin-center"
        >
          <GoldDivider className="w-36 my-6 mx-auto opacity-75" />
        </motion.div>

        {/* Wedding Hashtags */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.85, delay: 0.45, ease: 'easeOut' }}
          className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-[12.5px] font-cormorant font-semibold tracking-wider text-[#B68B49]"
        >
          <span>#SuthaparanWedsKrishobana</span>
          <span>&bull;</span>
          <span>#HolyMatrimony2027</span>
        </motion.div>

        {/* Action Controls with Hover Micro-interactions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.9, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 flex items-center justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#A97A47] hover:bg-[#946938] text-[#FAF6EE] border border-[#B68B49]/50 shadow-[0_6px_20px_rgba(169,122,71,0.25)] hover:shadow-[0_8px_25px_rgba(169,122,71,0.38)] font-montserrat text-[11px] sm:text-xs tracking-[0.16em] uppercase transition-colors cursor-pointer group"
          >
            <ArrowUp className="w-3.5 h-3.5 text-[#FFFDF9] group-hover:-translate-y-0.5 transition-transform" />
            <span>Back to Top</span>
          </motion.button>
        </motion.div>

        {/* Footer Credit with Heartbeat Pulsing Icon & Unified Couple Names */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.65 }}
          className="font-cormorant text-xs sm:text-[12.5px] text-[#8C6D4A] tracking-wider uppercase mt-8 flex items-center justify-center flex-wrap gap-1.5 font-medium"
        >
          <span>Crafted with</span>
          <motion.span
            animate={{ scale: [1, 1.28, 1, 1.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex items-center"
          >
            <Heart className="w-3.5 h-3.5 text-[#640D17] fill-[#640D17]" />
          </motion.span>
          <span className="whitespace-nowrap">for Suthaparan &amp; Krishobana</span>
        </motion.p>
      </div>
    </footer>
  );
};

export default WeddingFooter;
