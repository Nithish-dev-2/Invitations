import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { WEDDING_DATA } from '../data/invitationData';

export const CelebrationSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Two stacked frosted glass cards start off-screen below and glide up to overlap the couple
  const cardsY = useTransform(scrollYProgress, [0, 0.14, 0.76, 1], ['115%', '115%', '0%', '0%']);

  return (
    <section
      ref={containerRef}
      id="celebration-welcome"
      className="relative z-40 w-full h-[175svh] select-none bg-[#FAEEE1]"
    >
      {/* ── STICKY 100SVH VIEWPORT ── */}
      <div className="sticky top-0 w-full h-[100svh] min-h-[640px] max-h-[1020px] overflow-hidden flex flex-col bg-[#FAEEE1]">
        {/* Background: Warm Islamic Arch Couple Illustration */}
        <img
          src="/invitation-12/assets/celebration/warm_islamic_arch_couple.png"
          alt="Warm Islamic Arch Couple - Wedding Celebration"
          className="absolute inset-0 w-full h-full object-cover object-[center_72%] pointer-events-none select-none"
          loading="eager"
        />

        {/* Top Cream Fade: Completely dissolves the top dome/crescent line behind the headline */}
        <div
          className="absolute inset-0 z-[5] pointer-events-none"
          style={{
            background:
              'linear-gradient(to bottom, #FAEEE1 0%, #FAEEE1 14.5%, rgba(250, 238, 225, 0.96) 19.5%, rgba(250, 238, 225, 0.65) 27%, rgba(250, 238, 225, 0) 37%)',
          }}
        />
        {/* Subtle side-edge cream vignette in upper zone so outer artwork border lines vanish */}
        <div
          className="absolute inset-x-0 top-0 h-[38%] z-[5] pointer-events-none"
          style={{
            background:
              'linear-gradient(to right, rgba(250, 238, 225, 0.85) 0%, transparent 7%, transparent 93%, rgba(250, 238, 225, 0.85) 100%)',
          }}
        />

        {/* ── TOP TEXT BLOCK: "We can't wait to celebrate with you." ── */}
        <div className="relative z-10 w-full px-7 sm:px-10 pt-9 sm:pt-11 flex flex-col items-center text-center">
          <h2 className="font-cormorant text-[clamp(2.5rem,9.2vw,3.85rem)] text-[#1A1410] font-normal leading-[1.06] tracking-wide select-none">
            We can't wait
          </h2>
          <h2 className="font-cormorant text-[clamp(2.5rem,9.2vw,3.85rem)] text-[#1A1410] font-normal leading-[1.06] tracking-wide select-none">
            to celebrate
          </h2>
          <h2 className="font-cormorant italic text-[clamp(2.5rem,9.2vw,3.85rem)] text-[#8B6914] font-normal leading-[1.10] tracking-wide select-none">
            with you.
          </h2>

          {/* Fine diamond divider */}
          <div className="flex items-center gap-2.5 mt-3.5">
            <span className="w-10 h-[1px] bg-[#8B6914]/45" />
            <svg viewBox="0 0 10 10" className="w-2 h-2 fill-[#8B6914]/70">
              <polygon points="5,0.5 9.5,5 5,9.5 0.5,5" />
            </svg>
            <span className="w-10 h-[1px] bg-[#8B6914]/45" />
          </div>
        </div>

        {/* ── TWO STACKED FROSTED GLASS CARDS (Scroll UP to overlap couple lower half) ── */}
        <motion.div
          style={{ y: cardsY }}
          className="absolute inset-x-0 bottom-0 z-20 px-4 sm:px-6 pb-5 sm:pb-7 flex flex-col items-center gap-2.5 sm:gap-3 pointer-events-none"
        >
          {/* Card 1: Blessing Message */}
          <div className="pointer-events-auto w-full max-w-[400px] rounded-[14px] bg-[#EFE8E1]/76 backdrop-blur-lg border border-white/55 shadow-[0_8px_28px_rgba(32,22,14,0.10)] px-5 py-4 sm:px-6 sm:py-5">
            <p className="font-cormorant text-[clamp(0.98rem,3.1vw,1.15rem)] text-[#2A1D13]/92 font-normal leading-[1.48] text-center select-none">
              Your presence, prayers and blessings will make this beginning all the more meaningful. We look forward to sharing the joy of our Nikkah with you.
            </p>
          </div>

          {/* Card 2: Couple Signature + Date + Monogram */}
          <div className="pointer-events-auto w-full max-w-[400px] rounded-[14px] bg-[#DDD4CC]/82 backdrop-blur-lg border border-white/45 shadow-[0_8px_28px_rgba(32,22,14,0.12)] px-5 py-3.5 sm:px-6 sm:py-4 flex flex-col items-center text-center">
            <p className="font-cormorant text-[clamp(1.12rem,3.5vw,1.34rem)] text-[#1E150F] font-normal tracking-wide select-none">
              <span>{WEDDING_DATA.groom.fullName}</span>
              <span className="italic text-[#6B5439] mx-2">&amp;</span>
              <span>{WEDDING_DATA.bride.fullName}</span>
            </p>
            <p className="font-cinzel text-[9.5px] sm:text-[10.5px] tracking-[0.28em] text-[#4E3E30]/90 font-medium uppercase mt-1 select-none">
              24.07.2027
            </p>
            <p className="font-cormorant italic text-[14px] sm:text-[15px] tracking-[0.22em] text-[#5C4A38]/85 mt-2.5 select-none">
              S &middot; A
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CelebrationSection;
