/**
 * WeddingDetails.tsx — Save The Date, Wedding Date Panel, Subha Muhurtham & Venue
 * Preserves the full 928x1695 artwork naturally at exact portrait proportions
 * (~380x694 at 380px wide) with proportional container-query scaling (cqw / %)
 * aligned to exact landmark coordinates, top-edge parchment feathering into
 * Families above, and bottom maroon blend into Saptapadi below.
 */
import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import { prefersReducedMotion } from '../gsap';
import { ASSETS, CEREMONY_TIME, VENUE, mapLink } from '../weddingDetails';

const GOOGLE_CALENDAR_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' +
  encodeURIComponent('Wedding of Harikumar & Dr. Muvileswari') +
  '&dates=20270310T021500Z/20270310T040100Z&location=' +
  encodeURIComponent(`${VENUE.name}, ${VENUE.address}`) +
  '&details=' +
  encodeURIComponent('Subha Muhurtham (10:15 AM - 12:01 PM) followed by wedding reception & feast.');

/** Exact 278x103 scalloped-corner double-gold hairline plaque surrounding the date panel */
const DatePanelFrame: React.FC = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 278 103"
    preserveAspectRatio="none"
    className="pointer-events-none absolute inset-0 h-full w-full"
  >
    {/* Outer double hairline with inward concave corner curves */}
    <path
      d="M 14,1.5 L 264,1.5 A 12.5,12.5 0 0 0 276.5,14 L 276.5,89 A 12.5,12.5 0 0 0 264,101.5 L 14,101.5 A 12.5,12.5 0 0 0 1.5,89 L 1.5,14 A 12.5,12.5 0 0 0 14,1.5 Z"
      fill="rgba(255, 250, 236, 0.34)"
      stroke="#c7953c"
      strokeWidth="1.1"
    />
    {/* Inner parallel hairline */}
    <path
      d="M 16.5,4.8 L 261.5,4.8 A 14.5,14.5 0 0 0 273.2,16.5 L 273.2,86.5 A 14.5,14.5 0 0 0 261.5,98.2 L 16.5,98.2 A 14.5,14.5 0 0 0 4.8,86.5 L 4.8,16.5 A 14.5,14.5 0 0 0 16.5,4.8 Z"
      fill="none"
      stroke="#c7953c"
      strokeOpacity="0.62"
      strokeWidth="0.65"
    />
  </svg>
);

