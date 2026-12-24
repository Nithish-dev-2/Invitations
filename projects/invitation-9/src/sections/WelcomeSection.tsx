import React from 'react';
import { motion } from 'framer-motion';

export const WelcomeSection: React.FC = () => {
  const luxuryEase = [0.16, 1, 0.3, 1] as const;

  const headerVariants = {
    hidden: { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.95, ease: luxuryEase },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.05, delay: 0.15, ease: luxuryEase },
    },
  };

  const subtitleVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.95, delay: 0.3, ease: luxuryEase },
    },
  };

  const dateVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.9, delay: 0.45, ease: luxuryEase },
    },
  };

  const logoVariants = {
    hidden: { opacity: 0, scale: 0.92, y: 15 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 1.1, delay: 0.35, ease: luxuryEase },
    },
  };

  return (
    <section
      id="welcome"
      className="relative w-full bg-[#FAF6EE] text-[#0A261C] overflow-hidden select-none"
    >
      {/* Subtle slim top edge fade for seamless visual transition from Chief Guest section */}
      <div className="absolute top-0 inset-x-0 h-5 xs:h-6 bg-gradient-to-b from-[#FAF6EE] via-[#FAF6EE]/75 to-transparent pointer-events-none z-30" />

      {/* Centered Luxury Canvas matching 941x1672 Portrait Master Ratio */}
      <div className="relative w-full max-w-[480px] sm:max-w-[500px] mx-auto aspect-[941/1672] overflow-hidden flex flex-col justify-between">
        {/* ================= LAYER 1: WARM IVORY PAPER WITH PALM SHADOWS & GOLD CURVES ================= */}
        <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
          <img decoding="async"
            src="/invitation-9/assets/welcome/welcome-bg-palm-curves.webp"
            alt="Warm ivory background with palm shadows and gold curves"
            className="w-full h-full object-cover object-center select-none pointer-events-none"
            loading="lazy"
          />
        </div>

        {/* ================= LAYER 2: EDITORIAL TYPOGRAPHY (UPPER HALF) ================= */}
        <div className="relative z-20 pt-10 xs:pt-12 sm:pt-14 px-6 text-center flex flex-col items-center pointer-events-none">
          {/* Eyebrow: YOU'RE CORDIALLY INVITED with gold underline bar */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={headerVariants}
            className="flex flex-col items-center mb-4 sm:mb-5"
          >
            <span className="font-montserrat text-[10.5px] xs:text-[11.5px] sm:text-[12px] font-semibold tracking-[0.38em] text-[#B38E46] uppercase">
              YOU'RE CORDIALLY INVITED
            </span>
            <div className="w-12 h-[1px] bg-[#D4AF37] mt-2 opacity-75" />
          </motion.div>

          {/* Headline: "All Are" (italicized luxury script serif) + "Welcome" (bold deep emerald serif) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={titleVariants}
            className="relative flex flex-col items-center mt-0.5 sm:mt-1 mb-3.5 sm:mb-4"
          >
            {/* "All Are" with elegant gold hairline flourish - lifted upward for clear breathing room */}
            <div className="relative inline-block mb-2 sm:mb-2.5">
              <span className="font-rosemartin font-normal text-[50px] xs:text-[60px] sm:text-[68px] leading-[0.9] text-[#082F24] tracking-tight block">
                All Are
              </span>

              {/* Graceful gold hairline flourish sweeping under "All Are" */}
              <svg
                viewBox="0 0 280 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="absolute -bottom-2 -left-8 w-[320px] h-[36px] pointer-events-none opacity-85"
              >
                <path
                  d="M10 25 C60 10, 140 38, 220 18 C250 10, 270 14, 275 20"
                  stroke="url(#goldFlourishGrad)"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="goldFlourishGrad" x1="0" y1="0" x2="280" y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#C5A059" stopOpacity="0.2" />
                    <stop offset="35%" stopColor="#E6C875" />
                    <stop offset="70%" stopColor="#D4AF37" />
                    <stop offset="100%" stopColor="#C5A059" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* "Welcome" in bold luxury serif */}
            <h2 className="font-rosemartin text-[58px] xs:text-[68px] sm:text-[78px] leading-[0.88] font-normal text-[#082F24] tracking-tight">
              Welcome
            </h2>
          </motion.div>

          {/* Subtitle Message: "Join us as we open the doors to a beautiful new beginning." */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={subtitleVariants}
            className="max-w-[320px] sm:max-w-[350px] mb-4 sm:mb-5"
          >
            <p className="font-['Cormorant_Garamond',serif] text-[17px] xs:text-[18.5px] sm:text-[20px] leading-[1.38] text-[#123628] font-normal">
              Join us as we open the doors
              <br />
              to a beautiful new beginning.
            </p>
          </motion.div>

          {/* Date & Time with Star Hairline Accents: "18 DECEMBER 2026 • 6:00 PM" */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={dateVariants}
            className="flex flex-col items-center"
          >
            {/* Delicate 4-Point Gold Star with Hairlines */}
            <div className="flex items-center justify-center gap-3 mb-2">
              <div className="w-10 sm:w-12 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/75 to-transparent" />
              <div className="text-[#C59B27] text-xs sm:text-sm select-none">✦</div>
              <div className="w-10 sm:w-12 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/75 to-transparent" />
            </div>

            {/* Formatted Date & Time */}
            <p className="font-montserrat text-[11px] xs:text-[11.5px] sm:text-[12px] font-semibold tracking-[0.26em] text-[#0A261C] uppercase">
              18 DECEMBER 2026 &bull; 6:00 PM
            </p>
          </motion.div>
        </div>

        {/* ================= LAYER 3: FLOWING EMERALD SILK CLOTH WITH GOLD TRIM (LOWER HALF) ================= */}
        <div className="relative w-full h-[48%] mt-auto z-10 pointer-events-none overflow-hidden">
          {/* Subtle breathing animation for fabric realism */}
          <motion.div
            className="absolute inset-0 w-full h-full"
            animate={{
              y: [0, -4, 0],
              scale: [1, 1.008, 1],
            }}
            transition={{
              duration: 6.8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <img decoding="async"
              src="/invitation-9/assets/welcome/welcome-emerald-silk-cloth.webp"
              alt="Flowing emerald silk cloth with gold trim"
              className="w-full h-full object-cover object-bottom select-none pointer-events-none drop-shadow-[0_-8px_20px_rgba(4,20,12,0.18)]"
              loading="lazy"
            />
          </motion.div>

          {/* ================= LAYER 4: 3D GOLD ZIVA EMBLEM & TYPOGRAPHY ON SILK ================= */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={logoVariants}
            className="absolute inset-x-0 bottom-[16%] xs:bottom-[18%] sm:bottom-[20%] flex flex-col items-center text-center z-20 pointer-events-none px-4"
          >
            {/* 3D Faceted Brilliant Gold Star Crest */}
            <div className="relative mb-1.5 sm:mb-2">
              <svg
                width="48"
                height="48"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.55)]"
              >
                <defs>
                  <linearGradient id="crestTopLeft" x1="50" y1="50" x2="50" y2="10" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#DFB665" />
                    <stop offset="100%" stopColor="#FFF2D0" />
                  </linearGradient>
                  <linearGradient id="crestTopRight" x1="50" y1="50" x2="90" y2="50" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#9C7326" />
                    <stop offset="100%" stopColor="#F5D07C" />
                  </linearGradient>
                  <linearGradient id="crestBottomRight" x1="50" y1="50" x2="50" y2="90" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#7E5616" />
                    <stop offset="100%" stopColor="#E1B761" />
                  </linearGradient>
                  <linearGradient id="crestBottomLeft" x1="50" y1="50" x2="10" y2="50" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#CCA04E" />
                    <stop offset="100%" stopColor="#FFF1C4" />
                  </linearGradient>
                </defs>
                <path d="M50 10 L50 50 L10 50 Z" fill="url(#crestTopLeft)" />
                <path d="M50 10 L90 50 L50 50 Z" fill="url(#crestTopRight)" />
                <path d="M50 50 L90 50 L50 90 Z" fill="url(#crestBottomRight)" />
                <path d="M10 50 L50 50 L50 90 Z" fill="url(#crestBottomLeft)" />
                {/* Center Diamond Bevel Accent */}
                <path d="M50 50 L50 18 L36 36 Z" fill="#FFFBE6" opacity="0.6" />
                <path d="M50 50 L82 50 L64 36 Z" fill="#E6BE6D" opacity="0.5" />
              </svg>
            </div>

            {/* "ZIVA" Luxury Brand Typography with Metallic Gold Reflection */}
            <div className="relative">
              <span className="font-rosemartin text-[38px] xs:text-[44px] sm:text-[48px] leading-none font-bold tracking-[0.18em] uppercase bg-gradient-to-b from-[#FFF2CF] via-[#F5D182] to-[#B38734] bg-clip-text text-transparent drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)] block">
                ZIVA
              </span>
            </div>

            {/* "FINE JEWELLERY" Subtitle */}
            <span className="font-montserrat text-[10px] xs:text-[10.5px] sm:text-[11.5px] font-semibold tracking-[0.44em] text-[#ECD299] uppercase mt-1 drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)] block">
              FINE JEWELLERY
            </span>
          </motion.div>
        </div>

        {/* Credit line at the very bottom of the last section */}
        <a
          href="https://api.whatsapp.com/send/?phone=917904718855&text=Hi%21+I%27d+like+to+create+my+own+premium+digital+invitation&type=phone_number&app_absent=0"
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-x-0 bottom-2.5 sm:bottom-3 z-30 text-center font-montserrat text-[9.5px] sm:text-[10.5px] tracking-[0.16em] text-[#ECD299]/90 hover:text-[#FFF2CF] hover:underline underline-offset-2 transition-colors [text-shadow:0_1px_4px_rgba(0,0,0,0.75)]"
        >
          Crafted with love by Digitaliz Labs
        </a>
      </div>
    </section>
  );
};
