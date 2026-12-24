import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, ChevronRight } from 'lucide-react';

const LotusDivider: React.FC<{ className?: string }> = ({ className = "w-44 sm:w-52" }) => (
  <div className={`flex items-center justify-center ${className} mx-auto text-[#B39154]`}>
    <div className="h-[0.75px] flex-1 bg-gradient-to-r from-transparent to-[#B39154] opacity-80" />
    <svg className="w-5 h-4 mx-2 fill-none stroke-current stroke-[1.3]" viewBox="0 0 32 24">
      {/* Center upright petal */}
      <path d="M16 2 C14.5 7, 14.5 14, 16 18 C17.5 14, 17.5 7, 16 2 Z" />
      {/* Left middle petal */}
      <path d="M16 18 C12.5 16, 9.5 11, 8.5 7.5 C11.5 8, 14 12, 16 18 Z" />
      {/* Right middle petal */}
      <path d="M16 18 C19.5 16, 22.5 11, 23.5 7.5 C20.5 8, 18 12, 16 18 Z" />
      {/* Left lower petal */}
      <path d="M16 18 C11 18, 6 15.5, 4.5 13.5 C8 13.5, 12.5 15, 16 18 Z" />
      {/* Right lower petal */}
      <path d="M16 18 C21 18, 26 15.5, 27.5 13.5 C24 13.5, 19.5 15, 16 18 Z" />
      {/* Bottom stem dot */}
      <circle cx="16" cy="19.5" r="1.1" fill="currentColor" stroke="none" />
    </svg>
    <div className="h-[0.75px] flex-1 bg-gradient-to-l from-transparent to-[#B39154] opacity-80" />
  </div>
);

