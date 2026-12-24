import React, { useState } from 'react';
import { Sparkles, Shirt } from 'lucide-react';
import { COLOR_SWATCHES } from '../data/invitationData';

export const DressCodeSection: React.FC = () => {
  const [selectedSwatch, setSelectedSwatch] = useState(0);

  return (
    <section className="relative w-full px-4 sm:px-6 py-12 bg-[#0A1611] text-[#FAF6EF]">
      <div className="max-w-xl mx-auto text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#132E23] border border-[#D4AF37]/40 text-[#F3E5AB] text-[10px] uppercase tracking-[0.2em] font-semibold mb-2">
          <Shirt className="w-3.5 h-3.5" />
          <span>Aesthetic &amp; Dress Code</span>
        </div>

        <h2 className="font-cinzel text-2xl sm:text-3xl text-gold-gradient font-light">
          Champagne &amp; Emerald Chic
        </h2>

        <p className="text-xs sm:text-[13px] text-[#CBDAD2] max-w-md mx-auto mt-2 font-light leading-relaxed">
          We invite you to grace the occasion in <strong className="text-[#F3E5AB] font-normal">Chic Cocktail Attire or Elegant Smart Casual</strong> with subtle touches of gold, emerald, or ivory.
        </p>

        {/* Color Swatch Circles */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 mt-7">
          {COLOR_SWATCHES.map((swatch, idx) => {
            const isSelected = selectedSwatch === idx;
            return (
              <button
                key={idx}
                onClick={() => setSelectedSwatch(idx)}
                className="flex flex-col items-center gap-1.5 group cursor-pointer focus:outline-none"
              >
                <div
                  className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full transition-transform duration-300 relative shadow-md flex items-center justify-center ${
                    isSelected
                      ? 'scale-110 ring-2 ring-offset-2 ring-[#D4AF37] ring-offset-[#0A1611]'
                      : 'hover:scale-105 opacity-80'
                  }`}
                  style={{ backgroundColor: swatch.hex }}
                >
                  {isSelected && (
                    <Sparkles
                      className="w-4 h-4 drop-shadow"
                      style={{ color: swatch.textColor }}
                    />
                  )}
                </div>
                <span className="text-[10px] sm:text-[11px] font-cinzel text-[#E1EBE5] tracking-wide">
                  {swatch.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Swatch Description Box */}
        <div className="mt-5 p-3.5 rounded-xl bg-[#11241C] border border-[#D4AF37]/30 max-w-sm mx-auto text-left flex items-start gap-3">
          <div
            className="w-4 h-4 rounded-full shrink-0 mt-0.5"
            style={{ backgroundColor: COLOR_SWATCHES[selectedSwatch].hex }}
          />
          <div>
            <div className="text-[11px] font-bold text-[#F3E5AB] font-cinzel">
              {COLOR_SWATCHES[selectedSwatch].name} ({COLOR_SWATCHES[selectedSwatch].hex})
            </div>
            <p className="text-[11.5px] font-cormorant text-[#B8CFC2] mt-0.5 leading-snug">
              {COLOR_SWATCHES[selectedSwatch].description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
