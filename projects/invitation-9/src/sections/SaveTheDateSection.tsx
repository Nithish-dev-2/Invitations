import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Calendar as CalendarIcon, ArrowRight, ExternalLink, Download, Check, MapPin, Sparkles } from 'lucide-react';
import { EVENT_DATA } from '../data/invitationData';

export const SaveTheDateSection: React.FC = () => {
  const [calendarMenuOpen, setCalendarMenuOpen] = useState(false);
  const [copiedStatus, setCopiedStatus] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const isStageInView = useInView(stageRef, { once: true, amount: 0.15 });

  // Download .ics file
  const handleDownloadICS = () => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//ZIVA Fine Jewellery//Grand Opening//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      'SUMMARY:ZIVA Fine Jewellery - Grand Opening & VIP Inauguration',
      'DESCRIPTION:Grand Opening Ceremony & VIP Inauguration of ZIVA Fine Jewellery. Welcome champagne, ribbon-cutting ceremony, and first look at high jewellery collections.',
      'LOCATION:ZIVA Flagship Boutique, No. 42 Boulevard de Royale, Luxury Quarter, Kuala Lumpur',
      'DTSTART:20261218T180000',
      'DTEND:20261218T220000',
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'ZIVA_Grand_Opening_Dec18.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    setCopiedStatus(true);
    setTimeout(() => {
      setCopiedStatus(false);
      setCalendarMenuOpen(false);
    }, 1800);
  };

  // Google Calendar URL
  const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    'ZIVA Fine Jewellery - Grand Opening & VIP Inauguration'
  )}&dates=20261218T100000Z/20261218T140000Z&details=${encodeURIComponent(
    'Grand Opening Ceremony & VIP Inauguration of ZIVA Fine Jewellery. 6:00 PM onwards.'
  )}&location=${encodeURIComponent(
    'ZIVA Flagship Boutique, No. 42 Boulevard de Royale, Luxury Quarter, Kuala Lumpur'
  )}`;

  return (
    <section className="relative w-full overflow-hidden bg-[#FAF4E8] text-[#133427] select-none">
      {/* Background with palm shadows and gold flourishes */}
      <div
        className="absolute inset-0 w-full h-full pointer-events-none opacity-95 bg-top bg-cover bg-no-repeat"
        style={{
          backgroundImage: "url('/invitation-9/assets/save-the-date-bg.webp')",
        }}
      />

      <div className="relative z-10 w-full flex flex-col pt-9 pb-12">
        {/* 1. Header: SAVE THE DATE */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center"
        >
          <span className="font-montserrat text-[12px] sm:text-[13px] font-semibold tracking-[0.38em] text-[#133427]">
            S A V E &nbsp; T H E &nbsp; D A T E
          </span>
        </motion.div>

        {/* 2. Split Date & Time Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
          className="flex items-center justify-center gap-6 sm:gap-7 px-4 sm:px-6 mt-4 mb-2"
        >
          {/* Left Column: 18 December 2026 */}
          <div className="flex flex-col items-center text-center shrink-0">
            <span
              className="font-rosemartin text-[70px] sm:text-[76px] leading-none inline-block pt-1.5 pb-0 font-bold tracking-tight bg-gradient-to-br from-[#ECC86C] via-[#D4AF37] to-[#9E7312] bg-clip-text text-transparent whitespace-nowrap"
              style={{
                filter: 'drop-shadow(0 2px 4px rgba(170,124,17,0.22))',
              }}
            >
              18
            </span>
            <span className="font-cormorant italic font-semibold text-[27px] sm:text-[29px] text-[#0E281F] leading-tight -mt-1 sm:-mt-1.5">
              December
            </span>
            <span className="font-montserrat text-[11.5px] sm:text-[12.5px] font-semibold tracking-[0.45em] text-[#C59B27] mt-1 pl-1 whitespace-nowrap">
              2 0 2 6
            </span>
          </div>

          {/* Vertical Gold Divider */}
          <div className="w-[1.5px] h-[86px] sm:h-[92px] bg-[#D4AF37] opacity-85 shrink-0" />

          {/* Right Column: FRIDAY 6:00 PM GRAND OPENING (Centered & Balanced) */}
          <div className="flex flex-col items-center text-center shrink-0 justify-center">
            <span className="font-montserrat text-[12px] sm:text-[13px] font-semibold tracking-[0.3em] text-[#133427] whitespace-nowrap">
              FRIDAY
            </span>
            <span
              className="font-rosemartin text-[30px] sm:text-[34px] leading-tight font-bold bg-gradient-to-br from-[#ECC86C] via-[#D4AF37] to-[#9E7312] bg-clip-text text-transparent whitespace-nowrap shrink-0 inline-block mt-0.5 mb-1"
              style={{
                filter: 'drop-shadow(0 2px 4px rgba(170,124,17,0.22))',
              }}
            >
              6:00 PM
            </span>
            <div className="w-10 sm:w-11 h-[1.5px] bg-[#D4AF37] mb-2 opacity-85" />
            <span className="font-montserrat text-[11px] sm:text-[12px] font-semibold tracking-[0.24em] text-[#133427] whitespace-nowrap">
              GRAND OPENING
            </span>
          </div>
        </motion.div>

        {/* 3. Stage Container: Clean Editorial Calendar + Side Cascading Bow */}
        <div ref={stageRef} className="relative w-full overflow-visible mt-3 mb-2 px-5 sm:px-6">
          <div className="relative w-full flex items-start justify-between min-h-[360px] xs:min-h-[380px]">
            {/* A. Clean Editorial Calendar (Pure HTML/CSS, our emerald & gold theme, no card bg) */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isStageInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{
                duration: 1.0,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative z-[2] w-[68%] xs:w-[70%] sm:w-[72%] max-w-[310px] flex flex-col items-start pt-1"
            >
              {/* "December" Header in Luxury Rosemartin Font (matching hero main text) */}
              <div className="w-full flex items-baseline justify-between">
                <h2 className="font-rosemartin text-[38px] xs:text-[44px] sm:text-[48px] font-normal text-[#08291D] tracking-tight leading-none select-none pl-0.5">
                  December
                </h2>
              </div>

              {/* Clean Horizontal Rule Line */}
              <div className="w-full h-[1.25px] bg-gradient-to-r from-[#08291D]/35 via-[#C5A059] to-[#08291D]/20 mt-3.5 mb-4" />

              {/* Day of Week Headers: M TU W TH F SA SU */}
              <div className="w-full grid grid-cols-7 text-center mb-3">
                {['M', 'TU', 'W', 'TH', 'F', 'SA', 'SU'].map((day) => (
                  <span
                    key={day}
                    className="font-['Bodoni_Moda',serif] text-[12px] xs:text-[13px] sm:text-[14px] font-medium text-[#08291D] tracking-wide"
                  >
                    {day}
                  </span>
                ))}
              </div>

              {/* Dates Grid (7 columns x 5 rows) */}
              <div className="w-full grid grid-cols-7 gap-y-2.5 xs:gap-y-3 text-center items-center">
                {[
                  '', '1', '2', '3', '4', '5', '6',
                  '7', '8', '9', '10', '11', '12', '13',
                  '14', '15', '16', '17', '18', '19', '20',
                  '21', '22', '23', '24', '25', '26', '27',
                  '28', '29', '30', '31', '', '', '',
                ].map((date, idx) => {
                  const isHighlight = date === '18';
                  return (
                    <div
                      key={idx}
                      className="relative flex items-center justify-center h-7 xs:h-8"
                    >
                      {date && (
                        <span
                          className={`font-['Cormorant_Garamond',serif] text-[18px] xs:text-[20px] sm:text-[22px] leading-none select-none ${
                            isHighlight
                              ? 'text-[#08291D] font-bold'
                              : 'text-[#08291D]/85 font-normal'
                          }`}
                        >
                          {date}
                        </span>
                      )}

                      {/* Hand-Drawn Animated Gold Oval around 18th */}
                      {isHighlight && (
                        <svg
                          className="absolute pointer-events-none"
                          style={{
                            width: '40px',
                            height: '36px',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%) rotate(-4deg)',
                            filter: 'drop-shadow(0 0 5px rgba(212,175,55,0.7))',
                          }}
                          viewBox="0 0 100 80"
                        >
                          <motion.path
                            d="M 15 42 C 12 22, 35 10, 58 12 C 82 14, 94 28, 92 48 C 90 68, 68 76, 42 74 C 20 72, 8 58, 12 38 C 14 30, 24 24, 38 20"
                            fill="none"
                            stroke="#C5A059"
                            strokeWidth="5"
                            strokeLinecap="round"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={
                              isStageInView
                                ? { pathLength: 1, opacity: 1 }
                                : { pathLength: 0, opacity: 0 }
                            }
                            transition={{
                              duration: 1.2,
                              delay: 1.0,
                              ease: 'easeOut',
                            }}
                          />
                        </svg>
                      )}
                    </div>
                  );
                })}
              </div>
              {/* 4. ADD TO CALENDAR Button (Placed near the calendar) */}
              <div className="relative mt-4 self-center xs:self-start w-full flex justify-center xs:justify-start">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setCalendarMenuOpen((prev) => !prev)}
                  className="group relative overflow-hidden inline-flex items-center flex-nowrap whitespace-nowrap shrink-0 gap-2 px-5 py-2.5 xs:px-6 xs:py-2.5 rounded-none bg-gradient-to-b from-[#11382A] via-[#0A261C] to-[#051811] border-[1.5px] border-[#ECC86C] text-[#FDF3E4] font-montserrat text-[11px] xs:text-[11.5px] font-semibold tracking-[0.18em] shadow-[0_4px_16px_rgba(10,38,28,0.28)] transition-all cursor-pointer pointer-events-auto"
                >
                  {/* Button light sweep shine */}
                  <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
                    <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 animate-button-sweep" />
                  </div>

                  <CalendarIcon className="w-3.5 h-3.5 shrink-0 text-[#ECC86C]" />
                  <span className="whitespace-nowrap">ADD TO CALENDAR</span>
                </motion.button>

                {/* Calendar Options Dropdown */}
                <AnimatePresence>
                  {calendarMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.95 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-1/2 xs:left-0 -translate-x-1/2 xs:translate-x-0 top-full mt-2 w-60 p-1.5 rounded-none bg-[#0B251B] border border-[#ECC86C]/70 shadow-[0_12px_32px_rgba(0,0,0,0.55)] z-50 text-left pointer-events-auto"
                    >
                      <a
                        href={googleCalendarUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between px-3 py-2 rounded-none hover:bg-[#154231] text-[#FAF6EF] transition-colors text-[11px] font-montserrat tracking-wide font-medium no-underline"
                      >
                        <span className="flex items-center gap-2">
                          <ExternalLink className="w-3.5 h-3.5 text-[#ECC86C]" />
                          Google Calendar
                        </span>
                        <span className="text-[10px] text-[#ECC86C]">Open →</span>
                      </a>

                      <button
                        onClick={handleDownloadICS}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-none hover:bg-[#154231] text-[#FAF6EF] transition-colors text-[11px] font-montserrat tracking-wide font-medium cursor-pointer"
                      >
                        <span className="flex items-center gap-2">
                          {copiedStatus ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Download className="w-3.5 h-3.5 text-[#ECC86C]" />
                          )}
                          Apple / Outlook (.ics)
                        </span>
                        <span className="text-[10px] text-[#ECC86C]">
                          {copiedStatus ? 'Downloaded' : 'Download'}
                        </span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* B. Cascading Bow on the right side */}
            <motion.div
              initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
              animate={
                isStageInView
                  ? { clipPath: 'inset(0% 0% 0% 0%)' }
                  : { clipPath: 'inset(0% 0% 100% 0%)' }
              }
              transition={{
                duration: 2.6,
                ease: [0.25, 0.1, 0.25, 1],
                delay: 0.2,
              }}
              className="absolute top-[-60px] sm:top-[-70px] left-[7%] sm:left-[8%] w-full pointer-events-none z-[3]"
            >
              <img decoding="async"
                src="/invitation-9/assets/emerald-cascading-bow.webp"
                alt="Emerald Satin Ribbon & Cascading Bow"
                className="w-full h-auto block select-none pointer-events-none drop-shadow-[0_8px_20px_rgba(4,22,15,0.2)]"
              />
            </motion.div>
          </div>
        </div>

        {/* 5. Accent Line & "Find Your Way" */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col items-center text-center mt-6"
        >
          {/* Gold Accent Divider */}
          <div className="w-12 h-[1.5px] bg-[#D4AF37] mb-3.5 opacity-80" />

          {/* Heading */}
          <h2 className="font-cormorant font-semibold text-[38px] sm:text-[42px] leading-[1.08] text-[#0E281F]">
            Find Your Way
          </h2>

          {/* Subtitle */}
          <div className="font-montserrat text-[12px] sm:text-[13px] font-semibold tracking-[0.32em] text-[#C59B27] mt-2 mb-1.5">
            ZIVA FINE JEWELLERY
          </div>

          {/* Address */}
          <p className="font-montserrat text-[12px] sm:text-[12.5px] leading-[1.65] text-[#17382B] font-medium px-6">
            {EVENT_DATA.address || 'No. 42 Boulevard de Royale, Luxury Quarter'}
            <br />
            {EVENT_DATA.city || 'Kuala Lumpur 50450'}
          </p>
        </motion.div>

        {/* 6. Luxury Editorial Map Card with Attached Bottom Button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, delay: 0.25 }}
          className="relative mx-5 sm:mx-6 mt-5 rounded-xl border-[1.5px] border-[#D4AF37] overflow-hidden bg-[#FAF6EE] shadow-[0_12px_32px_rgba(16,43,35,0.16)] flex flex-col group"
        >
          {/* Luxury Architectural Map with Champagne-Gold Pin (Clean, No Extra Badges, No Swap) */}
          <div className="relative w-full h-[175px] xs:h-[190px] sm:h-[205px] overflow-hidden bg-[#FAF5EB]">
            <img decoding="async"
              src="/invitation-9/assets/map/ziva-champagne-gold-map.webp"
              alt="ZIVA Boutique Location Map"
              className="w-full h-full object-cover object-[center_46%] select-none pointer-events-none group-hover:scale-105 transition-transform duration-700 ease-out"
            />
          </div>


          {/* GET DIRECTIONS Button Attached Directly at Bottom of Map */}
          <motion.a
            href={EVENT_DATA.googleMapsUrl || 'https://maps.google.com/?q=Pavilion+Kuala+Lumpur'}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ backgroundColor: '#133E2F' }}
            whileTap={{ scale: 0.99 }}
            className="relative z-20 w-full flex items-center justify-center gap-2.5 py-3 bg-[#0A261C] border-t border-[#D4AF37] text-[#FDF3E4] font-montserrat text-[11.5px] xs:text-[12px] font-semibold tracking-[0.22em] shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] transition-colors cursor-pointer no-underline group"
          >
            {/* Button light sweep shine */}
            <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
              <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-12 animate-button-sweep" />
            </div>

            <span>GET DIRECTIONS</span>
            <ArrowRight className="w-4 h-4 text-[#ECC86C] group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};
