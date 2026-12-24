import React from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Navigation } from 'lucide-react';
import type { MarriageSectionCopy } from '../../weddingDetails';

interface MarriageContentProps {
  copy: MarriageSectionCopy;
  crestSrc: string;
}

/**
 * Shared champagne-gold horizontal hairline + center diamond separator inside the burgundy card.
 */
const GoldDiamondRule: React.FC<{ widthClass?: string }> = ({ widthClass = 'w-[58cqw]' }) => (
  <div
    data-marriage-divider
    aria-hidden="true"
    className={`flex ${widthClass} items-center justify-center gap-[1.8cqw]`}
  >
    <span className="h-[1px] flex-1 origin-right bg-gradient-to-l from-[#e7c583]/85 via-[#d8ad62]/45 to-transparent" />
    <span className="h-[1.5cqw] w-[1.5cqw] rotate-45 bg-[#ecd093] shadow-[0_0_6px_rgba(236,208,147,0.45)]" />
    <span className="h-[1px] flex-1 origin-left bg-gradient-to-r from-[#e7c583]/85 via-[#d8ad62]/45 to-transparent" />
  </div>
);

/**
 * Typography layout matching reference circular dome + velvet burgundy plaque:
 * - Upper Floral Gold-Rimmed Parchment Circle containing large italic "Feb 8" & diamond rule
 * - Velvet burgundy interior housing "THE MARRIAGE CEREMONY", "Marriage Time / 11 AM to 12 PM",
 *   and clickable "Marriage Venue / Peter & Paul Church / ( R.C. Chattipati, Omalur, Salem Dt. )"
 */
