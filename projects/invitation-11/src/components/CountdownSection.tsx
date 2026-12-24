import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { WEDDING_DATA } from '../data/invitationData';
import { getGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';
import { GoldDivider } from './OrnamentalElements';
import { Calendar as CalendarIcon, Clock, Download } from 'lucide-react';

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export const CountdownSection: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const target = new Date(WEDDING_DATA.isoDate).getTime();

    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = target - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-14 px-4 bg-gradient-to-b from-[#FAF9F6] via-[#F4EDE2] to-[#FAF9F6] text-center overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9 }}
        className="max-w-[460px] mx-auto"
      >
        <span className="font-cinzel text-[11px] tracking-[0.3em] uppercase text-[#8A6834] font-semibold">
          Save Our Date
        </span>
        <h2 className="font-cormorant text-3xl sm:text-4xl font-semibold text-[#342415] mt-1">
          Counting Down to Our Special Day
        </h2>

        <GoldDivider className="w-36 my-4 mx-auto" />

        {/* Date Display Card */}
        <div className="bg-[#FAF9F6] rounded-2xl border border-[#C69F54]/40 p-5 shadow-[0_10px_30px_rgba(110,80,35,0.08)] mb-6">
          <div className="flex items-center justify-center gap-2 text-[#7A5826] mb-1">
            <CalendarIcon className="w-4 h-4 text-[#C69F54]" />
            <span className="font-cinzel text-sm sm:text-base font-bold tracking-wider uppercase text-[#342415]">
              {WEDDING_DATA.dateFormatted}
            </span>
          </div>
          <div className="flex items-center justify-center gap-1.5 text-xs font-montserrat text-[#8A6834]">
            <Clock className="w-3.5 h-3.5 text-[#C69F54]" />
            <span>{WEDDING_DATA.timeFormatted} IST &bull; Morning Mass</span>
          </div>

          {/* 4 Block Countdown Timer */}
          <div className="grid grid-cols-4 gap-2 sm:gap-3 mt-6">
            {[
              { label: 'Days', value: timeLeft.days },
              { label: 'Hours', value: timeLeft.hours },
              { label: 'Minutes', value: timeLeft.minutes },
              { label: 'Seconds', value: timeLeft.seconds },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-b from-[#FFFDF9] to-[#F7EFE1] rounded-xl border border-[#C69F54]/45 p-2.5 sm:p-3 shadow-inner flex flex-col items-center justify-center"
              >
                <span className="font-cinzel text-2xl sm:text-3xl font-bold gold-gradient-text leading-none">
                  {String(item.value).padStart(2, '0')}
                </span>
                <span className="font-montserrat text-[9px] uppercase tracking-wider text-[#8A6834] font-semibold mt-1">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Add to Calendar Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={getGoogleCalendarUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#5C4028] text-[#FBF6EE] font-cinzel text-xs tracking-wider uppercase font-semibold shadow-md hover:bg-[#48311D] transition-colors"
          >
            <CalendarIcon className="w-4 h-4 text-[#E2D2B2]" />
            <span>Google Calendar</span>
          </a>

          <button
            onClick={downloadIcsFile}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#5C4028] border border-[#C69F54]/60 font-cinzel text-xs tracking-wider uppercase font-semibold shadow-sm hover:bg-[#FAF6EE] transition-colors"
          >
            <Download className="w-4 h-4 text-[#B8924B]" />
            <span>Apple / Outlook (.ics)</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
};

