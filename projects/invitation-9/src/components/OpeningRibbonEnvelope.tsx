import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Scissors, Sparkles, Building2 } from 'lucide-react';

interface OpeningRibbonEnvelopeProps {
  isOpen: boolean;
  onOpen: () => void;
}

export const OpeningRibbonEnvelope: React.FC<OpeningRibbonEnvelopeProps> = ({
  isOpen,
  onOpen,
}) => {
  const [isOpening, setIsOpening] = useState(false);

  const triggerConfetti = () => {
    // Grand gold and emerald celebration burst
    try {
      const count = 200;
      const defaults = {
        origin: { y: 0.6 },
        zIndex: 9999,
      };

      const fire = (particleRatio: number, opts: confetti.Options) => {
        confetti({
          ...defaults,
          ...opts,
          particleCount: Math.floor(count * particleRatio),
        });
      };

      fire(0.25, {
        spread: 26,
        startVelocity: 55,
        colors: ['#D4AF37', '#F3E5AB', '#0D2B24'],
      });
      fire(0.2, {
        spread: 60,
        colors: ['#FFFFFF', '#D4AF37', '#1A4D3E'],
      });
      fire(0.35, {
        spread: 100,
        decay: 0.91,
        scalar: 0.8,
        colors: ['#D4AF37', '#E5C158', '#0D2B24'],
      });
      fire(0.1, {
        spread: 120,
        startVelocity: 25,
        decay: 0.92,
        colors: ['#FAF6EF', '#C5A059'],
      });
      fire(0.1, {
        spread: 120,
        startVelocity: 45,
        colors: ['#D4AF37', '#102C23'],
      });
    } catch (e) {
      console.warn('Confetti error:', e);
    }
  };

  const handleCutRibbon = () => {
    if (isOpening) return;
    setIsOpening(true);
    triggerConfetti();

    setTimeout(() => {
      onOpen();
    }, 700);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="opening-screen"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#070D0A] p-4 sm:p-6 overflow-hidden select-none"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Subtle ambient luxury background lighting */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(212,175,55,0.15)_0%,rgba(13,43,36,0.5)_50%,rgba(7,13,10,0.95)_100%)] pointer-events-none" />

          {/* Floating bokeh particles */}
          <div className="absolute inset-0 opacity-30 pointer-events-none bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px]" />

          {/* Outer VIP Presentation Box Card */}
          <motion.div
            className="relative w-full max-w-[420px] aspect-[4/5] bg-gradient-to-b from-[#132C23] via-[#0E221B] to-[#0A1813] rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.9),0_0_40px_rgba(212,175,55,0.18)] border border-[#D4AF37]/40 p-6 sm:p-8 flex flex-col items-center justify-between overflow-hidden cursor-pointer group"
            onClick={handleCutRibbon}
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
          >
            {/* Elegant Golden Border Filigree */}
            <div className="absolute inset-3 border border-[#D4AF37]/30 rounded-xl pointer-events-none" />
            <div className="absolute inset-4 border border-[#D4AF37]/15 rounded-lg pointer-events-none" />

            {/* Corner Gold Ornaments */}
            <div className="absolute top-5 left-5 text-[#D4AF37]/60 text-xs font-serif">❖</div>
            <div className="absolute top-5 right-5 text-[#D4AF37]/60 text-xs font-serif">❖</div>
            <div className="absolute bottom-5 left-5 text-[#D4AF37]/60 text-xs font-serif">❖</div>
            <div className="absolute bottom-5 right-5 text-[#D4AF37]/60 text-xs font-serif">❖</div>

            {/* Top Store Badge */}
            <div className="relative z-10 flex flex-col items-center text-center mt-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1A3D31] border border-[#D4AF37]/40 shadow-inner mb-3">
                <Sparkles className="w-3.5 h-3.5 text-[#F3E5AB] animate-pulse" />
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#F3E5AB] font-semibold">
                  Official Invitation
                </span>
                <Sparkles className="w-3.5 h-3.5 text-[#F3E5AB] animate-pulse" />
              </div>

              <h2 className="font-cinzel text-xl sm:text-2xl text-[#FAF6EF] tracking-[0.2em] uppercase font-light">
                Maison Étoile
              </h2>
              <p className="text-[11px] font-cormorant italic text-[#D4AF37] tracking-widest mt-0.5">
                Atelier &amp; Flagship Boutique
              </p>
            </div>

            {/* Middle: Silk Ribbon Cutting Section with Monogram Wax Seal */}
            <div className="relative w-full my-auto flex items-center justify-center py-6">
              {/* Green Silk Ribbon Bar spanning full width */}
              <motion.div
                className="absolute inset-x-0 h-14 bg-gradient-to-r from-[#091F18] via-[#154637] to-[#091F18] border-y border-[#D4AF37]/50 shadow-[0_4px_20px_rgba(0,0,0,0.6)] flex items-center justify-between px-4 overflow-hidden"
                animate={
                  isOpening
                    ? {
                        scaleX: [1, 0],
                        opacity: [1, 0],
                        transition: { duration: 0.6, ease: 'easeInOut' },
                      }
                    : {}
                }
              >
                {/* Ribbon Gold Edge Stitching */}
                <div className="absolute top-1 inset-x-0 border-t border-dashed border-[#D4AF37]/40" />
                <div className="absolute bottom-1 inset-x-0 border-b border-dashed border-[#D4AF37]/40" />

                <span className="text-[9px] uppercase tracking-[0.2em] text-[#F3E5AB]/60 hidden sm:inline">
                  Grand Inauguration
                </span>
                <span className="text-[9px] uppercase tracking-[0.2em] text-[#F3E5AB]/60 hidden sm:inline">
                  Nov 14, 2026
                </span>
              </motion.div>

              {/* Central Golden Wax / Metal Seal */}
              <motion.div
                className="relative z-20 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tr from-[#946F19] via-[#E8CE7E] to-[#FAF3D1] p-1 shadow-[0_0_35px_rgba(212,175,55,0.6),inset_0_2px_5px_rgba(255,255,255,0.8)] flex items-center justify-center"
                animate={
                  isOpening
                    ? { scale: [1, 1.25, 0], rotate: 45, opacity: 0 }
                    : { scale: [1, 1.03, 1] }
                }
                transition={
                  isOpening
                    ? { duration: 0.6 }
                    : { repeat: Infinity, duration: 2.8, ease: 'easeInOut' }
                }
              >
                {/* Inner Bezel */}
                <div className="w-full h-full rounded-full bg-[#122A21] border-2 border-[#D4AF37] flex flex-col items-center justify-center text-center shadow-inner relative overflow-hidden group-hover:bg-[#153429] transition-colors">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/20 via-transparent to-black/30 pointer-events-none" />

                  <span className="font-cinzel text-xl sm:text-2xl font-bold text-[#F3E5AB] tracking-widest leading-none drop-shadow">
                    MÉ
                  </span>
                  <div className="w-6 h-[1px] bg-[#D4AF37] my-1" />
                  <span className="text-[7.5px] uppercase tracking-[0.25em] text-[#F3E5AB]/90 font-medium">
                    VIP PASS
                  </span>
                </div>
              </motion.div>

              {/* Floating Scissors indicator */}
              <motion.div
                className="absolute -top-3 sm:-top-4 z-30 bg-[#FAF6EF] text-[#0A1E18] p-2 rounded-full shadow-[0_4px_15px_rgba(0,0,0,0.4)] border border-[#D4AF37] flex items-center justify-center"
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              >
                <Scissors className="w-4 h-4 text-[#A87919] transform -rotate-45" />
              </motion.div>
            </div>

            {/* Bottom Invitation Prompt */}
            <div className="relative z-10 flex flex-col items-center text-center mb-1">
              <p className="text-xs uppercase tracking-[0.2em] text-[#F3E5AB] font-semibold flex items-center gap-2">
                <span>✦</span>
                <span>Tap to Cut Ribbon &amp; Enter</span>
                <span>✦</span>
              </p>
              <p className="text-[11px] text-[#A2BAAD] mt-1 font-light">
                An auspicious beginning awaits your presence
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