export const MarriageContent: React.FC<MarriageContentProps> = ({
  copy,
  crestSrc,
}) => {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 select-none text-center">
      {/* Top Circular Floral Gold-Rimmed Parchment Crest overlapping dome & burgundy border */}
      <div
        data-marriage-crest
        className="pointer-events-none absolute left-1/2 -translate-x-1/2"
        style={{
          top: '21.0%',
          width: '38.8cqw',
          aspectRatio: '646 / 720',
          marginLeft: '-0.3cqw',
        }}
      >
        <img
          src={crestSrc}
          alt=""
          loading="lazy"
          draggable={false}
          className="h-full w-full object-fill drop-shadow-[0_12px_26px_rgba(24,4,8,0.45)]"
        />

        {/* Heroic "Feb 8" & Gold Diamond Rule centered inside measured ring center (50.77%, 54.58%) */}
        <div
          className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center text-center"
          style={{
            left: '50.77%',
            top: '54.58%',
            width: '76%',
            height: '76%',
          }}
        >
          <p
            data-marriage-date
            className="whitespace-nowrap font-['Playfair_Display',Georgia,serif] text-[10.4cqw] font-bold leading-none tracking-[-0.015em] text-[#5c0e22] lining-nums drop-shadow-[0_1px_1px_rgba(255,250,240,0.6)]"
          >
            {copy.dateLabel}
          </p>

          <div
            data-marriage-divider
            aria-hidden="true"
            className="mt-[max(2.0cqw,1.0cqh)] flex w-[18cqw] items-center justify-center gap-[1.1cqw]"
          >
            <span className="h-[1px] flex-1 bg-gradient-to-l from-[#b3823b]/85 to-transparent" />
            <span className="h-[1.05cqw] w-[1.05cqw] rotate-45 bg-[#b3823b]" />
            <span className="h-[1px] flex-1 bg-gradient-to-r from-[#b3823b]/85 to-transparent" />
          </div>
        </div>
      </div>

      {/* Main Velvet Burgundy Rounded Card Typography & Action Pills (shifted gently up away from corner sprig) */}
      <div
        className="absolute inset-x-0 flex flex-col items-center justify-evenly px-[4.5cqw]"
        style={{ top: '42.0%', bottom: '14.6%' }}
      >
        {/* Block 1: "THE" (Cinzel 700 eyebrow) + single-line "Marriage Ceremony" (Ethereal hero heading) */}
        <header data-marriage-heading className="flex flex-col items-center text-center">
          <p className="font-['Cinzel',Georgia,serif] text-[2.65cqw] font-bold uppercase leading-none tracking-[0.32em] text-[#f2daaa]">
            {copy.crestKicker}
          </p>
          <h2 className="mt-[max(1.0cqw,0.5cqh)] whitespace-nowrap font-['Ethereal','Cormorant_Garamond',Georgia,serif] text-[8.35cqw] font-medium leading-[1.06] tracking-[-0.01em] text-[#f5dfb4] drop-shadow-[0_2px_6px_rgba(20,2,8,0.45)]">
            {copy.crestTitle}
          </h2>
        </header>

        <GoldDiamondRule widthClass="w-[54cqw]" />

        {/* Block 2: Marriage Time */}
        <div data-marriage-time className="flex flex-col items-center">
          <p className="font-['Playfair_Display',Georgia,serif] text-[4.15cqw] font-medium italic leading-tight text-[#e7c78e]">
            {copy.timeCaption}
          </p>
          <p className="mt-[max(0.85cqw,0.42cqh)] whitespace-nowrap font-['Playfair_Display',Georgia,serif] text-[6.55cqw] font-bold leading-none tracking-[0.01em] text-[#f8e2b6] lining-nums drop-shadow-[0_2px_8px_rgba(20,2,8,0.4)]">
            {copy.timeValue}
          </p>
        </div>

        <GoldDiamondRule widthClass="w-[54cqw]" />

        {/* Block 3: Marriage Venue */}
        <div data-marriage-venue className="flex flex-col items-center">
          <p className="font-['Playfair_Display',Georgia,serif] text-[4.15cqw] font-medium italic leading-tight text-[#e7c78e]">
            {copy.venueCaption}
          </p>

          <motion.a
            href={copy.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.985 }}
            aria-label={`Open ${copy.venueName}, ${copy.localityLine} in Google Maps`}
            className="pointer-events-auto mt-[max(0.85cqw,0.42cqh)] inline-flex flex-col items-center rounded-md px-[2cqw] py-[0.2cqw] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8c682]"
          >
            <h3 className="whitespace-nowrap font-['Playfair_Display',Georgia,serif] text-[6.75cqw] font-bold leading-[1.08] tracking-[-0.01em] text-[#fae6bd] transition-colors hover:text-[#fff7e8]">
              {copy.venueName}
            </h3>
            <p className="mt-[max(0.75cqw,0.38cqh)] whitespace-nowrap font-['Playfair_Display',Georgia,serif] text-[3.6cqw] font-medium italic leading-snug tracking-[0.005em] text-[#e6c68e]">
              {copy.localityLine}
            </p>
          </motion.a>
        </div>

        {/* Block 4: Twin Aligned Action Pills ("VIEW DIRECTION" & "ADD TO CALENDAR") */}
        <div
          data-marriage-actions
          className="pointer-events-auto mt-[max(1.0cqw,0.5cqh)] grid w-[85.5cqw] grid-cols-2 gap-[2cqw]"
        >
          <motion.a
            href={copy.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.025 }}
            whileTap={{ scale: 0.975 }}
            aria-label={`Get directions to ${copy.venueName} on Google Maps`}
            className="relative flex items-center justify-center gap-[1.15cqw] rounded-full border border-[#d6ab60]/90 bg-[#3a0715]/95 px-[1.8cqw] py-[max(2.95cqw,1.45cqh)] text-[#fcf1da] shadow-[0_6px_18px_rgba(14,2,6,0.48)] transition-colors hover:bg-[#4e0b1d] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8c682]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[3.5px] rounded-full border border-[#cfa153]/60"
            />
            <Navigation className="relative h-[3.5cqw] w-[3.5cqw] shrink-0 fill-[#d6ab60] text-[#d6ab60]" />
            <span className="relative whitespace-nowrap font-['Cinzel',Georgia,serif] text-[2.7cqw] font-bold uppercase leading-none tracking-[0.08em]">
              {copy.directionButtonLabel}
            </span>
          </motion.a>

          <motion.a
            href={copy.calendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.025 }}
            whileTap={{ scale: 0.975 }}
            aria-label={`Add Marriage Ceremony on ${copy.dateLabel} at ${copy.timeValue} to Google Calendar`}
            className="relative flex items-center justify-center gap-[1.15cqw] rounded-full border border-[#cfa155] bg-[#f7ecda] px-[1.8cqw] py-[max(2.95cqw,1.45cqh)] text-[#590e22] shadow-[0_6px_16px_rgba(18,2,6,0.34)] transition-colors hover:bg-[#fff7ea] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8c682]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[3.5px] rounded-full border border-[#cfa153]/40"
            />
            <CalendarDays className="relative h-[3.5cqw] w-[3.5cqw] shrink-0 text-[#590e22]" />
            <span className="relative whitespace-nowrap font-['Cinzel',Georgia,serif] text-[2.7cqw] font-bold uppercase leading-none tracking-[0.08em]">
              {copy.calendarButtonLabel}
            </span>
          </motion.a>
        </div>
      </div>
    </div>
  );
};
