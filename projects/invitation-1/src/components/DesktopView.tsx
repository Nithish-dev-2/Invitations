import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  MapPin,
  Calendar,
  Clock,
  Heart,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ExternalLink,
  X,
  CheckCircle2,
  MessageCircle,
  Sparkles,
  Minus,
  Plus,
  Car,
  HelpCircle,
  Phone,
} from 'lucide-react';

interface DesktopViewProps {
  isEnvelopeOpen: boolean;
}

interface QAItem {
  id: number;
  question: string;
  answer: string;
  icon: React.ReactNode;
  contacts?: { name: string; phone: string; href: string }[];
}

const DESKTOP_QA_ITEMS: QAItem[] = [
  {
    id: 1,
    question: 'When should I RSVP by?',
    answer: 'Please RSVP by 1 February so we may finalise the arrangements for the day.',
    icon: <Calendar className="w-5 h-5 text-[#9B783E]" />,
  },
  {
    id: 2,
    question: 'What should I wear?',
    answer:
      'While traditional attire is encouraged, any outfit that is respectful of the occasion and our customs is perfectly fine. Footwear must be removed when you get on to the dais where the bride and groom will be seated.',
    icon: <Sparkles className="w-5 h-5 text-[#9B783E]" />,
  },
  {
    id: 3,
    question: 'Where can I park?',
    answer:
      'There is limited parking space outside the venue. If possible, we would suggest being dropped off or taking a Grab to ease traffic around the premises.',
    icon: <Car className="w-5 h-5 text-[#9B783E]" />,
  },
  {
    id: 4,
    question: 'Is the venue easily accessible?',
    answer:
      'Yes, it is. A short flight of steps takes you to the wedding hall. Lifts are available too.',
    icon: <HelpCircle className="w-5 h-5 text-[#9B783E]" />,
  },
  {
    id: 5,
    question: 'Whom should I contact if I have questions?',
    answer:
      'If you’ve got any questions, you may get in touch with:',
    icon: <Phone className="w-5 h-5 text-[#9B783E]" />,
    contacts: [
      { name: 'Venu', phone: '+60 16-345 6288', href: 'tel:+60163456288' },
      { name: 'Dhivya', phone: '+61 479 197 523', href: 'tel:+61479197523' },
    ],
  },
];

const LotusDivider: React.FC<{ className?: string }> = ({ className = 'w-48' }) => (
  <div className={`flex items-center justify-center ${className} mx-auto text-[#B39154]`}>
    <div className="h-[0.75px] flex-1 bg-gradient-to-r from-transparent to-[#B39154] opacity-80" />
    <svg className="w-5 h-4 mx-2 fill-none stroke-current stroke-[1.3]" viewBox="0 0 32 24">
      <path d="M16 2 C14.5 7, 14.5 14, 16 18 C17.5 14, 17.5 7, 16 2 Z" />
      <path d="M16 18 C12.5 16, 9.5 11, 8.5 7.5 C11.5 8, 14 12, 16 18 Z" />
      <path d="M16 18 C19.5 16, 22.5 11, 23.5 7.5 C20.5 8, 18 12, 16 18 Z" />
      <path d="M16 18 C11 18, 6 15.5, 4.5 13.5 C8 13.5, 12.5 15, 16 18 Z" />
      <path d="M16 18 C21 18, 26 15.5, 27.5 13.5 C24 13.5, 19.5 15, 16 18 Z" />
      <circle cx="16" cy="19.5" r="1.1" fill="currentColor" stroke="none" />
    </svg>
    <div className="h-[0.75px] flex-1 bg-gradient-to-l from-transparent to-[#B39154] opacity-80" />
  </div>
);

