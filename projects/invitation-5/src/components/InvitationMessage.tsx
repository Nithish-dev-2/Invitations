import React from 'react';
import { motion } from 'framer-motion';
import { FlourishDivider } from './Ornaments';

export const InvitationMessage: React.FC = () => {
  return (
    <section id="message" className="relative w-full py-10 sm:py-14 px-4 sm:px-6 bg-[#050D18] flex flex-col items-center justify-center overflow-hidden">
      {/* Background ambient golden aura */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#C5A059]/6 blur-[120px] pointer-events-none"
      />

      {/* Seamless Editorial Layout with Staggered Hero-style Reveal */}
      <div className="relative z-10 w-full max-w-[460px] mx-auto flex flex-col items-center text-center select-none">
        {/* Eyebrow Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center justify-center"
        >
          <p className="font-cinzel text-[10.5px] sm:text-[11.5px] uppercase tracking-[0.34em] font-medium text-[#CBB998] mb-2">
            WITH LOVE &amp; GRATEFUL HEARTS
          </p>
        </motion.div>

        {/* Heading: To our dearest family and friends */}
        <motion.h3
          initial={{ opacity: 0, y: 14, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="font-playfair text-[26px] sm:text-[32px] text-[#FFF7EC] font-normal leading-tight mb-4 drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]"
        >
          To our dearest family and friends,
        </motion.h3>

        {/* Top Flourish Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.7 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="w-full flex justify-center mb-6"
        >
          <FlourishDivider />
        </motion.div>

        {/* Message Body (Staggered paragraphs) */}
        <div className="space-y-4 font-cormorant text-[17px] sm:text-[18.5px] text-[#EADDCF] leading-relaxed text-center px-2">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            As we begin this beautiful new chapter of our lives, our hearts are filled with gratitude for the love that surrounds us. Every blessing, every prayer, and every cherished memory has brought us to this special moment.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            Our joy feels even more meaningful when shared with the people who have touched our lives and made our journey so beautiful. Having you as part of our story means more to us than words can ever express.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-[#F7E7C4] font-medium italic text-[18px] sm:text-[19.5px]"
          >
            With hearts full of love, we invite you to celebrate this precious beginning with us.
          </motion.p>
        </div>

        {/* Bottom Flourish Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.7 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="w-full flex justify-center mt-7 mb-5"
        >
          <FlourishDivider />
        </motion.div>

        {/* Signatures */}
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className="pt-2 text-center"
        >
          <p className="font-cinzel text-[10px] min-[360px]:text-[11px] uppercase tracking-[0.32em] text-[#CBB998] mb-2 font-medium">
            WITH ALL OUR LOVE &amp; GRATITUDE
          </p>
          <h4 className="font-playfair text-[32px] min-[360px]:text-[36px] sm:text-[44px] font-normal text-[#FFFDF9] tracking-[0.03em] leading-[1.15] my-1.5 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
            Amit <span className="font-playfair italic text-[#E5C378] font-light mx-1.5">&amp;</span> Ishwary
          </h4>
          <p className="font-cinzel text-[9.5px] min-[360px]:text-[10.5px] uppercase tracking-[0.24em] text-[#E5C378] mt-2 font-medium">
            Gupta &amp; Balarama Families
          </p>
        </motion.div>
      </div>
    </section>
  );
};
