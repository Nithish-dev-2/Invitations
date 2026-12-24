import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Calendar, ExternalLink } from 'lucide-react';

// Symmetrical Golden Top Flourish with Lotus
const TopLotusFlourish: React.FC<{ className?: string }> = ({ className = 'w-36 h-5' }) => (
  <svg viewBox="0 0 160 26" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    {/* Left Flourish Line */}
    <path
      d="M15 13H58M58 13C63 13 67 10 67 6C67 2 63 2 60 5C57 8 59 13 65 13M25 13C28 10 31 7 35 7"
      stroke="#E5C378"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    {/* Right Flourish Line */}
    <path
      d="M145 13H102M102 13C97 13 93 10 93 6C93 2 97 2 100 5C103 8 101 13 95 13M135 13C132 10 129 7 125 7"
      stroke="#E5C378"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    {/* Center Lotus Flower */}
    <g transform="translate(80, 13)">
      <path d="M0 -10C-2.5 -5 -2.5 1 0 4C2.5 1 2.5 -5 0 -10Z" fill="#F9E8B8" />
      <path d="M0 4C-3.5 2 -6 -1 -5 -5C-3.5 -4 -1.5 -1.5 0 4Z" fill="#E5C378" />
      <path d="M0 4C3.5 2 6 -1 5 -5C3.5 -4 1.5 -1.5 0 4Z" fill="#E5C378" />
      <path d="M0 4C-5 4 -9 1 -9.5 -1.5C-7 -1.5 -3.5 1 0 4Z" fill="#D4AF37" opacity="0.85" />
      <path d="M0 4C5 4 9 1 9.5 -1.5C7 -1.5 3.5 1 0 4Z" fill="#D4AF37" opacity="0.85" />
    </g>
  </svg>
);

// Ornate Corner Filigree for Vintage Plaque Cards
const PlaqueCornerFiligree: React.FC<{ position: 'tl' | 'tr' | 'bl' | 'br'; className?: string }> = ({
  position,
  className = 'w-5 h-5 sm:w-6 sm:h-6',
}) => {
  const rotationClasses = {
    tl: 'top-0 left-0',
    tr: 'top-0 right-0 -scale-x-100',
    bl: 'bottom-0 left-0 -scale-y-100',
    br: 'bottom-0 right-0 -scale-x-100 -scale-y-100',
  }[position];

  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={`absolute pointer-events-none select-none text-[#E5C378] ${rotationClasses} ${className}`}
    >
      <path
        d="M3 18V5C3 3.9 3.9 3 5 3H18"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M6 13C6 9 9 6 13 6"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <circle cx="3.5" cy="3.5" r="1.4" fill="currentColor" />
      <path
        d="M9 9C10 7.5 12 7.5 12 9.5C12 11.5 10 11.5 9 10"
        stroke="currentColor"
        strokeWidth="0.85"
      />
    </svg>
  );
};

// Authentic Google Maps Location Pin with Hollow Center Cutout
const GoogleMapsIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C7.58 2 4 5.58 4 10C4 15.2 10.5 21.2 11.4 22C11.75 22.3 12.25 22.3 12.6 22C13.5 21.2 20 15.2 20 10C20 5.58 16.42 2 12 2ZM12 13.5C10.07 13.5 8.5 11.93 8.5 10C8.5 8.07 10.07 6.5 12 6.5C13.93 6.5 15.5 8.07 15.5 10C15.5 11.93 13.93 13.5 12 13.5Z"
      fill="currentColor"
    />
  </svg>
);