export const WeddingDetails: React.FC = () => {
  const reducedMotion = prefersReducedMotion();

  const reveal = (delay: number) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 8 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.15 },
          transition: { duration: 0.58, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="details"
      aria-label="Wedding Details — Date, Muhurtham Timing & Venue"
      className="relative isolate -mt-px flex w-full justify-center overflow-hidden bg-[#fde8be]"
    >
      {/* Full uncropped 928:1695 portrait invitation canvas (~380x694 at 380px width) */}
      <div
        data-details-canvas
        className="relative w-full max-w-[30rem] shrink-0 overflow-hidden"
        style={{
          aspectRatio: '928 / 1695',
          containerType: 'inline-size',
          background:
            'linear-gradient(180deg, #fde8be 0%, #fde8be 12%, transparent 22%, transparent 88%, #fee3ad 96%, #fee3ad 100%)',
        }}
      >
        {/* Text-free wedding artwork (top & bottom maroon fades feathered smoothly into ivory parchment) */}
        <img
          src={ASSETS.details}
          alt="Golden ivory wedding invitation parchment featuring South Indian groom tying sacred mangalsutra thaali around bride's neck"
          loading="lazy"
          className="pointer-events-none block h-full w-full select-none"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, transparent 4.0%, rgba(0,0,0,0.45) 5.5%, rgba(0,0,0,0.88) 7.0%, #000 8.5%, #000 94.2%, rgba(0,0,0,0.45) 96.4%, transparent 98.4%)',
            maskImage:
              'linear-gradient(to bottom, transparent 0%, transparent 4.0%, rgba(0,0,0,0.45) 5.5%, rgba(0,0,0,0.88) 7.0%, #000 8.5%, #000 94.2%, rgba(0,0,0,0.45) 96.4%, transparent 98.4%)',
          }}
        />

        {/* Delicate diamond-tipped gold rules flanking centered top kolam */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[27%] top-[6.2%] flex items-center justify-between"
        >
          <span className="flex w-[22%] items-center">
            <span className="h-[0.7cqw] w-[0.7cqw] shrink-0 rotate-45 bg-[#d5a147]/80" />
            <span className="h-[0.2cqw] flex-1 bg-gradient-to-r from-[#d5a147]/80 to-transparent" />
          </span>
          <span className="flex w-[22%] items-center">
            <span className="h-[0.2cqw] flex-1 bg-gradient-to-l from-[#d5a147]/80 to-transparent" />
            <span className="h-[0.7cqw] w-[0.7cqw] shrink-0 rotate-45 bg-[#d5a147]/80" />
          </span>
        </div>

        {/* Golden hibiscus & red buds floral branch emerging from left inner gold rail above Save The Date */}
        <motion.img
          src={ASSETS.hibiscusBranch}
          alt=""
          aria-hidden="true"
          loading="lazy"
          {...reveal(0.02)}
          data-hibiscus-branch
          className="pointer-events-none absolute left-[1.55%] top-[7.4%] z-10 w-[41.8%] select-none drop-shadow-[0_2px_4px_rgba(92,42,10,0.16)]"
        />

        {/* 1. Heading Block — Left-aligned beside Thaali couple */}
        <motion.p
          {...reveal(0.04)}
          className="font-['Cormorant_Garamond',serif] absolute left-[10.26%] top-[18.01%] z-10 text-[3.056cqw] font-semibold uppercase leading-none tracking-[0.23em] text-[#690D23]"
        >
          Save The Date
        </motion.p>

        <motion.h2
          {...reveal(0.08)}
          className="font-['Cormorant_Garamond',serif] absolute left-[9.21%] top-[22.33%] z-10 text-[11.25cqw] font-bold leading-[0.98] tracking-[-0.028em] text-[#690D23]"
        >
          <span data-wedding-word>Wedding</span>
          <br />
          Details
        </motion.h2>

        <motion.p
          {...reveal(0.12)}
          className="tamil absolute left-[10.00%] top-[35.30%] z-10 whitespace-nowrap text-[4.167cqw] font-normal leading-[1.3] tracking-normal text-[#690D23]"
        >
          திருமண நிகழ்வுகள்
        </motion.p>

        {/* 2. Date Panel — 278x103 frame at x=22, y=288 leaving right gold foliage visible */}
        <motion.div
          {...reveal(0.16)}
          data-date-panel
          className="absolute left-[5.79%] top-[41.49%] z-10 h-[14.84%] w-[73.16%]"
        >
          <DatePanelFrame />

          {/* Dominant "10" upright lining numerals centered between x=22 and separator at x=146 */}
          <div className="absolute inset-y-0 left-0 flex w-[44.60%] items-center justify-center">
            <span
              data-date-digits
              className="font-['Cormorant_Garamond',serif] text-[30.85cqw] font-bold leading-[0.72] tracking-[-0.075em] text-[#690D23]"
              style={{ fontVariantNumeric: 'lining-nums tabular-nums', fontFeatureSettings: '"lnum" 1' }}
            >
              10
            </span>
          </div>

          {/* Thin vertical separator at x=146 (44.60% inside 278px frame) */}
          <span
            aria-hidden="true"
            data-date-sep
            className="absolute left-[44.60%] top-[17%] h-[66%] w-[0.3cqw] bg-[#690D23]/65"
          />

          {/* Left-aligned "Wednesday" above "March 2027" at x=160 (49.64% inside 278px frame) */}
          <div
            className="font-['Cormorant_Garamond',serif] absolute inset-y-0 left-[49.64%] right-[3%] flex flex-col justify-center text-left text-[6.05cqw] font-semibold leading-[1.15] tracking-[0em] text-[#690D23]"
            style={{ fontVariantNumeric: 'lining-nums', fontFeatureSettings: '"lnum" 1' }}
          >
            <p className="whitespace-nowrap">Wednesday</p>
            <p className="whitespace-nowrap">March 2027</p>
          </div>
        </motion.div>

        {/* 3. Muhurtham — Left-aligned at x=39 */}
        <motion.p
          {...reveal(0.22)}
          className="font-['Cormorant_Garamond',serif] absolute left-[10.26%] top-[59.36%] z-10 text-[3.056cqw] font-semibold uppercase leading-none tracking-[0.23em] text-[#690D23]"
        >
          Subha Muhurtham
        </motion.p>

        <motion.p
          {...reveal(0.26)}
          data-muhurtham-time
          className="font-['Cormorant_Garamond',serif] absolute left-[10.26%] top-[62.82%] z-10 whitespace-nowrap text-[6.85cqw] font-semibold leading-tight tracking-[0.025em] text-[#690D23]"
          style={{ fontVariantNumeric: 'lining-nums', fontFeatureSettings: '"lnum" 1' }}
        >
          {CEREMONY_TIME}
        </motion.p>

        {/* Fine gold divider with small central kolam spanning x=39 to x=304 at y=484 */}
        <motion.div
          {...reveal(0.3)}
          data-details-divider
          aria-hidden="true"
          className="absolute left-[10.26%] top-[69.73%] z-10 flex w-[69.74%] -translate-y-1/2 items-center gap-[2.2cqw]"
        >
          <span className="h-[0.22cqw] flex-1 bg-gradient-to-r from-[#c7953c]/40 via-[#c7953c]/80 to-[#c7953c]" />
          <svg
            viewBox="0 0 36 22"
            className="h-[4.2cqw] w-[6.8cqw] shrink-0 text-[#c7953c]"
            fill="none"
          >
            <path d="M18,2 Q22,8 18,11 Q14,8 18,2 Z" stroke="currentColor" strokeWidth="1.2" />
            <path d="M18,20 Q22,14 18,11 Q14,14 18,20 Z" stroke="currentColor" strokeWidth="1.2" />
            <path d="M7,11 Q13,7 18,11 Q13,15 7,11 Z" stroke="currentColor" strokeWidth="1.2" />
            <path d="M29,11 Q23,7 18,11 Q23,15 29,11 Z" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="18" cy="11" r="1.5" fill="currentColor" />
          </svg>
          <span className="h-[0.22cqw] flex-1 bg-gradient-to-l from-[#c7953c]/40 via-[#c7953c]/80 to-[#c7953c]" />
        </motion.div>

        {/* 4. Venue — Left-aligned at x=39 */}
        <motion.p
          {...reveal(0.34)}
          className="font-['Cormorant_Garamond',serif] absolute left-[10.26%] top-[73.62%] z-10 text-[3.056cqw] font-semibold uppercase leading-none tracking-[0.23em] text-[#690D23]"
        >
          Venue
        </motion.p>

        <motion.h3
          {...reveal(0.38)}
          data-venue-name
          className="font-['Cormorant_Garamond',serif] absolute left-[10.26%] top-[76.79%] z-10 whitespace-nowrap text-[7.778cqw] font-bold leading-none tracking-[0em] text-[#690D23]"
        >
          {VENUE.name}
        </motion.h3>

        <motion.p
          {...reveal(0.4)}
          data-venue-address
          className="font-['Outfit',sans-serif] absolute left-[10.26%] top-[81.55%] z-10 whitespace-nowrap text-[3.333cqw] font-light leading-snug text-[#690D23]/90"
        >
          Jalan Sultan Azlan Shah, Kuala Lumpur
        </motion.p>

        {/* 5. Buttons — One row at y=605, h=39px; Get Directions x=28 w=163, Add Calendar x=200 w=152 */}
        <motion.a
          {...reveal(0.44)}
          href={mapLink}
          target="_blank"
          rel="noopener noreferrer"
          data-btn-directions
          className="absolute left-[7.37%] top-[87.17%] z-10 flex h-[5.62%] w-[42.89%] items-center justify-center gap-[1.5cqw] rounded-full border border-[#d68616]/75 font-['Cormorant_Garamond',serif] text-[4.167cqw] font-semibold text-[#3d0a16] shadow-[0_4px_14px_rgba(190,118,22,0.28)] transition-transform active:scale-[0.98]"
          style={{
            background: 'linear-gradient(180deg, #fcc552 0%, #f5a623 100%)',
          }}
        >
          <MapPin className="h-[4.1cqw] w-[4.1cqw] shrink-0 text-[#3d0a16]" strokeWidth={1.8} />
          <span className="whitespace-nowrap">Get Directions</span>
        </motion.a>

        <motion.a
          {...reveal(0.44)}
          href={GOOGLE_CALENDAR_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-btn-calendar
          className="absolute left-[52.63%] top-[87.17%] z-10 flex h-[5.62%] w-[40.00%] items-center justify-center gap-[1.5cqw] rounded-full border border-[#690D23]/80 bg-[#fff8e6]/35 font-['Cormorant_Garamond',serif] text-[4.167cqw] font-semibold text-[#690D23] transition-colors hover:bg-[#fff8e6]/70 active:scale-[0.98]"
        >
          <Calendar className="h-[3.9cqw] w-[3.9cqw] shrink-0 text-[#690D23]" strokeWidth={1.7} />
          <span className="whitespace-nowrap">Add Calendar</span>
        </motion.a>
      </div>
    </section>
  );
};