export const VenueSection: React.FC = () => {
  const venueTitle = "Kalamandapam";
  const venueAddress = "3, Jalan Tebing, Brickfields, 50470 Kuala Lumpur, Malaysia";
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Kalamandapam Brickfields Kuala Lumpur")}`;

  // Add to Google Calendar URL
  const googleCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent("Wedding of Venu Murari & Dhivya Raj")}&dates=20270317T020000Z/20270317T060000Z&details=${encodeURIComponent("Auspicious Hindu Wedding Ceremony of Venu Murari Jogarajah & Dhivya Raj Selva Raj at Kalamandapam Brickfields.")}&location=${encodeURIComponent(venueAddress)}`;

  return (
    <section id="venue-section" className="relative w-full overflow-hidden select-none bg-[#FAF7F2] py-9 px-4 flex flex-col items-center">
      {/* 1. Full-bleed Botanical Venue Frame Background (WebP) */}
      <img
        src="/invitation-1/assets/botanical_venue_template.webp"
        alt="The Venue Background"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      {/* 2. Content Container with Natural Flow (Zero Squashing) */}
      <div className="relative z-10 w-full max-w-[360px] flex flex-col items-center space-y-5">
        {/* ================= A. TOP HEADER ================= */}
        <div className="text-center space-y-1">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-cinzel text-[11px] sm:text-[13px] tracking-[0.36em] uppercase text-[#645136] font-semibold block"
          >
            THE VENUE
          </motion.span>

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <LotusDivider className="w-48 sm:w-56 my-1.5" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="font-cormorant text-[38px] sm:text-[46px] font-normal text-[#243626] leading-none pt-0.5"
          >
            {venueTitle}
          </motion.h2>
        </div>

        {/* ================= B. VENUE PHOTO CARD ================= */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.85, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(70,55,30,0.12)]"
        >
          <img
            src="/invitation-1/assets/venue_kalamandapam.webp"
            alt="Kalamandapam Temple Brickfields"
            className="w-full h-auto block"
          />
        </motion.div>

        {/* ================= C. VENUE DETAILS & ADDRESS ================= */}
        <div className="text-center space-y-1 w-full pt-1">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <LotusDivider className="w-44 sm:w-52 mb-1.5" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-start justify-center space-x-1.5 text-center pt-0.5 max-w-[320px] mx-auto"
          >
            <MapPin className="w-4 h-4 text-[#B39154] shrink-0 mt-0.5" />
            <p className="font-montserrat text-[13px] sm:text-[14px] font-medium text-[#463828] leading-relaxed">
              3, Jalan Tebing, Brickfields,<br />50470 Kuala Lumpur, Malaysia
            </p>
          </motion.div>
        </div>

        {/* ================= D. ATTACHED MAP & DIRECTIONS CARD ================= */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full rounded-xl overflow-hidden border border-[#C5A869]/70 shadow-[0_6px_20px_rgba(70,55,30,0.12)] bg-[#FFFFFF]"
        >
          {/* Interactive Map with Pinned Location */}
          <div className="relative w-full h-[160px] sm:h-[180px] bg-[#EAE5D9] overflow-hidden">
            <iframe
              title="Kalamandapam Location Map"
              src="https://maps.google.com/maps?q=Kalamandapam,%20Jalan%20Tebing,%20Brickfields,%20Kuala%20Lumpur&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0 pointer-events-auto filter saturate-[0.85] contrast-[1.05]"
              loading="lazy"
            />
          </div>

          {/* Attached Directions Button (Fixed icon alignment and text fit) */}
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-3.5 sm:px-4 bg-[#2C3E2C] hover:bg-[#202E20] text-[#FAF7F2] flex items-center justify-between transition-colors border-t border-[#BFA873]/40 group pointer-events-auto rounded-b-xl"
          >
            <div className="flex items-center space-x-2 sm:space-x-2.5 min-w-0">
              <div className="w-5 h-5 rounded-md border border-[#FAF7F2]/40 flex items-center justify-center shrink-0">
                <MapPin className="w-3 h-3 text-[#FAF7F2]" />
              </div>
              <span className="font-cinzel text-[10.5px] sm:text-xs font-semibold tracking-[0.1em] sm:tracking-[0.14em] uppercase text-[#FAF7F2] whitespace-nowrap">
                GET DIRECTIONS (GOOGLE MAPS)
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-[#FAF7F2]/80 group-hover:translate-x-0.5 transition-transform shrink-0 ml-1" />
          </a>
        </motion.div>

        {/* ================= E. ATTACHED CALENDAR & ADD-TO-CALENDAR CARD ================= */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="w-full rounded-xl overflow-hidden border border-[#C5A869]/70 shadow-[0_6px_20px_rgba(70,55,30,0.12)] bg-[#FFFFFF]"
        >
          {/* Monthly Calendar Grid matching user reference image */}
          <div className="p-4 sm:p-5 bg-gradient-to-b from-[#FFFDF9] via-[#FAF6EE] to-[#F5EFE4]">
            {/* Month & Year Title */}
            <h4 className="font-cormorant text-[25px] sm:text-[27px] font-bold text-[#2A221C] text-center tracking-[0.14em] uppercase mb-2">
              MARCH 2027
            </h4>

            {/* Days of Week Header (Terracotta red text as in reference image) */}
            <div className="grid grid-cols-7 gap-1 text-center mb-1.5 border-b border-[#E8DCC6]/70 pb-1">
              {['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'].map((day) => (
                <span
                  key={day}
                  className="text-[11px] sm:text-xs font-cormorant font-bold text-[#B04A4A] tracking-wider"
                >
                  {day}
                </span>
              ))}
            </div>

            {/* Days Grid - March 2027 starts on Monday (1) */}
            <div className="grid grid-cols-7 gap-y-1 gap-x-1 text-center py-1">
              {Array.from({ length: 31 }, (_, i) => i + 1).map((date) => {
                const isWeddingDay = date === 17;
                return (
                  <div
                    key={date}
                    className="relative flex items-center justify-center h-8 w-8 mx-auto"
                  >
                    {isWeddingDay ? (
                      <div className="relative flex items-center justify-center w-full h-full">
                        {/* Olive heart — shifted down, no border */}
                        <svg
                          viewBox="0 0 36 34"
                          className="absolute inset-0 w-full h-full pointer-events-none scale-110 translate-y-1.5"
                          fill="none"
                        >
                          <path
                            d="M18 30 C12 24 3 18 3 11 C3 5 8 2.5 13 2.5 C15.8 2.5 17.2 3.8 18 5.2 C18.8 3.8 20.2 2.5 23 2.5 C28 2.5 33 5 33 11 C33 18 24 24 18 30 Z"
                            fill="#717551"
                          />
                        </svg>
                        <span className="font-cormorant text-[13px] sm:text-[14px] font-bold text-white relative z-10">
                          17
                        </span>
                      </div>
                    ) : (
                      <span className="font-cormorant text-[13.5px] sm:text-[14.5px] font-medium text-[#463828]">
                        {date}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Attached Add to Calendar Button - Identical structure & luxury styling to the Map's button */}
          <a
            href={googleCalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-3.5 sm:px-4 bg-[#2C3E2C] hover:bg-[#202E20] text-[#FAF7F2] flex items-center justify-between transition-colors border-t border-[#BFA873]/40 group pointer-events-auto rounded-b-xl"
          >
            <div className="flex items-center space-x-2 sm:space-x-2.5 min-w-0">
              <div className="w-5 h-5 rounded-md border border-[#FAF7F2]/40 flex items-center justify-center shrink-0">
                <Calendar className="w-3 h-3 text-[#FAF7F2]" />
              </div>
              <span className="font-cinzel text-[10.5px] sm:text-xs font-semibold tracking-[0.1em] sm:tracking-[0.14em] uppercase text-[#FAF7F2] whitespace-nowrap">
                ADD TO GOOGLE CALENDAR
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-[#FAF7F2]/80 group-hover:translate-x-0.5 transition-transform shrink-0 ml-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};



