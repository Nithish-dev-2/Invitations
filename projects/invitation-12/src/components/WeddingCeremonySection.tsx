import React from 'react';

export const WeddingCeremonySection: React.FC = () => {
  return (
    <div className="relative z-10 w-full px-6 pt-10 pb-7 sm:px-8 sm:pt-12 sm:pb-9 text-[#F3E8DB] select-none">
      <div className="w-full max-w-[400px] mx-auto flex flex-col items-start text-left">
        {/* Eyebrow: WEDDING DETAILS with fine horizontal line */}
        <div className="flex items-center gap-3 mb-2.5">
          <span className="w-8 sm:w-10 h-[1px] bg-white/40" />
          <p className="font-cinzel text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.34em] text-[#C6BDB2] font-medium select-none">
            WEDDING DETAILS
          </p>
        </div>

        {/* Sub-eyebrow: THE DAY with underline */}
        <div className="flex flex-col items-start mb-1.5">
          <p className="font-cinzel text-[11px] sm:text-[12px] uppercase tracking-[0.32em] text-[#D8D2CA] font-medium select-none">
            THE DAY
          </p>
          <span className="w-10 sm:w-12 h-[1px] bg-white/40 mt-1" />
        </div>

        {/* Subtitle */}
        <p className="font-cormorant italic text-[clamp(1.05rem,3.4vw,1.35rem)] text-[#DDD6CD]/90 font-normal leading-snug mt-1 select-none">
          Two gatherings, one beautiful beginning.
        </p>

        {/* Huge Title: Wedding Ceremony */}
        <div className="mt-2.5 sm:mt-3 flex flex-col items-start leading-[0.92]">
          <h2 className="font-cormorant text-[clamp(3.1rem,9.5vw,4.35rem)] text-white font-normal tracking-wide select-none drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
            Wedding
          </h2>
          <h2 className="font-cormorant italic text-[clamp(3.1rem,9.5vw,4.35rem)] text-white font-normal tracking-wide select-none drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
            Ceremony
          </h2>
        </div>

        {/* Framed Image Card: Hands of Unity Over an Ornate Journal */}
        <div className="relative w-full aspect-[10/11] mt-5 sm:mt-6 rounded-2xl overflow-hidden border border-white/20 shadow-[0_16px_45px_rgba(0,0,0,0.65)] bg-[#141215]/40">
          <img
            src="/invitation-12/assets/ceremony/hands_of_unity_journal.png"
            alt="Hands of Unity Over an Ornate Journal - Nikkah Ceremony"
            className="w-full h-full object-cover object-center select-none pointer-events-none"
            loading="eager"
          />
          <div className="absolute inset-0 rounded-2xl border border-white/10 pointer-events-none" />
        </div>
      </div>
    </div>
  );
};

export default WeddingCeremonySection;
