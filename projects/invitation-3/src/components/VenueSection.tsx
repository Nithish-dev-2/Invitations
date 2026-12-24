import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Phone } from 'lucide-react';
import { VenueVideoModal } from './VenueVideoModal';

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1] as const },
};

const MAP_LINK = 'https://www.google.com/maps/search/?api=1&query=SM+Palace+Elayarasanedal+Road+Kovilpatti+Tamil+Nadu';

export const VenueSection: React.FC = () => {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const addToCalendar = () => {
    const title = encodeURIComponent('Engagement Ceremony — Venkatesh Prabhu & Priyanka');
    const details = encodeURIComponent(
      'Auspicious Engagement Ceremony (Nichayathartham) & Dinner Reception of Venkatesh Prabhu K & Priyanka K at SM Palace, Kovilpatti.'
    );
    const location = encodeURIComponent('SM Palace, Elayarasanedal Road, Kovilpatti, Tamil Nadu 628501');
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=20261025T133000Z/20261025T170000Z&details=${details}&location=${location}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="venue" className="relative w-full bg-[#082D56] flex justify-center overflow-hidden">
      {/* Centered Editorial Container matching Canva portrait card */}
      <motion.div
        {...reveal}
        className="relative w-full max-w-[440px] mx-auto flex flex-col select-none shadow-[0_25px_60px_rgba(0,0,0,0.65)]"
      >
        {/* ============================================================ */}
        {/* 1. Upper Mandap/Palace Photo Section with Twilight Sky & Text  */}
        {/* ============================================================ */}
        <div className="relative w-full aspect-[941/1240] overflow-hidden">
          {/* Background Image: Contemporary Indian wedding mandap at twilight */}
          <img
            src="/invitation-3/assets/mandap_twilight.png"
            alt="SM Palace Kovilpatti contemporary architecture and mandap at twilight"
            className="absolute inset-0 w-full h-full object-cover object-top block pointer-events-none select-none z-0"
          />

          {/* Twilight Sky Navy Gradient Overlay for Text Contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#082D56]/90 via-[#082D56]/50 via-30% to-transparent pointer-events-none z-10" />

          {/* Smooth Bottom Fade: starts behind the half of the card */}
          <div className="absolute inset-x-0 bottom-0 h-28 min-[380px]:h-32 sm:h-36 bg-gradient-to-t from-[#082D56] via-[#082D56]/80 via-40% to-transparent pointer-events-none z-10" />

          {/* Top Header Typography */}
          <div className="relative z-20 w-full flex flex-col items-center text-center pt-8 min-[380px]:pt-10 sm:pt-12 px-6">
            <span className="font-manrope text-[10px] min-[380px]:text-[11px] uppercase font-semibold text-[#D4AF37] tracking-[0.28em] drop-shadow-sm">
              WHERE WE GATHER
            </span>

            <h2 className="font-playfair text-[44px] min-[380px]:text-[50px] sm:text-[54px] font-medium text-[#FFFDF9] tracking-tight leading-none mt-2.5 mb-2 drop-shadow-md">
              SM Palace
            </h2>

            <span className="font-manrope text-[11px] min-[380px]:text-[12px] uppercase font-semibold text-[#D6E4F0] tracking-[0.28em] drop-shadow-sm">
              KOVILPATTI
            </span>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 2. Overlapping Venue Details Plaque Card                      */}
        {/* ============================================================ */}
        <div className="relative z-30 px-3.5 sm:px-5 -mt-10 min-[380px]:-mt-12 sm:-mt-14">
          <div className="w-full bg-[#FAF5EB] rounded-none border-[1.5px] border-[#C5A059] px-3 py-2.5 min-[380px]:px-3.5 min-[380px]:py-3 sm:px-4.5 sm:py-3.5 shadow-[0_15px_40px_rgba(0,0,0,0.45)] relative text-left">
            {/* Inner Inset Hairline Border */}
            <div className="absolute inset-1 border border-[#C5A059]/40 pointer-events-none" />

            {/* Address Row with MapPin */}
            <div className="flex items-start gap-2 sm:gap-2.5 relative z-10">
              <div className="mt-0.5 text-[#8C6D2B] shrink-0">
                <MapPin className="w-4.5 h-4.5" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="font-manrope text-[8.5px] min-[380px]:text-[9px] font-bold uppercase tracking-[0.24em] text-[#8C6D2B] block mb-0.5">
                  FIND US
                </span>
                <p className="font-playfair font-bold text-[14px] min-[370px]:text-[15px] sm:text-[16.5px] text-[#0C1B2E] leading-snug m-0">
                  Elayarasanedal Road (<span className="font-cinzel font-bold">SH44</span>)
                </p>
                <p className="font-playfair font-bold text-[14px] min-[370px]:text-[15px] sm:text-[16.5px] text-[#0C1B2E] leading-snug mt-0.5 mb-0">
                  Kovilpatti, Tamil Nadu <span className="font-cinzel font-bold">628501</span>
                </p>
                <p className="font-cormorant italic text-[11.5px] min-[380px]:text-[12.5px] text-[#556778] mt-0.5 mb-0">
                  Near GVN College &amp; The JPR Hotels
                </p>
              </div>
            </div>

            {/* Horizontal Gold Hairline Divider */}
            <div className="w-full h-[1px] bg-[#C5A059]/40 my-1.5 min-[380px]:my-2 relative z-10" />

            {/* Phone Number Row */}
            <div className="flex items-center gap-2 mb-2 min-[380px]:mb-2.5 relative z-10">
              <Phone className="w-3.5 h-3.5 text-[#8C6D2B] shrink-0" />
              <a
                href="tel:+919484589999"
                className="font-cinzel font-bold text-[14px] min-[380px]:text-[15px] tracking-wide text-[#0C1B2E] hover:text-[#8C6D2B] transition-colors"
              >
                +91 94845 89999
              </a>
            </div>

            {/* Action Buttons: Get Directions & Add to Calendar */}
            <div className="grid grid-cols-2 gap-2 relative z-10">
              <a
                href={MAP_LINK}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1 py-1.5 min-[380px]:py-2 px-1.5 bg-[#0C1B2E] text-[#FFFDF9] border border-[#C5A059] font-playfair text-[11.5px] min-[380px]:text-[12.5px] font-medium transition-all hover:bg-[#152B44] active:scale-[0.98] shadow-sm text-center whitespace-nowrap"
              >
                <span>Get Directions</span>
                <span className="text-[#E2C47E] text-xs leading-none">↗</span>
              </a>

              <button
                type="button"
                onClick={addToCalendar}
                className="flex items-center justify-center gap-1 py-1.5 min-[380px]:py-2 px-1.5 bg-[#FAF5EB] text-[#0C1B2E] border border-[#C5A059] font-playfair text-[11.5px] min-[380px]:text-[12.5px] font-medium transition-all hover:bg-[#F2ECE0] active:scale-[0.98] shadow-sm text-center cursor-pointer whitespace-nowrap"
              >
                <Calendar className="w-3 h-3 text-[#8C6D2B] shrink-0" />
                <span>Add to Calendar</span>
              </button>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 3. Bottom Sub-Footer Section with Blessing & Corner Kolam      */}
        {/* ============================================================ */}
        <div className="relative w-full bg-[#082D56] pt-8 pb-12 sm:pt-10 sm:pb-14 px-6 text-center flex flex-col items-center justify-center overflow-hidden">
          {/* Bottom-Right Gold Sikku Kolam Flourish */}
          <img
            src="/invitation-3/assets/footer_corner_kolam_2x.png"
            alt=""
            aria-hidden="true"
            className="absolute bottom-0 right-0 w-18 min-[380px]:w-22 sm:w-24 h-auto pointer-events-none select-none opacity-85 -scale-x-100"
          />

          {/* Gold Horizontal Center Dash */}
          <div className="w-12 h-[1.5px] bg-[#C5A059] mx-auto mb-3.5" />

          {/* Subtext: "We can't wait to celebrate with you and your family." */}
          <p className="font-cormorant italic text-[17px] min-[380px]:text-[19px] sm:text-[20px] text-[#FFFDF9] leading-snug m-0 max-w-[280px]">
            We can’t wait to celebrate
            <br />
            with you and your family.
          </p>

          {/* Centered Gold Heart */}
          <span className="text-[#C5A059] text-xs mt-2.5" aria-hidden="true">
            ♥
          </span>
        </div>
      </motion.div>

      {/* Video Tour Modal (Preserved for full feature completeness) */}
      <VenueVideoModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
      />
    </section>
  );
};
