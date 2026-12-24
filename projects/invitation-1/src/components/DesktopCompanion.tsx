import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Clock,
  MapPin,
  Heart,
  ChevronRight,
  ExternalLink,
  Sparkles,
  Music,
} from 'lucide-react';

interface DesktopCompanionProps {
  isEnvelopeOpen: boolean;
}

export const DesktopCompanion: React.FC<DesktopCompanionProps> = ({ isEnvelopeOpen }) => {
  const [activeSection, setActiveSection] = useState('hero-section');

  // Target: 17 March 2027, 10:00 AM (Kuala Lumpur Time, UTC+8)
  const targetDate = new Date('2027-03-17T10:00:00+08:00').getTime();
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        'hero-section',
        'countdown-section',
        'programme-section',
        'venue-section',
        'rsvp-section',
        'qa-section',
      ];

      const scrollPosition = window.scrollY + window.innerHeight * 0.4;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navItems = [
    { id: 'hero-section', number: '01', title: 'The Invitation', sub: 'Royal Blessing' },
    { id: 'countdown-section', number: '02', title: 'Live Countdown', sub: 'Auspicious Clock' },
    { id: 'programme-section', number: '03', title: 'Ceremony Events', sub: 'Wedding Timeline' },
    { id: 'venue-section', number: '04', title: 'The Sacred Venue', sub: 'Mandap & Directions' },
    { id: 'rsvp-section', number: '05', title: 'RSVP Online', sub: 'Confirm Attendance' },
    { id: 'qa-section', number: '06', title: 'Helpful Notes', sub: 'Guest Q&A' },
  ];

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Kalamandapam Brickfields Kuala Lumpur')}`;

  return (
    <>
      {/* ─────────────────────────────────────────────────────────────
          1. FIXED AMBIENT BACKGROUND CANVAS (ONLY ON DESKTOP lg+)
      ───────────────────────────────────────────────────────────── */}
      <div className="fixed inset-0 pointer-events-none hidden lg:block z-0 overflow-hidden select-none">
        {/* Deep Royal Velvet Gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,#281D17_0%,#181210_65%,#100B09_100%)]" />

        {/* Central Golden Aura radiating behind the central card */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[1000px] bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.11)_0%,rgba(168,128,48,0.04)_45%,transparent_70%)] blur-3xl" />

        {/* Subtle Decorative Gold Botanical Mandala in background */}
        <svg
          viewBox="0 0 400 400"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] text-[#D4AF37]/[0.025] stroke-current fill-none pointer-events-none"
        >
          <circle cx="200" cy="200" r="180" strokeWidth="0.8" strokeDasharray="3 3" />
          <circle cx="200" cy="200" r="150" strokeWidth="0.6" />
          <circle cx="200" cy="200" r="120" strokeWidth="0.8" strokeDasharray="6 6" />
          <circle cx="200" cy="200" r="80" strokeWidth="0.6" />
        </svg>

        {/* Top-Left Corner Floral Filigree */}
        <svg
          viewBox="0 0 160 160"
          className="absolute top-4 left-4 w-32 h-32 text-[#D4AF37]/25 fill-none stroke-current stroke-[1.2]"
        >
          <path d="M 0,0 L 90,0 C 90,45 45,90 0,90 Z" />
          <path d="M 0,0 L 140,0 C 140,70 70,140 0,140 Z" strokeDasharray="2 4" />
          <circle cx="45" cy="45" r="4" fill="currentColor" />
          <path d="M 12,12 Q 50,20 60,60 Q 20,50 12,12 Z" />
        </svg>

        {/* Top-Right Corner Floral Filigree */}
        <svg
          viewBox="0 0 160 160"
          className="absolute top-4 right-4 w-32 h-32 text-[#D4AF37]/25 fill-none stroke-current stroke-[1.2] -scale-x-100"
        >
          <path d="M 0,0 L 90,0 C 90,45 45,90 0,90 Z" />
          <path d="M 0,0 L 140,0 C 140,70 70,140 0,140 Z" strokeDasharray="2 4" />
          <circle cx="45" cy="45" r="4" fill="currentColor" />
          <path d="M 12,12 Q 50,20 60,60 Q 20,50 12,12 Z" />
        </svg>

        {/* Bottom-Left Corner Floral Filigree */}
        <svg
          viewBox="0 0 160 160"
          className="absolute bottom-4 left-4 w-32 h-32 text-[#D4AF37]/25 fill-none stroke-current stroke-[1.2] -scale-y-100"
        >
          <path d="M 0,0 L 90,0 C 90,45 45,90 0,90 Z" />
          <path d="M 0,0 L 140,0 C 140,70 70,140 0,140 Z" strokeDasharray="2 4" />
          <circle cx="45" cy="45" r="4" fill="currentColor" />
          <path d="M 12,12 Q 50,20 60,60 Q 20,50 12,12 Z" />
        </svg>

        {/* Bottom-Right Corner Floral Filigree */}
        <svg
          viewBox="0 0 160 160"
          className="absolute bottom-4 right-4 w-32 h-32 text-[#D4AF37]/25 fill-none stroke-current stroke-[1.2] -scale-x-100 -scale-y-100"
        >
          <path d="M 0,0 L 90,0 C 90,45 45,90 0,90 Z" />
          <path d="M 0,0 L 140,0 C 140,70 70,140 0,140 Z" strokeDasharray="2 4" />
          <circle cx="45" cy="45" r="4" fill="currentColor" />
          <path d="M 12,12 Q 50,20 60,60 Q 20,50 12,12 Z" />
        </svg>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          2. LEFT DESKTOP WING (ROYAL HERALDRY & WEDDING DETAILS)
      ───────────────────────────────────────────────────────────── */}
      <aside className="fixed left-6 xl:left-12 2xl:left-20 top-10 bottom-10 w-[270px] xl:w-[320px] 2xl:w-[350px] z-20 hidden lg:flex flex-col justify-between pointer-events-none select-none">
        {/* Top: Royal Monogram & Crest */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto flex flex-col items-start space-y-3"
        >
          {/* Monogram Seal */}
          <div className="flex items-center space-x-3.5">
            <div className="relative w-14 h-14 rounded-full border-[1.5px] border-[#D4AF37] bg-gradient-to-br from-[#2D211A] to-[#1A1310] flex items-center justify-center shadow-[0_4px_20px_rgba(212,175,55,0.22)]">
              <span className="font-cormorant font-bold text-xl text-[#F2DFB8] tracking-widest pl-0.5">
                V&amp;D
              </span>
              <div className="absolute inset-[3px] rounded-full border border-[#D4AF37]/30 border-dashed" />
            </div>
            <div>
              <span className="font-cinzel text-[10px] tracking-[0.32em] text-[#D4AF37] font-semibold block uppercase">
                Royal Union
              </span>
              <p className="font-cormorant italic text-sm text-[#E2D5C3]">
                17 March 2027
              </p>
            </div>
          </div>

          {/* Couple Calligraphy */}
          <div className="pt-2">
            <span className="font-cinzel text-[9.5px] tracking-[0.28em] text-[#BFA673] uppercase block">
              The Wedding Celebration of
            </span>
            <h1 className="font-great-vibes text-3xl xl:text-4xl text-[#F8EED9] mt-0.5 leading-tight drop-shadow-sm">
              Venu Murari
            </h1>
            <span className="font-great-vibes text-2xl text-[#D4AF37] -mt-1 block">
              &amp;
            </span>
            <h1 className="font-great-vibes text-3xl xl:text-4xl text-[#F8EED9] -mt-1 leading-tight drop-shadow-sm">
              Dhivya Raj
            </h1>
            <p className="font-cormorant text-[11px] xl:text-xs text-[#BFA673] tracking-[0.16em] uppercase font-semibold mt-1">
              Jogarajah &amp; Selva Raj Families
            </p>
          </div>
        </motion.div>

        {/* Middle: Ceremony Card */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto w-full rounded-2xl bg-[#231A14]/70 backdrop-blur-md border border-[#D4AF37]/30 p-4 xl:p-5 shadow-[0_10px_35px_rgba(0,0,0,0.4)] space-y-3"
        >
          <div className="flex items-center space-x-2 border-b border-[#D4AF37]/25 pb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="font-cinzel text-[10px] tracking-[0.24em] text-[#EAD8B5] font-semibold uppercase">
              Ceremony Highlights
            </span>
          </div>

          {/* Date */}
          <div className="flex items-start space-x-2.5">
            <Calendar className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
            <div>
              <p className="font-cormorant text-[13px] xl:text-[14px] font-semibold text-[#F2ECE0] leading-snug">
                Wednesday, 17 March 2027
              </p>
              <p className="text-[10px] font-cormorant text-[#BFA673]">
                Auspicious Wedding Muhurtham
              </p>
            </div>
          </div>

          {/* Time */}
          <div className="flex items-start space-x-2.5">
            <Clock className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
            <div>
              <p className="font-cormorant text-[14px] xl:text-[15.5px] font-semibold text-[#F2ECE0] leading-snug">
                From 10.00 AM onwards
              </p>
              <p className="text-[10px] font-cormorant text-[#BFA673]">
                Followed by South Indian Feast
              </p>
            </div>
          </div>

          {/* Venue */}
          <div className="flex items-start space-x-2.5">
            <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
            <div>
              <p className="font-cormorant text-[13px] xl:text-[14px] font-semibold text-[#F2ECE0] leading-snug">
                Kalamandapam, Brickfields
              </p>
              <p className="text-[10px] font-montserrat font-medium text-[#BFA673] leading-tight">
                3, Jalan Tebing, 50470 Kuala Lumpur
              </p>
            </div>
          </div>
        </motion.div>

        {/* Bottom: Sacred Sanskrit Sloka & Blessing */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto rounded-xl bg-[#1C1410]/60 border border-[#D4AF37]/20 p-3.5 text-center space-y-1"
        >
          <p className="font-cormorant italic text-[12px] xl:text-[13px] text-[#E0D0B8] leading-relaxed">
            “Two souls, one sacred path. May your presence and loving prayers bless our holy union.”
          </p>
          <div className="flex items-center justify-center space-x-2 pt-1 text-[10px] font-cinzel tracking-[0.2em] text-[#C5A869] uppercase">
            <span>•</span>
            <span>माङ्गल्यं तन्तुनानेन</span>
            <span>•</span>
          </div>
        </motion.div>
      </aside>

      {/* ─────────────────────────────────────────────────────────────
          3. RIGHT DESKTOP WING (CHAPTER NAVIGATOR & LIVE ACTIONS)
      ───────────────────────────────────────────────────────────── */}
      <aside className="fixed right-6 xl:right-12 2xl:right-20 top-10 bottom-10 w-[270px] xl:w-[320px] 2xl:w-[350px] z-20 hidden lg:flex flex-col justify-between pointer-events-none select-none">
        {/* Top: Live Countdown Pill */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto w-full rounded-2xl bg-[#231A14]/70 backdrop-blur-md border border-[#D4AF37]/30 p-3.5 xl:p-4 shadow-[0_10px_35px_rgba(0,0,0,0.4)]"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="font-cinzel text-[9.5px] xl:text-[10px] tracking-[0.24em] text-[#D4AF37] font-semibold uppercase flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse" />
              Live Countdown
            </span>
            <span className="font-cormorant text-xs text-[#BFA673] italic">
              March 2027
            </span>
          </div>

          <div className="grid grid-cols-4 gap-1.5 text-center">
            {[
              { val: timeLeft.days, unit: 'DAYS' },
              { val: timeLeft.hours, unit: 'HRS' },
              { val: timeLeft.minutes, unit: 'MINS' },
              { val: timeLeft.seconds, unit: 'SECS' },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-[#18110D]/80 rounded-xl py-1.5 border border-[#D4AF37]/20"
              >
                <span className="font-cormorant font-bold text-lg xl:text-xl text-[#F5ECE1] block leading-none tabular-nums">
                  {String(item.val).padStart(2, '0')}
                </span>
                <span className="text-[8.5px] font-cinzel font-semibold tracking-wider text-[#A88C56] uppercase mt-0.5 block leading-none">
                  {item.unit}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Middle: Interactive Chapter Navigation */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto w-full rounded-2xl bg-[#231A14]/70 backdrop-blur-md border border-[#D4AF37]/30 p-3.5 xl:p-4 shadow-[0_10px_35px_rgba(0,0,0,0.4)] space-y-1.5"
        >
          <div className="flex items-center justify-between border-b border-[#D4AF37]/25 pb-2 mb-2">
            <span className="font-cinzel text-[10px] tracking-[0.24em] text-[#EAD8B5] font-semibold uppercase">
              Invitation Guide
            </span>
            <span className="text-[10px] font-cormorant italic text-[#C5A869]">
              Jump to Section
            </span>
          </div>

          <div className="space-y-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left transition-all group ${
                    isActive
                      ? 'bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#FDFBF7]'
                      : 'hover:bg-white/[0.05] text-[#CFC2AF] hover:text-[#FAF7F2]'
                  }`}
                >
                  <div className="flex items-center space-x-2.5 min-w-0">
                    <span
                      className={`text-[10px] font-cinzel font-bold tabular-nums ${
                        isActive ? 'text-[#D4AF37]' : 'text-[#8C7449] group-hover:text-[#D4AF37]'
                      }`}
                    >
                      {item.number}
                    </span>
                    <div className="min-w-0">
                      <span className="text-xs font-cormorant font-medium block truncate leading-tight">
                        {item.title}
                      </span>
                      <span className="text-[9px] text-[#8C7449] group-hover:text-[#A88C56] block truncate leading-none">
                        {item.sub}
                      </span>
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                      isActive
                        ? 'text-[#D4AF37] translate-x-0.5'
                        : 'text-[#8C7449] group-hover:text-[#D4AF37] group-hover:translate-x-0.5'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Bottom: Quick Actions (RSVP & Map) */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto space-y-2"
        >
          {/* Direct RSVP Button */}
          <button
            onClick={() => scrollToSection('rsvp-section')}
            className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#C5A059] via-[#E2C37E] to-[#B88D3E] text-[#1E1610] font-cinzel text-xs font-bold tracking-[0.14em] uppercase flex items-center justify-center space-x-2 shadow-[0_6px_20px_rgba(212,175,55,0.3)] hover:brightness-105 active:scale-[0.99] transition-all cursor-pointer"
          >
            <Heart className="w-3.5 h-3.5 fill-[#1E1610]" />
            <span>RSVP To Attend</span>
          </button>

          {/* Open Google Maps */}
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2 px-3 rounded-xl bg-[#1C1410]/80 hover:bg-[#251A15] border border-[#D4AF37]/30 text-[#D8C7B0] hover:text-white font-cinzel text-[10px] tracking-[0.12em] uppercase flex items-center justify-center space-x-1.5 transition-colors"
          >
            <MapPin className="w-3 h-3 text-[#D4AF37]" />
            <span>Directions (Google Maps)</span>
            <ExternalLink className="w-3 h-3 opacity-60 ml-0.5" />
          </a>
        </motion.div>
      </aside>
    </>
  );
};
