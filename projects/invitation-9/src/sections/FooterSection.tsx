import React from 'react';
import { ArrowUp, Instagram, Mail, Phone, Sparkles } from 'lucide-react';
import { EVENT_DATA } from '../data/invitationData';

export const FooterSection: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full px-6 py-12 bg-[#060D0A] text-[#FAF6EF] border-t border-[#D4AF37]/30 text-center flex flex-col items-center">
      {/* Central Monogram */}
      <div className="w-14 h-14 rounded-full bg-[#122A21] border border-[#D4AF37] flex items-center justify-center text-[#F3E5AB] font-cinzel text-lg font-bold shadow-lg mb-4">
        MÉ
      </div>

      <h3 className="font-cinzel text-xl sm:text-2xl text-gold-gradient tracking-[0.18em] uppercase">
        {EVENT_DATA.storeName}
      </h3>
      <p className="text-xs font-cormorant italic text-[#D4AF37] tracking-widest mt-0.5">
        {EVENT_DATA.storeTagline}
      </p>

      <p className="text-xs font-cormorant text-[#A2B8AC] max-w-sm mt-3 leading-relaxed italic">
        &ldquo;We eagerly anticipate the honor of welcoming you across our threshold to share in this joyous milestone.&rdquo;
      </p>

      {/* Contact & Social Links */}
      <div className="flex items-center gap-4 my-6 text-xs text-[#CBDAD2]">
        <a
          href={`https://instagram.com`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors"
        >
          <Instagram className="w-3.5 h-3.5" />
          <span>{EVENT_DATA.instagram}</span>
        </a>
        <span>•</span>
        <a
          href={`tel:${EVENT_DATA.phone}`}
          className="flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors"
        >
          <Phone className="w-3.5 h-3.5" />
          <span>{EVENT_DATA.phone}</span>
        </a>
      </div>

      {/* Back to top button */}
      <button
        onClick={scrollToTop}
        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#11241C] border border-[#D4AF37]/30 text-[#FAF6EF] text-[10px] uppercase font-cinzel tracking-widest hover:bg-[#16382C] transition-all cursor-pointer"
      >
        <ArrowUp className="w-3 h-3 text-[#D4AF37]" />
        <span>Return to Top</span>
      </button>

      <div className="text-[10px] text-[#556D60] mt-8">
        &copy; 2026 {EVENT_DATA.storeName}. All rights reserved. • Grand Inauguration Invitation
      </div>
    </footer>
  );
};
