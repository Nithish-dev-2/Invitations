import React from 'react';
import { motion } from 'framer-motion';

export const FooterSection: React.FC = () => {
  return (
    <footer
      id="footer-section"
      className="w-full relative select-none pt-2 pb-14 px-4"
    >
      <div className="relative w-full max-w-[420px] mx-auto text-center flex flex-col items-center">
        {/* 1. Monogram Crest & Floral Gold Divider */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-full flex justify-center mb-7"
        >
          <img
            src="/invitation-1/assets/elegant_vd_divider.png"
            alt="V & D Monogram Crest Divider"
            className="w-full max-w-[390px] h-auto object-contain pointer-events-none drop-shadow-[0_2px_10px_rgba(180,140,70,0.12)]"
            loading="eager"
          />
        </motion.div>

        {/* 2. Groom's Name */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="font-cormorant font-bold uppercase text-[#1D2B24] tracking-[0.09em] text-[20px] sm:text-[22px] leading-tight"
        >
          VENU MURARI JOGARAJAH
        </motion.h2>

        {/* 3. Golden Ampersand with comfortable breathing room */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.75, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="py-1.5 flex items-center justify-center"
        >
          <span className="font-playfair italic font-normal text-[#967843] text-3xl sm:text-4xl leading-none">
            &amp;
          </span>
        </motion.div>

        {/* 4. Bride's Name */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="font-cormorant font-bold uppercase text-[#1D2B24] tracking-[0.09em] text-[20px] sm:text-[22px] leading-tight"
        >
          DHIVYA RAJ SELVA RAJ
        </motion.h2>

        {/* 5. Date */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.75, delay: 0.54, ease: [0.16, 1, 0.3, 1] }}
          className="font-cormorant font-semibold text-[#7B5C2C] tracking-[0.28em] text-[16px] sm:text-[18px] mt-6"
        >
          17 &nbsp;&middot;&nbsp; 03 &nbsp;&middot;&nbsp; 2027
        </motion.p>

        {/* 6. Venue */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.75, delay: 0.66, ease: [0.16, 1, 0.3, 1] }}
          className="font-cormorant font-medium text-[#38483D] tracking-[0.04em] text-[14.5px] sm:text-[16px] mt-2 mb-2"
        >
          Kalamandapam &nbsp;&middot;&nbsp; Brickfields, Kuala Lumpur
        </motion.p>
      </div>
    </footer>
  );
};
