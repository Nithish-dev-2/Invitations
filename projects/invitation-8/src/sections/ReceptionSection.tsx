import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

import { weddingData } from '../data/weddingData';

export const ReceptionSection: React.FC = () => {
  const { event } = weddingData;

  return (
    <div className="absolute inset-x-0 top-[28%] sm:top-[28.5%] flex flex-col items-center text-center px-5 sm:px-8 z-20 pointer-events-none select-none">
      {/* Venue Title - shifted slightly upward into open sky */}
      <motion.h2
        initial={{ opacity: 0, y: 4 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="font-editorial text-[38px] sm:text-[48px] md:text-[54px] text-[#2F141A] font-normal leading-none tracking-normal -translate-y-2.5 sm:-translate-y-3.5 mb-1 sm:mb-1.5 drop-shadow-[0_1px_2px_rgba(255,255,255,0.7)]"
      >
        The Venue
      </motion.h2>

      {/* Subtle Diamond Divider Accent - shifted slightly up */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.12 }}
        className="flex items-center justify-center gap-2.5 -translate-y-1.5 sm:-translate-y-2 my-1.5 sm:my-2"
      >
        <span className="w-8 sm:w-12 h-[1px] bg-gradient-to-r from-transparent to-[#9A673C]/65" />
        <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#9A673C] shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <polygon points="12,2 15,9 22,12 15,15 12,22 9,15 2,12 9,9" />
        </svg>
        <span className="w-8 sm:w-12 h-[1px] bg-gradient-to-l from-transparent to-[#9A673C]/65" />
      </motion.div>

      {/* Venue Name */}
      <motion.h3
        initial={{ opacity: 0, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.75, delay: 0.2 }}
        className="font-editorial text-[21px] sm:text-[25px] md:text-[27px] text-[#2F141A] font-medium tracking-[0.02em] leading-snug drop-shadow-[0_1px_2px_rgba(255,255,255,0.7)]"
      >
        {event.venueName}
      </motion.h3>

      {/* Address with Inline Pin - Single Line */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.75, delay: 0.26 }}
        className="mt-2 sm:mt-2.5 flex items-center justify-center gap-1.5 w-full max-w-full px-2 mx-auto whitespace-nowrap"
      >
        <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#8C3A48] shrink-0 drop-shadow-[0_1px_1px_rgba(255,255,255,0.6)]" aria-hidden="true" />
        <span className="font-sans text-[8.5px] min-[360px]:text-[9.5px] min-[400px]:text-[10.5px] sm:text-[11.5px] md:text-[12px] tracking-[0.09em] sm:tracking-[0.14em] uppercase text-[#3A1820] font-medium leading-none whitespace-nowrap drop-shadow-[0_1px_1px_rgba(255,255,255,0.7)]">
          {event.address}
        </span>
      </motion.div>

      {/* Romantic Description - High visibility with crisp contrast & illumination shadow */}
      <motion.p
        initial={{ opacity: 0, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.32 }}
        className="mt-3 sm:mt-3.5 font-editorial italic text-[15px] sm:text-[17px] md:text-[18px] text-[#230A10] font-normal leading-[1.65] max-w-[290px] sm:max-w-[360px] drop-shadow-[0_1px_3px_rgba(255,255,255,0.95)] drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]"
      >
        {event.venueDescription}
      </motion.p>
    </div>
  );
};

export default ReceptionSection;
