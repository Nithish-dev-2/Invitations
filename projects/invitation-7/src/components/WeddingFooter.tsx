import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export interface WeddingFooterProps {
  brideName?: string;
  groomName?: string;
  dateLabel?: string;
  className?: string;
}

export const WeddingFooter: React.FC<WeddingFooterProps> = ({
  brideName = 'Grace',
  groomName = 'Daniel',
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <footer
      id="wedding-footer"
      className={`relative w-full bg-[#d8edfd] flex items-center justify-center overflow-hidden py-0 select-none -mt-6 sm:-mt-8 ${className}`}
      aria-label="Wedding Finale — With Love"
    >
      {/* Background pale-blue wash fill ensuring seamless continuity with RSVP */}
      <div className="absolute inset-0 bg-[#d8edfd] pointer-events-none" />

      {/* ============================================================ */}
      {/* SHARED POSITIONING ARTWORK CONTAINER (Slightly increased height for bottom text) */}
      {/* ============================================================ */}
      <div className="relative aspect-[941/1420] w-full max-w-[480px] overflow-hidden select-none shadow-[0_0_80px_rgba(13,34,64,0.06)]">
        {/* Layer 1: Quiet Powder-Blue Watercolor Wash Canvas */}
        <img decoding="async"
          src="/invitation-7/assets/footer/footer-watercolor-bg.webp"
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none z-0"
          loading="lazy"
        />

        {/* Seamless blend with RSVP section above: gentle top gradient fade */}
        <div
          className="absolute inset-x-0 top-0 h-20 sm:h-28 pointer-events-none z-[1]"
          style={{
            background:
              'linear-gradient(to bottom, #d8edfd 0%, rgba(216, 237, 253, 0.8) 45%, rgba(216, 237, 253, 0.3) 75%, transparent 100%)',
          }}
          aria-hidden="true"
        />

        {/* Layer 2: Candlelit Garden Table in Soft Watercolor (Anchored at Bottom) */}
        <img decoding="async"
          src="/invitation-7/assets/footer/footer-garden-table.webp"
          alt="Candlelit garden table set with soft flowers and chairs in watercolor"
          className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none select-none z-[2]"
          loading="lazy"
        />

        {/* Layer 3: Couple Walking Hand-in-Hand (Rear-view watercolor cutout) */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="absolute pointer-events-none select-none z-10"
          style={{
            left: '9%',
            bottom: '15%',
            width: '31%',
            height: 'auto',
          }}
        >
          <img decoding="async"
            src="/invitation-7/assets/footer/footer-couple.webp"
            alt={`${groomName} and ${brideName} walking hand-in-hand along the path`}
            className="w-full h-auto object-contain block drop-shadow-[0_4px_12px_rgba(13,34,64,0.12)]"
            loading="lazy"
          />
        </motion.div>

        {/* Soft bottom artwork fade into shared blue wash */}
        <div
          className="absolute inset-x-0 bottom-0 h-16 sm:h-22 pointer-events-none z-[15]"
          style={{
            background:
              'linear-gradient(to top, #d8edfd 0%, rgba(216, 237, 253, 0.85) 50%, transparent 100%)',
          }}
          aria-hidden="true"
        />

        {/* ============================================================ */}
        {/* Layer 4: Updated Text Contents (Moved little up)             */}
        {/* ============================================================ */}
        <div className="relative z-20 w-full h-full flex flex-col items-center text-center pt-[5%] sm:pt-[5.5%] px-[8%] pointer-events-auto">
          {/* Eyebrow: WITH LOVE */}
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-['Montserrat',sans-serif] text-[10.5px] sm:text-[11.5px] font-semibold tracking-[0.28em] text-[#204068] uppercase mb-1 sm:mb-1.5"
          >
            WITH LOVE
          </motion.p>

          {/* Headline: Daniel & Grace using Gabrielle font (same font used in hero) */}
          <motion.h2
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="text-[#071830] text-[40px] sm:text-[48px] leading-tight flex items-center justify-center flex-nowrap drop-shadow-[0_2px_8px_rgba(7,24,48,0.10)]"
            style={{ fontFamily: "'Gabrielle', cursive, Georgia, serif" }}
          >
            <span>{groomName}</span>
            <span
              className="text-[#c59e4e] font-normal text-[26px] sm:text-[32px] mx-2 font-['Cormorant_Garamond',serif] italic drop-shadow-none"
            >
              &amp;
            </span>
            <span>{brideName}</span>
          </motion.h2>

          {/* Elegant Gold Divider Bar */}
          <motion.div
            initial={shouldReduceMotion ? false : { scaleX: 0, opacity: 0 }}
            whileInView={shouldReduceMotion ? {} : { scaleX: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="w-14 sm:w-18 h-[1.2px] bg-[#c59e4e] my-2.5 sm:my-3"
          />

          {/* Message Paragraph: Single cohesive paragraph with slightly increased width */}
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="font-['Cormorant_Garamond',serif] font-medium text-[16.5px] sm:text-[18.5px] leading-[1.4] text-[#0f2c52] max-w-[280px] sm:max-w-[320px]"
          >
            Together with our families and friends, we look forward to celebrating with you.
          </motion.p>

          {/* Tagline: ALL ARE WELCOME */}
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="font-['Montserrat',sans-serif] text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] uppercase text-[#204068] mt-3 sm:mt-4"
          >
            ALL ARE WELCOME
          </motion.p>
        </div>

        {/* ============================================================ */}
        {/* Layer 5: Small One-Line Text at the Very Bottom of Footer    */}
        {/* ============================================================ */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-x-0 bottom-2.5 sm:bottom-3 z-20 text-center px-4 pointer-events-auto"
        >
          <p className="font-['Montserrat',sans-serif] text-[9.5px] sm:text-[10.5px] tracking-[0.26em] text-[#204068]/85 uppercase font-medium flex items-center justify-center flex-wrap gap-x-1.5">
            <span>{groomName} &amp; {brideName}</span>
            <span className="text-[#c59e4e] font-normal">•</span>
            <span>Forever &amp; Always</span>
            <span className="text-[#c59e4e] font-normal">•</span>
            <span>2027</span>
          </p>
          <a
            href="https://api.whatsapp.com/send/?phone=917904718855&text=Hi%21+I%27d+like+to+create+my+own+premium+digital+invitation&type=phone_number&app_absent=0"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-1.5 font-['Montserrat',sans-serif] text-[9px] sm:text-[10px] tracking-[0.16em] text-[#204068]/75 hover:text-[#204068] hover:underline underline-offset-2 transition-colors"
          >
            Crafted with love by Digitaliz Labs
          </a>
        </motion.div>
      </div>
    </footer>
  );
};

export default WeddingFooter;
