import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar as CalendarIcon, Clock, Check, Download, ExternalLink, Sparkles } from 'lucide-react';
import { WEDDING_DATA } from '../data/invitationData';
import { getGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export const SaveTheDateSection: React.FC = () => {
  const [showOptions, setShowOptions] = useState(false);
  const [added, setAdded] = useState(false);

  // Live Countdown to Saturday, 24 July 2027 12:30 PM IST
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const target = new Date(WEDDING_DATA.eventDate.isoDate).getTime();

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

  const handleGoogleCalendar = () => {
    window.open(getGoogleCalendarUrl(), '_blank', 'noopener,noreferrer');
    setAdded(true);
    setTimeout(() => {
      setShowOptions(false);
      setAdded(false);
    }, 2000);
  };

  const handleIcsDownload = () => {
    downloadIcsFile();
    setAdded(true);
    setTimeout(() => {
      setShowOptions(false);
      setAdded(false);
    }, 2000);
  };

  // July 2027 calendar generation
  // July 1, 2027 is Thursday (day index 4 where Sunday=0, Thursday=4)
  // Days in July: 31
  const daysInJuly = 31;
  const startDayOfWeek = 4; // Thursday

  return (
    <section
      id="save-the-date"
      className="relative w-full py-16 sm:py-20 px-5 sm:px-8 bg-gradient-to-b from-[#17120E] via-[#1F1712] to-[#17120E] text-[#F3E8DB] overflow-hidden select-none"
    >
      <div className="relative z-10 max-w-[500px] mx-auto flex flex-col items-center text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center mb-8"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="w-6 h-[1px] bg-[#D4AF37]" />
            <span className="font-cinzel text-[9.5px] uppercase tracking-[0.28em] text-[#C69F54]">
              SAVE OUR DATE
            </span>
            <span className="w-6 h-[1px] bg-[#D4AF37]" />
          </div>
          <h2 className="font-cormorant text-3xl sm:text-4xl text-[#FFFFFF] font-normal tracking-wide">
            {WEDDING_DATA.eventDate.formattedDate}
          </h2>
          <p className="font-silian text-xs text-[#E8C872] uppercase tracking-[0.2em] mt-1">
            {WEDDING_DATA.eventDate.timingWords}
          </p>
        </motion.div>

        {/* ── 1. REAL-TIME LIVE COUNTDOWN ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="w-full grid grid-cols-4 gap-2 sm:gap-3 p-4 sm:p-5 rounded-2xl bg-[#261E17]/80 border border-[#D4AF37]/35 shadow-[0_8px_30px_rgba(0,0,0,0.5)] mb-8"
        >
          {[
            { label: 'DAYS', value: timeLeft.days },
            { label: 'HOURS', value: timeLeft.hours },
            { label: 'MINUTES', value: timeLeft.minutes },
            { label: 'SECONDS', value: timeLeft.seconds },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl bg-gradient-to-b from-[#1C1510] to-[#140E0A] border border-[#D4AF37]/25"
            >
              <span className="font-cinzel text-xl sm:text-2xl md:text-3xl font-bold text-[#FFF5CC]">
                {String(item.value).padStart(2, '0')}
              </span>
              <span className="font-silian text-[8px] sm:text-[9px] uppercase tracking-[0.2em] text-[#CBB288] mt-1">
                {item.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* ── 2. ROYAL JULY 2027 CALENDAR CARD ── */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="w-full p-6 sm:p-7 rounded-2xl bg-[#241B14]/85 border-2 border-[#D4AF37]/40 shadow-[0_12px_40px_rgba(0,0,0,0.6)] relative mb-8"
        >
          {/* Calendar Header */}
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#D4AF37]/30">
            <span className="font-cinzel font-bold text-lg sm:text-xl text-[#F7E2A8] tracking-widest">
              JULY 2027
            </span>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#FFE8A3] text-[9.5px] font-silian uppercase tracking-wider">
              <Sparkles className="w-3 h-3 text-[#E8C872]" />
              <span>Saturday The 24th</span>
            </div>
          </div>

          {/* Weekday headers */}
          <div className="grid grid-cols-7 gap-1 text-center font-cinzel text-[9.5px] tracking-wider text-[#CBB288] pb-2">
            <span>SU</span>
            <span>MO</span>
            <span>TU</span>
            <span>WE</span>
            <span>TH</span>
            <span>FR</span>
            <span className="text-[#F5DE9B] font-bold">SA</span>
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1.5 text-center font-silian text-xs">
            {/* Empty slots before Thursday */}
            {[...Array(startDayOfWeek)].map((_, i) => (
              <span key={`empty-${i}`} className="py-2 text-transparent">
                -
              </span>
            ))}

            {/* Days 1 to 31 */}
            {[...Array(daysInJuly)].map((_, i) => {
              const day = i + 1;
              const isWeddingDay = day === 24;

              return (
                <div
                  key={`day-${day}`}
                  className={`py-2 rounded-lg flex flex-col items-center justify-center transition-all ${
                    isWeddingDay
                      ? 'bg-gradient-to-br from-[#E2B755] via-[#B88E3E] to-[#6A4E16] text-[#140D07] font-bold shadow-[0_0_20px_rgba(212,175,55,0.7)] scale-110 z-10 border border-[#FFF5CC]'
                      : 'text-[#D8C5A0]/80 hover:bg-[#D4AF37]/10'
                  }`}
                >
                  <span className={isWeddingDay ? 'text-sm font-cinzel' : ''}>{day}</span>
                  {isWeddingDay && (
                    <span className="text-[7px] uppercase font-bold tracking-tighter text-[#140D07]">
                      WEDDING
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Day details banner */}
          <div className="mt-5 pt-4 border-t border-[#D4AF37]/25 flex flex-col items-center gap-1">
            <div className="flex items-center gap-2 text-xs text-[#FFF5CC]">
              <Clock className="w-3.5 h-3.5 text-[#E8C872]" />
              <span>
                <strong>Nikkah:</strong> 12:30 PM &bull; <strong>Lunchtime Feast:</strong> 1:00 PM Onwards
              </span>
            </div>
          </div>
        </motion.div>

        {/* ── 3. CALENDAR ACTION BUTTONS ── */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="w-full flex flex-col items-center"
        >
          <button
            onClick={() => setShowOptions(!showOptions)}
            className="group relative inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full overflow-hidden bg-gradient-to-r from-[#C69F54] via-[#F2D795] to-[#B88E3E] text-[#1B1209] font-cinzel text-xs font-bold tracking-[0.22em] uppercase transition-all duration-300 shadow-[0_4px_25px_rgba(212,175,55,0.35)] hover:shadow-[0_6px_35px_rgba(212,175,55,0.6)] hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <CalendarIcon className="w-4 h-4 text-[#1B1209]" />
            <span>ADD TO YOUR CALENDAR</span>
          </button>

          <AnimatePresence>
            {showOptions && (
              <motion.div
                initial={{ opacity: 0, y: -10, height: 0 }}
                animate={{ opacity: 1, y: 0, height: 'auto' }}
                exit={{ opacity: 0, y: -10, height: 0 }}
                className="mt-3 flex flex-wrap items-center justify-center gap-3 overflow-hidden"
              >
                <button
                  onClick={handleGoogleCalendar}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#241B14] border border-[#D4AF37]/50 text-xs text-[#F5EDE4] hover:bg-[#D4AF37]/20 transition-all cursor-pointer font-silian"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#E8C872]" />
                  <span>Google Calendar</span>
                </button>
                <button
                  onClick={handleIcsDownload}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#241B14] border border-[#D4AF37]/50 text-xs text-[#F5EDE4] hover:bg-[#D4AF37]/20 transition-all cursor-pointer font-silian"
                >
                  <Download className="w-3.5 h-3.5 text-[#E8C872]" />
                  <span>Apple / iCal File</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {added && (
            <motion.p
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-2 text-xs text-emerald-400 flex items-center gap-1 font-silian"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Event added successfully!</span>
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default SaveTheDateSection;

