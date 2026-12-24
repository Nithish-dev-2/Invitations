import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { weddingData } from '../data/weddingData';
import { IS_LITE } from '../utils/lite';

interface OpeningEnvelopeSectionProps {
  isOpen?: boolean;
  onOpen: () => void;
}

// Gentle romantic harp chime synthesized with Web Audio API
const playHarpChime = () => {
  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();

    // Warm romantic chord arpeggio: C5 (523Hz), E5 (659Hz), G5 (784Hz), C6 (1046Hz)
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + index * 0.08);

      gain.gain.setValueAtTime(0, ctx.currentTime + index * 0.08);
      gain.gain.linearRampToValueAtTime(0.14, ctx.currentTime + index * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + index * 0.08 + 1.25);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime + index * 0.08);
      osc.stop(ctx.currentTime + index * 0.08 + 1.3);
    });
  } catch (e) {
    console.debug('Audio playback suppressed or not supported:', e);
  }
};

export const OpeningEnvelopeSection: React.FC<OpeningEnvelopeSectionProps> = ({ onOpen }) => {
  const [isOpening, setIsOpening] = useState(false);
  const { couple } = weddingData;

  const handleOpenInvitation = () => {
    if (isOpening) return;
    setIsOpening(true);

    // Play chime sound
    playHarpChime();

    // Fire romantic champagne gold & burgundy confetti burst
    try {
      confetti({
        particleCount: 75,
        spread: 85,
        origin: { y: 0.58 },
        colors: ['#D8B17C', '#B86670', '#F4E7DF', '#8C2D3E', '#FDF8F3'],
        disableForReducedMotion: true,
        ticks: 240,
        gravity: 0.85,
        scalar: 1.15,
      });
    } catch {
      // ignore
    }

    // Direct smooth transition: reveal HeroSection without paper
    setTimeout(() => {
      onOpen();
    }, 600);
  };

  return (
    <motion.div
      key="opening-envelope-modal"
      initial={{ opacity: 1 }}
      animate={{ opacity: isOpening ? [1, 1, 0] : 1 }}
      exit={{
        opacity: 0,
        scale: 1.05,
        // full-screen blur(8px) removed: re-rendered the whole screen every frame on exit (lag on phones)
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
      }}
      transition={{
        duration: isOpening ? 0.6 : 0.6,
        times: isOpening ? [0, 0.5, 1] : undefined,
        ease: 'easeInOut',
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#17090C] select-none overflow-hidden p-0 sm:p-4"
      aria-label="Opening Wedding Invitation Envelope"
    >
      {/* Desktop backdrop + side texts now live in the PhoneFrame shell (components/PhoneFrame.tsx) */}

      {/* =========================================================================
          Main Responsive Invitation Card Frame:
          - Background: Burgundy Garden Wedding Invitation Background (corner florals + gold border)
          - Proportional layout matches the user's reference screenshot 100%
          - Edge-to-edge on mobile, elegantly framed portrait on desktop/tablet
          ========================================================================= */}
      <div className="relative w-full max-w-[460px] h-full sm:h-[94vh] max-h-[920px] aspect-[941/1672] overflow-hidden bg-[#2A080F] sm:rounded-[28px] sm:shadow-[0_25px_80px_rgba(0,0,0,0.85),0_0_50px_rgba(216,177,124,0.25)] sm:border sm:border-[#D8B17C]/40">
        
        {/* Layer 1: High-Resolution Background Image */}
        <img decoding="async"
          src="/invitation-8/assets/burgundy-floral-gold-frame.webp"
          alt="Burgundy Floral Gold Frame Invitation Background"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
          draggable={false}
          loading="eager"
        />

        {/* =========================================================================
            Layer 2: Top Header Section - Names Alone in HeroSection Font (Walker)
            - Moved gracefully down per user request
            ========================================================================= */}
        <div className="absolute inset-x-0 top-[15.5%] sm:top-[17%] flex flex-col items-center text-center px-4 select-none pointer-events-none z-10">
          <div className="flex flex-col items-center justify-center select-none">
            {/* Groom Name in font-walker (same font as HeroSection) */}
            <h1 className="font-walker text-[46px] sm:text-[56px] tracking-[0.03em] text-[#F5EDE2] font-normal leading-none [text-shadow:0_2px_14px_rgba(0,0,0,0.65)]">
              {couple.groom}
            </h1>

            {/* Gold Ampersand in font-walker */}
            <div className="my-[-2px] sm:my-[-4px] z-10 pointer-events-none">
              <span className="font-walker text-[36px] sm:text-[44px] text-[#D8B17C] font-normal leading-none [text-shadow:0_2px_8px_rgba(0,0,0,0.45)] select-none">
                &amp;
              </span>
            </div>

            {/* Bride Name in font-walker (same font as HeroSection) */}
            <h1 className="font-walker text-[46px] sm:text-[56px] tracking-[0.03em] text-[#F5EDE2] font-normal leading-none [text-shadow:0_2px_14px_rgba(0,0,0,0.65)]">
              {couple.bride}
            </h1>
          </div>
        </div>

        {/* =========================================================================
            Layer 3: Central Ivory Envelope with Gold Wax Seal & Florals
            - More increased envelope size for prominent luxury presence
            - Gentle breathing / floating idle animation
            - Using new composite from user's latest layered artwork
            ========================================================================= */}
        <div className="absolute inset-x-0 top-[57.5%] -translate-y-1/2 flex items-center justify-center px-0 sm:px-2 z-20">
          {/* Interactive Envelope Cutout with Gentle Floating Movement & Increased Size */}
          <motion.div
            onClick={handleOpenInvitation}
            animate={
              isOpening
                ? {
                    scale: 1.05,
                    opacity: 0,
                    transition: { duration: 0.5, ease: 'easeOut' },
                  }
                : IS_LITE
                  ? { y: 0 }
                  : {
                      y: [0, -8, 0],
                      rotate: [0, 0.4, -0.4, 0],
                      transition: {
                        duration: 4.0,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      },
                    }
            }
            // own GPU layer: the big drop-shadow is rasterised once, the float only moves the layer
            style={{ willChange: 'transform' }}
            whileHover={{ scale: 1.035, y: -11 }}
            whileTap={{ scale: 0.97 }}
            title="Click envelope to open invitation"
            className="relative w-[104%] sm:w-[100%] max-w-[485px] aspect-[1448/1086] cursor-pointer group flex items-center justify-center select-none"
            aria-label="Click envelope to open wedding invitation"
          >
            {/* Clean Cutout Envelope Image (Only envelope and wax seal, no assets behind) */}
            <img decoding="async"
              src="/invitation-8/assets/envelope-clean-only.webp"
              alt="Ivory Wedding Envelope with Gold Wax Seal"
              className="w-full h-full object-contain filter drop-shadow-[0_22px_46px_rgba(0,0,0,0.75)] group-hover:drop-shadow-[0_26px_54px_rgba(216,177,124,0.4)] transition-all duration-300 pointer-events-none select-none"
              draggable={false}
              loading="eager"
            />

            {/* Interactive Wax Seal Pulsing Ring (precisely centered on gold wax seal at 50.8%, 60.3%) */}
            <div className="absolute left-[50.8%] top-[60.3%] -translate-x-1/2 -translate-y-1/2 w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center pointer-events-none">
              <span className="absolute inset-0 rounded-full bg-[#D8B17C]/25 group-hover:bg-[#D8B17C]/45 animate-ping opacity-35 duration-1000" />
              <span className="absolute inset-1 rounded-full border border-[#D8B17C]/35 group-hover:border-[#D8B17C]/80 shadow-[0_0_14px_rgba(216,177,124,0.35)] transition-colors" />
            </div>
          </motion.div>
        </div>

        {/* =========================================================================
            Layer 4: Bottom Call to Action Section (Pinned proportionally to 75% - 82%)
            Leaves bottom 18% clear for the background's bottom-right roses
            ========================================================================= */}
        <motion.div
          onClick={handleOpenInvitation}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="absolute inset-x-0 bottom-[14%] sm:bottom-[15%] flex flex-col items-center text-center px-4 select-none cursor-pointer group z-10"
          role="button"
          tabIndex={0}
          aria-label="Click Envelope to Open"
        >
          {/* Call to action label */}
          <div className="flex flex-col items-center justify-center space-y-0.5">
            <span className="font-serif tracking-[0.28em] text-[9.5px] sm:text-[11px] uppercase text-[#D7B5AF] group-hover:text-[#F5EDE2] transition-colors font-medium">
              CLICK ENVELOPE
            </span>
            <span className="font-serif tracking-[0.28em] text-[9.5px] sm:text-[11px] uppercase text-[#D7B5AF] group-hover:text-[#F5EDE2] transition-colors font-medium">
              TO OPEN
            </span>
          </div>

          {/* Bottom Divider Line with Center Diamond Flourish */}
          <div className="flex items-center justify-center gap-2 w-full max-w-[170px] sm:max-w-[200px] mt-2 sm:mt-2.5 opacity-90">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#D8B17C]/70 to-[#D8B17C]" />
            <svg width="8" height="8" viewBox="0 0 12 12" fill="none">
              <path d="M6 1 L8.5 6 L6 11 L3.5 6 Z" fill="#D8B17C" />
              <path d="M1 6 L6 8.5 L11 6 L6 3.5 Z" fill="#D8B17C" />
            </svg>
            <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#D8B17C]/70 to-[#D8B17C]" />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default OpeningEnvelopeSection;
