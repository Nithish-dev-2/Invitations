import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, MapPin } from 'lucide-react';

interface TopQuoteHeroProps {
  isPlaying?: boolean;
  isVisible?: boolean;
}

export const TopQuoteHero: React.FC<TopQuoteHeroProps> = ({
  isPlaying = false,
  isVisible = false,
}) => {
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

  const handleScrollDown = () => {
    const el = document.getElementById('countdown-section') || document.getElementById('scratch-date-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: window.innerHeight * 0.95, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative w-full">
      {/* 1. HERO VIDEO SECTION - FULL VIEWPORT HEIGHT */}
      <section
        id="hero-section"
        className="relative w-full h-[100dvh] max-h-screen overflow-hidden select-none bg-[#030D1B] flex items-center justify-center"
      >
        {/* BACKGROUND HERO VIDEO */}
        <video
          ref={videoRef}
          src="/invitation-2/assets/hero.mp4"
          loop
          muted
          playsInline
          preload="auto"
          className="h-full w-full object-cover z-0"
        />

        {/* SEAMLESS FADE BLEND INTO SECTION 2 */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 h-32 sm:h-44 bg-gradient-to-b from-transparent via-[#030D1B]/60 to-[#030D1B] pointer-events-none z-[5]"
        />

        {/* TEXT OVERLAY IN OPEN SKY ZONE - MATCHING USER INSTRUCTIONS */}
        <div className="absolute inset-0 z-10 pointer-events-none flex flex-col items-center justify-center py-8 px-6 -translate-y-5 sm:-translate-y-7">
          {/* Top Quote & Invitation line */}
          <motion.div
            initial={{ opacity: 0, y: -16, filter: 'blur(4px)' }}
            animate={isVisible ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: -16, filter: 'blur(4px)' }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-center pointer-events-auto mb-3.5 sm:mb-4.5"
          >
            <p className="font-cormorant text-[12px] sm:text-[13.5px] tracking-[0.25em] uppercase font-medium text-[#EBE0D0] leading-relaxed">
              You are invited to the<br />wedding reception of
            </p>
          </motion.div>

          {/* MAIN CONTENT BLOCK */}
          <div className="flex flex-col items-center justify-center text-center pointer-events-auto max-w-[360px]">
            {/* Venu */}
            <motion.h1
              initial={{ opacity: 0, y: 18, scale: 0.94 }}
              animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 18, scale: 0.94 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="font-italianno text-[68px] sm:text-[80px] text-[#F7EEDB] leading-[1] tracking-wide"
            >
              Venu
            </motion.h1>

            {/* And */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="my-1 sm:my-1.5"
            >
              <span className="font-italianno text-[48px] sm:text-[56px] text-[#EFE3CF] inline-block">
                &
              </span>
            </motion.div>

            {/* Dhivya */}
            <motion.h1
              initial={{ opacity: 0, y: 18, scale: 0.94 }}
              animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 18, scale: 0.94 }}
              transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="font-italianno text-[68px] sm:text-[80px] text-[#F7EEDB] leading-[1] tracking-wide"
            >
              Dhivya
            </motion.h1>

            {/* Separator 1 (____) */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={isVisible ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="w-20 sm:w-24 h-[1px] bg-gradient-to-r from-transparent via-[#D4B680]/60 to-transparent my-2.5 sm:my-3"
            />

            {/* DETAILS CONTAINER */}
            <div className="flex flex-col items-center w-full">
              {/* Date & Time */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.85, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className="text-center space-y-1 relative"
              >
                <p className="font-cormorant text-[18px] sm:text-[20px] font-normal text-[#F8F4EE] tracking-wide">
                  Saturday, 20 March 2027
                </p>
                <p className="font-cormorant text-[15px] sm:text-[16.5px] font-normal text-[#E2D5C3] tracking-wide">
                  6.30 PM onwards
                </p>
              </motion.div>

              {/* Separator 2 (____) */}
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={isVisible ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
                transition={{ duration: 0.8, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
                className="w-20 sm:w-24 h-[1px] bg-gradient-to-r from-transparent via-[#D4B680]/60 to-transparent my-2.5 sm:my-3"
              />

              {/* Venue & Full Address */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.85, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
                className="text-center space-y-1 relative"
              >
                <p className="font-cormorant text-[17px] sm:text-[19px] font-medium text-[#F8F4EE] tracking-wide">
                  The Estate on Federal Hill
                </p>
                <p className="font-cormorant text-[14.5px] sm:text-[15.5px] font-normal text-[#DED4C5] tracking-wide">
                  333, Jalan Damansara,
                </p>
                <p className="font-cormorant text-[14.5px] sm:text-[15.5px] font-normal text-[#DED4C5] tracking-wide">
                  50490 Kuala Lumpur
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

