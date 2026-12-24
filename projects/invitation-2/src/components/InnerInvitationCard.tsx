import React from 'react';
import { motion } from 'framer-motion';

interface InnerInvitationCardProps {
  isOpening: boolean;
}

export const InnerInvitationCard: React.FC<InnerInvitationCardProps> = ({ isOpening }) => {
  return (
    <motion.div
      initial={{ y: 35, scale: 0.96, opacity: 0 }}
      animate={
        isOpening
          ? {
              y: -170,
              scale: 1,
              opacity: 1,
              transition: {
                y: { duration: 1.25, delay: 0.18, ease: [0.22, 1, 0.36, 1] },
                scale: { duration: 1.25, delay: 0.18, ease: [0.22, 1, 0.36, 1] },
                opacity: { duration: 0.25, delay: 0.08 },
              },
            }
          : { y: 35, scale: 0.96, opacity: 0 }
      }
      className="absolute top-3.5 inset-x-2.5 sm:inset-x-3.5 h-[235px] sm:h-[245px] rounded-lg bg-[#FAF8F3] border border-[#E2D6C0] flex flex-col items-center justify-between p-4 sm:p-5 select-none overflow-hidden pointer-events-none"
      style={{
        boxShadow:
          '0 20px 48px rgba(15, 25, 35, 0.28), inset 0 0 30px rgba(240, 230, 215, 0.5)',
      }}
    >
      {/* Decorative Gold Double Hairline Border with Corner Accents */}
      <div className="absolute inset-2 border border-[#C5A059]/45 rounded-md pointer-events-none">
        <div className="absolute inset-0.5 border border-[#C5A059]/25 rounded-xs" />
        <div className="absolute top-0.5 left-0.5 w-2 h-2 border-t border-l border-[#C5A059]/80" />
        <div className="absolute top-0.5 right-0.5 w-2 h-2 border-t border-r border-[#C5A059]/80" />
        <div className="absolute bottom-0.5 left-0.5 w-2 h-2 border-b border-l border-[#C5A059]/80" />
        <div className="absolute bottom-0.5 right-0.5 w-2 h-2 border-b border-r border-[#C5A059]/80" />
      </div>

      {/* Top Monogram Crest */}
      <div className="text-center pt-0.5 z-10 flex flex-col items-center">
        <div className="w-7 h-7 rounded-full border border-[#C5A059]/70 flex items-center justify-center bg-[#FAF6EE] shadow-xs mb-1">
          <span className="font-cinzel text-[10px] font-bold text-[#8C7443] tracking-widest">
            V&amp;D
          </span>
        </div>
        <span className="font-cinzel text-[8.5px] uppercase tracking-[0.3em] text-[#7A6A4E] font-semibold">
          Wedding Reception
        </span>
      </div>

      {/* Center Couple Names in Italianno */}
      <div className="text-center my-auto z-10">
        <p className="font-italianno text-[38px] sm:text-[44px] text-[#241C16] leading-none">
          Venu &amp; Dhivya
        </p>
        <div className="flex items-center justify-center space-x-2 my-1">
          <div className="w-7 h-[1px] bg-[#C5A059]/40" />
          <span className="text-[#C5A059] text-[9px]">✦</span>
          <div className="w-7 h-[1px] bg-[#C5A059]/40" />
        </div>
        <p className="font-cormorant text-xs text-[#524436] italic max-w-[250px] leading-tight mx-auto">
          Request the honour of your presence to celebrate their wedding reception.
        </p>
      </div>

      {/* Date & Venue Footer */}
      <div className="text-center pb-0.5 z-10 flex flex-col items-center space-y-0.5">
        <p className="font-cinzel text-[9.5px] tracking-[0.2em] uppercase font-bold text-[#32271D]">
          Saturday, 20 March 2027 • 6:30 PM
        </p>
        <p className="font-cormorant text-[11px] text-[#524436] font-medium">
          The Estate on Federal Hill, Kuala Lumpur
        </p>
      </div>
    </motion.div>
  );
};
