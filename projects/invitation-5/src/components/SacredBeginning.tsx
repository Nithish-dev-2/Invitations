import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar as CalendarIcon, Check } from 'lucide-react';

export const SacredBeginning: React.FC = () => {
  const [calendarAdded, setCalendarAdded] = useState(false);

  // Generate Google Calendar Link & Download .ics for Apple/Outlook
  const handleAddToCalendar = () => {
    const title = encodeURIComponent('Engagement Ceremony — Amit Gupta & Ishwary Balarama');
    const description = encodeURIComponent(
      'With joyful hearts, celebrate the sacred Engagement of Amit Gupta & Ishwary Balarama.\n\nDate: Wednesday, 18th November 2026\nTime: 6:30 PM onwards\nVenue: Top Glove Grand Ballroom (Level 9), Top Glove Tower, Persiaran Setia Dagang, Setia Alam, 40170 Shah Alam, Selangor.\nWaze: https://waze.com/ul/hw281svb3j'
    );
    const location = encodeURIComponent(
      'Top Glove Grand Ballroom (Level 9), Top Glove Tower, Shah Alam, Selangor, Malaysia'
    );
    // 18 Nov 2026 at 6:30 PM Malaysia Time (UTC+8) -> 18:30 MYT = 10:30 UTC
    // Start: 20261118T103000Z, End: 20261118T163000Z
    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=20261118T103000Z/20261118T163000Z&details=${description}&location=${location}`;

    // Open Google Calendar in new tab
    window.open(googleCalendarUrl, '_blank', 'noopener,noreferrer');

    // Also trigger .ics file download for Apple Calendar / Outlook devices
    const icsData = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Amit & Ishwary//Engagement Invitation//EN',
      'BEGIN:VEVENT',
      'UID:amit-ishwary-engagement-2026@rhodnet.com',
      'DTSTAMP:20261013T000000Z',
      'DTSTART:20261118T103000Z',
      'DTEND:20261118T163000Z',
      'SUMMARY:Engagement Ceremony — Amit & Ishwary',
      'DESCRIPTION:Sacred Engagement Ceremony of Amit Gupta & Ishwary Balarama at Top Glove Grand Ballroom Level 9.',
      'LOCATION:Top Glove Grand Ballroom (Level 9), Top Glove Tower, Shah Alam, Selangor',
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', 'Amit_and_Ishwary_Engagement.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setCalendarAdded(true);
    setTimeout(() => setCalendarAdded(false), 4500);
  };

  return (
    <section
      id="sacred-beginning"
      className="relative w-full bg-[#050D18] flex items-center justify-center overflow-hidden select-none"
    >
      {/* ============================================================ */}
      {/* 1. Master Calendar Frame (Exact 9:16 Aspect-Ratio Locked)    */}
      {/* Guarantees 100% pixel-accurate mapping to backdrop image     */}
      {/* ============================================================ */}
      <div className="relative w-full max-w-[500px] aspect-[9/16] mx-auto overflow-hidden">
        {/* Layer 0: Seamless High-Resolution Backdrop Image */}
        <motion.img
          src="/invitation-5/assets/midnight_navy_calendar_backdrop.png"
          alt="Midnight Navy and Gold Invitation Calendar Backdrop"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none drop-shadow-[0_8px_30px_rgba(0,0,0,0.9)]"
        />

        {/* Divine Golden Breathing Halo radiating around hanging calendar grommet */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: [0.25, 0.6, 0.25], scale: [0.96, 1.08, 0.96] }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
          className="absolute top-[36%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140px] h-[140px] rounded-full bg-[radial-gradient(circle,rgba(247,231,196,0.34)_0%,rgba(197,160,89,0.12)_50%,transparent_72%)] pointer-events-none blur-md z-10"
        />

        {/* ========================================================== */}
        {/* 2. Absolute Anchor Overlay (100% Mathematically Locked)    */}
        {/* All coordinates mapped to 941x1672 backdrop features       */}
        {/* ========================================================== */}
        <div className="absolute inset-0 w-full h-full pointer-events-none select-none">

          {/* A & B. Top Header: OUR NEXT CHAPTER & A date to remember. (Moved down slightly & increased size) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-[7.2%] left-0 right-0 flex flex-col items-center justify-center text-center px-4 select-none"
          >
            {/* Overline: OUR NEXT CHAPTER */}
            <p className="font-cinzel text-[9.5px] min-[360px]:text-[11px] min-[390px]:text-[12px] sm:text-[13px] uppercase tracking-[0.34em] min-[360px]:tracking-[0.40em] sm:tracking-[0.46em] text-[#CBB998] font-medium m-0 leading-none whitespace-nowrap drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] mb-2 min-[360px]:mb-2.5">
              OUR NEXT CHAPTER
            </p>

            {/* Headline: A date to remember. */}
            <h2 className="m-0 leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] whitespace-nowrap">
              <span className="font-playfair text-[23px] min-[360px]:text-[27px] min-[390px]:text-[31px] sm:text-[35px] text-[#FFF7EC] font-normal">
                A date to{' '}
              </span>
              <span className="font-cormorant italic text-[26px] min-[360px]:text-[30px] min-[390px]:text-[35px] sm:text-[39px] text-[#E5C378] font-normal">
                remember.
              </span>
            </h2>
          </motion.div>

          {/* C. Hanging Tag: NOVEMBER (top 38.2%, elegantly spaced below golden grommet) */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-[38.2%] left-0 right-0 flex justify-center px-4"
          >
            <span className="font-cinzel text-[9.5px] min-[360px]:text-[10.5px] min-[390px]:text-[11.5px] sm:text-[12.5px] uppercase tracking-[0.36em] min-[360px]:tracking-[0.42em] sm:tracking-[0.48em] text-[#E5C378] font-semibold leading-none whitespace-nowrap drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              NOVEMBER
            </span>
          </motion.div>

          {/* D. Hanging Tag: Giant Luxury Embossed Gold 18 (top 51.2%, dead-center in upper tag chamber) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-[51.2%] -translate-y-1/2 left-0 right-0 flex justify-center px-4"
          >
            <span className="font-numbers text-[94px] min-[360px]:text-[110px] min-[390px]:text-[124px] sm:text-[138px] font-normal leading-none tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-[#FFFDF9] via-[#E5C378] to-[#B38738] drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
              18
            </span>
          </motion.div>

          {/* E & F. Hanging Tag Lower Chamber: WEDNESDAY · 2026 & 6:30 PM onwards (Centered in lower chamber) */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-[66.0%] h-[13.0%] left-0 right-0 flex flex-col items-center justify-center gap-1.5 min-[360px]:gap-2 sm:gap-2.5 px-4"
          >
            {/* Day & Year: WEDNESDAY ✦ 2026 */}
            <div className="flex items-center justify-center gap-2">
              <span className="font-cinzel text-[8.5px] min-[360px]:text-[9.5px] min-[390px]:text-[10.5px] sm:text-[11.5px] uppercase tracking-[0.24em] min-[360px]:tracking-[0.28em] text-[#E5C378] font-medium leading-none whitespace-nowrap drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                WEDNESDAY
              </span>
              <span className="text-[#C5A059] text-[6.5px] leading-none select-none">✦</span>
              <span className="font-cinzel text-[8.5px] min-[360px]:text-[9.5px] min-[390px]:text-[10.5px] sm:text-[11.5px] tracking-[0.24em] min-[360px]:tracking-[0.28em] text-[#E5C378] font-medium leading-none whitespace-nowrap drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                2026
              </span>
            </div>

            {/* Time: 6:30 PM onwards (Uses font-numbers for 6:30 matching other sections) */}
            <p className="font-cormorant text-[14px] min-[360px]:text-[15.5px] min-[390px]:text-[17px] sm:text-[18.5px] text-[#FFFDF8] font-normal tracking-wide leading-none m-0 whitespace-nowrap drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              <span className="font-numbers font-medium tracking-tight">6:30</span> PM onwards
            </p>
          </motion.div>

          {/* G. Button: Add to calendar (top 85.23% to 91.99%, EXACTLY centered inside gold box) */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-[85.23%] left-1/2 -translate-x-1/2 w-[72%] max-w-[340px] h-[6.76%] flex items-center justify-center pointer-events-auto"
          >
            <button
              onClick={handleAddToCalendar}
              aria-label="Add Amit & Ishwary Engagement Ceremony to Calendar"
              className="w-full h-full flex items-center justify-center gap-2.5 rounded-[16px] sm:rounded-[18px] bg-transparent hover:bg-[#C5A059]/15 active:scale-95 transition-all duration-300 cursor-pointer text-[#FFF7EC] group"
            >
              {calendarAdded ? (
                <span className="flex items-center gap-2 font-cormorant text-[15px] min-[360px]:text-[16px] sm:text-[18px] text-[#E5C378] tracking-wide font-medium whitespace-nowrap leading-none">
                  <Check className="w-4 h-4 text-[#E5C378]" />
                  Added to calendar!
                </span>
              ) : (
                <span className="flex items-center gap-2 font-cormorant text-[15px] min-[360px]:text-[16px] sm:text-[18px] text-[#FFF7EC] tracking-wide group-hover:text-[#F3E7D3] transition-colors whitespace-nowrap leading-none">
                  <CalendarIcon className="w-4 h-4 text-[#E5C378] group-hover:scale-110 transition-transform" />
                  Add to calendar
                </span>
              )}
            </button>
          </motion.div>
        </div>
      </div>

      {/* Semantic Content for Accessibility & SEO */}
      <div className="sr-only">
        <h2>OUR NEXT CHAPTER</h2>
        <h3>A date to remember.</h3>
        <p>Two families. One beautiful beginning.</p>
        <div>
          <span>MONTH: NOVEMBER</span>
          <span>DATE: 18</span>
          <span>DAY &amp; YEAR: WEDNESDAY · 2026</span>
          <span>TIME: 6:30 PM onwards</span>
        </div>
      </div>
    </section>
  );
};
