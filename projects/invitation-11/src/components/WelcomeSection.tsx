import React, { useState } from 'react';
import { motion, type Variants } from 'framer-motion';

export const WelcomeSection: React.FC = () => {
  const [bgLoaded, setBgLoaded] = useState(false);

  // Refined entrance variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.14,
        delayChildren: 0.05,
      },
    },
  };

  const welcomeVariants: Variants = {
    hidden: { opacity: 0, y: 14, filter: 'blur(4px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const ornamentVariants: Variants = {
    hidden: { opacity: 0, scale: 0.5 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.7, ease: 'easeOut' },
    },
  };

  const proclamationContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.16,
        delayChildren: 0.1,
      },
    },
  };

  const lineRevealVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 16,
      filter: 'blur(4px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.75,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section
      id="welcome-section"
      className="welcome-section relative w-full min-h-[100svh] overflow-hidden select-none -mt-[32px] sm:-mt-[44px] z-[2] m-0 p-0 max-w-none"
      style={{
        background: 'transparent',
      }}
    >
      {/* ── Background: Seamless micro-faded top boundary with 100% artwork visibility ── */}
      <div
        className="welcome-image-layer absolute inset-0 w-full h-full pointer-events-none"
        style={{
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0px, rgba(0,0,0,0.2) 8px, rgba(0,0,0,0.65) 18px, black 28px)',
          maskImage:
            'linear-gradient(to bottom, transparent 0px, rgba(0,0,0,0.2) 8px, rgba(0,0,0,0.65) 18px, black 28px)',
        }}
      >
        <picture>
          <source srcSet="/invitation-11/assets/welcome/diya-lit-woman-in-a-sari.webp" type="image/webp" />
          <img
            src="/invitation-11/assets/welcome/diya-lit-woman-in-a-sari.webp"
            alt="Ceremonial Welcome"
            onLoad={() => setBgLoaded(true)}
            className={`welcome-bg w-full h-full block object-cover object-center transition-opacity duration-1000 ${
              bgLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            draggable={false}
          />
        </picture>
      </div>

      {/* ── Compact Minimal Content: Positioned in the upper arch with generous clearance above woman's head ── */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="welcome-content absolute z-[5] top-[9%] sm:top-[10%] left-1/2 -translate-x-1/2 w-[min(92%,420px)] flex flex-col items-center text-center pointer-events-none px-3"
      >
        {/* Subtle localized vignette behind content for clean readability */}
        <div
          className="absolute -inset-x-8 -inset-y-6 pointer-events-none rounded-[50px] -z-10"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(53,20,9,0.45) 0%, rgba(53,20,9,0.20) 55%, transparent 80%)',
            filter: 'blur(14px)',
          }}
        />

        {/* Heading: "WELCOME" in Imperial Royal Serif (Cinzel) with Rich Gold Gradient */}
        <motion.h2
          variants={welcomeVariants}
          className="font-cinzel text-center select-none font-medium uppercase tracking-[0.2em] leading-tight mb-2 sm:mb-2.5"
          style={{
            fontFamily: "'Cinzel', 'Playfair Display', Georgia, serif",
            fontSize: 'clamp(28px, 7.5vw, 40px)',
            letterSpacing: '0.22em',
            background:
              'linear-gradient(180deg, #FFFBE8 0%, #F5DE9B 35%, #E2BA55 70%, #C28722 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter:
              'drop-shadow(0 2px 8px rgba(0,0,0,0.9)) drop-shadow(0 0 16px rgba(226,191,122,0.3))',
          }}
        >
          WELCOME
        </motion.h2>

        {/* 3. Delicate Ornate Gold Flanking Rule with Center Star */}
        <motion.div
          variants={ornamentVariants}
          className="flex items-center justify-center gap-2.5 w-full max-w-[200px] mb-3 select-none"
        >
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#C9A64D]/80 to-transparent" />
          <span className="text-[#E8CB75] text-[10px] leading-none drop-shadow-[0_0_6px_rgba(232,203,117,0.8)]">
            ✦
          </span>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#C9A64D]/80 to-transparent" />
        </motion.div>

        {/* 4. Historic Ramayana Epic Nuptial Proclamation — Line by Line Content Reveal Animation */}
        <motion.div
          variants={proclamationContainerVariants}
          className="font-normal text-center select-none max-w-[390px] w-full mt-1"
        >
          {/* Paragraph 1: Lines 1 to 3 */}
          <div className="space-y-0.5 sm:space-y-1 mb-2.5 sm:mb-3">
            <div className="overflow-hidden">
              <motion.p
                variants={lineRevealVariants}
                className="italic leading-[1.52] text-[#FFF4D6]"
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 'clamp(14.5px, 3.8vw, 17.5px)',
                  textShadow: '0 2px 8px rgba(0,0,0,0.95), 0 0 14px rgba(0,0,0,0.7)',
                }}
              >
                With the divine blessings of our ancestors and
              </motion.p>
            </div>
            <div className="overflow-hidden">
              <motion.p
                variants={lineRevealVariants}
                className="italic leading-[1.52] text-[#FFF4D6]"
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 'clamp(14.5px, 3.8vw, 17.5px)',
                  textShadow: '0 2px 8px rgba(0,0,0,0.95), 0 0 14px rgba(0,0,0,0.7)',
                }}
              >
                revered sages, we welcome you to the historic
              </motion.p>
            </div>
            <div className="overflow-hidden">
              <motion.p
                variants={lineRevealVariants}
                className="italic leading-[1.52] text-[#FFF4D6]"
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 'clamp(14.5px, 3.8vw, 17.5px)',
                  textShadow: '0 2px 8px rgba(0,0,0,0.95), 0 0 14px rgba(0,0,0,0.7)',
                }}
              >
                court of Mithila to celebrate the sacred union of
              </motion.p>
            </div>
          </div>

          {/* Center Highlight Name Line: "SHRI RAM & DEVI SITA" */}
          <div className="overflow-hidden my-2 sm:my-2.5">
            <motion.p
              variants={lineRevealVariants}
              className="font-semibold uppercase tracking-[0.16em] text-[#F7DE98]"
              style={{
                fontFamily: "'Cinzel', Georgia, serif",
                fontSize: 'clamp(14px, 3.8vw, 17px)',
                textShadow: '0 2px 8px rgba(0,0,0,0.9), 0 0 14px rgba(232,190,90,0.35)',
              }}
            >
              Shri Ram &amp; Devi Sita
            </motion.p>
          </div>

          {/* Paragraph 2: Lines 5 to 7 */}
          <div className="space-y-0.5 sm:space-y-1 mt-2.5 sm:mt-3">
            <div className="overflow-hidden">
              <motion.p
                variants={lineRevealVariants}
                className="italic leading-[1.52] text-[#FFF4D6]"
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 'clamp(14.5px, 3.8vw, 17.5px)',
                  textShadow: '0 2px 8px rgba(0,0,0,0.95), 0 0 14px rgba(0,0,0,0.7)',
                }}
              >
                As two royal dynasties unite in timeless
              </motion.p>
            </div>
            <div className="overflow-hidden">
              <motion.p
                variants={lineRevealVariants}
                className="italic leading-[1.52] text-[#FFF4D6]"
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 'clamp(14.5px, 3.8vw, 17.5px)',
                  textShadow: '0 2px 8px rgba(0,0,0,0.95), 0 0 14px rgba(0,0,0,0.7)',
                }}
              >
                dharma, may your gracious presence bless
              </motion.p>
            </div>
            <div className="overflow-hidden">
              <motion.p
                variants={lineRevealVariants}
                className="italic leading-[1.52] text-[#FFF4D6]"
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 'clamp(14.5px, 3.8vw, 17.5px)',
                  textShadow: '0 2px 8px rgba(0,0,0,0.95), 0 0 14px rgba(0,0,0,0.7)',
                }}
              >
                their eternal bond sealed before the sacred fire.
              </motion.p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* ── Delicate Ambient Candleglow Pulse over Diya Plate ── */}
      <motion.div
        animate={{
          opacity: [0.26, 0.44, 0.30, 0.48, 0.28],
          scale: [0.98, 1.03, 0.99, 1.04, 0.98],
        }}
        transition={{
          duration: 4.2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[70.5%] left-1/2 -translate-x-1/2 w-[240px] sm:w-[280px] h-[90px] pointer-events-none rounded-full z-[3]"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255,185,60,0.30) 0%, rgba(225,115,20,0.12) 50%, transparent 80%)',
          filter: 'blur(10px)',
        }}
      />
    </section>
  );
};

export default WelcomeSection;
