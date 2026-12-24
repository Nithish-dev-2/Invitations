import React, { useState } from 'react';
import { motion, type Variants } from 'framer-motion';

interface TimelineStep {
  number: string;
  title: string;
  subtitle: string;
}

const TIMELINE_STEPS: TimelineStep[] = [
  {
    number: '01',
    title: 'The Welcome',
    subtitle: 'Blessings from our loved ones',
  },
  {
    number: '02',
    title: 'Garland Exchange',
    subtitle: 'Two hearts unite as one',
  },
  {
    number: '03',
    title: 'The Sacred Knot',
    subtitle: 'An eternal bond of love',
  },
  {
    number: '04',
    title: 'Seven Steps',
    subtitle: 'Together, for a lifetime',
  },
  {
    number: '05',
    title: 'Wedding Feast',
    subtitle: 'Sharing joy with everyone',
  },
];

// Ambient golden sparks floating along the royal aisle
const AISLE_SPARKS = [
  { id: 1, x: 48, y: 75, size: 2.2, duration: 4.8, delay: 0.2, driftY: -35 },
  { id: 2, x: 52, y: 62, size: 1.8, duration: 5.4, delay: 0.8, driftY: -40 },
  { id: 3, x: 46, y: 50, size: 2.5, duration: 4.2, delay: 1.2, driftY: -32 },
  { id: 4, x: 54, y: 40, size: 1.9, duration: 5.0, delay: 0.5, driftY: -38 },
  { id: 5, x: 50, y: 82, size: 2.0, duration: 4.5, delay: 1.6, driftY: -30 },
];

