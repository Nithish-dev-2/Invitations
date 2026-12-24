import React from 'react';
import { motion } from 'framer-motion';
import { ChevronUp } from 'lucide-react';
import { weddingData } from '../data/weddingData';

export const FooterSection: React.FC = () => {
  const { couple, event } = weddingData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="footer"
      className="relative z-10 w-full overflow-hidden select-none"
      aria-label="Footer Invitation Closing"
    >
      {/* 
          Aspect Ratio 1024 / 1536 (2:3) 
          Matches Blush Floral Watercolor Invitation Background perfectly
      */}
      <div className="relative w-full aspect-[1024/1536] max-h-[1100px] overflow-hidden">
        {/* Layer 1: Background artwork */}
        <img decoding="async"
          src="/invitation-8/assets/blush-floral-watercolor-invitation-background.webp"
          alt="Romantic blush watercolor floral invitation frame"
          className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none select-none"
          draggable={false}
          loading="lazy"
        />

        {/* Layer 2: Closing Contents matching user mockup */}
        <div className="absolute inset-x-0 top-[23.5%] sm:top-[25%] flex flex-col items-center text-center px-2 sm:px-6 translate-x-2 sm:translate-x-3 z-10 pointer-events-none select-none">
          {/* Eyebrow: WE CAN'T WAIT TO */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-sans text-[11px] sm:text-[13px] md:text-[14px] uppercase tracking-[0.28em] font-medium text-[#4A262D]"
          >
            WE CAN'T WAIT TO
          </motion.p>

          {/* Heading: CELEBRATE WITH YOU in a single line */}
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="font-editorial text-[26px] min-[375px]:text-[30px] sm:text-[40px] md:text-[48px] font-normal uppercase text-[#2B1117] tracking-[0.01em] sm:tracking-[0.025em] leading-tight my-1 sm:my-2 whitespace-nowrap"
          >
            CELEBRATE WITH YOU
          </motion.h2>

          {/* Watercolor Blush Rose Leaf Branch */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.18 }}
            className="my-1.5 sm:my-2 flex items-center justify-center pointer-events-none"
          >
            <img decoding="async"
              src="/invitation-8/assets/watercolor-blush-rose-leaf-branch.webp"
              alt="Watercolor Blush Rose Leaf Branch"
              className="w-7 sm:w-9 md:w-10 h-auto object-contain select-none filter contrast-[1.03]"
              draggable={false}
            />
          </motion.div>

          {/* Couple Names: ARJUN & KIARA */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="font-sans text-[15px] sm:text-[20px] md:text-[23px] font-medium tracking-[0.22em] uppercase text-[#3C1E24] mt-2 sm:mt-3 mb-1 sm:mb-1.5"
          >
            {couple.groom} &amp; {couple.bride}
          </motion.p>

          {/* Date: 28 AUG 2025 */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.32 }}
            className="font-sans text-[11.5px] sm:text-[13.5px] md:text-[15px] font-normal tracking-[0.20em] uppercase text-[#543038]"
          >
            {event.shortDate}
          </motion.p>
        </div>

        {/* Layer 3: Discreet Back to Top button at bottom over roses */}
        <div className="absolute inset-x-0 bottom-4 sm:bottom-6 flex flex-col items-center justify-center z-20 pointer-events-auto">
          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.24em] font-sans text-[#FAF5EE]/95 hover:text-[#FFFFFF] bg-[#2E1017]/45 hover:bg-[#2E1017]/70 backdrop-blur-xs px-3.5 py-1.5 rounded-full transition-all cursor-pointer shadow-sm"
            aria-label="Back to top of wedding invitation"
          >
            <ChevronUp className="w-3.5 h-3.5" />
            <span>Back to Top</span>
          </motion.button>
          <a
            href="https://api.whatsapp.com/send/?phone=917904718855&text=Hi%21+I%27d+like+to+create+my+own+premium+digital+invitation&type=phone_number&app_absent=0"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 font-sans text-[9.5px] sm:text-[10.5px] tracking-[0.16em] text-[#FAF5EE]/90 hover:text-white hover:underline underline-offset-2 transition-colors [text-shadow:0_1px_4px_rgba(0,0,0,0.7)]"
          >
            Crafted with love by Digitaliz Labs
          </a>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
