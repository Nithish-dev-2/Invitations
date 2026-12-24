import React, { useState } from 'react';
import { motion, type Variants } from 'framer-motion';

export const BeOurGuestSection: React.FC = () => {
  const [bgLoaded, setBgLoaded] = useState(false);

  // Staggered Entrance Animations
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.14,
        delayChildren: 0.08,
      },
    },
  };

  const childFadeVariants: Variants = {
    hidden: { opacity: 0, y: 14, filter: 'blur(3px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="be-our-guest"
      className="relative w-full min-h-[100svh] overflow-hidden select-none -mt-[1px] z-[6] m-0 p-0 max-w-none flex flex-col justify-between items-start py-10 sm:py-14 px-6 sm:px-12"
      style={{
        backgroundColor: '#2C0104',
      }}
    >
      {/* ── Background: Royal Couple in Palace Glow ── */}
      <div className="absolute inset-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
        <picture>
          <source srcSet="/invitation-11/assets/guest/royal-couple-palace-glow.webp" type="image/webp" />
          <img
            src="/invitation-11/assets/guest/Royal couple in palace glow.png"
            alt="Ram &amp; Sita in Palace Glow"
            onLoad={() => setBgLoaded(true)}
            className={`w-full h-full block object-cover object-center transition-opacity duration-1000 ${
              bgLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            draggable={false}
          />
        </picture>

        {/* Micro top seam fade to avoid subpixel seam with previous section */}
        <div
          className="absolute inset-x-0 top-0 h-6 sm:h-8 pointer-events-none"
          style={{
            background:
              'linear-gradient(to bottom, #2C0405 0%, transparent 100%)',
          }}
        />
      </div>

      {/* ── 1. TOP-LEFT HEADER: "BE OUR GUEST", "Be part of our forever.", "Ram & Sita" ── */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="w-full max-w-[340px] sm:max-w-[400px] flex flex-col items-start text-left z-10 pt-2 sm:pt-4"
      >
        {/* "BE OUR GUEST" Tracked Roman Eyebrow */}
        <motion.p
          variants={childFadeVariants}
          className="font-cinzel uppercase select-none mb-2 sm:mb-2.5"
          style={{
            fontFamily: "'Cinzel', Georgia, serif",
            fontWeight: 600,
            fontSize: 'clamp(12px, 3.1vw, 14px)',
            letterSpacing: '0.28em',
            color: '#E5BE6C',
            textShadow: '0 2px 6px rgba(0,0,0,0.98), 0 0 12px rgba(0,0,0,0.9)',
          }}
        >
          BE OUR GUEST
        </motion.p>

        {/* "Be part of / our forever." Main Title in poetic Cormorant Garamond */}
        <motion.h2
          variants={childFadeVariants}
          className="select-none leading-[1.12] mb-2 sm:mb-2.5"
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontWeight: 400,
            fontSize: 'clamp(32px, 8.2vw, 46px)',
            color: '#FFF7E6',
            letterSpacing: '0.015em',
            textShadow: '0 2px 10px rgba(0,0,0,0.98), 0 0 18px rgba(0,0,0,0.9)',
          }}
        >
          <span className="block font-normal">Be part of</span>
          <span className="block italic font-normal">our forever.</span>
        </motion.h2>

        {/* "Ram & Sita" Couple Names in Bellagia matching HeroSection */}
        <motion.div
          variants={childFadeVariants}
          className="flex items-center gap-2.5 sm:gap-3 select-none whitespace-nowrap mt-1"
        >
          {/* Ram */}
          <span
            className="inline-block font-normal select-none tracking-wide"
            style={{
              fontFamily: "'Bellagia', 'Playfair Display', Georgia, serif",
              fontSize: 'clamp(32px, 8vw, 46px)',
              lineHeight: 1.15,
              background:
                'linear-gradient(180deg, #FFFBE8 0%, #F5DE9B 25%, #E2BA55 50%, #FFF2BB 75%, #C28722 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter:
                'drop-shadow(0 2px 5px rgba(0,0,0,0.85)) drop-shadow(0 0 16px rgba(232,190,90,0.35))',
            }}
          >
            Ram
          </span>

          {/* Ampersand */}
          <span
            className="inline-block font-normal select-none px-0.5"
            style={{
              fontFamily: "'Bellagia', 'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(24px, 6vw, 34px)',
              lineHeight: 1.15,
              background:
                'linear-gradient(180deg, #FFFBE8 0%, #F5DE9B 25%, #E2BA55 50%, #FFF2BB 75%, #C28722 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter:
                'drop-shadow(0 2px 5px rgba(0,0,0,0.85)) drop-shadow(0 0 14px rgba(232,190,90,0.3))',
            }}
          >
            &amp;
          </span>

          {/* Sita */}
          <span
            className="inline-block font-normal select-none tracking-wide"
            style={{
              fontFamily: "'Bellagia', 'Playfair Display', Georgia, serif",
              fontSize: 'clamp(32px, 8vw, 46px)',
              lineHeight: 1.15,
              background:
                'linear-gradient(180deg, #FFFBE8 0%, #F5DE9B 25%, #E2BA55 50%, #FFF2BB 75%, #C28722 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter:
                'drop-shadow(0 2px 5px rgba(0,0,0,0.85)) drop-shadow(0 0 16px rgba(232,190,90,0.35))',
            }}
          >
            Sita
          </span>
        </motion.div>
      </motion.div>

      {/* ── 2. BOTTOM BLOCK: Bottom-Left Message ── */}
      <div className="w-full flex flex-col z-10 pb-1 sm:pb-2">
        {/* Bottom-Left: "Come with your family.", "ALL ARE WELCOME" */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="w-full max-w-[340px] sm:max-w-[380px] flex flex-col items-start text-left mb-2 sm:mb-3"
        >
          {/* Invitation lines: "Come with your family. / Celebrate with us." */}
          <motion.p
            variants={childFadeVariants}
            className="font-cormorant select-none leading-[1.32] text-[#FFF6E5] mb-2 sm:mb-2.5"
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontWeight: 400,
              fontSize: 'clamp(16px, 4.2vw, 19.5px)',
              letterSpacing: '0.01em',
              textShadow: '0 2px 8px rgba(0,0,0,0.98), 0 0 14px rgba(0,0,0,0.9)',
            }}
          >
            Come with your family.
            <br />
            Celebrate with us.
          </motion.p>

          {/* "ALL ARE WELCOME" Tracked Roman Sub-heading */}
          <motion.p
            variants={childFadeVariants}
            className="font-cinzel uppercase select-none"
            style={{
              fontFamily: "'Cinzel', Georgia, serif",
              fontWeight: 600,
              fontSize: 'clamp(10.5px, 2.7vw, 12.5px)',
              letterSpacing: '0.26em',
              color: '#E5BE6C',
              textShadow: '0 2px 6px rgba(0,0,0,0.98), 0 0 10px rgba(0,0,0,0.9)',
            }}
          >
            ALL ARE WELCOME
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default BeOurGuestSection;

