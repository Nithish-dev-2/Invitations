import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FleurFlourishSvg } from './Ornaments';

interface OpeningEnvelopeProps {
  isOpen: boolean;
  onOpen: () => void;
}

export const OpeningEnvelope: React.FC<OpeningEnvelopeProps> = ({ isOpen, onOpen }) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleClick = () => {
    if (isOpening) return;
    setIsOpening(true);
    setTimeout(() => {
      onOpen();
    }, 700);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#181311]/92 backdrop-blur-md cursor-pointer select-none"
          onClick={handleClick}
        >
          {/* Desktop Left Ambient Hint (hidden on mobile) */}
          <div className="hidden lg:flex fixed left-12 xl:left-24 top-1/2 -translate-y-1/2 w-64 xl:w-72 flex-col items-start text-left pointer-events-none space-y-3">
            <div className="w-12 h-12 rounded-full border border-[#D4AF37]/60 flex items-center justify-center bg-[#251B15] shadow-lg">
              <span className="font-cormorant font-bold text-[#F5E6CC] text-base">V&amp;D</span>
            </div>
            <span className="font-cinzel text-[10px] tracking-[0.3em] uppercase text-[#D4AF37] font-semibold">
              Royal Wedding Invitation
            </span>
            <p className="font-cormorant text-sm xl:text-base text-[#D4C4AF] italic leading-relaxed">
              “With hearts full of love and gratitude, we invite you to celebrate our sacred day.”
            </p>
          </div>

          {/* Mobile Screen Container */}
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.06, opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-[440px] h-full sm:h-[880px] max-h-screen relative flex flex-col items-center justify-center pt-8 sm:pt-10 pb-10 sm:pb-12 px-6 shadow-2xl overflow-hidden lg:rounded-[36px] lg:border-[1.5px] lg:border-[#C5A869]/60 lg:shadow-[0_25px_80px_rgba(0,0,0,0.9),0_0_60px_rgba(212,175,55,0.2)]"
            style={{
              backgroundImage: 'url(/invitation-1/assets/cover_bg.webp)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            {/* ================= 1. TOP NAMES (Clean, No top line, elegant gap around &) ================= */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-center z-10 w-full flex flex-col items-center mb-1 sm:mb-2"
            >
              {/* Couple Names (Cursive Great Vibes in one line with relaxed spacing around &) */}
              <h1 className="font-great-vibes text-4xl sm:text-[50px] text-[#594924] font-normal tracking-wide leading-tight drop-shadow-xs whitespace-nowrap px-2">
                <span>Venu</span>
                <span className="inline-block mx-2.5 sm:mx-3.5">&amp;</span>
                <span>Dhivya</span>
              </h1>
            </motion.div>

            {/* ================= 2. CENTER ENVELOPE ================= */}
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: isOpening ? 1.06 : 1, opacity: 1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.5 }}
              className="relative -my-1 sm:-my-1.5 z-10 flex items-center justify-center"
            >
              {/* Soft ambient back glow */}
              <div className="absolute inset-4 rounded-3xl bg-[#B89872]/20 blur-2xl -z-10" />

              <div className="relative group">
                <img
                  src="/invitation-1/assets/cover_envelope.webp"
                  alt="Wedding Invitation Envelope"
                  className="w-[280px] sm:w-[325px] h-auto object-contain drop-shadow-[0_16px_32px_rgba(90,75,45,0.22)] transition-transform duration-300"
                />

                {/* Subtle pulse ring around wax seal */}
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border border-[#D4AF37]/50 animate-ping pointer-events-none opacity-30" />
              </div>
            </motion.div>

            {/* ================= 3. BOTTOM CALL-TO-ACTION (Non-cursive) ================= */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center z-10 w-full flex flex-col items-center"
            >
              <div className="flex flex-col items-center justify-center leading-none">
                <span className="font-cinzel text-base sm:text-lg tracking-[0.25em] text-[#594924] uppercase font-semibold drop-shadow-xs">
                  Click to Open
                </span>
              </div>

              {/* Bottom Matching Flourish (Pure Vector SVG) */}
              <div className="mt-3 w-full flex justify-center">
                <FleurFlourishSvg className="w-32 sm:w-36 h-3 sm:h-3.5 opacity-85 drop-shadow-xs" />
              </div>
            </motion.div>
          </motion.div>

          {/* Desktop Right Ambient Hint (hidden on mobile) */}
          <div className="hidden lg:flex fixed right-12 xl:right-24 top-1/2 -translate-y-1/2 w-64 xl:w-72 flex-col items-end text-right pointer-events-none space-y-3">
            <div className="flex items-center space-x-2 text-[10px] font-cinzel tracking-[0.24em] text-[#D4AF37] uppercase font-semibold">
              <span>Click to Open</span>
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-ping" />
            </div>
            <p className="font-cormorant text-sm xl:text-base text-[#D4C4AF] italic leading-relaxed">
              Click anywhere on the screen or envelope to break the seal and view the invitation.
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
