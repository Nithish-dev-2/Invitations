import React from 'react';
import { Calendar, Clock } from 'lucide-react';
import { WEDDING_DATA } from '../data/invitationData';

export const MosqueSaveTheDateSection: React.FC = () => {
  return (
    <section
      id="save-the-date-portrait"
      className="relative w-full h-[100svh] min-h-[640px] max-h-[1020px] overflow-hidden select-none bg-[#080607] flex items-center justify-center p-0"
    >
      {/* ── 9:16 FULL POSTER CONTAINER (Seamless full canvas, no letterbox gaps) ── */}
      <div className="@container relative w-full h-full flex items-center justify-center overflow-hidden bg-[#F5F2EF]">
        {/* 1. Background Image: Scaled up slightly (scale-104) to expand artwork and eliminate edge lines */}
        <img
          src="/invitation-12/assets/save_the_date/grayscale_mosque_wedding_portrait.png"
          alt="Grayscale Mosque Wedding Portrait"
          className="absolute inset-0 w-full h-full object-cover object-top scale-[1.04] pointer-events-none select-none will-change-transform"
          loading="eager"
        />

        {/* 2. Precision Vector Typography Overlaid inside the Inner Arch Canvas */}
        <div className="absolute inset-0 w-full h-full pointer-events-none flex flex-col items-center">
          {/* Eyebrow Title: SAVE THE DATE (Centered cleanly between top dome line and arch) */}
          <div className="absolute top-[12.6%] flex items-center justify-center px-4 py-0.5">
            <p className="font-cinzel text-[clamp(11px,2.4cqi,15px)] uppercase text-[#251E19] font-medium tracking-[0.38em] drop-shadow-[0_1px_2px_rgba(245,242,239,0.95)] select-none">
              SAVE THE DATE
            </p>
          </div>

          {/* Big Date Numeral: 24 (Increased slightly for grander luxury presence inside the arch) */}
          <h2 className="absolute top-[20.2%] font-cormorant text-[clamp(4.6rem,19.8cqi,7.6rem)] text-[#1A1410] font-normal leading-[0.80] tracking-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.06)] select-none">
            24
          </h2>

          {/* Month: JULY (Harmoniously scaled with the numeral 24) */}
          <p className="absolute top-[34.8%] font-cinzel text-[clamp(14.5px,3.6cqi,21px)] tracking-[0.38em] text-[#1E1814] font-medium select-none">
            JULY
          </p>

          {/* Year flanked by horizontal lines with faded outer sides: — 2 0 2 7 — */}
          <div className="absolute top-[41.2%] flex items-center justify-center gap-3 w-[66%] max-w-[230px]">
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#8E7E6E]/30 to-[#8E7E6E]/60" />
            <span className="font-cormorant text-[clamp(18px,4.1cqi,24px)] tracking-[0.28em] text-[#332A24] font-normal select-none">
              2 0 2 7
            </span>
            <span className="h-[1px] flex-1 bg-gradient-to-r from-[#8E7E6E]/60 via-[#8E7E6E]/30 to-transparent" />
          </div>

          {/* Event Timing Pill Badge */}
          <div className="absolute top-[47.2%] flex items-center justify-center gap-3 px-4.5 py-1.5 rounded-full border border-[#8E7E6E]/40 bg-white/90 backdrop-blur-sm shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
            <div className="flex items-center gap-1.5 text-[#251E19]">
              <Calendar className="w-3.5 h-3.5 text-[#7E6F5F]" />
              <span className="font-cinzel text-[10.5px] sm:text-[11.5px] font-medium tracking-[0.14em]">
                {WEDDING_DATA.eventDate.dayWords}
              </span>
            </div>
            <span className="w-[1px] h-3.5 bg-gradient-to-b from-transparent via-[#8E7E6E]/50 to-transparent" />
            <div className="flex items-center gap-1.5 text-[#251E19]">
              <Clock className="w-3.5 h-3.5 text-[#7E6F5F]" />
              <span className="font-cinzel text-[10.5px] sm:text-[11.5px] font-medium tracking-[0.14em]">
                {WEDDING_DATA.eventDate.nikkahTime}
              </span>
            </div>
          </div>

          {/* Tagline */}
          <p className="absolute top-[53.5%] font-cinzel text-[clamp(8.5px,1.8cqi,10.5px)] uppercase tracking-[0.32em] text-[#4E4338] font-medium drop-shadow-[0_1px_1px_rgba(255,255,255,0.9)] select-none">
            TWO LIVES &bull; ONE BEGINNING
          </p>

          {/* Sacred Floral Divider with outer sides fade */}
          <div className="absolute top-[57.0%] flex items-center justify-center gap-2">
            <span className="w-8 sm:w-11 h-[1px] bg-gradient-to-r from-transparent to-[#8E7E6E]/60" />
            <span className="text-[6.5px] text-[#7E6F5F]">◇</span>
            <span className="text-[7.5px] text-[#7E6F5F]">❖</span>
            <span className="text-[6.5px] text-[#7E6F5F]">◇</span>
            <span className="w-8 sm:w-11 h-[1px] bg-gradient-to-r from-[#8E7E6E]/60 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MosqueSaveTheDateSection;
