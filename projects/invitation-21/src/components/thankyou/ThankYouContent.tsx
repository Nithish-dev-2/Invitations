import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import type { ThankYouSectionCopy } from '../../weddingDetails';

interface ThankYouContentProps {
  copy: ThankYouSectionCopy;
  groomDisplayName: string;
  brideDisplayName: string;
  onBackToTop?: () => void;
  onJumpToSection?: (sectionId: string) => void;
}

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'] as const;

// Exact Sunday-first calendar grid for February 2027 (Feb 1 = Mon -> index 1, 28 days)
const FEBRUARY_2027_CELLS: (number | null)[] = [
  null, 1, 2, 3, 4, 5, 6,
  7, 8, 9, 10, 11, 12, 13,
  14, 15, 16, 17, 18, 19, 20,
  21, 22, 23, 24, 25, 26, 27,
  28, null, null, null, null, null, null,
];

/**
 * Editorial Save-the-Date February 2027 Calendar sized symmetrically for the central plaque:
 * - "SAVE THE DATE" / "February" (Ethereal) / spaced "2 0 2 7"
 * - Highlighted Day 7 (Reception · gold ringed pill, links to #reception)
 * - Highlighted Day 8 (Marriage · velvet burgundy gold-rimmed crest circle, links to #marriage)
 */
const SaveTheDateCalendar: React.FC<{
  eyebrow: string;
  month: string;
  year: string;
  onJumpToSection?: (sectionId: string) => void;
}> = ({ eyebrow, month, year, onJumpToSection }) => {
  const spacedYear = year.split('').join(' ');

  return (
    <div
      data-ty-calendar
      className="flex w-[69cqw] flex-col items-center text-center"
    >
      <p className="whitespace-nowrap font-['Cinzel',Georgia,serif] text-[2.25cqw] font-bold uppercase leading-none tracking-[0.28em] text-[#8a5b1f]">
        {eyebrow}
      </p>

      <h3 className="mt-[max(0.75cqw,0.38cqh)] whitespace-nowrap font-['Ethereal','Cormorant_Garamond',Georgia,serif] text-[7.2cqw] font-medium leading-none tracking-[-0.01em] text-[#5c0e22]">
        {month}
      </h3>

      <p className="mt-[max(0.7cqw,0.35cqh)] whitespace-nowrap font-['Cinzel',Georgia,serif] text-[2.6cqw] font-bold leading-none tracking-[0.24em] text-[#8a5b1f] lining-nums">
        {spacedYear}
      </p>

      {/* Delicate Hairline Gold Rule with Tiny Center Diamond */}
      <div aria-hidden="true" className="my-[max(1.3cqw,0.65cqh)] flex w-[32cqw] items-center justify-center gap-[1.1cqw]">
        <span className="h-[1px] flex-1 bg-gradient-to-l from-[#cfa155]/85 to-transparent" />
        <span className="h-[0.9cqw] w-[0.9cqw] rotate-45 border border-[#b87e28]" />
        <span className="h-[1px] flex-1 bg-gradient-to-r from-[#cfa155]/85 to-transparent" />
      </div>

      {/* 7-Column Weekday Headers + Month Grid */}
      <div className="grid w-full grid-cols-7 gap-y-[max(0.95cqw,0.48cqh)]">
        {WEEKDAYS.map((day, idx) => (
          <span
            key={`${day}-${idx}`}
            className="font-['Cinzel',Georgia,serif] text-[2.3cqw] font-bold leading-none text-[#8a5b1f]"
          >
            {day}
          </span>
        ))}

        {FEBRUARY_2027_CELLS.map((dateNum, idx) => {
          if (dateNum === null) {
            return <span key={`empty-${idx}`} aria-hidden="true" />;
          }

          if (dateNum === 7) {
            return (
              <div key={dateNum} className="flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => onJumpToSection?.('reception')}
                  aria-label="Feb 7 Reception — jump to Reception section"
                  className="pointer-events-auto flex h-[5.5cqw] w-[5.5cqw] cursor-pointer items-center justify-center rounded-full border border-[#b88433] bg-[#f7e5cc]/95 font-['Playfair_Display',Georgia,serif] text-[3.15cqw] font-bold leading-none text-[#5c0e22] lining-nums shadow-xs transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c89646]"
                >
                  7
                </button>
              </div>
            );
          }

          if (dateNum === 8) {
            return (
              <div key={dateNum} className="flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => onJumpToSection?.('marriage')}
                  aria-label="Feb 8 Marriage — jump to Marriage section"
                  className="pointer-events-auto relative flex h-[5.75cqw] w-[5.75cqw] cursor-pointer items-center justify-center rounded-full border border-[#cfa155] bg-[#5c0e22] font-['Playfair_Display',Georgia,serif] text-[3.2cqw] font-bold leading-none text-[#fdf3e1] lining-nums shadow-[0_2px_10px_rgba(68,10,24,0.32)] transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c89646]"
                >
                  8
                </button>
              </div>
            );
          }

          return (
            <span
              key={dateNum}
              className="flex h-[5.4cqw] items-center justify-center font-['Playfair_Display',Georgia,serif] text-[3.2cqw] font-medium leading-none text-[#4e1d28] lining-nums"
            >
              {dateNum}
            </span>
          );
        })}
      </div>

      {/* Minimal Micro-Key */}
      <p className="mt-[max(1.25cqw,0.62cqh)] whitespace-nowrap font-['Playfair_Display',Georgia,serif] text-[2.55cqw] font-medium italic leading-none text-[#7a4b1e]">
        7 · Reception &nbsp;&bull;&nbsp; 8 · Marriage
      </p>
    </div>
  );
};

