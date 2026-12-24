import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FourFlapEnvelopeProps {
  isOpen: boolean;
  onOpen: () => void;
}

export const FourFlapEnvelope: React.FC<FourFlapEnvelopeProps> = ({ isOpen, onOpen }) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleClick = () => {
    if (isOpening) return;
    setIsOpening(true);
    setTimeout(() => {
      onOpen();
    }, 600);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1014]/94 backdrop-blur-md select-none cursor-pointer overflow-hidden"
          onClick={handleClick}
        >
          {/* ================= DESKTOP SIDE AMBIENT HINTS ================= */}
          <div className="hidden lg:flex fixed left-10 xl:left-20 top-1/2 -translate-y-1/2 w-64 flex-col items-start text-left pointer-events-none space-y-2 text-[#D6C4A6]/80">
            <span className="font-cinzel text-[10px] tracking-[0.3em] uppercase text-[#C5B08D] font-semibold">
              Digital Wedding Invitation
            </span>
            <p className="font-cormorant text-base text-[#EFE4D0] italic">
              “A love letter sealed with joy and celebration.”
            </p>
          </div>

          <div className="hidden lg:flex fixed right-10 xl:right-20 top-1/2 -translate-y-1/2 w-64 flex-col items-end text-right pointer-events-none space-y-2 text-[#D6C4A6]/80">
            <span className="font-cinzel text-[10px] tracking-[0.25em] uppercase text-[#C5B08D] font-semibold">
              Click to Open
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#C5B08D] animate-ping" />
          </div>

          {/* ================= MOBILE SCREEN CONTAINER ================= */}
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.05, opacity: 0 }}
            transition={{ duration: 0.55 }}
            className="w-full max-w-[440px] h-[100dvh] max-h-screen relative flex flex-col justify-center items-center px-4 py-6 shadow-[0_25px_80px_rgba(0,0,0,0.85)] overflow-hidden sm:rounded-[36px] sm:border sm:border-[#D6C4A5]/40"
            style={{
              backgroundImage: 'url(/invitation-2/assets/opening_navy_floral_bg.webp)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            {/* Unified Central Lockup */}
            <div className="w-full flex flex-col items-center justify-center my-auto">
              {/* ================= 1. TOP NAMES ================= */}
              <motion.div
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-center z-10 w-full flex flex-col items-center mt-2 sm:mt-2.5 mb-2 sm:mb-2.5"
              >
                {/* Couple Names (Cursive Great Vibes in one line) */}
                <h1 className="font-great-vibes text-4xl sm:text-[52px] text-[#F3E2C7] font-normal tracking-wide leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] whitespace-nowrap px-2">
                  <span>Venu</span>
                  <span className="inline-block mx-2.5 sm:mx-3.5 text-[#E5CA9E]">&amp;</span>
                  <span>Dhivya</span>
                </h1>
              </motion.div>

              {/* ================= 2. CENTER ENVELOPE ================= */}
              <motion.div
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: isOpening ? 1.05 : 1, opacity: 1 }}
                whileHover={{ scale: 1.025 }}
                whileTap={{ scale: 0.975 }}
                transition={{ duration: 0.5 }}
                className="relative z-10 flex items-center justify-center cursor-pointer my-1 sm:my-1.5"
              >
                {/* Soft ambient back glow */}
                <div className="absolute inset-4 rounded-3xl bg-[#C5A059]/20 blur-2xl -z-10" />

                <div className="relative group">
                  <img
                    src="/invitation-2/assets/gold_floral_envelope_vd.webp"
                    alt="Luxurious Gold-Floral Envelope with VD Seal"
                    className="w-[325px] sm:w-[365px] h-auto object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.5)] transition-transform duration-300 select-none pointer-events-none"
                  />

                  {/* Subtle pulse ring around embossed wax seal */}
                  <span className="absolute top-[51.7%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full border border-[#D4AF37]/60 animate-ping pointer-events-none opacity-40" />
                </div>
              </motion.div>

              {/* ================= 3. BOTTOM CALL-TO-ACTION (CLOSER TO ENVELOPE) ================= */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-center z-10 w-full flex flex-col items-center mt-2.5 sm:mt-3.5"
              >
                <div className="flex flex-col items-center justify-center leading-none">
                  <span className="font-cinzel text-base sm:text-lg tracking-[0.25em] text-[#E8D3B2] uppercase font-semibold drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
                    Click to Open
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FourFlapEnvelope;
