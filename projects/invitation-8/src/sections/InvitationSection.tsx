import React from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../data/weddingData';
import { RevealOnScroll } from '../components/RevealOnScroll';

export const InvitationSection: React.FC = () => {
  const { invitation, couple, assets } = weddingData;

  return (
    <section
      id="story"
      className="relative z-20 w-full pt-28 sm:pt-36 pb-4 sm:pb-6 bg-[#F4E7DF] text-[#321D20] overflow-visible"
      aria-label="Invitation Letter"
    >
      {/* =========================================================================
          Botanical Corner: Positioned at the Hero and Invitation seam
          Vertically centered across the two sections and always visible
          ========================================================================= */}
      <div className="absolute top-0 -left-5 sm:-left-7 -translate-y-1/2 z-30 pointer-events-none w-[116%] sm:w-[106%] max-w-[620px] sm:max-w-[740px]">
        <img decoding="async"
          src="/invitation-8/assets/hero-botanical-corner.webp"
          alt="Burgundy and blush botanical floral corner"
          className="w-full h-auto object-contain object-left drop-shadow-[0_18px_40px_rgba(50,29,32,0.28)]"
          loading="lazy"
        />
      </div>

      {/* Subtle organic paper texture overlay with smooth bottom fade to pure #F4E7DF */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40 mix-blend-multiply"
        style={{
          backgroundImage: `url(${assets.paperTexture})`,
          backgroundSize: '400px 400px',
          backgroundRepeat: 'repeat',
          WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
          maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
        }}
      />

      {/* Content Container: Left-aligned editorial layout shifted comfortably right */}
      <div className="relative z-20 max-w-md mx-auto pl-12 sm:pl-16 pr-6 sm:pr-8 flex flex-col items-start text-left">
        {/* Editorial Heading: You're Invited with gold accent bar */}
        <RevealOnScroll className="w-full flex flex-col items-start text-left">
          <h2 className="font-editorial text-4xl sm:text-5xl text-[#321D20] font-normal leading-[1.08] tracking-tight drop-shadow-xs">
            You're
            <br />
            Invited
          </h2>

          <div className="w-12 sm:w-14 h-[2px] bg-[#D8B17C] mt-3.5 mb-5 shadow-xs" />
        </RevealOnScroll>

        {/* Heartfelt Message */}
        <RevealOnScroll delay={0.2} className="w-full">
          <p className="font-sans text-[15px] sm:text-base text-[#5A4540] font-normal leading-[1.65] max-w-sm">
            {invitation.message}
          </p>
        </RevealOnScroll>

        {/* Handwritten Style Signature using Brother Signature font on a single row */}
        <RevealOnScroll delay={0.35} className="mt-5 w-full flex justify-start overflow-visible">
          <p className="font-brother-signature text-[38px] sm:text-[48px] text-[#6F2335] font-normal leading-relaxed tracking-wide whitespace-nowrap select-none">
            {couple.groom} &amp; {couple.bride}
          </p>
        </RevealOnScroll>
      </div>
    </section>
  );
};
