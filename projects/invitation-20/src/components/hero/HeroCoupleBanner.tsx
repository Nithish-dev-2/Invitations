import React from 'react';

interface HeroCoupleBannerProps {
  eyebrow: string;
  groomName: string;
  brideName: string;
  familyLine: string;
}

/**
 * Open sunlit wall typography for the Hero section matching the Garlanded House Wedding Welcome scene:
 * - Slender gold hairlines flanking "TO THE WEDDING OF" in deep olive
 * - Single-line couple names in Yeseva One crimson (#7a180d)
 * - "Our families have saved you a seat." in crisp olive italic serif
 * Centered cleanly between the tasseled banner fringe (21.5%) and tiled roof ridge peak (38.1%).
 */
export const HeroCoupleBanner: React.FC<HeroCoupleBannerProps> = ({
  eyebrow,
  groomName,
  brideName,
  familyLine,
}) => {
  return (
    <header
      className="pointer-events-none absolute inset-x-0 z-20 flex flex-col items-center justify-center px-[3.5cqw] text-center select-none"
      style={{
        top: '21.8%',
        bottom: '62.2%',
      }}
    >
      <div
        data-hero-eyebrow
        className="flex w-[72cqw] items-center justify-center gap-[2.2cqw]"
      >
        <span
          aria-hidden="true"
          className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-[#b88c3b]/80 to-[#b88c3b]"
        />
        <p className="whitespace-nowrap font-['Playfair_Display',Georgia,serif] text-[3.0cqw] font-semibold uppercase leading-none tracking-[0.20em] text-[#3b4719]">
          {eyebrow}
        </p>
        <span
          aria-hidden="true"
          className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent via-[#b88c3b]/80 to-[#b88c3b]"
        />
      </div>

      <h1
        data-hero-names
        className="couple-name-yeseva mt-[1.9cqw] whitespace-nowrap text-[9.4cqw] leading-[1.06] tracking-[-0.015em] text-[#7a180d] [text-shadow:0_1px_0_rgba(255,246,220,0.65)]"
      >
        {groomName} &amp; {brideName}
      </h1>

      <p
        data-hero-family
        className="mt-[1.9cqw] font-['Playfair_Display',Georgia,serif] text-[3.95cqw] font-semibold italic leading-snug tracking-[0.005em] text-[#3b4719]"
      >
        {familyLine}
      </p>
    </header>
  );
};
