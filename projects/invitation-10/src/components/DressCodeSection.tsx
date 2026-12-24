import React from 'react';
import { motion } from 'framer-motion';
import { WEDDING_DATA } from '../data/invitationData';
import { GoldDivider } from './OrnamentalElements';
import { Sparkles, Shirt } from 'lucide-react';

export const DressCodeSection: React.FC = () => {
  return (
    <section className="relative py-14 px-4 bg-[#FAF9F6] text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9 }}
        className="max-w-[460px] mx-auto"
      >
        <span className="font-cinzel text-[11px] tracking-[0.3em] uppercase text-[#8A6834] font-semibold">
          Guest Guidance
        </span>
        <h2 className="font-cormorant text-3xl sm:text-4xl font-semibold text-[#342415] mt-1">
          Attire &amp; Etiquette
        </h2>

        <GoldDivider className="w-36 my-4 mx-auto" />

        <div className="bg-[#FFFDF9] rounded-2xl border border-[#C69F54]/40 p-6 shadow-sm">
          <div className="flex items-center justify-center gap-2 mb-2 text-[#8A6834]">
            <Shirt className="w-4 h-4 text-[#C69F54]" />
            <h3 className="font-cinzel text-base font-bold tracking-wider uppercase text-[#342415]">
              {WEDDING_DATA.dressCode.title}
            </h3>
          </div>

          <p className="font-montserrat text-xs sm:text-[13px] text-[#6B4E28] leading-relaxed max-w-sm mx-auto">
            {WEDDING_DATA.dressCode.description}
          </p>

          {/* Color Palette Swatches */}
          <div className="mt-6 pt-5 border-t border-[#C69F54]/25">
            <p className="font-cinzel text-[10px] tracking-[0.2em] uppercase text-[#8A6834] font-bold mb-3">
              Suggested Color Palette
            </p>
            <div className="flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
              {WEDDING_DATA.dressCode.palette.map((swatch, idx) => (
                <div key={idx} className="flex flex-col items-center gap-1.5">
                  <div
                    className="w-9 h-9 rounded-full shadow-sm border-2 border-white ring-1 ring-[#C69F54]/40 transition-transform hover:scale-110"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <span className="font-montserrat text-[9px] text-[#7A5826] font-medium max-w-[50px] leading-tight">
                    {swatch.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Reverence note */}
          <div className="mt-5 p-3 rounded-xl bg-[#FAF5EC] border border-[#C69F54]/20 flex items-center justify-center gap-2 text-[#7A5826] font-cormorant italic text-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#B8924B] shrink-0" />
            <span>Kindly maintain reverence and silence during the Holy Nuptial Sacrament.</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

