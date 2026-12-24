import React from 'react';
import { motion } from 'framer-motion';
import withLoveFrame from '../assets/with_love_frame.png';

export const WithLoveSection: React.FC = () => {
  return (
    <section id="with-love-section" className="relative w-full overflow-hidden select-none flex flex-col items-center bg-[#FAF7F2]">
      <div className="relative w-full max-w-[420px] mx-auto">

        {/* ── The full arch botanical frame image with built-in ornaments ── */}
        <img
          src={withLoveFrame}
          alt=""
          aria-hidden="true"
          className="w-full h-auto block pointer-events-none"
          loading="eager"
        />

        {/* ── Content overlay — placed directly over the image's designated text zones ── */}
        <div className="absolute inset-0 select-none pointer-events-none">
          {/* Zone 1: Heading (centered in the upper arch above the middle heart divider) */}
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-[23%] left-[14%] right-[14%] h-[22%] flex flex-col items-center justify-center text-center"
          >
            <h3 className="font-alex text-[clamp(28px,8.5vw,38px)] text-[#1E2816] leading-[1.25] text-center max-w-[270px]">
              We hope to see<br />you there
            </h3>
          </motion.div>

          {/* Zone 2: Quote (centered between the middle heart swirl and bottom line divider) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-[51.5%] left-[14%] right-[14%] h-[16.5%] flex items-center justify-center text-center"
          >
            <p className="font-cormorant text-[14px] sm:text-[15.5px] text-[#4A3E30] italic leading-relaxed text-center px-1 max-w-[280px]">
              “Your presence, prayers, and loving blessings will make our marriage auspicious and memorable.”
            </p>
          </motion.div>

          {/* Zone 3: Bottom attribution (centered below bottom line divider inside arch base) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.75, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-[71%] left-[12%] right-[12%] h-[7.5%] flex flex-col items-center justify-center text-center"
          >
            <p className="font-cinzel text-[11px] sm:text-[12px] tracking-[0.14em] text-[#6B4E1A] uppercase font-bold leading-tight">
              Venu, Dhivya
            </p>
            <p className="font-cormorant text-[12.5px] sm:text-[14px] text-[#7B6349] tracking-wider mt-0.5 italic font-medium leading-tight">
              and both our families
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
};
