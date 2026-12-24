import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Home, Users, Phone, MessageSquare, MapPin } from 'lucide-react';
import { WEDDING_DATA } from '../data/invitationData';

export const SacredAnnouncement: React.FC = () => {
  return (
    <section
      id="sacred-announcement"
      className="relative w-full py-16 sm:py-20 px-5 sm:px-8 bg-[#17120E] text-[#F3E8DB] overflow-hidden select-none"
    >
      {/* Background Soft Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-[#D4AF37]/10 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-[500px] mx-auto flex flex-col items-center text-center">
        {/* Host Perspective Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-[#D4AF37]/20 via-[#D4AF37]/35 to-[#D4AF37]/20 border border-[#D4AF37]/60 shadow-[0_4px_20px_rgba(212,175,55,0.3)] mb-5"
        >
          <span className="w-2 h-2 rounded-full bg-[#E8C872] animate-pulse" />
          <span className="font-cinzel text-[11px] sm:text-xs uppercase tracking-[0.28em] font-bold text-[#FFF5CC]">
            {WEDDING_DATA.team} • CORDIAL INVITATION
          </span>
          <span className="w-2 h-2 rounded-full bg-[#E8C872] animate-pulse" />
        </motion.div>

        {/* Invitation Prose */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-silian text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#CBB288] mb-8 leading-relaxed max-w-md"
        >
          TOGETHER WITH OUR RESPECTED ELDERS &amp; FAMILY, WE SOLICIT YOUR ESTEEMED PRESENCE &amp; PRAYERS AT THE NIKKAH &amp; WEDDING CEREMONY CELEBRATING OUR BELOVED DAUGHTER
        </motion.p>

        {/* ── 1. BRIDE CARD (Featured First - Bride Team Perspective) ── */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="w-full p-6 sm:p-7 rounded-2xl bg-gradient-to-b from-[#241B14]/90 via-[#2A1F17]/90 to-[#1F1610]/95 border-2 border-[#D4AF37]/45 luxury-card-shadow relative overflow-hidden text-center mb-6"
        >
          {/* Subtle Corner Gold Ornaments */}
          <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-[#D4AF37]/50 rounded-tl-lg" />
          <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-[#D4AF37]/50 rounded-tr-lg" />
          <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-[#D4AF37]/50 rounded-bl-lg" />
          <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-[#D4AF37]/50 rounded-br-lg" />

          <span className="inline-block px-3 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#E8C872] font-cinzel text-[9px] uppercase tracking-[0.24em] font-semibold mb-2">
            THE BRIDE
          </span>

          <h3 className="font-cormorant text-3xl sm:text-4xl text-[#FFFFFF] font-normal tracking-wide mt-1 mb-2">
            {WEDDING_DATA.bride.fullName}
          </h3>

          <div className="w-12 h-[1px] bg-[#D4AF37] mx-auto mb-3" />

          {/* Parents & Family */}
          <div className="space-y-1.5 text-center">
            <p className="font-silian text-xs sm:text-sm text-[#F7E2A8] font-medium tracking-wide">
              D/O <span className="text-[#FFFFFF] font-semibold">{WEDDING_DATA.bride.fatherName}</span> &amp;{' '}
              <span className="text-[#FFFFFF] font-semibold">{WEDDING_DATA.bride.motherName}</span>
            </p>

            <div className="flex items-center justify-center gap-1.5 text-xs text-[#E8D3B9] pt-1">
              <Users className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Brother: <strong className="text-[#FFF]">{WEDDING_DATA.bride.brotherName}</strong></span>
            </div>

            <div className="flex items-center justify-center gap-1.5 text-xs text-[#CBB288] pt-1">
              <Home className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{WEDDING_DATA.bride.houseName}, {WEDDING_DATA.bride.location}</span>
            </div>
          </div>

          {/* Quick Contact / RSVP Mobile */}
          <div className="mt-4 pt-4 border-t border-[#D4AF37]/25 flex flex-wrap items-center justify-center gap-3">
            <a
              href={WEDDING_DATA.contact.callLink}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#18120D] border border-[#D4AF37]/40 text-[#E8C872] hover:bg-[#D4AF37]/20 transition-all text-xs font-silian"
            >
              <Phone className="w-3 h-3 text-[#D4AF37]" />
              <span>{WEDDING_DATA.contact.phone}</span>
            </a>
            <a
              href={WEDDING_DATA.contact.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1F4027]/70 border border-emerald-500/50 text-emerald-200 hover:bg-[#1F4027] transition-all text-xs font-silian"
            >
              <MessageSquare className="w-3 h-3 text-emerald-400" />
              <span>WhatsApp RSVP</span>
            </a>
          </div>
        </motion.div>

        {/* ── INTERLOCKING "WEDS" BADGE ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="my-1 flex items-center justify-center gap-3 w-full"
        >
          <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#D4AF37]" />
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#E2B755] to-[#7D571E] p-[2px] shadow-[0_0_20px_rgba(212,175,55,0.4)]">
            <div className="w-full h-full rounded-full bg-[#1F1711] flex items-center justify-center">
              <span className="font-calligraphy text-2xl text-[#E8C872] italic leading-none pt-1">
                weds
              </span>
            </div>
          </div>
          <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#D4AF37]" />
        </motion.div>

        {/* ── 2. GROOM CARD ── */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="w-full p-6 sm:p-7 rounded-2xl bg-gradient-to-b from-[#241B14]/90 via-[#2A1F17]/90 to-[#1F1610]/95 border-2 border-[#D4AF37]/45 luxury-card-shadow relative overflow-hidden text-center mt-6"
        >
          {/* Subtle Corner Gold Ornaments */}
          <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-[#D4AF37]/50 rounded-tl-lg" />
          <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-[#D4AF37]/50 rounded-tr-lg" />
          <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-[#D4AF37]/50 rounded-bl-lg" />
          <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-[#D4AF37]/50 rounded-br-lg" />

          <span className="inline-block px-3 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#E8C872] font-cinzel text-[9px] uppercase tracking-[0.24em] font-semibold mb-2">
            THE GROOM
          </span>

          <h3 className="font-cormorant text-3xl sm:text-4xl text-[#FFFFFF] font-normal tracking-wide mt-1 mb-2">
            {WEDDING_DATA.groom.fullName}
          </h3>

          <div className="w-12 h-[1px] bg-[#D4AF37] mx-auto mb-3" />

          {/* Parents & Family */}
          <div className="space-y-1.5 text-center">
            <p className="font-silian text-xs sm:text-sm text-[#F7E2A8] font-medium tracking-wide">
              S/O <span className="text-[#FFFFFF] font-semibold">{WEDDING_DATA.groom.fatherName}</span>
            </p>

            <div className="flex items-center justify-center gap-1.5 text-xs text-[#CBB288] pt-1">
              <Home className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{WEDDING_DATA.groom.houseName}, {WEDDING_DATA.groom.location}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SacredAnnouncement;