export const TimelineSection: React.FC = () => {
  const [bgLoaded, setBgLoaded] = useState(false);

  // Staggered Entrance Animations
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.11,
        delayChildren: 0.08,
      },
    },
  };

  const childFadeVariants: Variants = {
    hidden: { opacity: 0, y: 12, filter: 'blur(3px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const lineVariants: Variants = {
    hidden: { opacity: 0, scaleY: 0 },
    visible: {
      opacity: 1,
      scaleY: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="wedding-timeline-section"
      className="timeline-section relative w-full min-h-[100svh] overflow-hidden select-none -mt-[1px] z-[4] m-0 p-0 max-w-none"
      style={{
        background: 'transparent',
      }}
    >
      {/* ── Background: Golden Aisle, Distant Devotion (Full Viewport Height) ── */}
      <div className="timeline-bg-layer absolute inset-0 w-full h-full pointer-events-none -z-10">
        <picture>
          <source srcSet="/invitation-11/assets/timeline/golden-aisle-wedding-ritual.webp" type="image/webp" />
          <img
            src="/invitation-11/assets/timeline/Golden Aisle Wedding Ritual.png"
            alt="Ram &amp; Sita Wedding Timeline"
            onLoad={() => setBgLoaded(true)}
            className={`w-full h-full block object-cover object-center transition-opacity duration-1000 ${
              bgLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            draggable={false}
          />
        </picture>

        {/* Floating Golden Sparks Along the Aisle */}
        {AISLE_SPARKS.map((spark) => (
          <motion.div
            key={spark.id}
            animate={{
              y: [0, spark.driftY, 0],
              opacity: [0.25, 0.85, 0.25],
              scale: [0.85, 1.25, 0.85],
            }}
            transition={{
              duration: spark.duration,
              repeat: Infinity,
              delay: spark.delay,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full pointer-events-none"
            style={{
              left: `${spark.x}%`,
              top: `${spark.y}%`,
              width: `${spark.size}px`,
              height: `${spark.size}px`,
              backgroundColor: '#FDE49E',
              boxShadow: `0 0 ${spark.size * 2.5}px rgba(246, 211, 109, 0.85)`,
            }}
          />
        ))}

        {/* Micro top seam fade from previous section (#300300) — does not touch sides */}
        <div
          className="absolute inset-x-0 top-0 h-8 sm:h-10 pointer-events-none"
          style={{
            background:
              'linear-gradient(to bottom, #300300 0%, rgba(48, 3, 0, 0.5) 40%, transparent 100%)',
          }}
        />

        {/* Soft bottom joining area velvet fade for smooth transition to venue section */}
        <div
          className="absolute inset-x-0 bottom-0 h-28 sm:h-36 pointer-events-none"
          style={{
            background:
              'linear-gradient(to bottom, transparent 0%, rgba(48, 3, 0, 0.35) 35%, rgba(48, 3, 0, 0.8) 70%, #300300 100%)',
          }}
        />
      </div>

      {/* ── 1. TOP HEADER BLOCK: "RAM & SITA", "Wedding Timeline", Subtitle ── */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="absolute top-[7%] sm:top-[8%] left-1/2 -translate-x-1/2 w-[min(85%,360px)] flex flex-col items-center text-center z-10"
      >
        {/* Narrow atmospheric fade behind header text only — leaves sides 100% visible */}
        <div
          className="absolute inset-y-[-6px] left-1/2 -translate-x-1/2 w-[240px] sm:w-[280px] pointer-events-none rounded-[28px] -z-10"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(48, 3, 0, 0.65) 0%, rgba(48, 3, 0, 0.28) 55%, transparent 85%)',
            filter: 'blur(7px)',
          }}
        />

        {/* "R A M   &   S I T A" Tracked Roman Eyebrow */}
        <motion.p
          variants={childFadeVariants}
          className="font-cinzel uppercase text-center select-none mb-1 sm:mb-1.5"
          style={{
            fontFamily: "'Cinzel', Georgia, serif",
            fontWeight: 600,
            fontSize: 'clamp(11px, 2.9vw, 13.5px)',
            letterSpacing: '0.36em',
            color: '#E2BF7A',
            textShadow: '0 1px 4px rgba(0,0,0,0.95)',
          }}
        >
          RAM &amp; SITA
        </motion.p>

        {/* "Wedding Timeline" Classical Editorial Serif Title */}
        <motion.h2
          variants={childFadeVariants}
          className="text-center select-none leading-[1.12] mb-1 sm:mb-1.5"
          style={{
            fontFamily: "'Playfair Display', 'Cormorant Garamond', Georgia, serif",
            fontWeight: 400,
            fontSize: 'clamp(32px, 8.2vw, 46px)',
            letterSpacing: '0.015em',
            color: '#FFF6DC',
            textShadow:
              '0 2px 10px rgba(0,0,0,0.95), 0 0 24px rgba(232,190,90,0.35)',
          }}
        >
          Wedding Timeline
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          variants={childFadeVariants}
          className="font-cormorant italic text-center select-none"
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontStyle: 'italic',
            fontWeight: 400,
            fontSize: 'clamp(13px, 3.4vw, 16px)',
            letterSpacing: '0.02em',
            color: '#E8D5B5',
            textShadow: '0 1px 4px rgba(0,0,0,0.95)',
          }}
        >
          A celebration of sacred traditions
        </motion.p>
      </motion.div>

      {/* ── 2. CENTRAL AISLE TIMELINE: Steps 01 to 05 ── */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="absolute top-[37%] sm:top-[38%] left-1/2 -translate-x-1/2 w-[min(76%,230px)] sm:w-[250px] flex flex-col items-center text-center z-10 pointer-events-none"
      >
        {/* Narrow atmospheric fade ONLY directly behind text — sides remain 100% fully visible */}
        <div
          className="absolute inset-y-[-8px] left-1/2 -translate-x-1/2 w-[190px] sm:w-[210px] pointer-events-none rounded-[28px] -z-10"
          style={{
            background:
              'radial-gradient(ellipse 80% 92% at 50% 50%, rgba(48, 3, 0, 0.78) 0%, rgba(48, 3, 0, 0.40) 55%, transparent 90%)',
            filter: 'blur(8px)',
          }}
        />

        {TIMELINE_STEPS.map((step, idx) => {
          const isLast = idx === TIMELINE_STEPS.length - 1;
          return (
            <React.Fragment key={step.number}>
              {/* Step Card: Number, Traditional English Title, Meaningful Subtitle */}
              <motion.div
                variants={childFadeVariants}
                className="flex flex-col items-center text-center select-none w-full"
              >
                {/* 01..05 Gold Numeral */}
                <span
                  className="font-cinzel select-none font-semibold leading-none mb-[2px] tracking-[0.16em]"
                  style={{
                    fontFamily: "'Cinzel', Georgia, serif",
                    fontSize: 'clamp(10.5px, 2.7vw, 12px)',
                    color: '#E5BE6C',
                    textShadow:
                      '0 2px 6px rgba(0,0,0,0.95), 0 0 10px rgba(229,190,108,0.3)',
                  }}
                >
                  ✦ {step.number} ✦
                </span>

                {/* Step Title */}
                <h3
                  className="select-none font-medium leading-tight mb-[1px] tracking-[0.012em]"
                  style={{
                    fontFamily:
                      "'Playfair Display', 'Cormorant Garamond', Georgia, serif",
                    fontSize: 'clamp(15.5px, 4vw, 18.5px)',
                    color: '#FFF8E7',
                    textShadow:
                      '0 2px 8px rgba(0,0,0,0.95), 0 0 16px rgba(0,0,0,0.85), 0 0 24px rgba(48,3,0,0.85)',
                  }}
                >
                  {step.title}
                </h3>

                {/* Subtitle */}
                <p
                  className="font-cormorant select-none leading-tight italic"
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontWeight: 400,
                    fontSize: 'clamp(11.5px, 2.8vw, 13px)',
                    color: '#E8D5B5',
                    textShadow:
                      '0 1px 6px rgba(0,0,0,0.95), 0 0 10px rgba(0,0,0,0.85)',
                  }}
                >
                  {step.subtitle}
                </p>
              </motion.div>

              {/* Compact Ornate Connecting Rule with Center Diamond Star */}
              {!isLast && (
                <motion.div
                  variants={lineVariants}
                  className="flex flex-col items-center justify-center my-1 sm:my-1.5 pointer-events-none"
                >
                  <div className="w-[1px] h-1.5 sm:h-2 bg-gradient-to-b from-[#C9A64D]/80 to-[#C9A64D]/35" />
                  <span className="text-[#E8CB75] text-[5.5px] sm:text-[6.5px] leading-none my-0.5 opacity-80 select-none">
                    ✦
                  </span>
                  <div className="w-[1px] h-1.5 sm:h-2 bg-gradient-to-b from-[#C9A64D]/35 to-[#C9A64D]/80" />
                </motion.div>
              )}
            </React.Fragment>
          );
        })}
      </motion.div>
    </section>
  );
};

export default TimelineSection;
