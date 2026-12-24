import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { WEDDING_DATA } from '../data/invitationData';
import { Copy, Check } from 'lucide-react';
import { VenueMapCard } from './VenueMapCard';

export const VenueSection: React.FC = () => {
  const [ceremonyCopied, setCeremonyCopied] = useState(false);
  const [receptionCopied, setReceptionCopied] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.search.includes('venue=true')) {
      setTimeout(() => {
        document.getElementById('venue')?.scrollIntoView({ behavior: 'instant', block: 'start' });
      }, 300);
    }
  }, []);

  const handleCopyCeremony = () => {
    navigator.clipboard.writeText(
      `${WEDDING_DATA.venueName}, ${WEDDING_DATA.venueAddress}`
    );
    setCeremonyCopied(true);
    setTimeout(() => setCeremonyCopied(false), 2500);
  };

  const handleCopyReception = () => {
    navigator.clipboard.writeText(
      `${WEDDING_DATA.receptionVenueName}, ${WEDDING_DATA.receptionAddress}`
    );
    setReceptionCopied(true);
    setTimeout(() => setReceptionCopied(false), 2500);
  };

  return (
    <section
      id="venue"
      className="relative py-14 sm:py-20 px-3 sm:px-6 overflow-hidden flex flex-col items-center justify-center select-none bg-[#FBEADC]"
      style={{
        backgroundColor: '#FBEADC',
        backgroundImage: "url('/invitation-10/assets/venue/sunlit-ivory-rays.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Smooth continuous color transition: Top meets SacredAnnouncement; Bottom meets Timeline */}
      <div
        className="absolute inset-x-0 top-0 h-28 sm:h-36 pointer-events-none z-10"
        style={{
          background:
            'linear-gradient(to bottom, #FBEADC 0%, rgba(251, 234, 220, 0.75) 45%, transparent 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-28 sm:h-36 pointer-events-none z-10"
        style={{
          background:
            'linear-gradient(to bottom, transparent 0%, rgba(251, 234, 220, 0.65) 50%, #FBEADC 100%)',
        }}
      />

      {/* Subtle warm sunlight wash */}
      <div className="absolute inset-0 bg-[#FBEADC]/30 pointer-events-none" />

      <div className="relative z-10 w-full max-w-[440px] flex flex-col items-center text-center">

        {/* ===================== 1. CEREMONY SECTION ===================== */}
        <div className="w-full flex flex-col items-center">
          {/* Ceremony Header */}
          <div className="flex flex-col items-center mb-6 sm:mb-8 text-center w-full">
            {/* Star divider */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8 }}
              className="flex items-center justify-center gap-3 mb-2"
            >
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.75, ease: 'easeOut' }}
                className="w-10 sm:w-14 h-[1px] bg-gradient-to-r from-transparent via-[#C69F54]/60 to-[#C69F54] origin-right"
              />
              <motion.span
                initial={{ rotate: -180, scale: 0 }}
                whileInView={{ rotate: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
                className="text-[#A5783E] text-xs leading-none"
              >
                ✦
              </motion.span>
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.75, ease: 'easeOut' }}
                className="w-10 sm:w-14 h-[1px] bg-gradient-to-l from-transparent via-[#C69F54]/60 to-[#C69F54] origin-left"
              />
            </motion.div>

            {/* Calligraphy Title: Ceremony */}
            <motion.h2
              initial={{ opacity: 0, y: 24, rotateX: 16 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="font-montecarlo text-[42px] xs:text-[52px] sm:text-[62px] text-[#735028] leading-[1.08] tracking-wide drop-shadow-xs"
            >
              Ceremony
            </motion.h2>

            {/* Subtitle with Scarborough Location */}
            <motion.p
              initial={{ opacity: 0, y: 10, letterSpacing: '0.14em' }}
              whileInView={{ opacity: 1, y: 0, letterSpacing: '0.22em' }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.85, delay: 0.12, ease: 'easeOut' }}
              className="font-cormorant uppercase text-[12px] xs:text-[13px] sm:text-[14px] text-[#8C6D4A] font-semibold mt-1.5 sm:mt-2 tracking-[0.18em] xs:tracking-[0.22em]"
            >
              <span>SCARBOROUGH, ONTARIO</span>
              <span className="hidden xs:inline"> &bull; </span>
              <span className="block xs:inline">WHERE WE UNITE</span>
            </motion.p>
          </div>

          {/* Ceremony Card (Nuptial Mass) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[390px] sm:max-w-[425px] mx-auto filter drop-shadow-[0_20px_45px_rgba(150,110,50,0.18)]"
          >
            {/* Postcard Background Card Image */}
            <picture>
              <source srcSet="/invitation-10/assets/venue/parish_ceremony_postcard.webp" type="image/webp" />
              <img
                src="/invitation-10/assets/venue/parish_ceremony_postcard.png"
                alt="Immaculate Heart of Mary Parish Postcard"
                className="w-full h-auto block select-none pointer-events-none"
                loading="lazy"
              />
            </picture>

            {/* Typography, Map & Actions Overlay on the Smooth Ivory Body of the Postcard */}
            <div className="absolute inset-x-0 top-[38.5%] xs:top-[39%] bottom-[3%] xs:bottom-[3.5%] flex flex-col items-center justify-between px-3 xs:px-4 sm:px-6 text-center z-10 select-none">
              
              {/* Venue Name in Regal Italian Calligraphy Script */}
              <motion.h3
                initial={{ opacity: 0, scale: 0.92, filter: 'blur(5px)', y: 8 }}
                whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)', y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="font-montecarlo text-[35px] xs:text-[40px] sm:text-[44px] text-[#5A3F26] leading-none tracking-normal drop-shadow-2xs mt-1"
              >
                Immaculate Heart of Mary Parish
              </motion.h3>

              {/* Date & Time with Classical Cinzel Typography */}
              <div className="flex flex-col items-center text-center my-0.5 space-y-1">
                <p className="font-cinzel font-semibold uppercase tracking-[0.22em] text-[13.5px] xs:text-[15px] sm:text-[16.5px] text-[#5B3E26] leading-tight">
                  7<span className="text-xs align-super lowercase font-serif">TH</span> JUNE 2027
                </p>
                <p className="font-cinzel font-semibold uppercase tracking-[0.20em] text-[11px] xs:text-[12px] sm:text-[13px] text-[#7E5E3D] leading-tight">
                  NINE THIRTY IN THE MORNING
                </p>
              </div>

              {/* Sacred Nuptial Ceremony Tag */}
              <div className="my-0.5">
                <span className="px-3.5 py-1 rounded-full border border-[#D5BA8F]/85 bg-gradient-to-b from-[#FFFDF9]/95 to-[#FAF4EA]/90 font-cormorant italic font-semibold text-[11.5px] xs:text-[12.5px] sm:text-[13.5px] text-[#8C6330] leading-none shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)] inline-block">
                  Solemn Nuptial Mass &amp; Holy Matrimony
                </span>
              </div>

              {/* Venue Location & Seating Guidance */}
              <div className="w-full max-w-[94%] mx-auto flex flex-col items-center text-center space-y-0.5 my-0.5 px-2">
                <p className="font-cormorant font-bold uppercase tracking-[0.05em] xs:tracking-[0.07em] sm:tracking-[0.09em] text-[12.5px] xs:text-[13.5px] sm:text-[15px] text-[#4E341E] leading-tight">
                  131 BIRCHMOUNT ROAD, SCARBOROUGH, ON, M1N 3J7
                </p>
                <p className="font-cormorant italic text-[11px] xs:text-[11.5px] sm:text-[12.5px] text-[#8C6D4A] tracking-[0.03em] leading-tight">
                  Kindly be seated by <span className="font-cinzel font-semibold not-italic text-[11.5px] xs:text-[12px] sm:text-[13px]">9:15</span> in the morning
                </p>
              </div>

              {/* Unified Attached Map & Directions Unit */}
              <div className="w-full flex flex-col items-center justify-center mb-1 xs:mb-1.5">
                <VenueMapCard
                  venueName={WEDDING_DATA.venueName}
                  venueAddress={WEDDING_DATA.venueAddress}
                  directionsUrl={WEDDING_DATA.venueDirectionsUrl}
                  mapUrl={WEDDING_DATA.venueMapUrl}
                  pinLabel="Immaculate Heart of Mary"
                />

                {/* Action Bar: Copy Address */}
                <div className="w-full max-w-[255px] xs:max-w-[270px] sm:max-w-[285px] flex items-center justify-center px-1 mt-1 pt-0.5">
                  <button
                    type="button"
                    onClick={handleCopyCeremony}
                    className="text-[9.5px] sm:text-[10px] font-cormorant font-semibold uppercase tracking-[0.20em] text-[#8C6D4A] hover:text-[#5A3F26] transition-colors cursor-pointer flex items-center gap-1.5 pointer-events-auto select-none"
                  >
                    {ceremonyCopied ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-700" />
                        <span className="text-emerald-800 font-semibold tracking-wider">COPIED</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 text-[#A5783E]" />
                        <span>COPY ADDRESS</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

            </div>
          </motion.div>
        </div>

        {/* ===================== 2. RECEPTION SECTION ===================== */}
        <div className="w-full flex flex-col items-center mt-12 sm:mt-16">
          {/* Reception Header */}
          <div className="flex flex-col items-center mb-6 sm:mb-8 text-center w-full">
            {/* Single Star Divider right before Reception */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8 }}
              className="flex items-center justify-center gap-3 mb-2"
            >
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.75, ease: 'easeOut' }}
                className="w-10 sm:w-14 h-[1px] bg-gradient-to-r from-transparent via-[#C69F54]/60 to-[#C69F54] origin-right"
              />
              <motion.span
                initial={{ rotate: -180, scale: 0 }}
                whileInView={{ rotate: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
                className="text-[#A5783E] text-xs leading-none"
              >
                ✦
              </motion.span>
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.75, ease: 'easeOut' }}
                className="w-10 sm:w-14 h-[1px] bg-gradient-to-l from-transparent via-[#C69F54]/60 to-[#C69F54] origin-left"
              />
            </motion.div>

            {/* Calligraphy Title: Reception (increased text size) */}
            <motion.h2
              initial={{ opacity: 0, y: 24, rotateX: 16 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="font-montecarlo text-[42px] xs:text-[52px] sm:text-[62px] text-[#735028] leading-[1.08] tracking-wide drop-shadow-xs"
            >
              Reception
            </motion.h2>

            {/* Subtitle with Scarborough Location (increased text size) */}
            <motion.p
              initial={{ opacity: 0, y: 10, letterSpacing: '0.14em' }}
              whileInView={{ opacity: 1, y: 0, letterSpacing: '0.22em' }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.85, delay: 0.12, ease: 'easeOut' }}
              className="font-cormorant uppercase text-[12px] xs:text-[13px] sm:text-[14px] text-[#8C6D4A] font-semibold mt-1.5 sm:mt-2 tracking-[0.18em] xs:tracking-[0.22em]"
            >
              <span>SCARBOROUGH, ONTARIO</span>
              <span className="hidden xs:inline"> &bull; </span>
              <span className="block xs:inline">WHERE WE CELEBRATE</span>
            </motion.p>
          </div>

          {/* Reception Card (Celebration Banquet) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[390px] sm:max-w-[425px] mx-auto filter drop-shadow-[0_20px_45px_rgba(150,110,50,0.18)]"
          >
            {/* Postcard Background Card Image */}
            <picture>
              <source srcSet="/invitation-10/assets/venue/reception_convention_postcard.webp" type="image/webp" />
              <img
                src="/invitation-10/assets/venue/reception_convention_postcard.png"
                alt="Scarborough Convention Center Postcard"
                className="w-full h-auto block select-none pointer-events-none"
                loading="lazy"
              />
            </picture>

            {/* Typography, Map & Actions Overlay on the Smooth Ivory Body of the Postcard */}
            <div className="absolute inset-x-0 top-[38.5%] xs:top-[39%] bottom-[3%] xs:bottom-[3.5%] flex flex-col items-center justify-between px-3 xs:px-4 sm:px-6 text-center z-10 select-none">
              
              {/* Venue Name in Regal Italian Calligraphy Script */}
              <motion.h3
                initial={{ opacity: 0, scale: 0.92, filter: 'blur(5px)', y: 8 }}
                whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)', y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="font-montecarlo text-[35px] xs:text-[40px] sm:text-[44px] text-[#5A3F26] leading-none tracking-normal drop-shadow-2xs mt-1"
              >
                Scarborough Convention Center
              </motion.h3>

              {/* Date & Time with Classical Cinzel Typography */}
              <div className="flex flex-col items-center text-center my-0.5 space-y-1">
                <p className="font-cinzel font-semibold uppercase tracking-[0.22em] text-[13.5px] xs:text-[15px] sm:text-[16.5px] text-[#5B3E26] leading-tight">
                  7<span className="text-xs align-super lowercase font-serif">TH</span> JUNE 2027
                </p>
                <p className="font-cinzel font-semibold uppercase tracking-[0.20em] text-[11px] xs:text-[12px] sm:text-[13px] text-[#7E5E3D] leading-tight">
                  SIX O'CLOCK IN THE EVENING
                </p>
              </div>

              {/* Reception Notice Tag */}
              <div className="my-0.5">
                <span className="px-3.5 py-1 rounded-full border border-[#D5BA8F]/85 bg-gradient-to-b from-[#FFFDF9]/95 to-[#FAF4EA]/90 font-cormorant italic font-semibold text-[11.5px] xs:text-[12.5px] sm:text-[13.5px] text-[#8C6330] leading-none shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)] inline-block">
                  Reception to Follow &amp; Celebration
                </span>
              </div>

              {/* Venue Location & Guidance */}
              <div className="w-full max-w-[94%] mx-auto flex flex-col items-center text-center space-y-0.5 my-0.5 px-2">
                <p className="font-cormorant font-bold uppercase tracking-[0.05em] xs:tracking-[0.07em] sm:tracking-[0.09em] text-[12.5px] xs:text-[13.5px] sm:text-[15px] text-[#4E341E] leading-tight">
                  20 TORHAM PLACE, SCARBOROUGH, ON, M1X 0B3
                </p>
                <p className="font-cormorant italic text-[11px] xs:text-[11.5px] sm:text-[12.5px] text-[#8C6D4A] tracking-[0.03em] leading-tight">
                  Celebratory dinner, toasts &amp; evening festivities
                </p>
              </div>

              {/* Unified Attached Map & Directions Unit */}
              <div className="w-full flex flex-col items-center justify-center mb-1 xs:mb-1.5">
                <VenueMapCard
                  venueName={WEDDING_DATA.receptionVenueName}
                  venueAddress={WEDDING_DATA.receptionAddress}
                  directionsUrl={WEDDING_DATA.receptionDirectionsUrl}
                  mapUrl={WEDDING_DATA.receptionMapUrl}
                  pinLabel="Convention Center"
                />

                {/* Action Bar: Copy Address */}
                <div className="w-full max-w-[255px] xs:max-w-[270px] sm:max-w-[285px] flex items-center justify-center px-1 mt-1 pt-0.5">
                  <button
                    type="button"
                    onClick={handleCopyReception}
                    className="text-[9.5px] sm:text-[10px] font-cormorant font-semibold uppercase tracking-[0.20em] text-[#8C6D4A] hover:text-[#5A3F26] transition-colors cursor-pointer flex items-center gap-1.5 pointer-events-auto select-none"
                  >
                    {receptionCopied ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-700" />
                        <span className="text-emerald-800 font-semibold tracking-wider">COPIED</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 text-[#A5783E]" />
                        <span>COPY ADDRESS</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default VenueSection;
