import React from 'react';
import { ChevronUp, RefreshCw, Heart } from 'lucide-react';
import { WEDDING_DATA } from '../data/invitationData';

interface WeddingFooterProps {
  onReopenEnvelope: () => void;
}

export const WeddingFooter: React.FC<WeddingFooterProps> = ({ onReopenEnvelope }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full py-16 px-6 bg-[#120D09] border-t border-[#D4AF37]/30 text-center text-[#F3E8DB] overflow-hidden select-none">
      <div className="relative z-10 max-w-[480px] mx-auto flex flex-col items-center">
        {/* Monogram Seal */}
        <div className="w-16 h-16 rounded-full mb-4 flex items-center justify-center bg-gradient-to-br from-[#E2B755] via-[#8F6A24] to-[#4A340C] border border-[#FFE8A3] shadow-[0_0_20px_rgba(212,175,55,0.4)]">
          <span className="font-cinzel font-bold text-xl tracking-widest text-[#FFF5CC]">
            {WEDDING_DATA.monogram}
          </span>
        </div>

        {/* Couple Names */}
        <h3 className="font-cormorant text-2xl sm:text-3xl text-[#FFFFFF] font-normal tracking-wide">
          {WEDDING_DATA.groom.fullName} &amp; {WEDDING_DATA.bride.fullName}
        </h3>

        <p className="font-calligraphy text-xl text-[#E8C872] italic mt-1">
          &ldquo;{WEDDING_DATA.upperTopQuotes.referenceQuote}&rdquo;
        </p>

        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent my-4" />

        {/* Bride Team Family Greetings */}
        <p className="font-cinzel text-[10px] uppercase tracking-[0.24em] text-[#C69F54] mb-1">
          WITH WARM INVITATION &amp; COMPLIMENTS
        </p>
        <p className="font-silian text-sm font-semibold text-[#FFF5CC]">
          {WEDDING_DATA.bride.fatherName} &amp; {WEDDING_DATA.bride.motherName}
        </p>
        <p className="font-silian text-xs text-[#E8D3B9] mt-0.5">
          {WEDDING_DATA.bride.brotherName} &bull; {WEDDING_DATA.bride.houseName}, {WEDDING_DATA.bride.location}
        </p>

        {/* Bottom Actions */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1C1510] border border-[#D4AF37]/35 text-xs text-[#CBB288] hover:text-[#FFF] hover:border-[#D4AF37] transition-all cursor-pointer font-silian"
          >
            <ChevronUp className="w-3.5 h-3.5" />
            <span>Back to Top</span>
          </button>

          <button
            onClick={onReopenEnvelope}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1C1510] border border-[#D4AF37]/35 text-xs text-[#CBB288] hover:text-[#FFF] hover:border-[#D4AF37] transition-all cursor-pointer font-silian"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Re-seal &amp; Open Gate</span>
          </button>
        </div>

        <p className="font-silian text-[9px] uppercase tracking-[0.2em] text-[#7D6B57] mt-8 flex items-center justify-center gap-1.5">
          Crafted with <Heart className="w-3 h-3 text-[#D4AF37] fill-[#D4AF37]" /> for Dr. Shafeeq &amp; Amal Diya
        </p>
      </div>
    </footer>
  );
};

export default WeddingFooter;

