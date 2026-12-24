import React from 'react';
import { ArrowUp, RotateCcw } from 'lucide-react';
import sunsetTerraceBg from '../assets/sunset-terrace-bg.webp';
import { WEDDING_DETAILS } from '../weddingDetails';
import { WhiteLilyDivider } from './SacredEmblems';

interface PalaceFooterProps {
  onBackToHero: () => void;
  onReplayHero: () => void;
}

/**
 * Closing gratitude card echoing the sunset lakeside palette.
 */
export const PalaceFooter: React.FC<PalaceFooterProps> = ({
  onBackToHero,
  onReplayHero,
}) => {
  return (
    <footer
      aria-label="Closing blessing and navigation"
      className="relative isolate overflow-hidden bg-[#f4d7dd] px-5 pt-10 pb-12 text-center text-[#253159]"
    >
      <img
        src={sunsetTerraceBg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-bottom opacity-18 blur-[3px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#f4d7dd] via-[#f8dfe6]/88 to-[#eed1da]/96"
      />

      <p className="font-['Cinzel',Georgia,serif] text-[10px] font-semibold uppercase tracking-[0.26em] text-[#8f621f]">
        {WEDDING_DETAILS.closing.eyebrow}
      </p>

      <p className="mx-auto mt-3 max-w-[32ch] text-[17.5px] italic leading-relaxed text-[#452b36]">
        {WEDDING_DETAILS.closing.message}
      </p>

      <WhiteLilyDivider variant="gold" className="my-5" />

      <p className="font-['Rosemartin','Playfair_Display',Georgia,serif] text-[42px] font-normal leading-tight text-[#253159]">
        {WEDDING_DETAILS.couple.groomName}
        <span className="mx-2 text-[32px] text-[#9b2c54]">
          &amp;
        </span>
        {WEDDING_DETAILS.couple.brideName}
      </p>

      <p className="mt-1 font-['Cinzel',Georgia,serif] text-[11px] font-semibold tracking-[0.22em] text-[#253159]">
        {WEDDING_DETAILS.couple.hashtag}
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onReplayHero}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#d4a34c] bg-gradient-to-b from-[#ffe7a6] via-[#e4b565] to-[#d59d43] px-5 py-2 text-[13.5px] font-semibold text-[#2e1c0a] shadow-sm transition hover:brightness-[1.03]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Replay Opening Rope</span>
        </button>
        <button
          type="button"
          onClick={onBackToHero}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#253159]/25 bg-[#fffaf6]/88 px-5 py-2 text-[13.5px] font-semibold text-[#253159] transition hover:bg-[#fffaf6]"
        >
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Top</span>
        </button>
      </div>
    </footer>
  );
};
