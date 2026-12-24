import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import { VenueVideoModal } from './VenueVideoModal';

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1] as const },
};

interface VenueData {
  id: 'wedding' | 'reception';
  tabTitle: string;
  heroHeading: string;
  heroCity: string;
  venueName: string;
  tagline: string;
  addressLine1: string;
  addressLine2: string;
  landmark: string;
  mapLink: string;
  calTitle: string;
  calDetails: string;
  calDates: string;
}

const VENUES: Record<'wedding' | 'reception', VenueData> = {
  wedding: {
    id: 'wedding',
    tabTitle: 'Wedding Venue',
    heroHeading: 'Geo Palace',
    heroCity: 'PUDUKOTTAI',
    venueName: 'Geo Palace Marriage Hall',
    tagline: 'WEDDING CEREMONY • 15 NOV 2026',
    addressLine1: 'Geo Palace Marriage Hall',
    addressLine2: 'Pudukottai, Tamil Nadu',
    landmark: 'Sunday, 15th November 2026',
    mapLink: 'https://share.google/LJHVmJxlgjnv0ihzZ',
    calTitle: 'Wedding Ceremony — M. Asan Abbas & H. Ayisha Safa',
    calDetails: 'Auspicious Wedding Ceremony of M. Asan Abbas & H. Ayisha Safa at Geo Palace Marriage Hall, Pudukottai.',
    calDates: '20261115T040000Z/20261115T090000Z',
  },
  reception: {
    id: 'reception',
    tabTitle: 'Reception Venue',
    heroHeading: 'Sri Prakash Mahal',
    heroCity: 'TRICHY',
    venueName: 'Sri Prakash Mahal',
    tagline: 'RECEPTION • 16 NOV 2026',
    addressLine1: 'Sri Prakash Mahal',
    addressLine2: 'Trichy, Tamil Nadu',
    landmark: 'Monday, 16th November 2026 • 7:00 PM',
    mapLink: 'https://share.google/9aOBI4lI1K7z6YVLq',
    calTitle: 'Wedding Reception — M. Asan Abbas & H. Ayisha Safa',
    calDetails: 'Wedding Reception of M. Asan Abbas & H. Ayisha Safa at Sri Prakash Mahal, Trichy.',
    calDates: '20261116T133000Z/20261116T170000Z',
  },
};

