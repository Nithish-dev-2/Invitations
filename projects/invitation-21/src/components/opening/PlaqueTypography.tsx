import React from 'react';
import type { OpeningPlaqueCopy } from '../../weddingDetails';
import { GoldDiamondDivider } from './GoldDiamondDivider';

interface PlaqueTypographyProps {
  copy: OpeningPlaqueCopy;
  onPromptClick: () => void;
  disabled?: boolean;
}

/**
 * Pixel-aligned cream plaque typography matching the reference layout:
 * - Centered with symmetric inset-x so GSAP vertical animations never offset alignment
 * - Blended cqw + cqh sizing keeps proportions balanced on tall phones and 9:16 desktops
 */
export const PlaqueTypography: React.FC<PlaqueTypographyProps> = ({
  copy,
  onPromptClick,
  disabled = false,
}) => {
  return (
    <div
      data-plaque-copy
      className="pointer-events-none absolute inset-0 z-20 select-none text-center"
    >
      {/* Block 1: TOGETHER WITH / THEIR FAMILIES (y ~ 25.5%..29.4%) */}
      <p
        data-plaque-line
        className="plaque-engraved-serif absolute inset-x-[18cqw] text-center font-bold uppercase tracking-[0.11em] leading-[1.64]"
        style={{ top: '25.35%', fontSize: 'calc(1.38cqw + 0.72cqh)' }}
      >
        <span className="block">{copy.familyIntroLines[0]}</span>
        <span className="block">{copy.familyIntroLines[1]}</span>
      </p>

      {/* Gold Divider 1 */}
      <GoldDiamondDivider topPercent="32.12%" />

      {/* Block 2: REQUEST THE HONOUR / OF YOUR PRESENCE (y ~ 34.6%..38.6%) */}
      <p
        data-plaque-line
        className="plaque-engraved-serif absolute inset-x-[16cqw] text-center font-bold uppercase tracking-[0.11em] leading-[1.64]"
        style={{ top: '34.55%', fontSize: 'calc(1.38cqw + 0.72cqh)' }}
      >
        <span className="block">{copy.requestLines[0]}</span>
        <span className="block">{copy.requestLines[1]}</span>
      </p>

      {/* Gold Divider 2 */}
      <GoldDiamondDivider topPercent="41.31%" />

      {/* Block 3: AT THE CELEBRATION / OF THEIR (y ~ 43.5%..47.4%) */}
      <p
        data-plaque-line
        className="plaque-engraved-serif absolute inset-x-[18cqw] text-center font-bold uppercase tracking-[0.11em] leading-[1.64]"
        style={{ top: '43.45%', fontSize: 'calc(1.32cqw + 0.68cqh)' }}
      >
        <span className="block">{copy.celebrationLines[0]}</span>
        <span className="block">{copy.celebrationLines[1]}</span>
      </p>

      {/* Main Script Title: Wedding / Invitation (y ~ 49.1%..65.5%) */}
      <h1
        data-plaque-title
        aria-label={`${copy.scriptTitleLines[0]} ${copy.scriptTitleLines[1]}`}
        className="plaque-script-title absolute inset-x-[10cqw] text-center leading-[1.34]"
        style={{ top: '49.1%', fontSize: 'calc(6.15cqw + 3.15cqh)' }}
      >
        <span className="block">{copy.scriptTitleLines[0]}</span>
        <span className="block">{copy.scriptTitleLines[1]}</span>
      </h1>

      {/* Gold Divider 3 */}
      <GoldDiamondDivider topPercent="67.58%" />

      {/* Prompt above Wax Seal: TAP THE SEAL / TO OPEN (y ~ 70.3%..73.8%) */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onPromptClick();
        }}
        disabled={disabled}
        aria-label={copy.sealAriaLabel}
        data-plaque-prompt
        className="plaque-engraved-serif animate-seal-prompt pointer-events-auto absolute inset-x-[24cqw] cursor-pointer border-0 bg-transparent p-0 text-center font-bold uppercase tracking-[0.12em] leading-[1.5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8f5f22] disabled:cursor-default"
        style={{ top: '70.25%', fontSize: 'calc(1.24cqw + 0.64cqh)' }}
      >
        <span className="block">{copy.tapPromptLines[0]}</span>
        <span className="block">{copy.tapPromptLines[1]}</span>
      </button>
    </div>
  );
};
