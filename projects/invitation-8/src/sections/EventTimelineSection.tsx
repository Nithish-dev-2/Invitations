import React from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../data/weddingData';

// Custom refined luxury wedding icons
const GuestsIcon: React.FC = () => (
  <svg viewBox="0 0 28 28" fill="none" stroke="#D8B17C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 sm:w-7.5 sm:h-7.5">
    {/* Primary Guest */}
    <circle cx="10" cy="8" r="3.2" />
    <path d="M4 22v-1.5c0-2.8 2.5-5 5.5-5h1c3 0 5.5 2.2 5.5 5V22" />
    {/* Companion Guest */}
    <circle cx="18" cy="10" r="2.8" />
    <path d="M16 16.2c.7-.4 1.5-.7 2.4-.7 2.4 0 4.4 1.8 4.6 4.2V22" />
    {/* Welcome celebration sparkle */}
    <path d="M21.5 4.5v3M20 6h3" strokeWidth="1.2" />
    <circle cx="21.5" cy="6" r="0.6" fill="#D8B17C" />
  </svg>
);

const RingsIcon: React.FC = () => (
  <svg viewBox="0 0 28 28" fill="none" stroke="#D8B17C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 sm:w-7.5 sm:h-7.5">
    {/* Left Band (With Solitaire Diamond) */}
    <ellipse cx="10.5" cy="16" rx="4.5" ry="5.5" transform="rotate(-18 10.5 16)" />
    {/* Right Band (Interlocking Wedding Ring) */}
    <ellipse cx="17.5" cy="16" rx="4.5" ry="5.5" transform="rotate(18 17.5 16)" />
    {/* Diamond Solitaire on Left Ring */}
    <path d="M8.5 7.5L6.5 10.5h6L10.5 7.5z" fill="#D8B17C" fillOpacity="0.25" strokeWidth="1.3" />
    <path d="M6.5 10.5l3 3.5 3-3.5" strokeWidth="1.3" />
    <path d="M9.5 7.5v6.5" strokeWidth="1.0" />
    {/* Diamond sparkle rays */}
    <path d="M9.5 3.5v2.5M5.5 6l1.8 1.5M13.5 6l-1.8 1.5" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

const CheersIcon: React.FC = () => (
  <svg viewBox="0 0 28 28" fill="none" stroke="#D8B17C" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 sm:w-7.5 sm:h-7.5">
    {/* Left Champagne Flute */}
    <g transform="rotate(14 10 14)">
      <path d="M7 4h4.5l-.8 7c-.2 1.8-1.5 2.8-2.5 2.8s-2.3-1-2.5-2.8L5 4z" />
      <path d="M8.2 13.8V21M6 21h4.4" />
      <path d="M5.8 8h4.8" strokeWidth="0.9" strokeDasharray="1.5 1.5" />
    </g>
    {/* Right Champagne Flute */}
    <g transform="rotate(-14 18 14)">
      <path d="M16.5 4H21l-.8 7c-.2 1.8-1.5 2.8-2.5 2.8s-2.3-1-2.5-2.8L14.5 4z" />
      <path d="M17.8 13.8V21M15.5 21h4.4" />
      <path d="M15.3 8h4.8" strokeWidth="0.9" strokeDasharray="1.5 1.5" />
    </g>
    {/* Effervescent Clinking Sparkle Burst */}
    <path d="M14 4.5v3M12.5 6h3" strokeWidth="1.4" />
    <circle cx="14" cy="6" r="0.6" fill="#D8B17C" />
    <circle cx="11.5" cy="2.5" r="0.5" fill="#D8B17C" />
    <circle cx="16.5" cy="2.5" r="0.5" fill="#D8B17C" />
  </svg>
);

const ClocheIcon: React.FC = () => (
  <svg viewBox="0 0 28 28" fill="none" stroke="#D8B17C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 sm:w-7.5 sm:h-7.5">
    {/* Finial Loop Handle */}
    <circle cx="14" cy="6.5" r="1.6" />
    <path d="M14 8.1v1.4" strokeWidth="1.6" />
    {/* Polished Dome */}
    <path d="M4.5 18c.2-5.2 4.4-9.5 9.5-9.5s9.3 4.3 9.5 9.5" />
    <path d="M4 18.5h20" strokeWidth="1.8" />
    {/* Platter Base */}
    <path d="M2.5 21h23" strokeWidth="1.5" />
    <path d="M6 21v1.2c0 .8.8 1.4 1.8 1.4h12.4c1 0 1.8-.6 1.8-1.4V21" />
    {/* Gourmet Aroma Flourish */}
    <path d="M9.5 4.5c-.5-.8-.3-1.6.3-2.2" strokeWidth="1.1" />
    <path d="M18.5 4.5c.5-.8.3-1.6-.3-2.2" strokeWidth="1.1" />
  </svg>
);

const MusicNotesIcon: React.FC = () => (
  <svg viewBox="0 0 28 28" fill="none" stroke="#D8B17C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 sm:w-7.5 sm:h-7.5">
    {/* Left Beamed Note */}
    <ellipse cx="8.5" cy="18.5" rx="3" ry="2.2" fill="#D8B17C" transform="rotate(-15 8.5 18.5)" />
    <path d="M11 17.5V7.5" strokeWidth="1.6" />
    {/* Right Beamed Note */}
    <ellipse cx="19.5" cy="15.5" rx="3" ry="2.2" fill="#D8B17C" transform="rotate(-15 19.5 15.5)" />
    <path d="M22 14.5V4.5" strokeWidth="1.6" />
    {/* Double Beam */}
    <path d="M11 8.5l11-3" strokeWidth="2.4" />
    <path d="M11 12l11-3" strokeWidth="1.8" />
    {/* Party Sparkles */}
    <path d="M4.5 9v2.5M3.2 10.2h2.5" strokeWidth="1.1" />
    <path d="M24 18v2.5M22.8 19.2h2.5" strokeWidth="1.1" />
  </svg>
);

export const EventTimelineSection: React.FC = () => {
  const { timeline } = weddingData;

  const getIcon = (index: number) => {
    switch (index) {
      case 0:
        return <GuestsIcon />;
      case 1:
        return <RingsIcon />;
      case 2:
        return <CheersIcon />;
      case 3:
        return <ClocheIcon />;
      case 4:
        return <MusicNotesIcon />;
      default:
        return <RingsIcon />;
    }
  };

  return (
    <section
      id="timeline"
      className="relative z-20 w-full pt-8 sm:pt-10 pb-24 sm:pb-28 bg-[#321D20] text-[#F4E7DF] overflow-visible"
      aria-label="Event Timeline"
    >
      {/* Background Image: Burgundy Watercolor Mountain Wash */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img decoding="async"
          src="/invitation-8/assets/timeline-bg-mountain-wash.webp"
          alt="Burgundy Watercolor Mountain Wash Background"
          className="w-full h-full object-cover object-top"
          loading="lazy"
        />
        {/* Seamless Soft Fade from Invitation Section (#F4E7DF) into Mountain Wash Sky */}
        <div className="absolute top-0 left-0 right-0 h-16 sm:h-20 bg-gradient-to-b from-[#F4E7DF] via-[#F4E7DF]/60 to-transparent pointer-events-none" />

        {/* Smooth gradual transition into cream paper ONLY at the joining area on the right side:
            - Left side (0% to 42%) stays 100% untouched deep burgundy behind flowers
            - Right side dissolves into #F4E7DF with reduced, tighter fade height strictly at the seam */}
        <div
          className="absolute bottom-0 left-0 right-0 h-8 sm:h-10 pointer-events-none z-10"
          style={{
            background: 'linear-gradient(to bottom, transparent 0%, rgba(244, 231, 223, 0.35) 35%, rgba(244, 231, 223, 0.85) 75%, #F4E7DF 100%)',
            maskImage: 'linear-gradient(to right, transparent 0%, transparent 40%, black 72%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, transparent 40%, black 72%)',
          }}
        />
      </div>

      {/* =========================================================================
          Botanical Corner: Positioned at the Timeline and Details seam
          Vertically centered across the two sections (moderately sized)
          ========================================================================= */}
      <div className="absolute bottom-0 -left-4 sm:-left-6 translate-y-1/2 z-30 pointer-events-none w-[88%] sm:w-[82%] max-w-[480px] sm:max-w-[560px]">
        <img decoding="async"
          src="/invitation-8/assets/hero-botanical-corner.webp"
          alt="Burgundy and blush botanical floral corner"
          className="w-full h-auto object-contain object-left drop-shadow-[0_14px_32px_rgba(50,29,32,0.25)]"
          loading="lazy"
        />
      </div>

      <div className="relative z-20 max-w-xl mx-auto px-4 sm:px-8 flex flex-col items-center">
        {/* Section Heading: Event Timeline on single line, positioned elegantly in dark burgundy area */}
        <div className="flex flex-col items-center text-center mt-20 sm:mt-26 mb-8 sm:mb-10">
          <h2 className="font-editorial text-[38px] sm:text-[50px] md:text-[58px] text-white font-normal leading-tight tracking-normal drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)] whitespace-nowrap">
            Event Timeline
          </h2>
          <div className="w-14 sm:w-16 h-[2px] bg-[#D8B17C] mt-3.5 sm:mt-4 shadow-xs rounded-full" />
        </div>

        {/* Timeline Items List with centered alignment and circular icons */}
        <div className="relative w-full max-w-[340px] xs:max-w-[370px] sm:max-w-[430px] flex flex-col mx-auto">
          {/* Continuous Unbroken Gold Line — starts at first dot center and ends at last dot center (no gaps, no protrusion) */}
          <div className="absolute left-[54px] sm:left-[60px] -translate-x-1/2 top-[38px] bottom-[38px] sm:top-[44px] sm:bottom-[44px] w-[1px] bg-[#D8B17C]/60 pointer-events-none z-0" />

          {timeline.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="relative flex items-center w-full py-3.5 sm:py-4.5 group"
            >
              {/* Left Column: Time — refined Cormorant Garamond lining numerals */}
              <div className="w-[46px] sm:w-[52px] text-right shrink-0">
                <span className="font-numbers text-[16px] sm:text-[18px] font-medium text-[#F4E7DF] tracking-wider">
                  {event.time}
                </span>
              </div>

              {/* Middle Node on the line */}
              <div className="w-[16px] flex items-center justify-center shrink-0 relative z-10">
                <div className="w-1.5 h-1.5 rounded-full bg-[#D8B17C] shadow-[0_0_6px_rgba(216,177,124,0.8)]" />
              </div>

              {/* Circular Gold Icon Badge */}
              <div className="w-12 h-12 sm:w-13 sm:h-13 rounded-full border border-[#D8B17C]/80 flex items-center justify-center shrink-0 ml-2.5 sm:ml-3 bg-[#321D20]/60 backdrop-blur-xs shadow-[0_2px_12px_rgba(0,0,0,0.35)] transition-all duration-300 group-hover:scale-105 group-hover:border-[#D8B17C] group-hover:shadow-[0_0_16px_rgba(216,177,124,0.35)]">
                {getIcon(index)}
              </div>

              {/* Right Column: Title & Subtitle */}
              <div className="flex flex-col ml-3 sm:ml-3.5 flex-1 min-w-0 text-left">
                <h3 className="font-cormorant text-[17.5px] sm:text-[19px] font-normal text-white tracking-wide leading-tight group-hover:text-[#D8B17C] transition-colors whitespace-nowrap">
                  {event.title}
                </h3>
                <p className="mt-0.5 text-xs sm:text-[13px] text-[#E0D2C8] font-sans font-light leading-snug">
                  {event.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
