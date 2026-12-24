import React from 'react';
import { motion } from 'framer-motion';

function WrittenQuote() {
  const words = ['“Your', 'presence', 'will', 'make', 'our', 'special', 'day', 'truly', 'unforgettable.”'];
  return (
    <motion.blockquote
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      aria-label="Your presence will make our special day truly unforgettable."
      className="font-playfair text-[20px] min-[390px]:text-[22px] sm:text-[25px] leading-[1.32] text-[#FFFDF9] my-0 font-medium tracking-tight text-center"
    >
      {words.map((word, index) => (
        <motion.span
          key={word}
          className={index > 6 ? 'text-[#E5C378] italic font-normal font-cormorant text-[23px] min-[390px]:text-[25px] sm:text-[28px]' : undefined}
          variants={{
            hidden: { opacity: 0, y: 12, filter: 'blur(4px)' },
            visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
          }}
          transition={{ duration: 0.9, delay: index * 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          {word}{' '}
        </motion.span>
      ))}
    </motion.blockquote>
  );
}

export const InvitationMessage: React.FC = () => {
  return (
    <section
      id="invitation"
      className="relative w-full min-h-screen min-h-[100svh] flex items-center justify-center bg-[#FAF8F5] overflow-hidden p-0 m-0"
    >
      {/* The floral frame image fills this entire section edge-to-edge */}
      <div className="relative w-full max-w-[540px] sm:max-w-[580px] min-h-screen min-h-[100svh] flex items-center justify-center overflow-hidden">
        <img
          src="/invitation-4/assets/navy_gold_bg.png"
          alt="Navy and Gold Floral Botanical Frame"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.04] sm:scale-[1.06] pointer-events-none select-none z-0"
        />

        {/* Content nestled cleanly inside the deep navy plaque within the gold borders */}
        <div className="relative z-10 w-[60%] min-[390px]:w-[62%] max-w-[280px] sm:max-w-[320px] mx-auto px-1 py-8 sm:py-10 flex flex-col items-center justify-center text-center gap-5 sm:gap-6 select-none">
          {/* 1. Kicker */}
          <p className="font-manrope text-[10px] min-[390px]:text-[11px] sm:text-[12px] uppercase tracking-[0.34em] font-bold text-[#D4AF37] m-0">
            The Invitation
          </p>

          {/* 2. Written Word-by-Word Quote */}
          <WrittenQuote />

          {/* 3. Parents & Families Note */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 1.8 }}
            className="font-cormorant italic text-[14px] min-[390px]:text-[15.5px] sm:text-[17px] text-[#D8E4F2]/95 leading-[1.62] m-0 font-normal w-full"
          >
            With the love, prayers, and blessings of our beloved parents and families, we invite you to join us as we unite in matrimony and celebrate our sacred wedding.
          </motion.p>

          {/* 4. Welcome Sign-off */}
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 2.2 }}
            className="block font-cormorant italic text-[17.5px] min-[390px]:text-[19.5px] sm:text-[22px] text-[#F3DEAC] m-0 leading-snug"
          >
            We welcome you with all our hearts
          </motion.span>
        </div>
      </div>
    </section>
  );
};