export const VenueSection: React.FC = () => {
  const [selectedVenue, setSelectedVenue] = useState<'wedding' | 'reception'>('wedding');
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const venue = VENUES[selectedVenue];

  const addToCalendar = () => {
    const title = encodeURIComponent(venue.calTitle);
    const details = encodeURIComponent(venue.calDetails);
    const location = encodeURIComponent(`${venue.venueName}, ${venue.heroCity}`);
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${venue.calDates}&details=${details}&location=${location}`;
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
            src="/invitation-4/assets/elegant_navy_gold_nikah_stage.png"
            alt="Elegant navy and gold nikah stage"
            className="absolute inset-0 w-full h-full object-cover object-top block pointer-events-none select-none z-0"
          />

          {/* Twilight Sky Navy Gradient Overlay for Text Contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#082D56]/90 via-[#082D56]/50 via-30% to-transparent pointer-events-none z-10" />

          {/* Smooth Bottom Fade: starts behind the half of the card */}
          <div className="absolute inset-x-0 bottom-0 h-28 min-[380px]:h-32 sm:h-36 bg-gradient-to-t from-[#082D56] via-[#082D56]/80 via-40% to-transparent pointer-events-none z-10" />

          {/* Top Header Typography — no toggle here anymore */}
          <div className="relative z-20 w-full flex flex-col items-center text-center pt-8 min-[380px]:pt-10 sm:pt-12 px-4 pb-6">
            <span className="font-manrope text-[10px] min-[380px]:text-[11px] uppercase font-semibold text-[#D4AF37] tracking-[0.28em] drop-shadow-sm">
              WHERE WE GATHER
            </span>

            <h2 className="font-playfair text-[38px] min-[380px]:text-[44px] sm:text-[48px] font-medium text-[#FFFDF9] tracking-tight leading-none mt-2.5 mb-2 drop-shadow-md">
              {venue.heroHeading}
            </h2>

            <span className="font-manrope text-[11px] min-[380px]:text-[12px] uppercase font-semibold text-[#D6E4F0] tracking-[0.28em] drop-shadow-sm">
              {venue.heroCity}
            </span>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 2. Toggle + Venue Details Plaque Card                         */}
        {/* ============================================================ */}
        <div className="relative z-30 px-3.5 sm:px-5 -mt-10 min-[380px]:-mt-12 sm:-mt-14">

          {/* Toggle Bar — attached flush to top of card */}
          <div className="flex items-stretch border border-[#C5A059] border-b-0 w-full">
            <button
              type="button"
              onClick={() => setSelectedVenue('wedding')}
              className={`flex-1 py-2.5 font-manrope text-[10px] sm:text-[11px] uppercase font-bold tracking-[0.18em] transition-all cursor-pointer ${
                selectedVenue === 'wedding'
                  ? 'bg-[#C5A059] text-[#0C1B2E]'
                  : 'bg-[#FAF5EB] text-[#8C7A5E] hover:text-[#0C1B2E]'
              }`}
            >
              Wedding
            </button>
            <div className="w-[1px] bg-[#C5A059] shrink-0" />
            <button
              type="button"
              onClick={() => setSelectedVenue('reception')}
              className={`flex-1 py-2.5 font-manrope text-[10px] sm:text-[11px] uppercase font-bold tracking-[0.18em] transition-all cursor-pointer ${
                selectedVenue === 'reception'
                  ? 'bg-[#C5A059] text-[#0C1B2E]'
                  : 'bg-[#FAF5EB] text-[#8C7A5E] hover:text-[#0C1B2E]'
              }`}
            >
              Reception
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedVenue}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="w-full bg-[#FAF5EB] rounded-none border-[1.5px] border-[#C5A059] border-t-0 px-3 py-3 min-[380px]:px-4 min-[380px]:py-3.5 sm:px-5 sm:py-4 shadow-[0_15px_40px_rgba(0,0,0,0.45)] relative text-left"
            >
              {/* Inner Inset Hairline Border */}
              <div className="absolute inset-1 border border-[#C5A059]/40 pointer-events-none" />

              {/* Address Row with MapPin */}
              <div className="flex items-start gap-2.5 relative z-10">
                <div className="mt-0.5 text-[#8C6D2B] shrink-0">
                  <MapPin className="w-5 h-5 text-[#8C6D2B]" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="font-manrope text-[8.5px] min-[380px]:text-[9px] font-bold uppercase tracking-[0.24em] text-[#8C6D2B] block mb-0.5">
                    {venue.tagline}
                  </span>
                  <p className="font-playfair font-bold text-[16px] min-[370px]:text-[17px] sm:text-[18.5px] text-[#0C1B2E] leading-snug m-0">
                    {venue.venueName}
                  </p>
                  <p className="font-playfair font-semibold text-[14px] min-[370px]:text-[15px] sm:text-[16px] text-[#0C1B2E] leading-snug mt-0.5 mb-0">
                    {venue.addressLine2}
                  </p>
                  <p className="font-cormorant italic text-[12.5px] min-[380px]:text-[13.5px] text-[#556778] mt-1 mb-0">
                    {venue.landmark}
                  </p>
                </div>
              </div>

              {/* Horizontal Gold Hairline Divider */}
              <div className="w-full h-[1px] bg-[#C5A059]/40 my-3 relative z-10" />

              {/* Action Buttons: Get Directions & Add to Calendar */}
              <div className="grid grid-cols-2 gap-2 relative z-10">
                <a
                  href={venue.mapLink}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Get directions to ${venue.venueName}`}
                  className="flex items-center justify-center gap-1.5 py-2.5 px-2 bg-[#0C1B2E] text-[#FFFDF9] border border-[#C5A059] font-playfair text-[12px] min-[380px]:text-[13px] font-medium transition-all hover:bg-[#152B44] active:scale-[0.98] shadow-sm text-center whitespace-nowrap"
                >
                  <span>Get Directions</span>
                  <span className="text-[#E2C47E] text-xs leading-none">↗</span>
                </a>

                <button
                  type="button"
                  onClick={addToCalendar}
                  aria-label={`Add ${venue.tabTitle} to Calendar`}
                  className="flex items-center justify-center gap-1.5 py-2.5 px-2 bg-[#FAF5EB] text-[#0C1B2E] border border-[#C5A059] font-playfair text-[12px] min-[380px]:text-[13px] font-medium transition-all hover:bg-[#F2ECE0] active:scale-[0.98] shadow-sm text-center cursor-pointer whitespace-nowrap"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#8C6D2B] shrink-0" />
                  <span>Add to Calendar</span>
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ============================================================ */}
        {/* 3. Bottom Sub-Footer Section with Blessing & Corner Kolam      */}
        {/* ============================================================ */}
        <div className="relative w-full bg-[#082D56] pt-8 pb-12 sm:pt-10 sm:pb-14 px-6 text-center flex flex-col items-center justify-center overflow-hidden">
          {/* Bottom-Right Gold Sikku Kolam Flourish */}
          <img
            src="/invitation-4/assets/footer_corner_kolam_2x.png"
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

export default VenueSection;
