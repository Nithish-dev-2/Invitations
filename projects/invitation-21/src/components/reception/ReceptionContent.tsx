import React from 'react';
import { motion } from 'framer-motion';
import type { ReceptionSectionCopy } from '../../weddingDetails';

interface ReceptionContentProps {
  copy: ReceptionSectionCopy;
}

/**
 * Typography composition aligned strictly inside the Reception Stationery zones:
 * - Upper sky (10.6%..23.2%): Eyebrow & "Reception" display header above painted swirl
 * - Quote band (28.8%..35.4%): Italicized evening welcome between swirl & diamond rule
 * - Ribboned wax card (41.4%..56.6%): Tilted -1.5deg "Feb 7" & "( 7.30 PM to 9.00 PM )"
 * - Venue band (67.2%..79.4%): Clickable "Police Community Hall" + full address opening Google Maps
 */
export const ReceptionContent: React.FC<ReceptionContentProps> = ({ copy }) => {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 select-none text-center">
      {/* Upper Header: AN EVENING OF CELEBRATION + Reception (above gold swirl at 24.2%) */}
      <header
        className="absolute inset-x-0 flex flex-col items-center justify-center px-[10cqw]"
        style={{ top: '10.6%', bottom: '76.5%' }}
      >
        <p
          data-rec-eyebrow
          className="whitespace-nowrap font-['Cinzel',Georgia,serif] text-[2.7cqw] font-bold uppercase leading-none tracking-[0.25em] text-[#241016]"
        >
          {copy.eyebrow}
        </p>

        <h2
          data-rec-heading
          className="relative mt-[max(1.8cqw,1.0cqh)] inline-block overflow-hidden whitespace-nowrap px-[1.4cqw] font-['Ethereal','Cormorant_Garamond',Georgia,serif] text-[11.2cqw] font-medium leading-[1.06] tracking-[-0.015em] text-[#5a0e21]"
        >
          <span>{copy.heading}</span>
          <span
            data-rec-heading-sheen
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-[30%] opacity-0 mix-blend-screen"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255, 248, 224, 0.72) 50%, transparent 100%)',
            }}
          />
        </h2>
      </header>

      {/* Sentiment Quote between Painted Gold Swirl (28.5%) and Diamond Rule (36.4%) */}
      <div
        className="absolute inset-x-0 flex flex-col items-center justify-center px-[12cqw]"
        style={{ top: '28.8%', bottom: '64.6%' }}
      >
        <p className="font-['Playfair_Display',Georgia,serif] text-[3.4cqw] font-medium italic leading-[1.34] text-[#2e171d]">
          {copy.sentimentLines.map((line) => (
            <span key={line} data-rec-sentiment className="block whitespace-nowrap">
              {line}
            </span>
          ))}
        </p>
      </div>

      {/* Wax-Sealed Tilted Parchment Card Interior ("Feb 7" & "( 7.30 PM to 9.00 PM )") */}
      <div
        className="absolute flex flex-col items-center justify-center px-[2cqw]"
        style={{
          left: '25.5%',
          width: '51.5%',
          top: '41.4%',
          height: '15.2%',
          transform: 'rotate(-1.5deg)',
        }}
      >
        <p
          data-rec-date
          className="relative inline-block overflow-hidden whitespace-nowrap px-[1cqw] font-['Playfair_Display',Georgia,serif] text-[11.2cqw] font-bold leading-[1.02] tracking-[-0.015em] text-[#5a0e21]"
        >
          <span>{copy.dateLabel}</span>
          <span
            data-rec-card-sheen
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-[30%] opacity-0 mix-blend-screen"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255, 248, 224, 0.72) 50%, transparent 100%)',
            }}
          />
        </p>

        <p
          data-rec-time
          className="mt-[max(1.4cqw,0.85cqh)] whitespace-nowrap font-['Playfair_Display',Georgia,serif] text-[3.75cqw] font-semibold leading-none tracking-[0.01em] text-[#281319]"
        >
          {copy.timeRangeLabel}
        </p>
      </div>

      {/* Venue Details cleanly below Location Pin Divider (66.4%) & above Bottom Rule (80.6%) */}
      <div
        className="absolute inset-x-0 flex flex-col items-center justify-center px-[8cqw]"
        style={{ top: '67.2%', bottom: '20.6%' }}
      >
        <motion.a
          href={copy.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${copy.venueName} location in Google Maps`}
          whileHover={{ scale: 1.015 }}
          whileTap={{ scale: 0.985 }}
          transition={{ type: 'spring', stiffness: 360, damping: 24 }}
          style={{ textDecoration: 'none' }}
          className="pointer-events-auto inline-flex flex-col items-center rounded-xl px-[2cqw] py-[0.8cqw] no-underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8f5f22]"
        >
          <h3
            data-rec-venue
            style={{ textDecoration: 'none' }}
            className="whitespace-nowrap font-['Playfair_Display',Georgia,serif] text-[5.45cqw] font-bold leading-[1.12] tracking-[-0.01em] text-[#5a0e21]"
          >
            {copy.venueName}
          </h3>

          <p
            style={{ textDecoration: 'none' }}
            className="mt-[max(1.1cqw,0.65cqh)] font-['Playfair_Display',Georgia,serif] text-[3.0cqw] font-medium leading-[1.35] text-[#29141a]"
          >
            {copy.addressLines.map((line) => (
              <span key={line} data-rec-address className="block whitespace-nowrap">
                {line}
              </span>
            ))}
          </p>
        </motion.a>
      </div>
    </div>
  );
};
