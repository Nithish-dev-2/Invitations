import React from 'react';

interface GalleryHeaderProps {
  heading: string;
  subheading: string;
}

/**
 * Top ceremonial header for the Our Gallery section:
 * - Centered antique gold Kolam motif accented with deep red lotus buds
 * - "Our Gallery" in Yeseva One (.couple-name-yeseva) matching Hero & Save the Date
 * - "Our story, frame by frame." in smaller dark teal italic serif
 */
export const GalleryHeader: React.FC<GalleryHeaderProps> = ({ heading, subheading }) => {
  return (
    <header
      className="pointer-events-none absolute inset-x-0 z-20 flex flex-col items-center px-[6cqw] text-center select-none"
      style={{ top: '4.6%' }}
    >
      {/* Small Gold Kolam with Red Lotus Buds */}
      <div data-gallery-kolam className="flex items-center justify-center gap-[2.2cqw]">
        <span
          data-gallery-kolam-rule
          className="h-[1.2px] w-[7cqw] origin-right rounded-full bg-gradient-to-l from-[#b87b22]/85 to-transparent"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 120 42"
          className="h-[6.2cqw] w-auto drop-shadow-[0_1px_1px_rgba(255,244,210,0.45)]"
          fill="none"
        >
          {/* Left & Right Gold Kolam Loops */}
          <path
            data-gallery-kolam-path
            d="M38 22 C28 12, 18 28, 30 30 C40 31, 48 22, 60 22 C72 22, 80 31, 90 30 C102 28, 92 12, 82 22"
            stroke="#c6831e"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            data-gallery-kolam-path
            d="M46 22 C52 12, 68 12, 74 22 C68 32, 52 32, 46 22 Z"
            stroke="#c6831e"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Gold Kolam Pulli Dots */}
          <circle data-gallery-kolam-dot cx="29" cy="22" r="2" fill="#d39228" />
          <circle data-gallery-kolam-dot cx="91" cy="22" r="2" fill="#d39228" />
          <circle data-gallery-kolam-dot cx="60" cy="34.5" r="1.8" fill="#c6831e" />

          {/* Center Red Lotus Bud */}
          <g data-gallery-kolam-lotus>
            <path d="M60 4 C64 11, 64.5 18, 60 23.5 C55.5 18, 56 11, 60 4 Z" fill="#951912" />
            <path d="M60 23 C54 19.5, 51.5 13, 53 8.5 C56.5 11.5, 58.8 17, 60 23 Z" fill="#ab1e15" opacity="0.92" />
            <path d="M60 23 C66 19.5, 68.5 13, 67 8.5 C63.5 11.5, 61.2 17, 60 23 Z" fill="#ab1e15" opacity="0.92" />
          </g>

          {/* Flanking Small Red Lotus Buds */}
          <path data-gallery-kolam-lotus d="M22 14 C25 18, 25 22.5, 22 25.5 C19 22.5, 19 18, 22 14 Z" fill="#951912" opacity="0.88" />
          <path data-gallery-kolam-lotus d="M98 14 C101 18, 101 22.5, 98 25.5 C95 22.5, 95 18, 98 14 Z" fill="#951912" opacity="0.88" />
        </svg>
        <span
          data-gallery-kolam-rule
          className="h-[1.2px] w-[7cqw] origin-left rounded-full bg-gradient-to-r from-[#b87b22]/85 to-transparent"
        />
      </div>

      {/* Main Heading — Yeseva One matching Hero couple names & Save the Date */}
      <h2
        data-gallery-heading
        className="couple-name-yeseva relative mt-[1.4cqw] inline-block overflow-hidden whitespace-nowrap pb-[0.08em] text-[9.6cqw] leading-[1.12] tracking-[-0.015em] text-[#8b170e] [text-shadow:0_1px_0_rgba(255,244,218,0.65)]"
      >
        <span>{heading}</span>
        <span
          data-gallery-heading-sheen
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[34%] -skew-x-12 opacity-0 mix-blend-screen"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255, 248, 214, 0.72) 50%, transparent 100%)',
          }}
        />
      </h2>

      {/* Subheading — Smaller dark teal italic type */}
      <p
        data-gallery-sub
        className="mt-[1.6cqw] whitespace-nowrap font-['Playfair_Display',serif] text-[3.55cqw] font-semibold italic leading-none tracking-[0.02em] text-[#173836]"
      >
        {subheading}
      </p>
    </header>
  );
};
