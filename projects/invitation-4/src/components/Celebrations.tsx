import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
};

interface EventInfo {
  id: 'wedding' | 'reception';
  tabLabel: string;
  badge: string;
  title: string;
  subtitle: string;
  dayName: string;
  dayNumber: string;
  month: string;
  year: string;
  time: string;
  timeNote: string;
  venueName: string;
  venueCity: string;
  venueNote: string;
  mapLink: string;
  calTitle: string;
  calDetails: string;
  calLocation: string;
  calDates: string;
}

const EVENTS: Record<'wedding' | 'reception', EventInfo> = {
  wedding: {
    id: 'wedding',
    tabLabel: 'Wedding',
    badge: 'WEDDING CEREMONY • NIKAH',
    title: 'Wedding',
    subtitle: 'Ceremony',
    dayName: 'Sunday',
    dayNumber: '15',
    month: 'November',
    year: '2026',
    time: 'Auspicious',
    timeNote: 'Morning onwards',
    venueName: 'Geo Palace Marriage Hall',
    venueCity: 'Pudukottai',
    venueNote: 'Grand wedding feast to follow.',
    mapLink: 'https://share.google/LJHVmJxlgjnv0ihzZ',
    calTitle: 'Wedding Ceremony — M. Asan Abbas & H. Ayisha Safa',
    calDetails: 'Auspicious Wedding Ceremony of M. Asan Abbas & H. Ayisha Safa at Geo Palace Marriage Hall, Pudukottai.',
    calLocation: 'Geo Palace Marriage Hall, Pudukottai, Tamil Nadu',
    calDates: '20261115T040000Z/20261115T090000Z',
  },
  reception: {
    id: 'reception',
    tabLabel: 'Reception',
    badge: 'WEDDING RECEPTION • DINNER',
    title: 'Wedding',
    subtitle: 'Reception',
    dayName: 'Monday',
    dayNumber: '16',
    month: 'November',
    year: '2026',
    time: '7:00 PM',
    timeNote: 'onwards',
    venueName: 'Sri Prakash Mahal',
    venueCity: 'Trichy',
    venueNote: 'Dinner reception with loved ones.',
    mapLink: 'https://share.google/9aOBI4lI1K7z6YVLq',
    calTitle: 'Wedding Reception — M. Asan Abbas & H. Ayisha Safa',
    calDetails: 'Wedding Reception of M. Asan Abbas & H. Ayisha Safa at Sri Prakash Mahal, Trichy.',
    calLocation: 'Sri Prakash Mahal, Trichy, Tamil Nadu',
    calDates: '20261116T133000Z/20261116T170000Z',
  },
};

