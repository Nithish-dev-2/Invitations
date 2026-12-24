import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

interface TopQuoteHeroProps {
  isPlaying?: boolean;
}

export const TopQuoteHero: React.FC<TopQuoteHeroProps> = ({ isPlaying = false }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;

    if (isPlaying) {
      video.currentTime = 0;
      video.play().catch((err) => console.log('Video play deferred:', err));
    } else {
      video.pause();
      video.currentTime = 0;
    }
  }, [isPlaying]);

  return (
    <section id="hero-section" className="relative w-full h-[100dvh] min-h-[580px] max-h-screen overflow-hidden select-none bg-[#FAF7F2] flex items-center justify-center">
      {/* 1. BACKGROUND HERO VIDEO - FULL BLEED RESPONSIVE COVER */}
      <video
        ref={videoRef}
        src="/invitation-1/assets/hero.mp4"
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover object-center z-0"
      />

      {/* 2. TEXT OVERLAY - PLACED IN THE OPEN SKY ZONE (20% to 68%) */}
      <div className="absolute inset-0 z-10 pointer-events-none flex flex-col items-center">
        {/* Unified Flex Container placed in the open sky zone (~20% to ~68%), perfectly centered horizontally */}
        <div className="absolute top-[20%] left-1/2 -translate-x-1/2 pointer-events-auto flex flex-col items-center justify-between h-[48%] max-h-[395px] min-h-[280px] w-[92%] max-w-[370px] text-center">
          
          {/* ================= A. TOP INVITATION LINE (Strict 2 lines, never wraps to 3) ================= */}
          <motion.div
            initial={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
            animate={isPlaying ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: -12, filter: 'blur(4px)' }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="w-full text-center px-1"
          >
            <p className="font-cormorant text-[11px] sm:text-[12px] tracking-[0.11em] uppercase font-semibold text-[#4A3B1C] leading-snug drop-shadow-[0_1px_3px_rgba(255,255,255,0.95)]">
              We request the honour of your presence<br />at the wedding of
            </p>
          </motion.div>

          {/* ================= B. CENTER NAMES BLOCK ================= */}
          <div className="w-full text-center flex flex-col items-center pt-1 pb-0">
            {/* Groom */}
            <motion.h1
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              animate={isPlaying ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 16, scale: 0.95 }}
              transition={{ duration: 0.95, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="font-great-vibes text-[35px] sm:text-[42px] text-[#362A14] leading-none drop-shadow-[0_2px_5px_rgba(255,255,255,0.98)] tracking-wide"
            >
              Venu Murari
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={isPlaying ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.85, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="font-cormorant text-[13.5px] sm:text-[14.5px] tracking-[0.24em] text-[#5A4822] uppercase font-semibold mt-0.5 drop-shadow-[0_1px_3px_rgba(255,255,255,0.95)]"
            >
              Jogarajah
            </motion.p>

            {/* & Connector */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
              animate={isPlaying ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0.7, rotate: -8 }}
              transition={{ duration: 0.8, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="my-1"
            >
              <span className="font-great-vibes text-[25px] sm:text-[29px] text-[#52401C] drop-shadow-[0_1px_3px_rgba(255,255,255,0.95)] inline-block">
                &amp;
              </span>
            </motion.div>

            {/* Bride */}
            <motion.h1
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              animate={isPlaying ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 16, scale: 0.95 }}
              transition={{ duration: 0.95, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="font-great-vibes text-[35px] sm:text-[42px] text-[#362A14] leading-none drop-shadow-[0_2px_5px_rgba(255,255,255,0.98)] tracking-wide"
            >
              Dhivya Raj
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={isPlaying ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.85, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
              className="font-cormorant text-[13.5px] sm:text-[14.5px] tracking-[0.24em] text-[#5A4822] uppercase font-semibold mt-1 drop-shadow-[0_1px_3px_rgba(255,255,255,0.95)]"
            >
              Selva Raj
            </motion.p>
          </div>

          {/* ================= C. BOTTOM DATE & VENUE BLOCK ================= */}
          <div className="w-full text-center flex flex-col items-center">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={isPlaying ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.75, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-cormorant italic text-[12.5px] sm:text-[14px] text-[#46371A] mb-0.5 drop-shadow-[0_1px_3px_rgba(255,255,255,0.95)]"
            >
              on
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={isPlaying ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.85, delay: 1.35, ease: [0.16, 1, 0.3, 1] }}
              className="font-cinzel text-[11.5px] sm:text-[13px] font-bold tracking-[0.14em] text-[#2E230F] uppercase drop-shadow-[0_1px_4px_rgba(255,255,255,0.98)]"
            >
              WEDNESDAY, 17 MARCH 2027
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={isPlaying ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.8, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="font-cormorant text-[13.5px] sm:text-[15px] font-semibold text-[#46371A] mt-0.5 tracking-wide drop-shadow-[0_1px_3px_rgba(255,255,255,0.95)]"
            >
              from 10.00 AM onwards
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={isPlaying ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.85, delay: 1.65, ease: [0.16, 1, 0.3, 1] }}
              className="mt-1 flex items-center justify-center space-x-1.5 text-[10.5px] sm:text-[11.5px] text-[#3D3017] font-montserrat font-medium drop-shadow-[0_1px_4px_rgba(255,255,255,0.98)]"
            >
              <MapPin className="w-3.5 h-3.5 text-[#6E5728] shrink-0" />
              <span>Kalamandapam, Brickfields, Kuala Lumpur</span>
            </motion.div>
          </div>
        </div>

        {/* ================= D. LOWER AREA (58% to 100%) =================
            This area is completely clear so that the palace pavilion, couple on the sofa,
            lotuses, and peacocks are 100% FULLY VISIBLE with ZERO obstruction!
        */}
      </div>
    </section>
  );
};
