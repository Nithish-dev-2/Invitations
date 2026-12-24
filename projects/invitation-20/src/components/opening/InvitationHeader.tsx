import React from 'react';
import { KolamMotif } from './KolamMotif';

interface InvitationHeaderProps {
  heading: string;
  subheading: string;
  groomName: string;
  brideName: string;
}

/**
 * Upper parchment typography composition:
 * - Centered traditional maroon Kolam motif (no outer full-card border)
 * - "YOU'RE INVITED" & "to the wedding of" matching the reference slab/typewriter look
 * - Couple names exclusively rendered in Berkshire Swash with vintage ochre drop shadow
 */
export const InvitationHeader: React.FC<InvitationHeaderProps> = ({
  heading,
  subheading,
  groomName,
  brideName,
}) => {
  return (
    <header className="flex w-full flex-col items-center px-[4cqw] text-center select-none">
      {/* Traditional Kambi Kolam ornament */}
      <div data-header-kolam className="mb-[2.8cqw] flex justify-center">
        <KolamMotif className="h-[9.6cqw]" />
      </div>

      {/* Main Eyebrow — exact phrasing & chunky vintage slab styling */}
      <p
        data-header-item
        className="font-['BioRhyme','Arvo',serif] text-[4.85cqw] font-extrabold uppercase leading-none tracking-[0.22em] text-[#0c333b] [text-shadow:0_1px_0_rgba(255,236,200,0.45)]"
      >
        {heading}
      </p>

      {/* Secondary line — vintage typewriter regular */}
      <p
        data-header-item
        className="mt-[1.6cqw] font-['Courier_Prime',monospace] text-[3.95cqw] font-normal leading-none tracking-[0.06em] text-[#113b42]"
      >
        {subheading}
      </p>

      {/* Couple Names — Yeseva One, diagonally staggered (groom left, bride right) */}
      <h1
        aria-label={`${groomName} and ${brideName}`}
        className="mt-[7.8cqw] flex w-full flex-col items-center leading-[0.98]"
      >
        <span className="block pr-[14cqw]">
          <span
            data-header-name
            className="couple-name-yeseva block text-[15.2cqw] tracking-[-0.015em] text-[#951912]"
            style={{
              textShadow: '0 1px 0 rgba(255, 224, 168, 0.35), 2.5px 3.5px 0 #e6af49',
            }}
          >
            {groomName}
          </span>
        </span>
        <span className="mt-[0.18em] block pl-[18cqw]">
          <span
            data-header-name
            className="couple-name-yeseva inline-flex items-baseline justify-center gap-[0.14em] text-[15.2cqw] tracking-[-0.015em] text-[#951912]"
            style={{
              textShadow: '0 1px 0 rgba(255, 224, 168, 0.35), 2.5px 3.5px 0 #e6af49',
            }}
          >
            <span className="text-[0.74em] leading-none -translate-y-[0.04em]">&amp;</span>
            <span>{brideName}</span>
          </span>
        </span>
      </h1>
    </header>
  );
};