export const DesktopView: React.FC<DesktopViewProps> = ({ isEnvelopeOpen }) => {
  // Video ref
  const desktopVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = desktopVideoRef.current;
    if (!video) return;
    video.defaultMuted = true;
    video.muted = true;
    if (isEnvelopeOpen) {
      video.currentTime = 0;
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isEnvelopeOpen]);

  // Target countdown date: 17 March 2027, 10:00 AM (Kuala Lumpur Time, UTC+8)
  const targetDate = new Date('2027-03-17T10:00:00+08:00').getTime();
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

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

  // Q&A Accordion State (only one open at a time)
  const [openFaqId, setOpenFaqId] = useState<number | null>(1);

  // RSVP Form State
  const [formData, setFormData] = useState({
    guestName: '',
    attendance: 'attending' as 'attending' | 'declined',
    guestCount: 2,
  });
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.guestName.trim()) return;
    confetti({
      particleCount: 110,
      spread: 85,
      origin: { y: 0.6 },
      colors: ['#D4AF37', '#F3E5AB', '#E8788A', '#2C3E2C', '#FFFFFF'],
    });
    setRsvpSubmitted(true);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Venu & Dhivya! Warm greetings.\n\nRSVP Confirmation for Wedding on 17 March 2027:\n• Guest(s): ${formData.guestName}\n• Attendance: ${formData.attendance === 'attending' ? 'Accept with Pleasure ❤️' : 'Regretfully Decline'}${formData.attendance === 'attending' ? `\n• Total Attendees: ${formData.guestCount} person(s)` : ''}\n\nLooking forward to celebrating together!`
  );

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Kalamandapam Brickfields Kuala Lumpur')}`;
  const googleCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent('Wedding of Venu Murari & Dhivya Raj')}&dates=20270317T020000Z/20270317T060000Z&details=${encodeURIComponent('Auspicious Hindu Wedding Ceremony of Venu Murari Jogarajah & Dhivya Raj Selva Raj at Kalamandapam Brickfields.')}&location=${encodeURIComponent('3, Jalan Tebing, Brickfields, 50470 Kuala Lumpur, Malaysia')}`;

  return (
    <div className="w-full bg-[#FAF7F2] text-[#243626] font-sans overflow-x-hidden selection:bg-[#D4AF37]/30 selection:text-[#231A14]">
      {/* ─────────────────────────────────────────────────────────────
          1. STICKY DESKTOP LUXURY NAVBAR
      ───────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 w-full bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#E8DFC9] px-8 xl:px-16 py-3.5 flex items-center justify-between shadow-xs">
        {/* Monogram Brand */}
        <div
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-full border border-[#C5A869] bg-[#F5EFE4] flex items-center justify-center text-[#7B5C2C] font-cormorant font-bold text-sm tracking-widest shadow-xs group-hover:scale-105 transition-transform">
            V&amp;D
          </div>
          <div>
            <span className="font-cinzel text-xs font-bold tracking-[0.2em] text-[#362A14] block">
              VENU &amp; DHIVYA
            </span>
            <span className="font-cormorant text-[11px] text-[#7B613A] italic leading-none">
              17 March 2027 · Kuala Lumpur
            </span>
          </div>
        </div>

        {/* Center Nav Links */}
        <nav className="flex items-center space-x-6 xl:space-x-8 text-xs font-cinzel tracking-[0.14em] text-[#5A4822] font-semibold">
          {[
            { label: 'INVITATION', target: 'desktop-hero' },
            { label: 'COUNTDOWN', target: 'desktop-countdown' },
            { label: 'PROGRAMME', target: 'desktop-programme' },
            { label: 'THE VENUE', target: 'desktop-venue' },
            { label: 'RSVP', target: 'desktop-rsvp' },
            { label: 'Q&A', target: 'desktop-qa' },
          ].map((nav) => (
            <button
              key={nav.label}
              onClick={() => scrollTo(nav.target)}
              className="hover:text-[#A88038] transition-colors relative py-1 cursor-pointer"
            >
              {nav.label}
            </button>
          ))}
        </nav>

        {/* Action Button */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => scrollTo('desktop-rsvp')}
            className="py-2 px-5 rounded-full bg-gradient-to-r from-[#2C3E2C] to-[#202E20] hover:from-[#202E20] hover:to-[#172217] text-[#FAF7F2] font-cinzel text-xs font-semibold tracking-[0.16em] uppercase shadow-md transition-all cursor-pointer flex items-center space-x-1.5"
          >
            <Heart className="w-3.5 h-3.5 text-[#E2C37E]" />
            <span>RSVP ONLINE</span>
          </button>
        </div>
      </header>

      {/* ─────────────────────────────────────────────────────────────
          2. FULL-WIDTH DESKTOP HERO SECTION (SPLIT 2-COLUMN PRESENTATION)
      ───────────────────────────────────────────────────────────── */}
      <section
        id="desktop-hero"
        className="w-full min-h-[calc(100vh-62px)] relative bg-[#FAF7F2] flex items-center border-b border-[#E8DFC9]"
      >
        <div className="w-full max-w-7xl mx-auto px-8 xl:px-12 py-12 grid grid-cols-12 gap-8 items-center">
          {/* Left Column: Royal Typography & Announcement (7 Cols) */}
          <div className="col-span-7 pr-6 flex flex-col justify-center space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-2"
            >
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-[#D4AF37]/50 bg-[#F5EFE4] text-[#7A613A]">
                <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                <span className="font-cinzel text-[10.5px] tracking-[0.28em] font-semibold uppercase">
                  Auspicious Hindu Wedding Ceremony
                </span>
              </div>
              <p className="font-cinzel text-xs sm:text-[13px] tracking-[0.24em] uppercase font-bold text-[#4A3B1C] pt-1">
                We request the honour of your presence at the wedding of
              </p>
            </motion.div>

            {/* Couple Calligraphy */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="space-y-1"
            >
              <h1 className="font-great-vibes text-6xl xl:text-7xl text-[#362A14] leading-tight">
                Venu Murari
              </h1>
              <p className="font-cormorant text-base xl:text-lg tracking-[0.3em] uppercase text-[#6B5532] font-semibold">
                Jogarajah
              </p>

              <div className="my-2 flex items-center space-x-4">
                <div className="h-[1px] w-20 bg-gradient-to-r from-transparent to-[#D4AF37]" />
                <span className="font-great-vibes text-4xl text-[#8C6D34]">&amp;</span>
                <div className="h-[1px] w-20 bg-gradient-to-l from-transparent to-[#D4AF37]" />
              </div>

              <h1 className="font-great-vibes text-6xl xl:text-7xl text-[#362A14] leading-tight">
                Dhivya Raj
              </h1>
              <p className="font-cormorant text-base xl:text-lg tracking-[0.3em] uppercase text-[#6B5532] font-semibold">
                Selva Raj
              </p>
            </motion.div>

            {/* Date, Time & Venue Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="p-5 rounded-2xl bg-[#F5EFE4] border border-[#D4AF37]/40 shadow-xs space-y-2 max-w-lg"
            >
              <div className="flex items-center space-x-3 text-sm font-cinzel font-bold tracking-[0.14em] text-[#2E230F] uppercase">
                <Calendar className="w-4 h-4 text-[#A88038] shrink-0" />
                <span>Wednesday, 17 March 2027</span>
              </div>
              <div className="flex items-center space-x-3 text-sm font-cormorant font-medium text-[#46371A]">
                <Clock className="w-4 h-4 text-[#A88038] shrink-0" />
                <span>Auspicious Muhurtham from 10.00 AM onwards</span>
              </div>
              <div className="flex items-center space-x-3 text-sm font-cormorant font-medium text-[#46371A]">
                <MapPin className="w-4 h-4 text-[#A88038] shrink-0" />
                <span>Kalamandapam, Brickfields, Kuala Lumpur, Malaysia</span>
              </div>
            </motion.div>

            {/* Quick Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex items-center space-x-4 pt-2"
            >
              <button
                onClick={() => scrollTo('desktop-rsvp')}
                className="py-3 px-8 rounded-xl bg-[#2C3E2C] hover:bg-[#202E20] text-[#FAF7F2] font-cinzel text-xs font-semibold tracking-[0.16em] uppercase shadow-md transition-all cursor-pointer"
              >
                RSVP Online
              </button>
              <button
                onClick={() => scrollTo('desktop-venue')}
                className="py-3 px-7 rounded-xl border border-[#C5A869] hover:bg-[#F5EFE4] text-[#4A3B1C] font-cinzel text-xs font-semibold tracking-[0.16em] uppercase transition-all cursor-pointer"
              >
                View Mandap &amp; Map
              </button>
            </motion.div>
          </div>

          {/* Right Column: Hero Video Frame (5 Cols) */}
          <div className="col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.0 }}
              className="relative w-full max-w-[420px] aspect-[9/16] rounded-3xl overflow-hidden border-[3px] border-[#D4AF37]/80 shadow-[0_25px_60px_rgba(70,55,30,0.18)] bg-[#1F1714]"
            >
              <video
                ref={desktopVideoRef}
                src="/invitation-1/assets/hero.mp4"
                loop
                muted
                playsInline
                preload="auto"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 border border-[#D4AF37]/40 pointer-events-none rounded-3xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. FULL-WIDTH DESKTOP LIVE COUNTDOWN
      ───────────────────────────────────────────────────────────── */}
      <section
        id="desktop-countdown"
        className="w-full py-20 px-8 xl:px-16 bg-[#F5EFE4] border-b border-[#E8DFC9]"
      >
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center text-center space-y-6 w-full"
          >
            <div>
              <span className="font-cinzel text-xs tracking-[0.3em] uppercase text-[#7A6040] font-bold block">
                COUNTDOWN
              </span>
              <LotusDivider className="my-2" />
              <h2 className="font-cormorant text-4xl xl:text-5xl font-normal text-[#243626]">
                Until We Say Forever
              </h2>
            </div>

            <div className="grid grid-cols-4 gap-4 sm:gap-6 w-full max-w-xl">
              {[
                { label: 'DAYS', val: timeLeft.days },
                { label: 'HOURS', val: timeLeft.hours },
                { label: 'MINUTES', val: timeLeft.minutes },
                { label: 'SECONDS', val: timeLeft.seconds },
              ].map((pod, i) => (
                <div
                  key={i}
                  className="bg-[#FFFDF9] border border-[#D4AF37]/60 rounded-2xl py-6 px-3 flex flex-col items-center justify-center shadow-md"
                >
                  <span className="font-cormorant text-4xl xl:text-5xl font-bold text-[#243626] tabular-nums leading-none">
                    {String(pod.val).padStart(2, '0')}
                  </span>
                  <span className="font-cinzel text-[10px] tracking-[0.2em] uppercase text-[#8C6D34] font-bold mt-2">
                    {pod.label}
                  </span>
                </div>
              ))}
            </div>

            <p className="max-w-md font-cormorant text-base xl:text-lg italic text-[#5C4A38] leading-relaxed">
              “Every second brings us closer to the sacred moment we take our seven steps around the holy fire.”
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. FULL-WIDTH DESKTOP PROGRAMME TIMELINE (4 HORIZONTAL CARDS)
      ───────────────────────────────────────────────────────────── */}
      <section
        id="desktop-programme"
        className="w-full py-20 px-8 xl:px-16 bg-[#FAF7F2] border-b border-[#E8DFC9]"
      >
        <div className="max-w-6xl mx-auto text-center space-y-12">
          <div>
            <span className="font-cinzel text-xs tracking-[0.34em] uppercase text-[#7A6040] font-bold block">
              SCHEDULE OF EVENTS
            </span>
            <LotusDivider className="my-2" />
            <h2 className="font-cormorant text-4xl font-normal text-[#243626]">
              Wedding Programme
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                time: '10.00 am',
                title: 'Guests arrive',
                desc: 'Traditional welcome, mangala vaadhyam & refreshments',
              },
              {
                time: '10.30 am',
                title: 'Wedding ceremony begins',
                desc: 'Sacred agni rituals, kanyadaanam & auspicious muhurtham',
              },
              {
                time: '12.00 pm',
                title: 'Lunch',
                desc: 'Grand South Indian traditional banana leaf wedding feast',
              },
            ].map((event, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: idx * 0.15 }}
                className="bg-[#FFFDF9] rounded-2xl p-6 border border-[#D4AF37]/50 shadow-md text-center flex flex-col items-center justify-between space-y-3 hover:-translate-y-1 transition-transform"
              >
                <div className="w-12 h-12 rounded-full bg-[#F5EFE4] border border-[#D4AF37] flex items-center justify-center text-[#8C6D34] font-cinzel font-bold text-xs">
                  0{idx + 1}
                </div>
                <span className="font-cinzel text-sm font-bold tracking-[0.16em] uppercase text-[#8C6D34]">
                  {event.time}
                </span>
                <h3 className="font-cormorant text-2xl font-bold text-[#243626]">
                  {event.title}
                </h3>
                <p className="font-cormorant text-sm text-[#5C4A38] leading-relaxed">
                  {event.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. FULL-WIDTH DESKTOP VENUE, MAP & CALENDAR
      ───────────────────────────────────────────────────────────── */}
      <section
        id="desktop-venue"
        className="w-full py-20 px-8 xl:px-16 bg-[#F5EFE4] border-b border-[#E8DFC9]"
      >
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center">
            <span className="font-cinzel text-xs tracking-[0.34em] uppercase text-[#7A6040] font-bold block">
              THE SACRED VENUE
            </span>
            <LotusDivider className="my-2" />
            <h2 className="font-cormorant text-4xl font-normal text-[#243626]">
              Location &amp; Directions
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
            {/* Left: Mandap Stage & Details */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-[#FFFDF9] rounded-2xl overflow-hidden border border-[#D4AF37]/60 shadow-lg flex flex-col justify-between"
            >
              <div>
                <img
                  src="/invitation-1/assets/venue_kalamandapam.webp"
                  alt="Kalamandapam Temple Brickfields"
                  className="w-full h-72 object-cover"
                />
                <div className="p-6 text-center space-y-2">
                  <h3 className="font-cormorant text-3xl font-bold text-[#243626]">
                    Kalamandapam
                  </h3>
                  <div className="flex items-center justify-center space-x-2 text-xs font-montserrat font-medium text-[#463828] tracking-wide">
                    <MapPin className="w-4 h-4 text-[#A88038]" />
                    <span>3, Jalan Tebing, Brickfields, 50470 Kuala Lumpur, Malaysia</span>
                  </div>
                  <p className="font-cormorant text-sm italic text-[#6E593E] pt-1">
                    Situated in the heart of Little India, Brickfields with ample parking and accessibility.
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl bg-[#2C3E2C] hover:bg-[#202E20] text-[#FAF7F2] font-cinzel text-xs font-semibold tracking-[0.16em] uppercase flex items-center justify-center space-x-2 shadow-sm transition-all"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Get Directions (Google Maps)</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-1 opacity-75" />
                </a>
              </div>
            </motion.div>

            {/* Right: Map Embed & Google Calendar */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-[#FFFDF9] rounded-2xl overflow-hidden border border-[#D4AF37]/60 shadow-lg flex flex-col justify-between"
            >
              <div className="h-72 w-full bg-[#EAE5D9] overflow-hidden">
                <iframe
                  title="Desktop Kalamandapam Location Map"
                  src="https://maps.google.com/maps?q=Kalamandapam,%20Jalan%20Tebing,%20Brickfields,%20Kuala%20Lumpur&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0 filter saturate-[0.9]"
                  loading="lazy"
                />
              </div>

              <div className="p-6 text-center space-y-4">
                <div className="flex items-center justify-between border-b border-[#E8DCC6] pb-2">
                  <span className="font-cinzel text-xs font-bold tracking-[0.2em] text-[#8C6D34] uppercase">
                    WEDNESDAY, 17 MARCH 2027
                  </span>
                  <span className="font-cormorant text-xs text-[#6E593E] italic">
                    10:00 AM – 2:00 PM
                  </span>
                </div>

                <p className="font-cormorant text-sm text-[#463828] leading-relaxed">
                  Add the wedding ceremony to your personal digital calendar to receive reminders and directions.
                </p>

                <a
                  href={googleCalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl border border-[#C5A869] hover:bg-[#FAF7F2] text-[#362A14] font-cinzel text-xs font-semibold tracking-[0.16em] uppercase flex items-center justify-center space-x-2 transition-all cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-[#A88038]" />
                  <span>Add To Google Calendar</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          6. FULL-WIDTH DESKTOP RSVP SECTION (TWO-COLUMN ARCH CARD)
      ───────────────────────────────────────────────────────────── */}
      <section
        id="desktop-rsvp"
        className="w-full py-20 px-8 xl:px-16 bg-[#FAF7F2] border-b border-[#E8DFC9] flex justify-center"
      >
        <div className="w-full max-w-4xl bg-[#FFFDF9] rounded-3xl border-[1.5px] border-[#D4AF37] shadow-xl p-8 xl:p-12 space-y-8">
          <div className="text-center space-y-2">
            <p className="font-cormorant text-lg text-[#5C4A38] italic font-normal">
              We look forward to celebrating with you
            </p>
            <h2 className="font-cormorant text-5xl font-normal text-[#2A3E2A]">
              RSVP
            </h2>
            <p className="font-cormorant text-sm text-[#7A6040] italic mt-1">
              by 1 February 2027
            </p>
          </div>

          {rsvpSubmitted ? (
            <div className="text-center py-8 space-y-4 max-w-md mx-auto">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#EBF7EE] border border-[#BBE5C5] flex items-center justify-center text-[#2A7E3E]">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="font-cormorant text-3xl font-bold text-[#231A14]">
                Thank You, {formData.guestName}!
              </h3>
              <p className="text-sm text-[#685A4E] font-cormorant leading-relaxed">
                {formData.attendance === 'attending'
                  ? 'We are delighted you will celebrate this auspicious wedding with us!'
                  : 'Thank you for letting us know. Your blessings remain with us!'}
              </p>
              <a
                href={`https://wa.me/?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 py-3.5 px-6 rounded-xl bg-[#25D366] hover:bg-[#20BE5C] text-white text-xs font-bold tracking-wider font-montserrat uppercase transition-all shadow-md"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Confirm via WhatsApp</span>
              </a>
            </div>
          ) : (
            <form onSubmit={handleRsvpSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                {/* Guest Name */}
                <div className="space-y-1.5">
                  <label className="font-cinzel text-xs font-semibold text-[#5A4822] uppercase tracking-wider block">
                    Name of Guest(s) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.guestName}
                    onChange={(e) => setFormData({ ...formData, guestName: e.target.value })}
                    placeholder="Please include names of all guests"
                    className="w-full px-4 py-3 rounded-xl border border-[#D4AF37]/50 bg-[#FAF7F2] font-cormorant text-base text-[#243626] focus:outline-none focus:border-[#8C6D34]"
                  />
                </div>

                {/* Attendance */}
                <div className="space-y-1.5">
                  <label className="font-cinzel text-xs font-semibold text-[#5A4822] uppercase tracking-wider block">
                    Attendance *
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, attendance: 'attending' })}
                      className={`py-3 px-3 rounded-xl font-cinzel text-xs font-semibold uppercase tracking-wider transition-all border cursor-pointer ${
                        formData.attendance === 'attending'
                          ? 'bg-[#2C3E2C] text-white border-[#2C3E2C]'
                          : 'bg-[#FAF7F2] text-[#4A3B1C] border-[#D4AF37]/50'
                      }`}
                    >
                      Accept with Pleasure
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, attendance: 'declined' })}
                      className={`py-3 px-3 rounded-xl font-cinzel text-xs font-semibold uppercase tracking-wider transition-all border cursor-pointer ${
                        formData.attendance === 'declined'
                          ? 'bg-[#8C6D34] text-white border-[#8C6D34]'
                          : 'bg-[#FAF7F2] text-[#4A3B1C] border-[#D4AF37]/50'
                      }`}
                    >
                      Regretfully Decline
                    </button>
                  </div>
                </div>

                {/* Number of Guests */}
                {formData.attendance === 'attending' && (
                  <div className="space-y-1.5 md:col-span-2 pt-2">
                    <label className="font-cinzel text-xs font-semibold text-[#5A4822] uppercase tracking-wider block text-center">
                      Number of Attendees
                    </label>
                    <div className="flex items-center justify-center space-x-4 py-2">
                      <button
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, guestCount: Math.max(1, formData.guestCount - 1) })
                        }
                        className="w-9 h-9 rounded-full border border-[#D4AF37] flex items-center justify-center text-[#5A4822] hover:bg-[#F5EFE4] cursor-pointer"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-cormorant text-2xl font-bold text-[#243626] w-8 text-center">
                        {formData.guestCount}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, guestCount: Math.min(10, formData.guestCount + 1) })
                        }
                        className="w-9 h-9 rounded-full border border-[#D4AF37] flex items-center justify-center text-[#5A4822] hover:bg-[#F5EFE4] cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="text-center pt-4 border-t border-[#E8DFC9]">
                <button
                  type="submit"
                  className="py-3.5 px-10 rounded-xl bg-gradient-to-r from-[#2C3E2C] to-[#202E20] hover:brightness-110 text-white font-cinzel text-xs font-bold tracking-[0.2em] uppercase shadow-lg transition-all cursor-pointer"
                >
                  Submit RSVP
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          7. FULL-WIDTH DESKTOP HELPFUL NOTES & FOOTER (Seamless Stationery Card)
      ───────────────────────────────────────────────────────────── */}
      <div
        className="w-full bg-cover bg-center bg-no-repeat border-t border-[#E8DFC9] relative overflow-hidden select-none"
        style={{
          backgroundImage: `url('/invitation-1/assets/cream_watercolor_stationery.png')`,
        }}
      >
        <section
          id="desktop-qa"
          className="w-full pt-24 pb-8 px-8 xl:px-16 relative z-10"
        >
        <div className="max-w-3xl mx-auto space-y-10 relative z-10">
          <div className="text-center space-y-2">
            <h2 className="font-cormorant text-5xl font-normal text-[#243626]">
              Helpful notes
            </h2>
            <p className="font-cormorant text-lg text-[#6E593E] italic">
              Everything you need to know for our celebration
            </p>
          </div>

          <div className="divide-y divide-[#C5A869]/35 border-y border-[#C5A869]/35">
            {DESKTOP_QA_ITEMS.map((item, idx) => {
              const isOpen = openFaqId === item.id;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.05 * idx }}
                  className="transition-colors group"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenFaqId((prev) => (prev === item.id ? null : item.id))
                    }
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between text-left cursor-pointer transition-colors hover:bg-[#8C6D3B]/5 select-none px-2 rounded-lg"
                  >
                    <div className="flex items-center space-x-4 min-w-0 pr-4">
                      <div className="w-9 h-9 rounded-full bg-[#FAF5EC]/85 border border-[#C5A869]/50 flex items-center justify-center shrink-0 shadow-2xs text-[#7A5E28]">
                        {item.icon}
                      </div>
                      <h3
                        className={`font-cormorant text-2xl font-bold leading-snug transition-colors ${
                          isOpen
                            ? 'text-[#7A5E28]'
                            : 'text-[#243626] group-hover:text-[#7A5E28]'
                        }`}
                      >
                        {item.question}
                      </h3>
                    </div>

                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isOpen
                          ? 'rotate-180 text-[#7A5E28]'
                          : 'text-[#9A8262] group-hover:text-[#7A5E28]'
                      }`}
                    >
                      <ChevronDown className="w-5 h-5" />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pl-13 pr-4 pb-5 pt-1">
                          <p className="font-cormorant text-lg text-[#3E3120] leading-relaxed font-normal">
                            {item.answer}
                          </p>

                          {item.contacts && (
                            <div className="flex flex-wrap items-center gap-3 pt-4">
                              {item.contacts.map((contact) => (
                                <a
                                  key={contact.name}
                                  href={contact.href}
                                  className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-[#2C3E2C] hover:bg-[#1E2B1E] text-[#FAF7F2] font-cinzel text-xs font-semibold tracking-wider transition-all shadow-xs active:scale-95"
                                >
                                  <Phone className="w-3.5 h-3.5 text-[#E2C37E]" />
                                  <span>
                                    {contact.name}: {contact.phone}
                                  </span>
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

        {/* Full-width desktop footer inside shared stationery container */}
        <footer className="w-full pt-4 pb-20 px-8 text-center relative z-10 select-none">
          <div className="max-w-2xl mx-auto flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full flex justify-center mb-6"
            >
              <img
                src="/invitation-1/assets/elegant_vd_divider.png"
                alt="V & D Floral Monogram Crest Divider"
                className="w-full max-w-[460px] h-auto object-contain pointer-events-none drop-shadow-[0_2px_12px_rgba(180,140,70,0.12)]"
              />
            </motion.div>

            <h2 className="font-cormorant font-bold uppercase tracking-[0.12em] text-[#1D2B24] text-2xl sm:text-3xl leading-snug">
              VENU MURARI JOGARAJAH &amp; DHIVYA RAJ SELVA RAJ
            </h2>

            <p className="font-cormorant font-semibold text-base sm:text-lg text-[#7B5C2C] tracking-[0.24em] mt-3">
              17 &nbsp;&middot;&nbsp; 03 &nbsp;&middot;&nbsp; 2027
            </p>

            <p className="font-cormorant font-medium text-sm sm:text-base text-[#38483D] tracking-[0.05em] mt-1">
              Kalamandapam &nbsp;&middot;&nbsp; Brickfields, Kuala Lumpur
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};
