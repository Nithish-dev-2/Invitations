import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, ArrowUpRight } from 'lucide-react';
import { WEDDING_DATA } from '../data/invitationData';

export const NikkahEventSection: React.FC = () => {
  return (
    <div
      id="nikkah-ceremony"
      className="relative z-10 w-full pt-4 pb-16 sm:pt-5 sm:pb-20 px-6 sm:px-8 bg-transparent text-[#F3E8DB] select-none"
    >
      <div className="w-full max-w-[400px] mx-auto flex flex-col items-start text-left">
        {/* Eyebrow: A SACRED PROMISE */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-cinzel text-[10px] sm:text-[11px] uppercase tracking-[0.40em] text-[#C6BDB2] font-medium select-none mb-2.5"
        >
          A SACRED PROMISE
        </motion.p>

        {/* Main Title: THE NIKKAH */}
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="font-cinzel text-[clamp(1.9rem,6.0vw,2.55rem)] tracking-[0.28em] uppercase text-[#F5EFE7] font-normal leading-tight mb-3.5 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] select-none"
        >
          THE NIKKAH
        </motion.h2>

        {/* Subtitle / Blessing Prose */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="font-cormorant italic text-[clamp(1.05rem,3.4vw,1.25rem)] text-[#DDD5CA]/90 font-normal leading-[1.48] max-w-[390px] mb-8 select-none"
        >
          With faith in our hearts and our families beside us, we begin our life together in the grace of Allah.
        </motion.p>

        {/* ── EVENT DETAILS: Date, Time, Venue with Icons ── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="w-full flex flex-col space-y-6 mb-9"
        >
          {/* Row 1: Date */}
          <div className="flex items-start gap-4">
            <div className="w-6 flex items-center justify-center shrink-0 mt-0.5 text-[#C6BDB2]">
              <Calendar className="w-5 h-5 stroke-[1.6]" />
            </div>
            <div className="flex flex-col">
              <p className="font-cormorant text-[clamp(1.15rem,3.6vw,1.35rem)] text-white font-normal leading-tight tracking-wide">
                Saturday, 24 July 2027
              </p>
              <p className="font-cinzel text-[10px] sm:text-[11px] text-[#A89F95] tracking-[0.18em] uppercase mt-1">
                Lunchtime Celebration
              </p>
            </div>
          </div>

          {/* Row 2: Time */}
          <div className="flex items-start gap-4">
            <div className="w-6 flex items-center justify-center shrink-0 mt-0.5 text-[#C6BDB2]">
              <Clock className="w-5 h-5 stroke-[1.6]" />
            </div>
            <div className="flex flex-col">
              <p className="font-cormorant text-[clamp(1.15rem,3.6vw,1.35rem)] text-white font-normal leading-tight tracking-wide">
                12:30 PM
              </p>
              <p className="font-cinzel text-[10px] sm:text-[11px] text-[#A89F95] tracking-[0.18em] uppercase mt-1">
                Nikkah Ceremony
              </p>
            </div>
          </div>

          {/* Row 3: Venue */}
          <div className="flex items-start gap-4">
            <div className="w-6 flex items-center justify-center shrink-0 mt-0.5 text-[#C6BDB2]">
              <MapPin className="w-5 h-5 stroke-[1.6]" />
            </div>
            <div className="flex flex-col">
              <p className="font-cormorant text-[clamp(1.15rem,3.6vw,1.35rem)] text-white font-normal leading-tight tracking-wide">
                {WEDDING_DATA.venue.name}
              </p>
              <p className="font-cinzel text-[clamp(9.5px,2.2vw,11.5px)] text-[#B8AEA3] tracking-[0.16em] uppercase mt-1.5 leading-relaxed">
                {WEDDING_DATA.venue.landmark}, {WEDDING_DATA.venue.town}, {WEDDING_DATA.venue.city}
              </p>
            </div>
          </div>
        </motion.div>

        {/* ── SLEEK CARD BUTTON: OPEN IN MAPS ── */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="w-full"
        >
          <a
            href={WEDDING_DATA.venue.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-4 px-5 rounded-xl bg-[#EBE5DE] hover:bg-[#F3EFE9] text-[#1B191D] flex items-center justify-between transition-all duration-300 shadow-[0_6px_25px_rgba(0,0,0,0.5)] hover:shadow-[0_8px_30px_rgba(235,229,222,0.22)] hover:scale-[1.01] active:scale-[0.99] group cursor-pointer"
            aria-label="Open wedding venue in Google Maps"
          >
            <div className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-[#1B191D] group-hover:scale-110 transition-transform" />
              <span className="font-cinzel text-[11px] sm:text-[12px] font-semibold tracking-[0.24em] uppercase text-[#1B191D]">
                OPEN IN MAPS
              </span>
            </div>
            <ArrowUpRight className="w-4 h-4 text-[#1B191D]/80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default NikkahEventSection;
