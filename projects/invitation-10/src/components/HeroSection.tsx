import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface HeroSectionProps {
  onScrollClick?: () => void;
  audioRef?: React.RefObject<HTMLAudioElement | null>;
  isPlaying?: boolean;
  onToggleAudio?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onScrollClick,
}) => {
  const [videoLoaded, setVideoLoaded] = useState(false);

  const handleScrollDown = () => {
    if (onScrollClick) {
      onScrollClick();
    } else {
      const nextSection = document.getElementById('welcome-section') || document.getElementById('sacred-invitation');
      if (nextSection) {
        nextSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="relative w-full h-[100svh] overflow-hidden select-none bg-[#FDDDC9]">
      {/* 1. Cinematic Background Video with Bottom Feather Dissolve */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        onLoadedData={() => setVideoLoaded(true)}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-out pointer-events-none ${
          videoLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          objectPosition: '50% 50%',
          WebkitMaskImage:
            'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 90%, rgba(0,0,0,0.6) 96%, rgba(0,0,0,0) 100%)',
          maskImage:
            'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 90%, rgba(0,0,0,0.6) 96%, rgba(0,0,0,0) 100%)',
        }}
      >
        <source src="/invitation-10/videos/hero-wedding.mp4" type="video/mp4" />
      </video>

      {/* 2. Soft Atmospheric Top Haze Overlay */}
      <div
        className="absolute top-0 inset-x-0 h-[48%] pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(245, 239, 232, 0.32) 0%, rgba(245, 239, 232, 0.12) 60%, rgba(245, 239, 232, 0) 100%)',
        }}
      />

      {/* 3. Subtle Clean Edge Transition at Bottom with #FDDDC9 Warm Peach Fade */}
      <div
        className="absolute bottom-0 inset-x-0 h-[90px] sm:h-[110px] pointer-events-none z-[4]"
        style={{
          background:
            'linear-gradient(to bottom, rgba(253, 221, 201, 0) 0%, rgba(253, 221, 201, 0.25) 40%, rgba(253, 221, 201, 0.8) 80%, #FDDDC9 100%)',
        }}
      />

      {/* 4. Centered Hero Typography with Staggered Blur & Scale Reveals */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-between px-5 sm:px-6 pt-[3.8svh] sm:pt-[4.8svh] pb-[30px] sm:pb-[36px] pointer-events-none">
        
        {/* Main Text Composition */}
        <div className="flex flex-col items-center text-center max-w-xl w-full">
          
          {/* Top Label: ─── A CELEBRATION OF LOVE ─── with Expanding Lines */}
          <motion.div
            initial={{ opacity: 0, y: -14, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.0, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center gap-2 sm:gap-3 w-full max-w-[260px] sm:max-w-[290px] mb-1 sm:mb-1.5"
          >
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.35, ease: 'easeOut' }}
              className="w-6 sm:w-9 h-[1px] bg-gradient-to-r from-transparent to-[#B78A57] origin-right"
            />
            <p className="font-silian text-[8.5px] sm:text-[9.5px] md:text-[10.5px] uppercase tracking-[0.26em] font-medium text-[#8C6538] whitespace-nowrap drop-shadow-[0_1px_2px_rgba(255,255,255,0.7)]">
              A CELEBRATION OF LOVE
            </p>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.35, ease: 'easeOut' }}
              className="w-6 sm:w-9 h-[1px] bg-gradient-to-l from-transparent to-[#B78A57] origin-left"
            />
          </motion.div>

          {/* Groom Name: Suthaparan (Slide-down with soft scale & blur reveal) */}
          <motion.h1
            initial={{ opacity: 0, y: 22, scale: 0.92, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.1, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="font-heart text-[#A97A47] font-normal leading-[1.0] tracking-wide mt-2.5 sm:mt-3.5 drop-shadow-[0_1px_3px_rgba(255,255,255,0.8)]"
            style={{
              fontSize: 'clamp(2.35rem, 5.6vw, 4.5rem)',
            }}
          >
            Suthaparan
          </motion.h1>

          {/* Minimal Elegant Champagne-Gold Divider: ──────  &  ────── with Rotating Conjunction */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.65, ease: 'easeOut' }}
            className="flex items-center justify-center gap-2.5 my-1 sm:my-1.5 w-full max-w-[130px] sm:max-w-[150px]"
          >
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.7, ease: 'easeOut' }}
              className="flex-1 h-[1px] bg-gradient-to-r from-transparent to-[#B78A57] origin-right"
            />
            <motion.span
              initial={{ rotate: -35, opacity: 0, scale: 0.6 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.75, ease: [0.34, 1.56, 0.64, 1] }}
              className="font-cormorant italic text-[15px] sm:text-[17px] text-[#A97A47] px-1 select-none font-normal"
            >
              &amp;
            </motion.span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.7, ease: 'easeOut' }}
              className="flex-1 h-[1px] bg-gradient-to-l from-transparent to-[#B78A57] origin-left"
            />
          </motion.div>

          {/* Bride Name: Krishobana (Slide-up with soft scale & blur reveal) */}
          <motion.h1
            initial={{ opacity: 0, y: 22, scale: 0.92, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.1, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="font-heart text-[#A97A47] font-normal leading-[1.0] tracking-wide drop-shadow-[0_1px_3px_rgba(255,255,255,0.8)]"
            style={{
              fontSize: 'clamp(2.35rem, 5.6vw, 4.5rem)',
            }}
          >
            Krishobana
          </motion.h1>
        </div>

        {/* 5. Bottom Section: SCROLL TO EXPLORE with Animated Floating Chevron */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.25, ease: 'easeOut' }}
          onClick={handleScrollDown}
          className="flex flex-col items-center justify-center cursor-pointer pointer-events-auto group pb-1"
        >
          <span className="font-cormorant text-[11px] sm:text-[12px] uppercase tracking-[0.26em] text-[#8C6538] font-semibold transition-colors duration-200 group-hover:text-[#5C4028] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]">
            SCROLL TO EXPLORE
          </span>

          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{
              duration: 2.0,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="mt-1"
          >
            <ChevronDown className="w-4 h-4 text-[#A97A47] transition-colors duration-200 group-hover:text-[#5C4028]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