/**
 * Keepsake Thank You closing composition nested inside the sculpted ivory/gold arch plaque:
 * - Upper arch crown: "WITH GRATEFUL HEARTS" -> "Thank You"
 * - Balanced 2-line gratitude note
 * - Well-proportioned interactive Save the Date February 2027 calendar
 * - Stacked "Luke Fernando & Esther Philominal" signature + "↑ BACK TO TOP" pill
 * - Velvet burgundy arch website footer bar
 */
export const ThankYouContent: React.FC<ThankYouContentProps> = ({
  copy,
  groomDisplayName,
  brideDisplayName,
  onBackToTop,
  onJumpToSection,
}) => {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 select-none text-center">
      {/* Main Keepsake Plaque Zone (y = 14.6% .. 85.8%, clean crown headroom & compact intro rhythm) */}
      <div
        className="absolute inset-x-0 flex flex-col items-center justify-evenly px-[14cqw]"
        style={{ top: '14.6%', bottom: '14.2%' }}
      >
        {/* Unified Opening Header + Gold Diamond Rule + 2-Line Blessing (tight compact gaps) */}
        <div className="flex flex-col items-center">
          <header className="flex flex-col items-center">
            <p
              data-ty-eyebrow
              className="whitespace-nowrap font-['Cinzel',Georgia,serif] text-[2.55cqw] font-bold uppercase leading-none tracking-[0.26em] text-[#281217]"
            >
              {copy.eyebrow}
            </p>

            <h2
              data-ty-heading
              className="relative mt-[max(1.2cqw,0.6cqh)] inline-block overflow-hidden whitespace-nowrap px-[1.4cqw] font-['Ethereal','Cormorant_Garamond',Georgia,serif] text-[11.5cqw] font-medium leading-[1.04] tracking-[-0.015em] text-[#5c0e22]"
            >
              <span>{copy.heading}</span>
              <span
                data-ty-heading-sheen
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-[30%] opacity-0 mix-blend-screen"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(255, 248, 224, 0.72) 50%, transparent 100%)',
                }}
              />
            </h2>
          </header>

          {/* Ornamental Gold Diamond Rule */}
          <div
            data-ty-rule
            aria-hidden="true"
            className="mt-[max(2.0cqw,1.0cqh)] flex w-[38cqw] items-center justify-center gap-[1.5cqw]"
          >
            <span className="h-[1px] flex-1 origin-right bg-gradient-to-l from-[#b87e28]/85 to-transparent" />
            <span className="h-[1.15cqw] w-[1.15cqw] rotate-45 bg-[#b87e28]" />
            <span className="h-[1px] flex-1 origin-left bg-gradient-to-r from-[#b87e28]/85 to-transparent" />
          </div>

          {/* Balanced Narrow 2-Line Gratitude Note */}
          <p
            data-ty-message
            className="mt-[max(2.0cqw,1.0cqh)] font-['Playfair_Display',Georgia,serif] text-[3.35cqw] font-medium leading-[1.46] text-[#2d171c]"
          >
            {copy.gratitudeLines.map((line) => (
              <span key={line} className="block whitespace-nowrap">
                {line}
              </span>
            ))}
          </p>
        </div>

        {/* Block 3: Save The Date Mini Calendar */}
        <SaveTheDateCalendar
          eyebrow={copy.calendarEyebrow}
          month={copy.calendarMonth}
          year={copy.calendarYear}
          onJumpToSection={onJumpToSection}
        />

        {/* Block 4: Stacked Couple Sign-Off & "Back to Top" Pill */}
        <div data-ty-signoff className="flex max-w-[52cqw] flex-col items-center">
          <p className="font-['Cinzel',Georgia,serif] text-[1.95cqw] font-bold uppercase leading-none tracking-[0.26em] text-[#7a4b1e]">
            {copy.signOffLabel}
          </p>

          <div className="mt-[max(1.35cqw,0.68cqh)] flex flex-col items-center">
            <p className="whitespace-nowrap font-['Ethereal','Cormorant_Garamond',Georgia,serif] text-[5.2cqw] font-medium leading-[1.06] tracking-[-0.01em] text-[#5c0e22]">
              {groomDisplayName}
            </p>
            <div aria-hidden="true" className="my-[max(0.65cqw,0.32cqh)] flex items-center justify-center gap-[1.3cqw]">
              <span className="h-[1px] w-[7cqw] bg-gradient-to-l from-[#b87e28]/70 to-transparent" />
              <span className="font-['Cormorant_Garamond',Georgia,serif] text-[3.1cqw] font-semibold italic leading-none text-[#8a5b1f]">
                &amp;
              </span>
              <span className="h-[1px] w-[7cqw] bg-gradient-to-r from-[#b87e28]/70 to-transparent" />
            </div>
            <p className="whitespace-nowrap font-['Ethereal','Cormorant_Garamond',Georgia,serif] text-[5.2cqw] font-medium leading-[1.06] tracking-[-0.01em] text-[#5c0e22]">
              {brideDisplayName}
            </p>
          </div>

          {onBackToTop && (
            <motion.button
              type="button"
              onClick={onBackToTop}
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.96 }}
              className="pointer-events-auto relative mt-[max(2.35cqw,1.18cqh)] inline-flex cursor-pointer items-center justify-center gap-[1.3cqw] rounded-full border border-[#d6ab60]/90 bg-[#470918] px-[5.2cqw] py-[max(1.65cqw,0.82cqh)] font-['Cinzel',Georgia,serif] text-[2.15cqw] font-bold uppercase tracking-[0.18em] text-[#f6deb0] shadow-[0_6px_18px_rgba(44,6,14,0.32)] transition-colors hover:bg-[#5e0d21] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c89646]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-[3px] rounded-full border border-[#cfa153]/55"
              />
              <ArrowUp className="relative h-[2.45cqw] w-[2.45cqw] stroke-[2.2]" />
              <span className="relative">{copy.backToTopLabel}</span>
            </motion.button>
          )}
        </div>
      </div>

      {/* Bottom Velvet Burgundy Dome Footer Band (y = 91.2%..100%) */}
      <footer
        data-ty-footer
        className="pointer-events-auto absolute inset-x-0 bottom-0 flex flex-col items-center justify-center gap-[0.65cqw] px-[8cqw] pb-[0.6%]"
        style={{ top: '91.2%' }}
      >
        <p className="whitespace-nowrap font-['Cinzel',Georgia,serif] text-[2.25cqw] font-bold uppercase leading-none tracking-[0.22em] text-[#f5dfb4]">
          {copy.footerHashtag}
          <span className="mx-[1.6cqw] text-[#d8ae61]">•</span>
          {copy.footerTagline}
        </p>
        <p className="whitespace-nowrap font-['Playfair_Display',Georgia,serif] text-[2.25cqw] font-medium italic leading-none text-[#e7ca96]/85">
          {copy.footerSubline}
        </p>
      </footer>
    </div>
  );
};
