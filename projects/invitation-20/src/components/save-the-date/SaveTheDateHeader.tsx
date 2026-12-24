import React from 'react';

interface SaveTheDateHeaderProps {
  eyebrow: string;
  heading: string;
}

/**
 * Top ceremonial Save the Date header overlaid onto the hanging parchment scroll:
 * - Line-drawn maroon sacred lotus flanked by tapered maroon arrows (y ~ 5.0%..8.2%)
 * - "◄—— WE ARE GETTING MARRIED ——►" in deep olive serif (y ~ 10.2%)
 * - "Save the Date" in Yeseva One inside the painted cream scroll (y ~ 15.8%..23.5%)
 * - Symmetrical crimson flower & olive leaf vine beneath "Save the Date" (y ~ 23.6%..26.5%)
 */
export const SaveTheDateHeader: React.FC<SaveTheDateHeaderProps> = ({
  eyebrow,
  heading,
}) => {
  return (
    <header className="pointer-events-none absolute inset-0 z-20 select-none">
      {/* Top Maroon Lotus + Tapered Arrows + Eyebrow (y = 4.9% .. 12.8%) */}
      <div
        className="absolute inset-x-0 flex flex-col items-center px-[8cqw] text-center"
        style={{ top: '5.1%' }}
      >
        {/* Sacred Line-Drawn Lotus with Tapered Maroon Flanks */}
        <div data-std-lotus className="flex items-center justify-center gap-[2.6cqw]">
          <span
            aria-hidden="true"
            className="h-[1.6px] w-[8cqw] bg-gradient-to-l from-[#781610] via-[#781610]/70 to-transparent"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 64 36"
            className="h-[5.4cqw] w-auto text-[#781610]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Center petal */}
            <path d="M32 4 C36.5 11.5 36.8 21 32 30 C27.2 21 27.5 11.5 32 4 Z" />
            {/* Inner flanking petals */}
            <path d="M32 30 C23.8 26 20 17 21.5 9 C26.2 13.5 29.2 21.2 32 30 Z" />
            <path d="M32 30 C40.2 26 44 17 42.5 9 C37.8 13.5 34.8 21.2 32 30 Z" />
            {/* Outer petals */}
            <path d="M32 30.5 C20.5 28.5 14 22.5 12.8 15.5 C19 18 25.8 23.2 32 30.5 Z" />
            <path d="M32 30.5 C43.5 28.5 50 22.5 51.2 15.5 C45 18 38.2 23.2 32 30.5 Z" />
          </svg>
          <span
            aria-hidden="true"
            className="h-[1.6px] w-[8cqw] bg-gradient-to-r from-[#781610] via-[#781610]/70 to-transparent"
          />
        </div>

        {/* Tapered Arrowheads + "WE ARE GETTING MARRIED" */}
        <div
          data-std-eyebrow
          className="mt-[2.2cqw] flex items-center justify-center gap-[2.2cqw]"
        >
          <svg aria-hidden="true" viewBox="0 0 28 10" className="h-[1.5cqw] w-auto text-[#781610]" fill="currentColor">
            <path d="M0 5 L22 5 M19 2 L27 5 L19 8 Z" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          <p className="whitespace-nowrap font-['Playfair_Display',Georgia,serif] text-[2.95cqw] font-semibold uppercase leading-none tracking-[0.20em] text-[#2c3f14]">
            {eyebrow}
          </p>
          <svg aria-hidden="true" viewBox="0 0 28 10" className="h-[1.5cqw] w-auto text-[#781610]" fill="currentColor">
            <path d="M28 5 L6 5 M9 2 L1 5 L9 8 Z" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </div>
      </div>

      {/* Hanging Parchment Scroll Interior ("Save the Date" + Red Flower Vine) */}
      <div
        className="absolute flex flex-col items-center justify-center px-[4cqw] text-center"
        style={{
          left: '20.5%',
          width: '59%',
          top: '16.0%',
          height: '11.0%',
        }}
      >
        <h2
          data-std-heading
          className="couple-name-yeseva whitespace-nowrap text-[8.2cqw] leading-none tracking-[-0.015em] text-[#8e140d] [text-shadow:0_1px_0_rgba(255,244,218,0.65)]"
        >
          {heading}
        </h2>

        {/* Centered Red 5-Petal Blossom & Symmetrical Olive Leaf Vine */}
        <svg
          data-std-vine
          aria-hidden="true"
          viewBox="0 0 240 38"
          className="mt-[1.4cqw] h-[4.6cqw] w-auto"
          fill="none"
        >
          {/* Left & Right curling olive stems */}
          <path
            d="M110 20 C84 22, 58 24, 34 15 C24 11, 18 15, 22 20"
            stroke="#364a17"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M130 20 C156 22, 182 24, 206 15 C216 11, 222 15, 218 20"
            stroke="#364a17"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          {/* Olive leaves along left stem */}
          <ellipse cx="94" cy="14" rx="7" ry="3.2" transform="rotate(-24 94 14)" fill="#587324" />
          <ellipse cx="78" cy="24" rx="7.5" ry="3.4" transform="rotate(18 78 24)" fill="#4a631d" />
          <ellipse cx="64" cy="14" rx="7" ry="3.1" transform="rotate(-18 64 14)" fill="#628029" />
          <ellipse cx="48" cy="23" rx="6.5" ry="2.9" transform="rotate(24 48 23)" fill="#4f6b20" />
          {/* Olive leaves along right stem */}
          <ellipse cx="146" cy="14" rx="7" ry="3.2" transform="rotate(24 146 14)" fill="#587324" />
          <ellipse cx="162" cy="24" rx="7.5" ry="3.4" transform="rotate(-18 162 24)" fill="#4a631d" />
          <ellipse cx="176" cy="14" rx="7" ry="3.1" transform="rotate(18 176 14)" fill="#628029" />
          <ellipse cx="192" cy="23" rx="6.5" ry="2.9" transform="rotate(-24 192 23)" fill="#4f6b20" />
          {/* 5-petal crimson flower center */}
          <g transform="translate(120 19)">
            <circle cx="0" cy="-7" r="4.8" fill="#c61c16" />
            <circle cx="6.6" cy="-2.2" r="4.8" fill="#b41812" />
            <circle cx="4.1" cy="5.6" r="4.8" fill="#a81510" />
            <circle cx="-4.1" cy="5.6" r="4.8" fill="#b41812" />
            <circle cx="-6.6" cy="-2.2" r="4.8" fill="#c61c16" />
            <circle cx="0" cy="0" r="3.2" fill="#f3c14b" />
          </g>
        </svg>
      </div>
    </header>
  );
};