export const Celebrations: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'wedding' | 'reception'>('wedding');
  const current = EVENTS[activeTab];

  const addToCalendar = () => {
    const title = encodeURIComponent(current.calTitle);
    const details = encodeURIComponent(current.calDetails);
    const location = encodeURIComponent(current.calLocation);
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${current.calDates}&details=${details}&location=${location}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="celebrations" className="relative w-full bg-[#FAF7F2] text-[#0C1B2E] pt-12 pb-16 sm:pt-16 sm:pb-20 px-5 sm:px-8 flex justify-center overflow-hidden">
      {/* Main Container matching mobile editorial layout */}
      <motion.div {...reveal} className="w-full max-w-[420px] mx-auto flex flex-col relative z-10">
        {/* ============================================================ */}
        {/* 1. Header Typography                                         */}
        {/* ============================================================ */}
        <div className="text-left mb-4">
          <h2 className="font-playfair text-[36px] min-[380px]:text-[42px] sm:text-[48px] font-semibold text-[#0C1B2E] leading-[0.95] tracking-tight m-0">
            Wedding &amp;
          </h2>
          <span className="block font-cormorant italic text-[42px] min-[380px]:text-[48px] sm:text-[54px] font-normal text-[#B88A3D] leading-[0.95] mt-1">
            Celebrations
          </span>
          <p className="font-cormorant text-[14.5px] min-[380px]:text-[16px] sm:text-[17.5px] text-[#0C1B2E]/90 font-medium leading-relaxed mt-3 mb-0">
            Two blessed days of joy, love, and sacred celebration.
          </p>
        </div>

        {/* ============================================================ */}
        {/* 2. Interactive Event Switcher Tabs                           */}
        {/* ============================================================ */}
        <div className="flex items-center border border-[#C5A059]/40 w-full select-none mb-5">
          <button
            type="button"
            onClick={() => setActiveTab('wedding')}
            className={`flex-1 py-2.5 text-center font-manrope text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] transition-all cursor-pointer ${
              activeTab === 'wedding'
                ? 'bg-[#0C1B2E] text-[#F3DEAC]'
                : 'text-[#8C7A5E] hover:text-[#0C1B2E] bg-transparent'
            }`}
          >
            Wedding
          </button>
          <div className="w-[1px] h-8 bg-[#C5A059]/40 shrink-0" />
          <button
            type="button"
            onClick={() => setActiveTab('reception')}
            className={`flex-1 py-2.5 text-center font-manrope text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] transition-all cursor-pointer ${
              activeTab === 'reception'
                ? 'bg-[#0C1B2E] text-[#F3DEAC]'
                : 'text-[#8C7A5E] hover:text-[#0C1B2E] bg-transparent'
            }`}
          >
            Reception
          </button>
        </div>

        {/* Animated Celebration Card Container */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="w-full flex flex-col"
          >
            {/* ============================================================ */}
            {/* 3. Framed Center Image with Navy Ceremony Banner             */}
            {/* ============================================================ */}
            <div className="w-full border-[1.5px] border-[#C5A059] bg-[#FAF7F2] overflow-hidden shadow-md mb-6">
              <img
                src="/invitation-4/assets/clasped_hands_navy_champagne.png"
                alt="Clasped hands in navy and champagne"
                loading="lazy"
                className="w-full h-auto object-cover block"
              />
              {/* Navy Banner - strictly single line */}
              <div className="w-full bg-[#0C1B2E] py-2 sm:py-2.5 px-3 text-center border-t border-[#C5A059]/60 flex items-center justify-center">
                <span className="font-manrope text-[8.5px] min-[370px]:text-[9.5px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] min-[370px]:tracking-[0.2em] text-[#F3DEAC] whitespace-nowrap">
                  {current.badge}
                </span>
              </div>
            </div>

            {/* ============================================================ */}
            {/* 4. Event Details: Date & Time Columns                        */}
            {/* ============================================================ */}
            <div className="grid grid-cols-[1fr_auto_1fr] items-start w-full text-left">
              {/* Left Column: DATE */}
              <div className="pr-1">
                <span className="font-manrope text-[9.5px] min-[380px]:text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#A8812B] block">
                  DATE
                </span>
                <div className="font-playfair text-[17px] min-[370px]:text-[18.5px] sm:text-[21px] font-semibold text-[#0C1B2E] leading-tight mt-1 whitespace-nowrap">
                  <span className="font-cinzel font-bold tracking-normal">{current.dayNumber}</span> {current.month} <span className="font-cinzel font-bold tracking-normal">{current.year}</span>
                </div>
                <div className="font-manrope text-[12.5px] min-[380px]:text-[13.5px] sm:text-[14px] font-normal text-[#0C1B2E]/85 mt-0.5">
                  {current.dayName}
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
                  <span className="font-cinzel font-bold tracking-normal">{current.time}</span>
                </div>
                <div className="font-manrope text-[12.5px] min-[380px]:text-[13.5px] sm:text-[14px] font-normal text-[#0C1B2E]/85 mt-0.5">
                  {current.timeNote}
                </div>
              </div>
            </div>

            {/* Horizontal Gold Divider */}
            <div className="w-full h-[1px] bg-[#C5A059]/50 my-4 sm:my-5" />

            {/* ============================================================ */}
            {/* 5. Venue Details                                             */}
            {/* ============================================================ */}
            <div className="text-left flex items-start justify-between gap-3">
              <div>
                <span className="font-manrope text-[9.5px] min-[380px]:text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#A8812B] block">
                  VENUE
                </span>
                <div className="font-playfair text-[18px] min-[370px]:text-[20px] sm:text-[23px] font-semibold text-[#0C1B2E] leading-tight mt-1">
                  {current.venueName}
                </div>
                <div className="font-manrope text-[11px] font-bold tracking-wider text-[#A8812B] uppercase mt-0.5">
                  {current.venueCity}
                </div>
                <div className="font-cormorant italic text-[14px] min-[380px]:text-[15.5px] sm:text-[17px] text-[#556778] font-medium mt-0.5">
                  {current.venueNote}
                </div>
              </div>

              {/* Quick Directions Link */}
              <a
                href={current.mapLink}
                target="_blank"
                rel="noreferrer"
                aria-label={`Get directions to ${current.venueName}`}
                className="mt-1 flex items-center gap-1 py-1.5 px-2.5 bg-[#0C1B2E] text-[#F3DEAC] border border-[#C5A059] font-manrope text-[9px] uppercase font-bold tracking-wider hover:bg-[#142B47] transition-all shrink-0"
              >
                <MapPin className="w-3 h-3 text-[#E2C47E]" />
                <span>Map</span>
                <span className="text-[#E2C47E] text-xs">↗</span>
              </a>
            </div>

            {/* ============================================================ */}
            {/* 6. Mark Your Calendar Action Button                          */}
            {/* ============================================================ */}
            <button
              type="button"
              onClick={addToCalendar}
              aria-label={`Mark your calendar for the ${current.title}`}
              title={`Add ${current.title} to your Google Calendar`}
              className="w-full mt-6 py-3.5 px-5 sm:px-6 bg-[#0C1B2E] border border-[#C5A059]/70 flex items-center justify-between group hover:bg-[#132840] hover:border-[#E5C378] active:scale-[0.99] transition-all duration-300 cursor-pointer shadow-md"
            >
              <span className="font-manrope text-[10px] min-[380px]:text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#F3DEAC] group-hover:text-white transition-colors">
                MARK YOUR CALENDAR
              </span>
              <ArrowRight className="w-4 h-4 text-[#F3DEAC] group-hover:text-white group-hover:translate-x-1.5 transition-all" />
            </button>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* ============================================================ */}
      {/* 7. Traditional Gold Kolam Ornament in Bottom-Right Corner    */}
      {/* ============================================================ */}
      <img
        src="/invitation-4/assets/celebration_corner_kolam.png"
        alt=""
        aria-hidden="true"
        className="absolute -bottom-2 -right-2 w-28 sm:w-36 h-auto pointer-events-none select-none opacity-85 z-0"
      />
    </section>
  );
};

export default Celebrations;
