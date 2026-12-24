import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export interface WeddingFooterProps {
  brideName?: string;
  groomName?: string;
  dateLabel?: string;
  className?: string;
}

export const WeddingFooter: React.FC<WeddingFooterProps> = ({
  brideName = 'Jasmine',
  groomName = 'Peter',
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion();

  // Subtle reveal animation variant honoring reduced motion
  const fadeUpVariant: Record<string, any> = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 12 },
    visible: (customDelay: number = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.3 : 0.8,
        delay: shouldReduceMotion ? 0 : customDelay,
        ease: 'easeOut',
      },
    }),
  };

  return (
    <footer
      id="wedding-footer"
      className={`relative w-full bg-[#d8edfd] flex items-center justify-center overflow-hidden py-0 select-none ${className}`}
      aria-label="Wedding Finale — Pull up a chair"
    >
      {/* Background pale-blue wash fill ensuring seamless continuity with RSVP */}
      <div className="absolute inset-0 bg-[#d8edfd] pointer-events-none" />

      {/* ============================================================ */}
      {/* 9:16 (941/1672) SHARED POSITIONING ARTWORK CONTAINER */}
      {/* ============================================================ */}
      <div className="relative aspect-[941/1672] w-full max-w-[480px] overflow-hidden select-none shadow-[0_0_80px_rgba(13,34,64,0.06)]">
        {/* Layer 1: Quiet Powder-Blue Watercolor Wash Canvas */}
        <img
          src="/invitation-6/assets/footer/footer-watercolor-bg.png"
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none z-0"
          loading="eager"
        />

        {/* Seamless blend with RSVP section above: gentle top gradient fade */}
        <div
          className="absolute inset-x-0 top-0 h-16 sm:h-24 pointer-events-none z-[1]"
          style={{
            background:
              'linear-gradient(to bottom, #d8edfd 0%, rgba(216, 237, 253, 0.65) 45%, transparent 100%)',
          }}
          aria-hidden="true"
        />

        {/* Layer 2: Candlelit Garden Table in Soft Watercolor (exact 941x1672 canvas match) */}
        <img
          src="/invitation-6/assets/footer/footer-garden-table.png"
          alt="Candlelit garden table set with soft flowers and chairs in watercolor"
          className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none select-none z-[2]"
          loading="eager"
        />

        {/* Layer 3: Couple Walking Hand-in-Hand (Rear-view watercolor cutout) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          custom={0.25}
          variants={fadeUpVariant}
          className="absolute pointer-events-none select-none z-10"
          style={{
            left: '9%',
            top: '63%',
            width: '31%',
            height: 'auto',
          }}
        >
          <img
            src="/invitation-6/assets/footer/footer-couple.png"
            alt={`${brideName} and ${groomName} walking hand-in-hand along the path`}
            className="w-full h-auto object-contain block drop-shadow-[0_4px_12px_rgba(13,34,64,0.12)]"
            loading="eager"
          />
        </motion.div>

        {/* Soft bottom artwork fade into shared blue wash */}
        <div
          className="absolute inset-x-0 bottom-0 h-14 sm:h-20 pointer-events-none z-[15]"
          style={{
            background:
              'linear-gradient(to top, #d8edfd 0%, rgba(216, 237, 253, 0.75) 40%, transparent 100%)',
          }}
          aria-hidden="true"
        />

        {/* ============================================================ */}
        {/* Layer 4: HTML TEXT AND COMPOSITION (Always sharp, fully visible) */}
        {/* ============================================================ */}
        <div className="relative z-20 w-full h-full flex flex-col justify-between pt-[10.5%] pb-[4.8%] px-[9.5%] pointer-events-auto">
          {/* Top Left Text Block */}
          <div className="flex flex-col items-start text-left max-w-[70%] sm:max-w-[65%]">
            {/* Small Gold Latin Cross */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0.05}
              variants={fadeUpVariant}
              className="mb-2 sm:mb-2.5"
            >
              <svg
                className="w-3.5 sm:w-4 h-5 sm:h-6 text-[#c59a3f] filter drop-shadow-[0_1px_2px_rgba(197,154,63,0.35)] shrink-0"
                viewBox="0 0 16 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M7 1h2v5h5v2H9v15H7V8H2V6h5V1z" />
              </svg>
            </motion.div>

            {/* Tracked Caption: ALL ARE WELCOME */}
            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0.1}
              variants={fadeUpVariant}
              className="font-['Montserrat',sans-serif] text-[10.5px] sm:text-[12px] font-semibold tracking-[0.28em] text-[#0d2240] uppercase mb-4 sm:mb-5"
            >
              ALL ARE WELCOME
            </motion.p>

            {/* Large Navy Serif Headline: Pull up / a chair. */}
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0.15}
              variants={fadeUpVariant}
              className="text-[#0d2240] tracking-[-0.015em] mb-4 sm:mb-5 flex flex-col"
            >
              <span className="font-['Cormorant_Garamond',serif] font-bold text-[42px] sm:text-[50px] leading-[0.98]">
                Pull up
              </span>
              <span className="font-['Cormorant_Garamond',serif] italic font-normal text-[40px] sm:text-[48px] leading-[0.98] mt-0.5">
                a chair.
              </span>
            </motion.h2>

            {/* Supporting Paragraph */}
            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0.2}
              variants={fadeUpVariant}
              className="font-['Cormorant_Garamond',serif] font-medium text-[18px] sm:text-[21.5px] leading-[1.26] text-[#0d2240] mb-5 sm:mb-6"
            >
              There’s room for you
              <br />
              in our celebration.
            </motion.p>

            {/* Signature Block */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0.25}
              variants={fadeUpVariant}
              className="flex flex-col items-start"
            >
              {/* With love, */}
              <span className="font-['Cormorant_Garamond',serif] font-normal text-[16px] sm:text-[18px] text-[#0d2240] leading-none mb-1">
                With love,
              </span>

              {/* Jasmine & Peter in readable handwritten font */}
              <span className="font-['Great_Vibes',cursive] text-[34px] sm:text-[40px] leading-[1.15] text-[#0d2240] my-0.5">
                {brideName} &amp; {groomName}
              </span>

              {/* Family Credit */}
              <p className="font-['Cormorant_Garamond',serif] font-normal text-[14.5px] sm:text-[17px] leading-[1.28] text-[#0d2240] mt-1">
                Together with our
                <br />
                families and friends
              </p>
            </motion.div>
          </div>

          {/* Centered Final Sentence Near the Bottom with Breathing Room */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.3}
            variants={fadeUpVariant}
            className="w-full text-center mt-auto pt-2 pb-0.5"
          >
            <p className="font-['Cormorant_Garamond',serif] font-medium text-[15px] sm:text-[17px] text-[#0d2240] tracking-[0.02em]">
              A day to remember, together.
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default WeddingFooter;
