import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Copy, Check, ExternalLink } from 'lucide-react';
import { WEDDING_DATA } from '../data/invitationData';

export const VenueSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(WEDDING_DATA.venue.fullAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section
      id="venue"
      className="relative w-full py-16 sm:py-20 px-5 sm:px-8 bg-gradient-to-b from-[#17120E] via-[#1E1712] to-[#17120E] text-[#F3E8DB] overflow-hidden select-none"
    >
      <div className="relative z-10 max-w-[500px] mx-auto flex flex-col items-center text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center mb-8"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="w-6 h-[1px] bg-[#D4AF37]" />
            <span className="font-cinzel text-[9.5px] uppercase tracking-[0.28em] text-[#C69F54]">
              WEDDING VENUE
            </span>
            <span className="w-6 h-[1px] bg-[#D4AF37]" />
          </div>
          <h2 className="font-cormorant text-3xl sm:text-4xl text-[#FFFFFF] font-normal tracking-wide">
            {WEDDING_DATA.venue.name}
          </h2>
          <p className="font-silian text-xs text-[#E8C872] uppercase tracking-[0.18em] mt-1">
            {WEDDING_DATA.venue.landmark}, {WEDDING_DATA.venue.town}, {WEDDING_DATA.venue.city}
          </p>
        </motion.div>

        {/* ── VENUE SHOWCASE CARD ── */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="w-full rounded-2xl overflow-hidden bg-[#241B14] border-2 border-[#D4AF37]/40 shadow-[0_12px_45px_rgba(0,0,0,0.6)] relative flex flex-col mb-6"
        >
          {/* Visual with illuminated palace facade */}
          <div className="relative w-full h-[260px] sm:h-[300px] overflow-hidden">
            <img
              src="/invitation-12/assets/venue/convention_center.jpg"
              alt="Majestic Ceremonials Convention Center"
              className="w-full h-full object-cover object-center filter brightness-[0.88] contrast-[1.05] transition-transform duration-700 hover:scale-105"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#241B14] via-transparent to-transparent" />
            <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#18120D]/80 backdrop-blur-md border border-[#D4AF37]/50 text-[9px] font-cinzel text-[#F7E2A8] uppercase tracking-wider">
              THRISSUR, KERALA
            </div>
          </div>

          {/* Details & Actions */}
          <div className="p-6 text-center flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center -mt-11 mb-3 bg-[#241B14] z-10 shadow-[0_0_15px_rgba(212,175,55,0.4)]">
              <MapPin className="w-5 h-5 text-[#E8C872]" />
            </div>

            <h3 className="font-cormorant text-2xl text-[#FFFFFF] font-normal tracking-wide">
              {WEDDING_DATA.venue.name}
            </h3>

            <p className="font-silian text-xs text-[#CBB288] mt-2 max-w-sm leading-relaxed">
              {WEDDING_DATA.venue.fullAddress}
            </p>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 w-full">
              <a
                href={WEDDING_DATA.venue.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#C69F54] via-[#F2D795] to-[#B88E3E] text-[#1B1209] font-cinzel text-xs font-bold tracking-wider uppercase transition-all shadow-[0_4px_15px_rgba(212,175,55,0.3)] hover:scale-105"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Google Maps</span>
              </a>

              <a
                href={WEDDING_DATA.venue.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#1A130E] border border-[#D4AF37]/45 text-xs text-[#E8C872] hover:bg-[#D4AF37]/20 transition-all font-silian"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Get Directions</span>
              </a>

              <button
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#1A130E] border border-[#D4AF37]/35 text-xs text-[#D8C5A0] hover:text-[#FFF] hover:border-[#D4AF37] transition-all cursor-pointer font-silian"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Address'}</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VenueSection;

