import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Sparkles, ChevronDown } from 'lucide-react';
import { EVENT_DATA } from '../data/invitationData';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export const HeroSection: React.FC<{ isStarted: boolean }> = ({ isStarted }) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const target = new Date(EVENT_DATA.eventDateISO).getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = target - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-[#0A1611] text-[#FAF6EF]">
      {/* Top Background Store Facade Image with Luxury Vignette */}
      <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] overflow-hidden">
        <motion.img
          src="/invitation-9/assets/store-bg.webp"
          alt="ZIVA Fine Jewellery Flagship Boutique"
          className="w-full h-full object-cover object-center filter brightness-[0.95] contrast-[1.05]"
          initial={{ scale: 1.08 }}
          animate={{ scale: isStarted ? 1 : 1.08 }}
          transition={{ duration: 2, ease: 'easeOut' }}
        />

        {/* Ambient Gradients for seamless readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1611] via-[#0A1611]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1611]/80 via-transparent to-transparent" />

        {/* Top Floating Badge */}
        <div className="absolute top-6 inset-x-0 flex justify-center px-4">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0D241C]/85 backdrop-blur-md border border-[#D4AF37]/50 shadow-[0_4px_20px_rgba(0,0,0,0.6)]"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#F3E5AB]" />
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#F3E5AB] font-semibold">
              Grand Inauguration Ceremony
            </span>
            <Sparkles className="w-3.5 h-3.5 text-[#F3E5AB]" />
          </motion.div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="relative px-6 pt-2 pb-10 text-center flex flex-col items-center">
        {/* Decorative Golden Line Divider */}
        <div className="flex items-center justify-center gap-3 w-full max-w-[280px] my-2">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent" />
          <span className="text-[#D4AF37] text-sm">✦</span>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent" />
        </div>

        {/* Brand Name */}
        <motion.h1
          className="font-cinzel text-3xl sm:text-4xl md:text-5xl tracking-[0.16em] uppercase font-light text-gold-gradient mt-2"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {EVENT_DATA.storeName}
        </motion.h1>

        {/* Tagline / Subtitle */}
        <motion.p
          className="text-xs sm:text-sm font-cormorant italic tracking-[0.2em] text-[#F3E5AB] mt-1"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {EVENT_DATA.storeTagline}
        </motion.p>

        <p className="text-[12px] sm:text-xs text-[#A8BEB2] max-w-[340px] mt-3 font-light leading-relaxed">
          Curated Haute Living, Bespoke Fragrances &amp; Artisanal Craft. We warmly welcome you to celebrate our new beginning.
        </p>

        {/* Key Details Pill */}
        <div className="w-full max-w-sm mt-6 p-4 rounded-xl bg-gradient-to-b from-[#132C22] to-[#0D1F18] border border-[#D4AF37]/30 shadow-lg flex flex-col gap-2.5 text-left text-xs">
          <div className="flex items-center gap-3 text-[#FAF6EF]">
            <Calendar className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span className="font-medium tracking-wide">{EVENT_DATA.dateString}</span>
          </div>
          <div className="flex items-center gap-3 text-[#FAF6EF]">
            <Clock className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span>{EVENT_DATA.timeString}</span>
          </div>
          <div className="flex items-start gap-3 text-[#FAF6EF]">
            <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
            <span className="leading-snug text-[#CBDAD2]">
              {EVENT_DATA.locationName}, {EVENT_DATA.address}
            </span>
          </div>
        </div>

        {/* Live Countdown Clock */}
        <div className="w-full max-w-sm mt-6">
          <p className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold mb-3">
            Inauguration Countdown
          </p>

          <div className="grid grid-cols-4 gap-2">
            {[
              { label: 'DAYS', value: timeLeft.days },
              { label: 'HOURS', value: timeLeft.hours },
              { label: 'MINUTES', value: timeLeft.minutes },
              { label: 'SECONDS', value: timeLeft.seconds },
            ].map((unit, idx) => (
              <div
                key={idx}
                className="bg-[#12281F] border border-[#D4AF37]/25 rounded-lg py-2.5 px-1 shadow-inner flex flex-col items-center"
              >
                <span className="font-cinzel text-xl sm:text-2xl font-bold text-[#F3E5AB]">
                  {String(unit.value).padStart(2, '0')}
                </span>
                <span className="text-[8.5px] uppercase tracking-wider text-[#8EA699] font-medium mt-0.5">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Fast Action CTA */}
        <div className="flex items-center gap-3 mt-7 w-full max-w-sm">
          <a
            href="#rsvp"
            className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#C5A059] text-[#0A1E18] font-cinzel text-xs uppercase tracking-widest font-bold text-center shadow-[0_4px_20px_rgba(212,175,55,0.4)] hover:shadow-[0_6px_25px_rgba(212,175,55,0.6)] transition-all transform hover:-translate-y-0.5 active:translate-y-0"
          >
            RSVP for VIP Pass
          </a>
          <a
            href="#schedule"
            className="py-3 px-4 rounded-xl bg-[#132C22] hover:bg-[#18392C] border border-[#D4AF37]/40 text-[#FAF6EF] font-cinzel text-xs uppercase tracking-wider text-center transition-all"
          >
            Program
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-8 flex flex-col items-center text-[#8EA699] opacity-70">
          <span className="text-[9px] uppercase tracking-widest">Scroll to Explore</span>
          <ChevronDown className="w-4 h-4 animate-bounce mt-1 text-[#D4AF37]" />
        </div>
      </div>
    </section>
  );
};