export const VenueSection: React.FC = () => {
  const googleMapsUrl =
    'https://www.google.com/maps/search/?api=1&query=Top+Glove+Tower+Setia+Alam+Shah+Alam+Selangor';

  return (
    <section
      id="venue"
      className="relative w-full bg-[#050D18] flex items-center justify-center overflow-hidden select-none"
    >
      {/* Master Frame with ample height to showcase the majestic ballroom palace & chandeliers */}
      <div className="relative w-full max-w-[500px] min-h-[820px] sm:min-h-[860px] aspect-[9/18] mx-auto overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.9)]">
        {/* Layer 0: Ornate Indian Wedding Venue Invitation Background */}
        <motion.img
          src="/invitation-5/assets/ornate_venue_invitation_bg.png"
          alt="Top Glove Grand Ballroom Venue Background"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none select-none z-0"
        />

        {/* Ambient warmth vignette */}
        <div className="absolute inset-0 bg-radial from-[#00142C]/10 via-transparent to-[#000A1A]/35 pointer-events-none" />

        {/* ========================================================== */}
        {/* Main Content Layout inside Frame with Hero-style Reveal    */}
        {/* ========================================================== */}
        <div className="relative z-10 w-full h-full flex flex-col justify-between py-5 min-[360px]:py-6 sm:py-7 px-4 min-[360px]:px-5 sm:px-6">
          {/* ======================================================== */}
          {/* 1. TOP HEADER: Sits in the night sky between lamps        */}
          {/* ======================================================== */}
          <div className="w-full flex flex-col items-center text-center pt-1 min-[360px]:pt-2">
            {/* Top Flourish with Lotus */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <TopLotusFlourish className="w-32 min-[360px]:w-36 h-auto mb-1 filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]" />
            </motion.div>

            {/* Grand Ballroom Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="font-playfair text-[24px] min-[360px]:text-[27px] sm:text-[30px] font-normal text-[#F9E8B8] tracking-[0.06em] leading-[1.12] uppercase m-0 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]"
            >
              TOP GLOVE GRAND
              <br />
              BALLROOM
            </motion.h2>

            {/* (LEVEL 9) Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="font-cinzel text-[11px] min-[360px]:text-[12px] sm:text-[13px] text-[#E5C378] tracking-[0.22em] uppercase font-medium mt-1 mb-0 drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]"
            >
              (LEVEL <span className="font-numbers">9</span>)
            </motion.p>

            {/* Lotus Line Divider */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0.7 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <img
                src="/invitation-5/assets/ornate_lotus_divider.png"
                alt=""
                className="w-32 min-[360px]:w-36 sm:w-40 h-auto mt-1.5 object-contain filter drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]"
              />
            </motion.div>
          </div>

          {/* Spacer showcasing the illuminated ballroom entrance & chandeliers */}
          <div className="flex-1 min-h-[140px] min-[360px]:min-h-[160px] sm:min-h-[180px] pointer-events-none" />

          {/* ======================================================== */}
          {/* 2. LOWER CONTENT: Cards, Action Buttons & Map Preview     */}
          {/* ======================================================== */}
          <div className="w-full flex flex-col items-center space-y-2.5 min-[360px]:space-y-3 pb-1">
            {/* ---------------- Card A: Venue Address Plaque ---------------- */}
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full rounded-[14px] bg-[#061224]/85 backdrop-blur-md border border-[#D4AF37]/80 p-3 min-[360px]:p-3.5 shadow-[0_8px_28px_rgba(0,0,0,0.7)]"
            >
              {/* Top Center Lotus Crest */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
                <img
                  src="/invitation-5/assets/ornate_lotus_flower.png"
                  alt=""
                  className="w-5 h-4 sm:w-6 sm:h-4.5 object-contain filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
                />
              </div>

              {/* Four Corner Filigree Accents */}
              <PlaqueCornerFiligree position="tl" />
              <PlaqueCornerFiligree position="tr" />
              <PlaqueCornerFiligree position="bl" />
              <PlaqueCornerFiligree position="br" />

              {/* Address Content */}
              <div className="relative z-10 flex items-center gap-3 sm:gap-4 pl-1">
                {/* Circular Golden Location Pin Badge */}
                <div className="w-11 h-11 min-[360px]:w-12 min-[360px]:h-12 rounded-full border border-[#D4AF37] bg-[#0A182E]/90 flex items-center justify-center shrink-0 shadow-[0_0_14px_rgba(212,175,55,0.35)]">
                  <MapPin className="w-5 h-5 min-[360px]:w-6 min-[360px]:h-6 text-[#F9E8B8] drop-shadow-[0_0_6px_rgba(249,232,184,0.6)]" />
                </div>

                {/* Address Text */}
                <div className="text-left font-cormorant text-[14px] min-[360px]:text-[15.5px] sm:text-[16.5px] text-[#FFF9EE] leading-tight">
                  <p className="font-semibold text-[#FFFDF9] m-0">Top Glove Tower,</p>
                  <p className="text-[#EADDCF] m-0 mt-0.5">Persiaran Setia Dagang, Setia Alam,</p>
                  <p className="text-[#EADDCF] m-0 mt-0.5">
                    <span className="font-numbers">40170</span> Shah Alam, Selangor, Malaysia
                  </p>
                </div>
              </div>
            </motion.div>

            {/* ---------------- Card B: Date & Time in 2 Rows ---------------- */}
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full rounded-[12px] bg-[#061224]/85 backdrop-blur-md border border-[#D4AF37]/80 py-2.5 px-3.5 shadow-[0_6px_20px_rgba(0,0,0,0.6)] flex flex-col items-center justify-center space-y-1.5"
            >
              {/* Row 1: Date */}
              <div className="flex items-center justify-center gap-2 text-[#FFF9EE] font-cormorant text-[14px] min-[360px]:text-[15.5px] sm:text-[16.5px] font-medium">
                <Calendar className="w-3.5 h-3.5 text-[#E5C378] shrink-0" />
                <span>
                  Wednesday, <span className="font-numbers">18</span> November{' '}
                  <span className="font-numbers">2026</span>
                </span>
              </div>

              {/* Delicate Gold Hairline Divider */}
              <div className="w-28 h-[0.75px] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />

              {/* Row 2: Time */}
              <div className="flex items-center justify-center gap-2 text-[#FFF9EE] font-cormorant text-[13.5px] min-[360px]:text-[15px] sm:text-[16px] font-medium">
                <Clock className="w-3.5 h-3.5 text-[#E5C378] shrink-0" />
                <span>
                  <span className="font-numbers">6:30</span> PM Onwards
                </span>
              </div>
            </motion.div>

            {/* ---------------- Card C: Live Embedded Map + Google Maps Button ---------------- */}
            <motion.div
              initial={{ opacity: 0, y: 22, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full rounded-[12px] min-[360px]:rounded-[14px] overflow-hidden border border-[#D4AF37]/90 shadow-[0_12px_32px_rgba(0,0,0,0.7)] bg-[#061224]"
            >
              {/* Live Google Maps Embed — pointer-events none so the button handles the tap */}
              <div className="relative w-full h-[165px] min-[360px]:h-[185px] sm:h-[205px] overflow-hidden">
                <iframe
                  title="Top Glove Tower Location"
                  src="https://maps.google.com/maps?q=Top+Glove+Tower,+Persiaran+Setia+Dagang,+Setia+Alam,+40170+Shah+Alam,+Selangor,+Malaysia&z=16&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'saturate(1.1) contrast(1.05)' }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 w-full h-full pointer-events-none select-none"
                />
                {/* Clickable overlay — passes click to the button below, blocks iframe interaction */}
                <div className="absolute inset-0 z-10 cursor-pointer" />
              </div>

              {/* Attached Google Maps CTA Bar */}
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative w-full py-2.5 px-3 bg-gradient-to-r from-[#07152B] via-[#0B2244] to-[#07152B] border-t border-[#D4AF37]/75 flex items-center justify-center gap-2 hover:bg-[#D4AF37] hover:from-[#D4AF37] hover:to-[#D4AF37] transition-all duration-300 group cursor-pointer"
                title="Open Google Maps directions"
              >
                <GoogleMapsIcon className="w-4 h-4 text-[#F9E8B8] group-hover:text-[#140D05] transition-colors shrink-0" />
                <span className="font-cinzel text-[11px] min-[360px]:text-[12px] font-bold uppercase tracking-[0.16em] text-[#FFF9EE] group-hover:text-[#140D05] transition-colors">
                  GET DIRECTIONS
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-[#E5C378] group-hover:text-[#140D05] transition-colors shrink-0 ml-0.5" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
