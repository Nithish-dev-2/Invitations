import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';
import { EVENT_DATA } from '../data/invitationData';

export const InvitationLetterSection: React.FC = () => {
  return (
    <section className="relative w-full px-4 sm:px-6 py-12 bg-[#FDF3E4] text-[#1D2922] overflow-hidden">
      {/* Background paper texture overlay with gentle gradient mask to prevent texture seam */}
      <div
        className="absolute inset-0 opacity-25 mix-blend-multiply pointer-events-none"
        style={{
          backgroundImage: `url('/invitation-9/assets/paper-texture.webp')`,
          backgroundSize: 'cover',
          maskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,1) 80px)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,1) 80px)',
        }}
      />

      <div className="relative max-w-xl mx-auto bg-[#FFFDF9] rounded-2xl p-6 sm:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-[#E5D7B7]">
        {/* Double Inner Gold Filigree Line */}
        <div className="absolute inset-2 sm:inset-3 border border-[#D4AF37]/35 rounded-xl pointer-events-none" />
        <div className="absolute inset-3 sm:inset-4 border border-[#D4AF37]/15 rounded-lg pointer-events-none" />

        {/* Top Monogram Seal */}
        <div className="flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-full bg-[#082F24] border border-[#D4AF37] flex items-center justify-center text-[#F3E5AB] font-cinzel text-base font-semibold shadow-md mb-4 tracking-wider">
            Z
          </div>

          <span className="text-[10px] uppercase tracking-[0.25em] text-[#A67C1E] font-semibold">
            Inaugural Invitation
          </span>

          <h2 className="font-cinzel text-xl sm:text-2xl text-[#082F24] tracking-wide mt-1">
            A Cordial Welcome
          </h2>

          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent my-3" />
        </div>

        {/* Letter Body */}
        <div className="mt-4 text-[13.5px] sm:text-[15px] font-cormorant leading-relaxed text-[#2B3B32] space-y-4 text-justify">
          <p className="first-letter:text-3xl first-letter:font-cinzel first-letter:text-[#A67C1E] first-letter:float-left first-letter:mr-2">
            What started as a quiet aspiration for timeless craftsmanship and bespoke living has finally found its sanctuary. Today, with full hearts and immense gratitude, we are overjoyed to open the doors of <strong className="text-[#082F24] font-semibold">ZIVA Fine Jewellery</strong>.
          </p>

          <p>
            Your enduring encouragement, friendship, and belief in our creative vision have shaped every corner of this boutique—from the hand-carved travertine counters to the botanical fragrances distilled within our private atelier.
          </p>

          <p className="italic text-[#17382B] bg-[#F2ECE0]/70 p-3.5 rounded-lg border-l-2 border-[#D4AF37] font-medium text-center">
            &ldquo;Every new beginning holds a promise of beauty, purpose, and community. We request the honour of your presence to bless and celebrate our Grand Opening.&rdquo;
          </p>
        </div>

        {/* Founders Signature & Seal */}
        <div className="mt-8 pt-4 border-t border-[#E8DCBE] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <span className="text-[10px] uppercase tracking-widest text-[#7B8F84]">
              With Warmest Regards,
            </span>
            <div className="font-signature text-2xl sm:text-3xl text-[#122A21] mt-1">
              Camille Laurent &amp; Christian Vance
            </div>
            <p className="text-[11px] font-cormorant text-[#A67C1E]">
              Co-Founders &amp; Creative Directors
            </p>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#122A21] text-[#FAF6EF] text-[10px] tracking-wider font-cinzel">
            <Sparkles className="w-3 h-3 text-[#F3E5AB]" />
            <span>EST. 2026</span>
          </div>
        </div>
      </div>
    </section>
  );
};
