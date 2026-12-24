import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
};

// ============================================================================
// NOVEMBER 2026 CALENDAR — Coded with circle highlights
// ============================================================================
const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
// November 2026 starts on Sunday (0) — 30 days
const NOV_START_DAY = 0; // Sunday
const NOV_DAYS = 30;
const HIGHLIGHTED = [15, 16]; // Wedding & Reception

const CalendarGrid: React.FC = () => {
  const cells: (number | null)[] = [];
  for (let i = 0; i < NOV_START_DAY; i++) cells.push(null);
  for (let d = 1; d <= NOV_DAYS; d++) cells.push(d);

  const rows: (number | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7));

  return (
    <div className="w-full select-none">
      {/* Month heading */}
      <div className="flex items-center justify-center gap-2 mb-3">
        <div className="flex-1 h-[1px] bg-[#C5A059]/50" />
        <span className="font-playfair text-[18px] min-[380px]:text-[20px] text-[#FFFDF9] font-medium tracking-wide">
          November 2026
        </span>
        <div className="flex-1 h-[1px] bg-[#C5A059]/50" />
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 mb-1">
        {DAYS.map((d) => (
          <div
            key={d}
            className="text-center font-manrope text-[9px] min-[380px]:text-[10px] font-bold uppercase tracking-wider text-[#C5A059] py-1"
          >
            {d}
          </div>
        ))}
      </div>

      {/* Date rows */}
      {rows.map((row, ri) => (
        <div key={ri} className="grid grid-cols-7">
          {row.map((day, ci) => {
            const isHighlighted = day !== null && HIGHLIGHTED.includes(day);
            const isWedding = day === 15;
            return (
              <div
                key={ci}
                className="flex flex-col items-center justify-center py-[3px] min-[380px]:py-1"
              >
                {day !== null ? (
                  <div
                    className={`relative flex items-center justify-center w-7 h-7 min-[380px]:w-8 min-[380px]:h-8 rounded-full transition-all ${
                      isHighlighted
                        ? isWedding
                          ? 'bg-[#C5A059] shadow-[0_0_10px_rgba(197,160,89,0.5)]'
                          : 'border-2 border-[#C5A059] bg-[#C5A059]/20'
                        : ''
                    }`}
                  >
                    <span
                      className={`font-playfair text-[13px] min-[380px]:text-[14px] leading-none font-medium ${
                        isHighlighted
                          ? isWedding
                            ? 'text-[#0C1B2E] font-bold'
                            : 'text-[#F3DEAC] font-bold'
                          : 'text-[#D8E4F2]/80'
                      }`}
                    >
                      {day}
                    </span>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      ))}

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 mt-3 pt-2 border-t border-[#C5A059]/30">
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded-full bg-[#C5A059]" />
          <span className="font-manrope text-[8.5px] uppercase tracking-wider text-[#C5A059] font-semibold">Wedding</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded-full border-2 border-[#C5A059] bg-[#C5A059]/20" />
          <span className="font-manrope text-[8.5px] uppercase tracking-wider text-[#C5A059] font-semibold">Reception</span>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// LUXURY LOVE CARD MODAL ASSETS & ORNAMENTS
// ============================================================================

// 1. Royal 3D Embossed Gold Wax Seal with Silk Ribbon Drape
const WaxSealHeart: React.FC = () => (
  <div className="relative flex flex-col items-center justify-center -mt-10 sm:-mt-12 mb-3 select-none">
    {/* Ribbon tails draped underneath the wax seal */}
    <svg
      viewBox="0 0 60 40"
      className="w-13 h-9 text-[#A8812B] -mb-4 z-0 filter drop-shadow-[0_2px_4px_rgba(12,27,46,0.25)]"
      fill="currentColor"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sealRibbonGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#DFC06A" />
          <stop offset="100%" stopColor="#8C6718" />
        </linearGradient>
      </defs>
      {/* Left ribbon tail */}
      <path d="M 23 0 L 13 36 L 21 30 L 27 35 L 27 0 Z" fill="url(#sealRibbonGrad)" opacity="0.95" />
      {/* Right ribbon tail */}
      <path d="M 37 0 L 47 36 L 39 30 L 33 35 L 33 0 Z" fill="url(#sealRibbonGrad)" opacity="0.95" />
    </svg>

    {/* The 3D Wax Seal Medallion */}
    <div className="relative z-10 w-15 h-15 sm:w-16 sm:h-16 rounded-full flex items-center justify-center shadow-[0_6px_20px_rgba(140,103,24,0.5),inset_0_2px_4px_rgba(255,255,255,0.7),inset_0_-2px_4px_rgba(0,0,0,0.35)] bg-gradient-to-br from-[#FFF2D4] via-[#D4AF37] to-[#8C6718] p-1 border border-[#FFF5D6]/90">
      {/* Inner stamped rim */}
      <div className="w-full h-full rounded-full border border-dashed border-[#FFF5D6]/70 flex items-center justify-center bg-gradient-to-tl from-[#9E751D] via-[#D4AF37] to-[#E9D18E] shadow-[inset_0_2px_5px_rgba(0,0,0,0.4)]">
        {/* Embossed Sacred Heart Motif */}
        <svg
          viewBox="0 0 24 24"
          className="w-6 h-6 sm:w-7 sm:h-7 text-[#FFF7E3] filter drop-shadow-[0_1px_2px_rgba(110,75,10,0.7)]"
          fill="currentColor"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </div>
    </div>
  </div>
);

// 2. Antique Baroque Corner Filigree Ornament
const CornerOrnament: React.FC<{ position: 'tl' | 'tr' | 'bl' | 'br' }> = ({ position }) => {
  const rotationClass = {
    tl: 'top-2.5 left-2.5',
    tr: 'top-2.5 right-2.5 -scale-x-100',
    bl: 'bottom-2.5 left-2.5 -scale-y-100',
    br: 'bottom-2.5 right-2.5 -scale-x-100 -scale-y-100',
  }[position];

  return (
    <svg
      viewBox="0 0 40 40"
      className={`absolute w-7 h-7 sm:w-8 sm:h-8 text-[#C5A059] opacity-85 pointer-events-none select-none ${rotationClass}`}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M 2 2 L 2 24 L 3.5 24 L 3.5 3.5 L 24 3.5 L 24 2 Z" opacity="0.6" />
      <path
        d="M 6 6 C 10 6, 14 10, 14 14 C 14 18, 10 20, 7 18 C 5 16, 6 13, 8 13 C 10 13, 11 15, 10 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <circle cx="5" cy="5" r="1.4" />
    </svg>
  );
};

// 3. Divider
const HeartFlourishDivider: React.FC = () => (
  <div className="flex items-center justify-center gap-2.5 my-3 sm:my-3.5 w-full max-w-[220px] mx-auto select-none">
    <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-[#C5A059] to-[#C5A059]" />
    <svg viewBox="0 0 24 16" className="w-5 h-3.5 text-[#C5A059] shrink-0" fill="currentColor">
      <path d="M 12 14 C 11 13, 5 9, 5 5 C 5 2.5, 7.5 1, 10 2 C 11.2 2.5, 11.8 3.5, 12 4 C 12.2 3.5, 12.8 2.5, 14 2 C 16.5 1, 19 2.5, 19 5 C 19 9, 13 13, 12 14 Z" />
    </svg>
    <div className="flex-1 h-[1px] bg-gradient-to-l from-transparent via-[#C5A059] to-[#C5A059]" />
  </div>
);

// ============================================================================
// MAIN SACRED BEGINNING COMPONENT
// ============================================================================

export const SacredBeginning: React.FC = () => {
  const [showLoveCard, setShowLoveCard] = useState(false);

  const addToCalendar = () => {
    const title = encodeURIComponent('Wedding Ceremony — M. Asan Abbas & H. Ayisha Safa');
    const details = encodeURIComponent(
      'Auspicious Wedding Ceremony of M. Asan Abbas & H. Ayisha Safa at Geo Palace Marriage Hall, Pudukottai, followed by Reception on Monday, 16 November 2026 at Sri Prakash Mahal, Trichy.'
    );
    const location = encodeURIComponent('Geo Palace Marriage Hall, Pudukottai, Tamil Nadu');
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=20261115T040000Z/20261115T160000Z&details=${details}&location=${location}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="sacred-beginning" className="relative w-full bg-[#052643] flex justify-center overflow-hidden">
      <motion.div {...reveal} className="relative w-full max-w-[440px] aspect-[941/1672] select-none mx-auto">
        {/* Full Section Background Template (Image fixed to section background) */}
        <img
          src="/invitation-4/assets/navy_gold_wedding_calendar_refined.png"
          alt="A Sacred Beginning - November 2026 Wedding Calendar"
          className="absolute inset-0 w-full h-full object-cover block pointer-events-none select-none z-0"
        />

        {/* Screen Reader & SEO Semantic Accessibility */}
        <div className="sr-only">
          <h2>A Sacred Beginning — Blessed by tradition. United in love.</h2>
          <p>
            With the timeless blessings of those who came before us, two loving families unite as one in love and sacred tradition.
          </p>
          <h3>November 2026 Calendar</h3>
          <p>Auspicious Wedding Ceremony on Sunday, 15 November 2026 and Reception on Monday, 16 November 2026.</p>
        </div>



        {/* ============================================================ */}
        {/* Buttons (Interactive Clickable Hitboxes with Hover Glow)    */}
        {/* ============================================================ */}
        {/* 1. ADD TO CALENDAR Button */}
        <button
          type="button"
          onClick={addToCalendar}
          aria-label="Add to Calendar — November 15, 2026"
          title="Add wedding ceremony to your Google Calendar"
          className="absolute z-20 transition-all duration-300 cursor-pointer rounded-md hover:bg-[#C5A059]/15 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#C5A059]/60"
          style={{
            top: '77.15%',
            left: '21.57%',
            width: '64.40%',
            height: '7.12%',
          }}
        />

        {/* 2. OPEN A CARD OF LOVE Button */}
        <button
          type="button"
          onClick={() => setShowLoveCard(true)}
          aria-label="Open a card of love"
          title="Open a card of love"
          className="absolute z-20 transition-all duration-300 cursor-pointer rounded-md hover:bg-[#C5A059]/15 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#C5A059]/60"
          style={{
            top: '87.32%',
            left: '11.26%',
            width: '77.47%',
            height: '8.85%',
          }}
        />
      </motion.div>

      {/* ============================================================ */}
      {/* Luxury Royal Love Card Modal                                  */}
      {/* ============================================================ */}
      <AnimatePresence>
        {showLoveCard && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#020A14]/85 backdrop-blur-md">
            {/* Ambient Candlelight Warm Golden Glow */}
            <div
              className="absolute w-[360px] sm:w-[440px] h-[460px] sm:h-[540px] rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(212, 175, 55, 0.22) 0%, rgba(197, 160, 89, 0.05) 55%, transparent 75%)',
              }}
              aria-hidden="true"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[390px] min-[420px]:max-w-[415px] bg-[#FFFDF9] text-[#0C1B2E] pt-2 pb-7 sm:pb-8 px-6 sm:px-8 rounded-2xl border-[1.5px] border-[#C5A059] shadow-[0_25px_70px_rgba(0,0,0,0.85),0_0_40px_rgba(197,160,89,0.22)] text-center overflow-visible"
            >
              {/* Inset Hairline Gold Border */}
              <div className="absolute inset-2 sm:inset-2.5 rounded-xl border border-[#C5A059]/45 pointer-events-none" />

              {/* 4 Antique Baroque Corner Ornaments */}
              <CornerOrnament position="tl" />
              <CornerOrnament position="tr" />
              <CornerOrnament position="bl" />
              <CornerOrnament position="br" />

              {/* Elegant Circular Close Button */}
              <button
                type="button"
                onClick={() => setShowLoveCard(false)}
                aria-label="Close Love Card"
                className="absolute top-3 right-3 z-30 w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-[#C5A059]/50 hover:border-[#0C1B2E] flex items-center justify-center text-[#8C6F3E] hover:text-[#0C1B2E] hover:bg-[#C5A059]/15 transition-all duration-300 cursor-pointer group"
              >
                <span className="text-xl sm:text-2xl font-light leading-none -mt-0.5 group-hover:rotate-90 transition-transform duration-300 block">
                  ×
                </span>
              </button>

              {/* Royal 3D Embossed Gold Wax Seal with Ribbons */}
              <WaxSealHeart />

              {/* Card Kicker */}
              <p className="font-manrope text-[9.5px] min-[390px]:text-[10px] uppercase font-semibold text-[#8C6F3E] tracking-[0.3em] mb-1.5 select-none">
                ✦ A Sacred Note of Love ✦
              </p>

              {/* Card Heading */}
              <h3 className="font-playfair text-[26px] min-[390px]:text-[29px] sm:text-[32px] text-[#0C1B2E] font-medium leading-tight m-0 select-none">
                Love brought us
                <span className="font-cormorant italic font-normal text-[#B89047] ml-2">here.</span>
              </h3>

              {/* Heart Flourish Divider Rule */}
              <HeartFlourishDivider />

              {/* The Love Message */}
              <div className="relative px-2 sm:px-3 my-3">
                <span
                  className="absolute -top-3 left-0 font-cormorant text-5xl sm:text-6xl text-[#C5A059]/20 leading-none select-none pointer-events-none font-serif"
                  aria-hidden="true"
                >
                  "
                </span>
                <p className="font-cormorant text-[16px] min-[390px]:text-[17.5px] sm:text-[18.5px] text-[#2C3E50] leading-[1.52] italic m-0 relative z-10">
                  Your presence and prayers will make our wedding sacred and eternally memorable. We eagerly await to celebrate this special day with you and your family.
                </p>
              </div>

              {/* Signature Section */}
              <div className="mt-5 pt-3.5 border-t border-[#C5A059]/35 flex flex-col items-center">
                <span className="font-cormorant italic text-[13.5px] sm:text-[14.5px] text-[#8C6F3E] tracking-wider mb-1">
                  With love &amp; gratitude,
                </span>
                <div className="flex items-center justify-center flex-nowrap whitespace-nowrap font-playfair text-[16px] min-[370px]:text-[17.5px] sm:text-[20px] font-semibold text-[#0C1B2E] tracking-tight leading-none my-1.5">
                  <span className="whitespace-nowrap">M. Asan Abbas</span>
                  <span className="font-cormorant italic font-normal text-[#C5A059] mx-2 text-[20px] min-[370px]:text-[22px] sm:text-[24px]">
                    &amp;
                  </span>
                  <span className="whitespace-nowrap">H. Ayisha Safa</span>
                </div>
                <span className="font-manrope text-[9px] min-[390px]:text-[9.5px] uppercase tracking-[0.25em] text-[#8C6F3E]/80 mt-1.5 font-medium">
                  November 15, 2026 • Pudukottai
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default SacredBeginning;
