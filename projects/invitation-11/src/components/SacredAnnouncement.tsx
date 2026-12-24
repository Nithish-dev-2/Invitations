import React from 'react';
import { motion } from 'framer-motion';

export const SacredAnnouncement: React.FC = () => {
  return (
    <section
      id="sacred-invitation"
      className="relative py-20 sm:py-28 px-4 overflow-hidden select-none flex flex-col items-center justify-center bg-[#FAF7F2]"
      style={{
        backgroundImage: "url('/invitation-11/assets/date-reveal/ivory-paper.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Smooth continuous color transition: Top meets Date Reveal at #FAF7F2; Bottom meets Venue at #FFFBF5 */}
      <div
        className="absolute inset-x-0 top-0 h-24 sm:h-32 pointer-events-none z-10"
        style={{
          background:
            'linear-gradient(to bottom, #FAF7F2 0%, rgba(250, 247, 242, 0.7) 45%, transparent 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-28 sm:h-36 pointer-events-none z-10"
        style={{
          background:
            'linear-gradient(to bottom, transparent 0%, rgba(255, 251, 245, 0.65) 50%, #FFFBF5 100%)',
        }}
      />

      {/* Decorative Jasmine Flower Sprig in Bottom-Left Corner with Organic Bloom Reveal */}
      <motion.img
        initial={{ opacity: 0, x: -35, y: 35, rotate: -16, scale: 0.85 }}
        whileInView={{ opacity: 0.95, x: 0, y: 0, rotate: 0, scale: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
        src="/invitation-11/assets/announcement/parents-flower-corner.png"
        alt=""
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-[24%] max-w-[150px] pointer-events-none select-none z-10 opacity-95"
      />

      {/* Main Centered Content Column */}
      <div className="relative z-20 w-full max-w-[390px] sm:max-w-[440px] mx-auto flex flex-col items-center text-center px-4">
        
        {/* 1. Header Eyebrow: TOGETHER WITH OUR FAMILIES (Tracking expand from center) */}
        <motion.p
          initial={{ opacity: 0, y: -14, letterSpacing: '0.16em' }}
          whileInView={{ opacity: 1, y: 0, letterSpacing: '0.28em' }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="font-cormorant font-semibold uppercase text-[11.5px] sm:text-[13px] text-[#B68B49] mb-1.5 sm:mb-2 drop-shadow-2xs"
        >
          TOGETHER WITH OUR FAMILIES
        </motion.p>

        {/* 2. Invitation Sentences (Gentle slide up) */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="font-cormorant text-[16px] sm:text-[18px] text-[#3A2718] leading-relaxed mb-6 sm:mb-7 font-normal"
        >
          We joyfully invite you to our
          <br />
          Nuptial Mass
        </motion.p>

        {/* 3. GROOM SECTION (Sliding gracefully from the left with subtle blur dissolve) */}
        <motion.div
          initial={{ opacity: 0, x: -40, filter: 'blur(5px)' }}
          whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 1.05, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center w-full"
        >
          {/* Groom First Name: Suthaparan in Burgundy Calligraphy */}
          <h2
            className="font-heather text-[#7B1123] leading-[1.05] tracking-normal my-0.5 drop-shadow-xs"
            style={{
              fontSize: 'clamp(2.65rem, 8.5vw, 3.85rem)',
            }}
          >
            Suthaparan
          </h2>

          {/* Groom Full Name: ANTHONYTHAS YOGESHPARAN */}
          <p className="font-cormorant font-semibold uppercase tracking-[0.24em] text-[11px] sm:text-[12px] text-[#3A2718] mt-1 mb-1.5">
            ANTHONYTHAS YOGESHPARAN
          </p>

          {/* Relation: Son of */}
          <p className="font-cormorant italic text-[14.5px] sm:text-[15.5px] text-[#6E5339] leading-snug">
            Son of
          </p>

          {/* Parents Name */}
          <p className="font-cormorant font-medium text-[15px] sm:text-[16.5px] text-[#3A2718] leading-snug mt-0.5">
            Mr. &amp; Mrs. Anthonythas Yogeshparan
          </p>
        </motion.div>

        {/* 4. CONJUNCTION: Calligraphic Gold Ampersand with Spring Pop & 3D Tilt */}
        <motion.div
          initial={{ opacity: 0, scale: 0.35, rotate: -40 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{
            type: 'spring',
            stiffness: 240,
            damping: 14,
            delay: 0.4,
          }}
          className="my-2.5 sm:my-3.5 select-none"
        >
          <span
            className="text-[#C69F54] block leading-none drop-shadow-2xs"
            style={{
              fontFamily: "'MonteCarlo', 'The Heart of Everything', cursive",
              fontSize: 'clamp(2.0rem, 5.8vw, 2.75rem)',
            }}
          >
            &amp;
          </span>
        </motion.div>

        {/* 5. BRIDE SECTION (Sliding gracefully from the right with subtle blur dissolve) */}
        <motion.div
          initial={{ opacity: 0, x: 40, filter: 'blur(5px)' }}
          whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 1.05, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center w-full"
        >
          {/* Bride First Name: Krishobana in Burgundy Calligraphy */}
          <h2
            className="font-heather text-[#7B1123] leading-[1.05] tracking-normal my-0.5 drop-shadow-xs"
            style={{
              fontSize: 'clamp(2.65rem, 8.5vw, 3.85rem)',
            }}
          >
            Krishobana
          </h2>

          {/* Bride Full Name: ALOYSIUS SANDRASURES */}
          <p className="font-cormorant font-semibold uppercase tracking-[0.24em] text-[11px] sm:text-[12px] text-[#3A2718] mt-1 mb-1.5">
            ALOYSIUS SANDRASURES
          </p>

          {/* Relation: Daughter of */}
          <p className="font-cormorant italic text-[14.5px] sm:text-[15.5px] text-[#6E5339] leading-snug">
            Daughter of
          </p>

          {/* Parents Name */}
          <p className="font-cormorant font-medium text-[15px] sm:text-[16.5px] text-[#3A2718] leading-snug mt-0.5">
            Mr. &amp; Mrs. Aloysius Sandrasures
          </p>
        </motion.div>

        {/* 6. Subtle Gold Hairline Divider with ScaleX Animation */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.85, delay: 0.62, ease: 'easeOut' }}
          className="w-24 sm:w-28 h-[1px] bg-gradient-to-r from-transparent via-[#C69F54]/75 to-transparent my-6 sm:my-7 origin-center"
        />

        {/* 7. DATE & TIME (Stately Scale & Drop) */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.95, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center w-full space-y-0.5"
        >
          <p className="font-cormorant font-semibold text-[20px] sm:text-[23px] text-[#7B1123] leading-snug tracking-wide">
            Monday, 07 June 2027
          </p>
          <p className="font-cormorant font-medium tracking-[0.2em] text-[12.5px] sm:text-[13.5px] text-[#5A402D] uppercase mt-0.5">
            9:30 AM
          </p>
        </motion.div>

        {/* 8. VENUE: IMMACULATE HEART OF MARY PARISH with Tracking Expand */}
        <motion.div
          initial={{ opacity: 0, y: 16, letterSpacing: '0.12em' }}
          whileInView={{ opacity: 1, y: 0, letterSpacing: '0.22em' }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.95, delay: 0.82, ease: 'easeOut' }}
          className="font-cormorant font-semibold uppercase text-[11.5px] sm:text-[13px] text-[#3A2718] leading-relaxed max-w-[280px] mx-auto mt-3"
        >
          <p>IMMACULATE HEART OF MARY</p>
          <p className="mt-0.5">PARISH</p>
        </motion.div>
      </div>
    </section>
  );
};

export default SacredAnnouncement;
