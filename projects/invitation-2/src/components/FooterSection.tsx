import React from 'react';
import { motion } from 'framer-motion';

export const FooterSection: React.FC = () => {
  return (
    <footer className="relative w-full min-h-[330px] sm:min-h-[360px] px-6 pt-10 sm:pt-12 pb-22 sm:pb-24 select-none overflow-hidden bg-[#030D1B] border-t border-[#DFBE82]/25 text-center flex flex-col items-center justify-start">
      {/* 1. Background Artwork: Dark Navy Floral Invitation Background */}
      <img
        src="/invitation-2/assets/dark_navy_floral_footer_bg.webp"
        alt="Dark Navy Floral Footer Background"
        className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none select-none z-0"
      />

      {/* Seamless top fade from preceding section */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-16 sm:h-20 bg-gradient-to-b from-[#030D1B] via-[#030D1B]/60 to-transparent pointer-events-none z-[5]"
      />

      {/* 2. Central Content */}
      <div className="relative z-10 max-w-[360px] mx-auto">
        {/* Script Note - Prominent and elegant */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-alex text-[34px] sm:text-[38px] text-[#F7EEDB] leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
        >
          Hope to see you there!
        </motion.p>

        {/* Gold Star Divider */}
        <div className="flex items-center justify-center space-x-2.5 my-2.5 sm:my-3">
          <div className="w-12 sm:w-16 h-[1px] bg-gradient-to-r from-transparent to-[#DFBE82]" />
          <span className="text-[#DFBE82] text-[11px] leading-none drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]">✦</span>
          <div className="w-12 sm:w-16 h-[1px] bg-gradient-to-l from-transparent to-[#DFBE82]" />
        </div>

        {/* Couple Names - Larger and more prominent */}
        <motion.h3
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-cormorant text-[25px] sm:text-[28px] font-bold tracking-[0.2em] text-[#DFBE82] uppercase leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
        >
          Venu &amp; Dhivya
        </motion.h3>

        {/* Date - Clean, bold & elegant */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-2.5 flex items-center justify-center space-x-2 text-[12px] sm:text-[13px] text-[#E2D5C3] font-montserrat tracking-[0.24em] uppercase font-semibold drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]"
        >
          <span>20</span>
          <span className="text-[#DFBE82] text-base leading-none">•</span>
          <span>03</span>
          <span className="text-[#DFBE82] text-base leading-none">•</span>
          <span>2027</span>
        </motion.div>

        {/* Venue Location */}
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-1.5 text-[14px] sm:text-[15.5px] text-[#D4C3A3] font-cormorant italic font-medium drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]"
        >
          The Estate on Federal Hill • Kuala Lumpur
        </motion.p>
      </div>
    </footer>
  );
};

export default FooterSection;
