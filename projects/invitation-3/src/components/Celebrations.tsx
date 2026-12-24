import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
};

export const Celebrations: React.FC = () => {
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
    <section id="celebrations" className="relative w-full bg-[#FAF7F2] text-[#0C1B2E] pt-12 pb-16 sm:pt-16 sm:pb-20 px-5 sm:px-8 flex justify-center overflow-hidden">
      {/* Main Container matching mobile editorial layout */}
      <motion.div {...reveal} className="w-full max-w-[420px] mx-auto flex flex-col relative z-10">
        {/* ============================================================ */}
        {/* 1. Header Typography                                         */}
        {/* ============================================================ */}
        <div className="text-left mb-5">
          <h2 className="font-playfair text-[36px] min-[380px]:text-[42px] sm:text-[48px] font-semibold text-[#0C1B2E] leading-[0.95] tracking-tight m-0">
            Engagement
          </h2>
          <span className="block font-cormorant italic text-[42px] min-[380px]:text-[48px] sm:text-[54px] font-normal text-[#B88A3D] leading-[0.95] mt-1">
            Celebration
          </span>
          <p className="font-cormorant text-[14.5px] min-[380px]:text-[16px] sm:text-[17.5px] text-[#0C1B2E]/90 font-medium leading-relaxed mt-3.5 mb-0">
            An evening of love, laughter, and family blessings.
          </p>
        </div>

        {/* ============================================================ */}
        {/* 2. Framed Center Image with Navy Ceremony Banner             */}
        {/* ============================================================ */}
        <div className="w-full border-[1.5px] border-[#C5A059] bg-[#FAF7F2] overflow-hidden shadow-md mb-6">
          <img
            src="/invitation-3/assets/henna_hands.png"
            alt="Henna hands in golden wedding light adorned with engagement rings and auspicious jewelry"
            loading="lazy"
            className="w-full h-auto object-cover block"
          />
          {/* Navy Banner - strictly single line */}
          <div className="w-full bg-[#0C1B2E] py-2 sm:py-2.5 px-3 text-center border-t border-[#C5A059]/60 flex items-center justify-center">
            <span className="font-manrope text-[8.5px] min-[370px]:text-[9.5px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] min-[370px]:tracking-[0.2em] text-[#F3DEAC] whitespace-nowrap">
              RING EXCHANGE • NICHAYATHARTHAM
            </span>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 3. Event Details: Date & Time Columns                        */}
        {/* ============================================================ */}
        <div className="grid grid-cols-[1fr_auto_1fr] items-start w-full text-left">
          {/* Left Column: DATE */}
          <div className="pr-1">
            <span className="font-manrope text-[9.5px] min-[380px]:text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#A8812B] block">
              DATE
            </span>
            <div className="font-playfair text-[17px] min-[370px]:text-[18.5px] sm:text-[21px] font-semibold text-[#0C1B2E] leading-tight mt-1 whitespace-nowrap">
              <span className="font-cinzel font-bold tracking-normal">25</span> October <span className="font-cinzel font-bold tracking-normal">2026</span>
            </div>
            <div className="font-manrope text-[12.5px] min-[380px]:text-[13.5px] sm:text-[14px] font-normal text-[#0C1B2E]/85 mt-0.5">
              Sunday
            </div>
          </div>

          {/* Thin Vertical Gold Divider */}
          <div className="w-[1px] bg-[#C5A059]/50 self-stretch my-1 mx-3 min-[380px]:mx-4 sm:mx-6" />

          {/* Right Column: TIME */}
          <div className="pl-1">
            <span className="font-manrope text-[9.5px] min-[380px]:text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#A8812B] block">
              TIME
            </span>
            <div className="font-playfair text-[17px] min-[370px]:text-[18.5px] sm:text-[21px] font-semibold text-[#0C1B2E] leading-tight mt-1 whitespace-nowrap">
              <span className="font-cinzel font-bold tracking-normal">7:00</span> PM IST
            </div>
            <div className="font-manrope text-[12.5px] min-[380px]:text-[13.5px] sm:text-[14px] font-normal text-[#0C1B2E]/85 mt-0.5">
              onwards
            </div>
          </div>
        </div>

        {/* Horizontal Gold Divider */}
        <div className="w-full h-[1px] bg-[#C5A059]/50 my-4 sm:my-5" />

        {/* ============================================================ */}
        {/* 4. Venue Details                                             */}
        {/* ============================================================ */}
        <div className="text-left">
          <span className="font-manrope text-[9.5px] min-[380px]:text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#A8812B] block">
            VENUE
          </span>
          <div className="font-playfair text-[20px] min-[370px]:text-[22px] sm:text-[25px] font-semibold text-[#0C1B2E] leading-tight mt-1">
            SM Palace, Kovilpatti
          </div>
          <div className="font-cormorant italic text-[14px] min-[380px]:text-[15.5px] sm:text-[17px] text-[#A8812B] font-medium mt-0.5">
            Dinner reception to follow.
          </div>
        </div>

        {/* ============================================================ */}
        {/* 5. Mark Your Calendar Action Button                          */}
        {/* ============================================================ */}
        <button
          type="button"
          onClick={addToCalendar}
          aria-label="Mark your calendar for the Engagement Ceremony"
          title="Add engagement ceremony to your Google Calendar"
          className="w-full mt-6 py-3.5 px-5 sm:px-6 bg-[#0C1B2E] border border-[#C5A059]/70 flex items-center justify-between group hover:bg-[#132840] hover:border-[#E5C378] active:scale-[0.99] transition-all duration-300 cursor-pointer shadow-md"
        >
          <span className="font-manrope text-[10px] min-[380px]:text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#F3DEAC] group-hover:text-white transition-colors">
            MARK YOUR CALENDAR
          </span>
          <ArrowRight className="w-4 h-4 text-[#F3DEAC] group-hover:text-white group-hover:translate-x-1.5 transition-all" />
        </button>
      </motion.div>

      {/* ============================================================ */}
      {/* 6. Traditional Gold Kolam Ornament in Bottom-Right Corner    */}
      {/* ============================================================ */}
      <img
        src="/invitation-3/assets/celebration_corner_kolam.png"
        alt=""
        aria-hidden="true"
        className="absolute -bottom-2 -right-2 w-28 sm:w-36 h-auto pointer-events-none select-none opacity-85 z-0"
      />
    </section>
  );
};
