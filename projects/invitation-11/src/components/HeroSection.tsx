import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, type Variants } from 'framer-motion';

interface HeroSectionProps {
  isOpen: boolean;
  audioRef?: React.RefObject<HTMLAudioElement | null>;
  isPlaying?: boolean;
  onToggleAudio?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ isOpen }) => {
  const [bgLoaded, setBgLoaded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Subtle scroll parallax (0 -> 25px on bg, 0 -> -12px on content)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0px', '25px']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0px', '-12px']);

  // Orchestrated Cinematic Entrance Variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.22,
        delayChildren: 0.15,
      },
    },
  };

  const glowVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: [0.8, 1.08, 1],
      transition: { duration: 2.2, ease: 'easeOut' },
    },
  };

  const eyebrowVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 28,
      filter: 'blur(10px)',
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      scale: 1,
      transition: {
        duration: 1.25,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const subtitleVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 16,
      filter: 'blur(6px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 1.25,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const namesGroupVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.16,
        delayChildren: 0.05,
      },
    },
  };

  const nameRamVariants: Variants = {
    hidden: {
      opacity: 0,
      x: -20,
      y: 18,
      filter: 'blur(8px)',
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      filter: 'blur(0px)',
      scale: 1,
      transition: {
        duration: 1.25,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const ampersandVariants: Variants = {
    hidden: {
      opacity: 0,
      scale: 0.35,
      filter: 'blur(6px)',
      rotate: -20,
    },
    visible: {
      opacity: 1,
      scale: 1,
      filter: 'blur(0px)',
      rotate: 0,
      transition: {
        duration: 1.1,
        ease: [0.34, 1.56, 0.64, 1],
      },
    },
  };

  const nameSitaVariants: Variants = {
    hidden: {
      opacity: 0,
      x: 20,
      y: 18,
      filter: 'blur(8px)',
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      filter: 'blur(0px)',
      scale: 1,
      transition: {
        duration: 1.25,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="hero-section wedding-hero relative w-full min-h-[100svh] overflow-hidden select-none bg-[#8c3901] m-0 p-0 max-w-none z-[1]"
    >
      {/* 1. Background image: Traditional Indian Wedding Garlanding Ceremony (Full viewport height, uncropped composition) */}
      <motion.div
        style={{ y: bgY }}
        initial={{ scale: 1.025 }}
        animate={isOpen ? { scale: 1 } : { scale: 1.025 }}
        transition={{ duration: 2.2, ease: 'easeOut' }}
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <picture>
          <source srcSet="/invitation-11/assets/hero/traditional-garlanding-hero-bg.webp" type="image/webp" />
          <img
            src="/invitation-11/assets/hero/Traditional Indian Wedding Garlanding Ceremony.png"
            alt=""
            onLoad={() => setBgLoaded(true)}
            className={`hero-background w-full h-full object-cover object-center transition-opacity duration-1000 ${bgLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            draggable={false}
          />
        </picture>
      </motion.div>

      {/* 2. Unique Grand Cinema Typography: Floating directly on the central staircase canvas */}
      <motion.div
        style={{ y: contentY }}
        variants={containerVariants}
        initial="hidden"
        animate={isOpen ? 'visible' : 'hidden'}
        className="hero-content absolute z-[5] top-[19.5%] sm:top-[20.5%] left-1/2 -translate-x-1/2 w-[min(92%,480px)] flex flex-col items-center text-center pointer-events-none"
      >
        {/* Soft atmospheric radial candleglow behind typography for contrast without blocking staircase */}
        <motion.div
          variants={glowVariants}
          className="absolute -inset-x-12 -inset-y-8 pointer-events-none rounded-[50px] -z-10"
          style={{
            background:
              'radial-gradient(ellipse 75% 65% at 50% 50%, rgba(35,12,5,0.45) 0%, rgba(35,12,5,0.18) 55%, transparent 85%)',
            filter: 'blur(10px)',
          }}
        />

        {/* ── Main Invitation Heading: "YOU’RE INVITED" (Marcellus Regular) ── */}
        <motion.div
          variants={eyebrowVariants}
          className="hero-eyebrow uppercase select-none text-center whitespace-nowrap mb-[10px] sm:mb-[12px]"
          style={{
            fontFamily: "'Marcellus', Georgia, serif",
            fontWeight: 400,
            fontSize: 'clamp(24px, 6.8vw, 32px)',
            letterSpacing: '0.08em',
            lineHeight: 1.2,
            color: '#F6E6B1',
          }}
        >
          YOU’RE INVITED
        </motion.div>

        {/* ── Supporting Line: "for the marriage of" flanked by thin gold rules ── */}
        <motion.div
          variants={subtitleVariants}
          className="hero-supporting-line select-none text-center whitespace-nowrap mb-[8px] sm:mb-[10px]"
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontStyle: 'italic',
            fontWeight: 400,
            fontSize: 'clamp(18px, 5vw, 21px)',
            letterSpacing: 'normal',
            lineHeight: 1.3,
            color: '#F4DCA3',
          }}
        >
          <span>for the wedding of</span>
        </motion.div>

        {/* ── Primary Couple Names: "Ram   &   Sita" (Luxury high-fashion editorial serif: Bellagia) ── */}
        <motion.div
          variants={namesGroupVariants}
          className="couple-names flex items-center justify-center gap-3.5 sm:gap-5 select-none whitespace-nowrap"
        >
          {/* Ram */}
          <motion.span
            variants={nameRamVariants}
            className="inline-block font-bellagia font-normal leading-[1.25] pt-0.5 pb-1 select-none tracking-wide"
            style={{
              fontFamily: "'Bellagia', 'Playfair Display', Georgia, serif",
              fontSize: 'clamp(46px, 13vw, 72px)',
              background:
                'linear-gradient(180deg, #FFFBE8 0%, #F5DE9B 25%, #E2BA55 50%, #FFF2BB 75%, #C28722 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter:
                'drop-shadow(0 3px 6px rgba(0,0,0,0.85)) drop-shadow(0 0 20px rgba(232,190,90,0.4))',
            }}
          >
            Ram
          </motion.span>

          {/* Simple elegant ampersand */}
          <motion.span
            variants={ampersandVariants}
            className="inline-block font-bellagia font-normal leading-[1.25] pt-0.5 pb-1 select-none px-1"
            style={{
              fontFamily: "'Bellagia', 'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(34px, 9vw, 50px)',
              background:
                'linear-gradient(180deg, #FFFBE8 0%, #F5DE9B 25%, #E2BA55 50%, #FFF2BB 75%, #C28722 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter:
                'drop-shadow(0 3px 6px rgba(0,0,0,0.85)) drop-shadow(0 0 16px rgba(232,190,90,0.35))',
            }}
          >
            &amp;
          </motion.span>

          {/* Sita */}
          <motion.span
            variants={nameSitaVariants}
            className="inline-block font-bellagia font-normal leading-[1.25] pt-0.5 pb-1 select-none tracking-wide"
            style={{
              fontFamily: "'Bellagia', 'Playfair Display', Georgia, serif",
              fontSize: 'clamp(46px, 13vw, 72px)',
              background:
                'linear-gradient(180deg, #FFFBE8 0%, #F5DE9B 25%, #E2BA55 50%, #FFF2BB 75%, #C28722 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter:
                'drop-shadow(0 3px 6px rgba(0,0,0,0.85)) drop-shadow(0 0 20px rgba(232,190,90,0.4))',
            }}
          >
            Sita
          </motion.span>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
