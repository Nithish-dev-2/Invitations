import React from 'react';

interface GoldDiamondDividerProps {
  topPercent: string;
}

/**
 * Slender antique-gold hairline rule centered with a 4-facet beveled gold diamond,
 * matching the exact engraved plaque ornament proportions.
 */
export const GoldDiamondDivider: React.FC<GoldDiamondDividerProps> = ({ topPercent }) => {
  return (
    <div
      data-plaque-divider
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 mx-auto flex w-[34cqw] -translate-y-1/2 items-center justify-center gap-[1.8cqw]"
      style={{ top: topPercent }}
    >
      {/* Left gold hairline */}
      <span
        data-divider-line
        className="h-[1px] flex-1 origin-right bg-gradient-to-r from-transparent via-[#b88944]/85 to-[#b88944]"
      />

      {/* Beveled 4-facet gold diamond */}
      <svg
        data-divider-gem
        viewBox="0 0 24 24"
        className="h-[calc(1.2cqw+0.55cqh)] w-[calc(1.2cqw+0.55cqh)] shrink-0 drop-shadow-[0_1px_1px_rgba(88,52,18,0.28)]"
      >
        {/* Top-left light facet */}
        <polygon points="12,2 12,12 2,12" fill="#f3d58e" />
        {/* Top-right mid facet */}
        <polygon points="12,2 22,12 12,12" fill="#cfa04f" />
        {/* Bottom-left mid facet */}
        <polygon points="2,12 12,12 12,22" fill="#bd8939" />
        {/* Bottom-right shadow facet */}
        <polygon points="12,12 22,12 12,22" fill="#8f5f22" />
      </svg>

      {/* Right gold hairline */}
      <span
        data-divider-line
        className="h-[0.14cqw] min-h-[1px] flex-1 origin-left bg-gradient-to-l from-transparent via-[#b88944]/80 to-[#b88944]"
      />
    </div>
  );
};
