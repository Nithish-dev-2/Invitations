import React from 'react';
import { motion } from 'framer-motion';

export const SacredAnnouncement: React.FC = () => {
  return (
    <section
      id="sacred-invitation"
      className="relative w-full overflow-hidden select-none flex flex-col items-center justify-center bg-[#FBEADC] pt-12 xs:pt-15 sm:pt-20 pb-6 sm:pb-10"
    >
      {/* Smooth Continuous Color Transition: Bottom meets Venue */}
      <div
        className="absolute inset-x-0 bottom-0 h-14 sm:h-20 pointer-events-none z-10"
        style={{
          background:
            'linear-gradient(to bottom, transparent 0%, rgba(251, 234, 220, 0.65) 50%, #FBEADC 100%)',
        }}
      />

      {/* Main Ornate Wedding Scroll Container matching 941:1672 Aspect Ratio */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 w-full max-w-[450px] xs:max-w-[480px] sm:max-w-[520px] mx-auto select-none px-1.5 xs:px-2.5 sm:px-3"
      >
        <div className="relative w-full aspect-[941/1672] drop-shadow-[0_20px_50px_rgba(78,51,23,0.18)]">
          {/* Background Ornate Wedding Scroll Frame with Gold Finials, Top Floral Crest & Bottom Wax Seal */}
          <img
            src="/invitation-10/assets/announcement/ornate_wedding_scroll_with_floral_rings_crest.png"
            alt="Ornate Wedding Scroll Invitation Frame"
            className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none"
            draggable={false}
          />

          {/* INNER SCROLL CONTENT AREA - elevated headroom above Groom */}
          <div className="absolute inset-x-0 top-[13%] bottom-[17%] px-[5.5%] xs:px-[6.5%] flex flex-col items-center justify-between text-center z-10">
            
            {/* GROUP 1: Invitation Line, Nuptial Mass & Star Rule (Moved up towards crest) */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, ease: 'easeOut' }}
              className="w-full flex flex-col items-center text-center pt-0"
            >
              {/* Invitation Subtitle */}
              <p className="font-cormorant italic text-[16.5px] xs:text-[18.5px] sm:text-[20.5px] text-[#3D271D] leading-snug">
                We joyfully invite you to our
              </p>
              <h3 className="font-cormorant italic text-[30px] xs:text-[35px] sm:text-[40px] font-semibold text-[#640D17] leading-tight mt-0.5 xs:mt-1">
                Nuptial Mass
              </h3>

              {/* Star Flourish Divider: ─── ✦ ─── */}
              <div className="flex items-center justify-center gap-2.5 w-full opacity-90 mt-1 xs:mt-1.5 mb-0.5">
                <span className="w-12 xs:w-16 sm:w-22 h-[1px] bg-gradient-to-r from-transparent via-[#C69F54]/85 to-[#C69F54]" />
                <span className="text-[#C69F54] text-[10px] sm:text-[11px] leading-none select-none">✦</span>
                <span className="w-12 xs:w-16 sm:w-22 h-[1px] bg-gradient-to-l from-transparent via-[#C69F54]/85 to-[#C69F54]" />
              </div>
            </motion.div>

            {/* GROUP 2: GROOM SECTION */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.1, ease: 'easeOut' }}
              className="w-full flex flex-col items-center text-center"
            >
              {/* Groom Calligraphy Name: Suthaparan (generous descender clearance) */}
              <h2 className="font-montecarlo text-[#640D17] text-[48px] xs:text-[56px] sm:text-[64px] leading-[1.05] sm:leading-[1.1] tracking-normal drop-shadow-xs my-0">
                Suthaparan
              </h2>

              {/* Groom Full Name: ANTHONYTHAS YOGESHPARAN - perfectly cleared from 'p' descender */}
              <p className="font-cinzel font-medium uppercase tracking-[0.25em] text-[11px] xs:text-[12.5px] sm:text-[14px] text-[#4A331E] mt-2 xs:mt-2.5 sm:mt-3 mb-1.5">
                ANTHONYTHAS YOGESHPARAN
              </p>

              {/* Parentage Tag: ── [Son of] ── */}
              <div className="inline-flex items-center justify-center gap-2 xs:gap-2.5 mx-auto my-0.5">
                <span className="w-8 xs:w-12 sm:w-16 h-[1px] bg-gradient-to-r from-transparent via-[#C69F54]/75 to-[#C69F54]" />
                <span className="px-4.5 py-0.5 rounded-full border border-[#D5BA8F]/85 bg-gradient-to-b from-[#FFFDF9]/95 via-[#FAF4EA]/90 to-[#F6EDDC]/95 font-cormorant italic font-semibold text-[13px] xs:text-[14.5px] sm:text-[16px] text-[#8C6330] leading-none shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)]">
                  Son of
                </span>
                <span className="w-8 xs:w-12 sm:w-16 h-[1px] bg-gradient-to-l from-transparent via-[#C69F54]/75 to-[#C69F54]" />
              </div>

              {/* Groom Parents */}
              <p className="font-cormorant font-bold text-[17px] xs:text-[19px] sm:text-[21px] text-[#3D271D] leading-snug mt-1">
                Mr. &amp; Mrs. Anthonythas Yogeshparan
              </p>
            </motion.div>

            {/* GROUP 3: AMPERSAND MEDALLION WITH LAURELS */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, delay: 0.18, ease: 'easeOut' }}
              className="flex items-center justify-center w-full my-0.5"
            >
              <img
                src="/invitation-10/assets/announcement/scroll_ampersand_divider.png"
                alt="&"
                className="w-[94%] max-w-[400px] h-auto mx-auto object-contain select-none pointer-events-none drop-shadow-[0_3px_6px_rgba(78,51,23,0.15)]"
                draggable={false}
              />
            </motion.div>

            {/* GROUP 4: BRIDE SECTION */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.25, ease: 'easeOut' }}
              className="w-full flex flex-col items-center text-center"
            >
              {/* Bride Calligraphy Name: Krishobana */}
              <h2 className="font-montecarlo text-[#640D17] text-[48px] xs:text-[56px] sm:text-[64px] leading-[1.05] sm:leading-[1.1] tracking-normal drop-shadow-xs my-0">
                Krishobana
              </h2>

              {/* Bride Full Name: ALOYSIUS SANDRASURES */}
              <p className="font-cinzel font-medium uppercase tracking-[0.25em] text-[11px] xs:text-[12.5px] sm:text-[14px] text-[#4A331E] mt-1.5 xs:mt-2 sm:mt-2.5 mb-1.5">
                ALOYSIUS SANDRASURES
              </p>

              {/* Parentage Tag: ── [Daughter of] ── */}
              <div className="inline-flex items-center justify-center gap-2 xs:gap-2.5 mx-auto my-0.5">
                <span className="w-8 xs:w-12 sm:w-16 h-[1px] bg-gradient-to-r from-transparent via-[#C69F54]/75 to-[#C69F54]" />
                <span className="px-4.5 py-0.5 rounded-full border border-[#D5BA8F]/85 bg-gradient-to-b from-[#FFFDF9]/95 via-[#FAF4EA]/90 to-[#F6EDDC]/95 font-cormorant italic font-semibold text-[13px] xs:text-[14.5px] sm:text-[16px] text-[#8C6330] leading-none shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)]">
                  Daughter of
                </span>
                <span className="w-8 xs:w-12 sm:w-16 h-[1px] bg-gradient-to-l from-transparent via-[#C69F54]/75 to-[#C69F54]" />
              </div>

              {/* Bride Parents */}
              <p className="font-cormorant font-bold text-[17px] xs:text-[19px] sm:text-[21px] text-[#3D271D] leading-snug mt-1">
                Mr. &amp; Mrs. Aloysius Sandrasures
              </p>
            </motion.div>

          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default SacredAnnouncement;
