import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Users, ChevronDown, ArrowRight, CheckCircle2, Check } from 'lucide-react';
import confetti from 'canvas-confetti';


// Ornate Golden Side Wing Flourish flanking Confirm RSVP pill
const ButtonSideWing: React.FC<{ flip?: boolean; className?: string }> = ({
  flip = false,
  className = 'w-5 h-5 sm:w-6 sm:h-6',
}) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    className={`${flip ? '-scale-x-100' : ''} ${className} text-[#E5C378]`}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M2 14C8 14 14 10 16 4C14 10 18 13 26 14C18 15 14 18 16 24C14 18 8 14 2 14Z"
      fill="currentColor"
      opacity="0.9"
    />
    <circle cx="14" cy="14" r="2.2" fill="#FFF2D4" />
    <circle cx="6" cy="14" r="1.3" fill="#D4AF37" />
    <circle cx="22" cy="14" r="1.1" fill="#D4AF37" />
  </svg>
);

// Elegant Interlocking Rings with Radiant Star Sparkle for Engagement Celebration
const JoyfullyAttendingIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-5' }) => (
  <svg viewBox="0 0 32 22" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    {/* Left Ring (Solitaire Engagement Ring) */}
    <ellipse cx="11" cy="13.5" rx="6.5" ry="6" stroke="currentColor" strokeWidth="1.5" />
    {/* Right Ring (Wedding Band) */}
    <ellipse cx="19.5" cy="13.5" rx="6.5" ry="6" stroke="currentColor" strokeWidth="1.5" />
    {/* Interlocking Arch Bridge */}
    <path
      d="M15 8.5C16.1 9.9 16.7 11.6 16.7 13.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    {/* Solitaire Gem Mount */}
    <path
      d="M10 7.5L11 5L12 7.5H10Z"
      fill="currentColor"
    />
    {/* 4-point Radiant Star Sparkle atop rings */}
    <path
      d="M21 1.5C21 3 22 4 23.5 4C22 4 21 5 21 6.5C21 5 20 4 18.5 4C20 4 21 3 21 1.5Z"
      fill="currentColor"
    />
    <circle cx="27" cy="8.5" r="0.9" fill="currentColor" />
  </svg>
);

// Graceful Envelope with Heart Wax Seal (Warm Wishes and Blessings from Afar)
const RegretfullyDecliningIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 22" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    {/* Envelope Body */}
    <rect x="2.5" y="4.5" width="19" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
    {/* Envelope Flap Lines */}
    <path
      d="M3 6L10.8 12.2C11.5 12.7 12.5 12.7 13.2 12.2L21 6"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Delicate Heart Seal */}
    <path
      d="M12 17L11.3 16.3C9.5 14.8 8.2 13.6 8.2 12.3C8.2 11.3 9 10.5 10 10.5C10.7 10.5 11.4 10.8 12 11.4C12.6 10.8 13.3 10.5 14 10.5C15 10.5 15.8 11.3 15.8 12.3C15.8 13.6 14.5 14.8 12.7 16.3L12 17Z"
      fill="currentColor"
    />
  </svg>
);

export const RsvpSection: React.FC = () => {
  const [name, setName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guestCount, setGuestCount] = useState('2');
  const [isSelectOpen, setIsSelectOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const selectRef = useRef<HTMLDivElement>(null);

  const guestOptions = [
    { value: '1', label: '1 Person' },
    { value: '2', label: '2 Persons' },
    { value: '3', label: '3 Persons' },
    { value: '4', label: '4 Persons' },
    { value: '5+', label: '5+ Persons (Family)' },
  ];

  // Close custom dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(e.target as Node)) {
        setIsSelectOpen(false);
      }
    };
    if (isSelectOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isSelectOpen]);

  const triggerConfetti = () => {
    confetti({
      particleCount: 85,
      spread: 75,
      origin: { y: 0.65 },
      colors: ['#D4AF37', '#FFF2D4', '#E6C875', '#3B0D19'],
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    triggerConfetti();
    setSubmitted(true);
  };

  const handleWhatsAppSend = () => {
    if (!name.trim()) return;

    const text = encodeURIComponent(
      `*RSVP for Amit & Ishwary Engagement*\n` +
      `📅 Date: 18th November 2026\n` +
      `📍 Venue: Top Glove Grand Ballroom (Level 9)\n\n` +
      `👤 *Guest Name:* ${name}\n` +
      `✨ *Attendance:* ${attending === 'yes' ? 'Joyfully Attending' : 'Regretfully Declining'}\n` +
      `👥 *Number of Guests:* ${guestCount} Persons\n\n` +
      `With warm regards!`
    );

    triggerConfetti();
    setSubmitted(true);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="rsvp"
      className="relative w-full bg-[#050D18] flex items-center justify-center overflow-hidden select-none"
    >
      {/* Master 9:16 Aspect-Ratio Locked Frame with balanced height */}
      <div className="relative w-full max-w-[500px] aspect-[9/16] mx-auto overflow-hidden">
        {/* Layer 0: Royal Blue Indian Festival Frame Background with hanging garlands, diyas & mandalas */}
        <motion.img
          src="/invitation-5/assets/rsvp_festival_frame_bg.png"
          alt="Royal Blue Indian Festival Frame"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none drop-shadow-[0_8px_30px_rgba(0,0,0,0.9)]"
        />

        {/* Ambient warmth layer */}
        <div className="absolute inset-0 bg-radial from-[#00142C]/10 via-transparent to-[#000A1A]/35 pointer-events-none" />

        {/* Divine Golden Breathing Halo radiating over Lord Ganesha */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: [0.3, 0.65, 0.3], scale: [0.96, 1.06, 0.96] }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
          className="absolute top-[16%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140px] h-[140px] rounded-full bg-[radial-gradient(circle,rgba(247,231,196,0.32)_0%,rgba(197,160,89,0.12)_50%,transparent_72%)] pointer-events-none blur-md z-10"
        />

        {/* ========================================================== */}
        {/* Main Content Layout inside Frame                           */}
        {/* ========================================================== */}
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-between py-4 min-[360px]:py-5 sm:py-6 px-3 min-[360px]:px-4 sm:px-5">
          {/* ======================================================== */}
          {/* 1. TOP HEADER: Ganesha Emblem, Lotus, "Kindly RSVP"       */}
          {/* ======================================================== */}
          <div className="w-full flex flex-col items-center text-center pt-1 min-[360px]:pt-2 mb-3 min-[360px]:mb-4 sm:mb-5">
            {/* Lord Ganesha Emblem with Side Horizontal Flourishes */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: -8 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-[58%] max-w-[260px] flex items-center justify-center mb-0.5 transform hover:scale-105 transition-transform duration-300"
            >
              <img
                src="/invitation-5/assets/ornate_ganesha_top.png"
                alt="Lord Ganesha Emblem"
                className="w-full h-auto object-contain filter drop-shadow-[0_4px_12px_rgba(212,175,55,0.45)]"
              />
            </motion.div>

            {/* Small Golden Lotus Accent beneath Ganesha */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center justify-center my-0.5"
            >
              <img
                src="/invitation-5/assets/ornate_lotus_flower.png"
                alt="Golden Lotus"
                className="w-5 sm:w-6 h-auto object-contain drop-shadow-[0_2px_6px_rgba(212,175,55,0.55)]"
              />
            </motion.div>

            {/* Heading: Kindly RSVP */}
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="font-playfair text-[25px] min-[360px]:text-[28px] sm:text-[32px] text-[#F9E8B8] font-normal leading-tight m-0 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] tracking-wide"
            >
              Kindly RSVP
            </motion.h2>

            {/* Subtitle: We look forward to celebrating with you */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="font-cormorant italic text-[13.5px] min-[360px]:text-[15px] sm:text-[16px] text-[#EADDCF] leading-tight tracking-wide drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)] mt-0.5 m-0"
            >
              We look forward to celebrating with you
            </motion.p>
          </div>

          {/* ======================================================== */}
          {/* 2. CENTERPIECE: Coded Royal Navy & Gold RSVP Plaque Card  */}
          {/* ======================================================== */}
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-[92%] max-w-[380px] sm:max-w-[400px] mx-auto my-auto mt-4 min-[360px]:mt-5 sm:mt-6 mb-3 min-[360px]:mb-4"
          >
            {/* Outer Plaque Card: Clean rounded gold border, no corner filigrees, generous padding */}
            <div className="relative w-full rounded-[18px] min-[360px]:rounded-[22px] bg-gradient-to-b from-[#071933] via-[#041226] to-[#020B19] border-[1.5px] border-[#D4AF37] p-4.5 min-[360px]:p-5.5 sm:p-6.5 shadow-[0_16px_40px_rgba(0,0,0,0.85),0_0_24px_rgba(212,175,55,0.18)]">
              {/* Inner delicate hairline border */}
              <div className="absolute inset-[4px] rounded-[14px] min-[360px]:rounded-[18px] border border-[#E5C378]/30 pointer-events-none" />

              {/* Top Center Lotus Crest */}
              <div className="absolute -top-3 sm:-top-3.5 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
                <img
                  src="/invitation-5/assets/ornate_lotus_flower.png"
                  alt=""
                  className="w-6 h-4.5 sm:w-7 sm:h-5 object-contain filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
                />
              </div>

              {/* Bottom Center Lotus Crest */}
              <div className="absolute -bottom-3 sm:-bottom-3.5 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
                <img
                  src="/invitation-5/assets/ornate_lotus_flower.png"
                  alt=""
                  className="w-6 h-4.5 sm:w-7 sm:h-5 object-contain rotate-180 filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
                />
              </div>

              {/* Side Golden Glints */}
              <div className="absolute -left-1 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#FFF5D9] shadow-[0_0_8px_#D4AF37,0_0_16px_#D4AF37] pointer-events-none opacity-85" />
              <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#FFF5D9] shadow-[0_0_8px_#D4AF37,0_0_16px_#D4AF37] pointer-events-none opacity-85" />

              <AnimatePresence mode="wait">
                {submitted ? (
                  /* Celebration Confirmation Overlay */
                  <motion.div
                    key="confirmation"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="relative z-20 flex flex-col items-center justify-center text-center py-6 px-3"
                  >
                    <CheckCircle2 className="w-12 h-12 text-[#E5C378] mb-3 drop-shadow-[0_0_12px_rgba(229,195,120,0.6)]" />
                    <h3 className="font-playfair text-[22px] min-[360px]:text-[25px] text-[#FFF9EE] font-normal m-0 leading-tight">
                      Thank You, {name}!
                    </h3>
                    <p className="font-cormorant text-[15.5px] min-[360px]:text-[17px] text-[#EADDCF] leading-relaxed max-w-[280px] mt-2.5 mb-5">
                      Your response has been warmly received by the Gupta &amp; Balarama families. We eagerly anticipate celebrating together!
                    </p>

                    <div className="flex flex-col gap-2.5 w-full max-w-[240px]">
                      <button
                        type="button"
                        onClick={handleWhatsAppSend}
                        className="w-full py-2.5 px-4 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F5DF9E] to-[#D4AF37] text-[#140D05] font-playfair font-bold text-[13px] tracking-wide shadow-[0_4px_16px_rgba(212,175,55,0.4)] hover:brightness-110 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <span>Share on WhatsApp</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="text-[11px] font-cinzel uppercase tracking-widest text-[#E5C378] hover:text-[#FFF9EE] underline mt-1 cursor-pointer transition-colors"
                      >
                        Edit RSVP details
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  /* Coded Form with Spacious, Generous Vertical Spacing (Gaps Increased) */
                  <form
                    key="rsvp-form"
                    onSubmit={handleSubmit}
                    className="relative z-10 flex flex-col space-y-4 min-[360px]:space-y-4.5 sm:space-y-5"
                  >
                    {/* --- Field 1: YOUR FULL NAME * --- */}
                    <div className="w-full text-left">
                      <label className="block font-cinzel text-[9.5px] min-[360px]:text-[10.5px] tracking-[0.2em] text-[#E5C378] font-bold uppercase mb-2 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                        YOUR FULL NAME *
                      </label>
                      <div className="relative w-full h-[42px] min-[360px]:h-[45px] rounded-[8px] bg-[#071933]/90 border border-[#D4AF37]/65 flex items-center px-3.5 shadow-[inset_0_2px_6px_rgba(0,0,0,0.6)] focus-within:border-[#F9E8B8] focus-within:shadow-[0_0_12px_rgba(212,175,55,0.35)] transition-all">
                        <User className="w-4 h-4 text-[#E5C378] shrink-0 drop-shadow-[0_0_6px_rgba(229,195,120,0.4)]" />
                        <div className="w-[1px] h-4.5 bg-[#D4AF37]/45 mx-3 shrink-0" />
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Enter your full name"
                          className="w-full bg-transparent text-[#FFF9EE] placeholder-[#6E8199] font-cormorant text-[16px] min-[360px]:text-[17.5px] focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* --- Field 2: WILL YOU BE ATTENDING? --- */}
                    <div className="w-full text-left">
                      <label className="block font-cinzel text-[9.5px] min-[360px]:text-[10.5px] tracking-[0.2em] text-[#E5C378] font-bold uppercase mb-2 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                        WILL YOU BE ATTENDING?
                      </label>
                      <div className="grid grid-cols-2 gap-3 w-full">
                        {/* Option 2A: Joyfully Attending */}
                        <button
                          type="button"
                          onClick={() => setAttending('yes')}
                          className={`relative group flex flex-col items-center justify-center py-2.5 min-[360px]:py-3 px-2 rounded-[8px] cursor-pointer transition-all duration-300 ${
                            attending === 'yes'
                              ? 'border-[1.5px] border-[#F9E8B8] bg-gradient-to-b from-[#132A4D]/90 to-[#0A172C]/95 text-[#FFF9EE] shadow-[0_0_16px_rgba(229,195,120,0.55),inset_0_0_10px_rgba(212,175,55,0.2)]'
                              : 'border border-[#C5A059]/40 bg-[#07162C]/75 text-[#8E9EB2] hover:border-[#D4AF37]/70 hover:text-[#C5D5E8]'
                          }`}
                        >
                          <div
                            className={`mb-1.5 transition-colors ${
                              attending === 'yes'
                                ? 'text-[#F9E8B8] drop-shadow-[0_0_8px_rgba(249,232,184,0.75)]'
                                : 'text-[#8E9EB2]'
                            }`}
                          >
                            <JoyfullyAttendingIcon className="w-6.5 h-5 min-[360px]:w-7 min-[360px]:h-5" />
                          </div>
                          <span className="font-cormorant text-[13.5px] min-[360px]:text-[15px] font-medium leading-tight text-center">
                            Joyfully Attending
                          </span>
                        </button>

                        {/* Option 2B: Regretfully Declining */}
                        <button
                          type="button"
                          onClick={() => setAttending('no')}
                          className={`relative group flex flex-col items-center justify-center py-2.5 min-[360px]:py-3 px-2 rounded-[8px] cursor-pointer transition-all duration-300 ${
                            attending === 'no'
                              ? 'border-[1.5px] border-[#F9E8B8] bg-gradient-to-b from-[#132A4D]/90 to-[#0A172C]/95 text-[#FFF9EE] shadow-[0_0_16px_rgba(229,195,120,0.55),inset_0_0_10px_rgba(212,175,55,0.2)]'
                              : 'border border-[#C5A059]/40 bg-[#07162C]/75 text-[#8E9EB2] hover:border-[#D4AF37]/70 hover:text-[#C5D5E8]'
                          }`}
                        >
                          <div
                            className={`mb-1.5 transition-colors ${
                              attending === 'no'
                                ? 'text-[#F9E8B8] drop-shadow-[0_0_8px_rgba(249,232,184,0.75)]'
                                : 'text-[#8E9EB2]'
                            }`}
                          >
                            <RegretfullyDecliningIcon className="w-5 h-5 min-[360px]:w-5.5 min-[360px]:h-5" />
                          </div>
                          <span className="font-cormorant text-[13.5px] min-[360px]:text-[15px] font-medium leading-tight text-center">
                            Regretfully Declining
                          </span>
                        </button>
                      </div>
                    </div>

                    {/* --- Field 3: NUMBER OF GUESTS * --- */}
                    <div className="w-full text-left">
                      <label className="block font-cinzel text-[9.5px] min-[360px]:text-[10.5px] tracking-[0.2em] text-[#E5C378] font-bold uppercase mb-2 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                        NUMBER OF GUESTS *
                      </label>
                      <div ref={selectRef} className="relative w-full">
                        <button
                          type="button"
                          onClick={() => setIsSelectOpen((prev) => !prev)}
                          aria-haspopup="listbox"
                          aria-expanded={isSelectOpen}
                          className={`w-full h-[42px] min-[360px]:h-[45px] rounded-[8px] bg-[#071933]/90 border ${
                            isSelectOpen
                              ? 'border-[#F9E8B8] shadow-[0_0_12px_rgba(212,175,55,0.35)]'
                              : 'border-[#D4AF37]/65'
                          } flex items-center justify-between px-3.5 shadow-[inset_0_2px_6px_rgba(0,0,0,0.6)] cursor-pointer focus:outline-none transition-all`}
                        >
                          <div className="flex items-center flex-1 h-full overflow-hidden">
                            <Users className="w-4 h-4 text-[#E5C378] shrink-0 drop-shadow-[0_0_6px_rgba(229,195,120,0.4)]" />
                            <div className="w-[1px] h-4.5 bg-[#D4AF37]/45 mx-3 shrink-0" />
                            <span className="text-[#FFF9EE] font-cormorant text-[16px] min-[360px]:text-[17.5px] truncate">
                              {guestOptions.find((o) => o.value === guestCount)?.label || `${guestCount} Persons`}
                            </span>
                          </div>
                          <motion.div
                            animate={{ rotate: isSelectOpen ? 180 : 0 }}
                            transition={{ duration: 0.22, ease: 'easeInOut' }}
                            className="text-[#E5C378] shrink-0 ml-2"
                          >
                            <ChevronDown className="w-4 h-4" />
                          </motion.div>
                        </button>

                        {/* Custom Minimal Select Dropdown: Opens UPWARDS within the Card to prevent overflow */}
                        <AnimatePresence>
                          {isSelectOpen && (
                            <motion.div
                              initial={{ opacity: 0, y: 6, scale: 0.98 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 6, scale: 0.98 }}
                              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                              role="listbox"
                              className="absolute left-0 right-0 bottom-[calc(100%+6px)] z-50 bg-[#061426]/98 backdrop-blur-xl border border-[#D4AF37]/75 rounded-[10px] shadow-[0_16px_36px_rgba(0,0,0,0.95),0_0_16px_rgba(212,175,55,0.25)] p-1 overflow-hidden"
                            >
                              {guestOptions.map((opt) => {
                                const isSelected = guestCount === opt.value;
                                return (
                                  <button
                                    key={opt.value}
                                    type="button"
                                    role="option"
                                    aria-selected={isSelected}
                                    onClick={() => {
                                      setGuestCount(opt.value);
                                      setIsSelectOpen(false);
                                    }}
                                    className={`w-full px-3 py-1.5 min-[360px]:py-2 rounded-[6px] flex items-center justify-between text-left cursor-pointer transition-all duration-150 font-cormorant text-[14.5px] min-[360px]:text-[16px] ${
                                      isSelected
                                        ? 'bg-[#D4AF37]/25 text-[#FFF9EE] font-semibold'
                                        : 'text-[#B8C7D9] hover:bg-[#D4AF37]/12 hover:text-[#FFFDF9]'
                                    }`}
                                  >
                                    <span>{opt.label}</span>
                                    {isSelected && (
                                      <Check className="w-3.5 h-3.5 text-[#E5C378] drop-shadow-[0_0_4px_rgba(229,195,120,0.6)]" />
                                    )}
                                  </button>
                                );
                              })}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* --- Field 4: Confirm RSVP Button with side wings --- */}
                    <div className="relative w-full flex items-center justify-center pt-2 min-[360px]:pt-2.5">
                      {/* Left Flourish Wing */}
                      <div className="absolute left-0 min-[360px]:left-1 top-1/2 -translate-y-1/2 pointer-events-none hidden min-[320px]:block">
                        <ButtonSideWing />
                      </div>

                      {/* Golden 3D Pill Button */}
                      <button
                        type="submit"
                        className="relative w-[84%] sm:w-[82%] py-3 min-[360px]:py-3.5 px-6 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#FCECB5] to-[#C5A059] border border-[#FFF2D4]/90 text-[#1A1104] font-playfair font-bold text-[16px] min-[360px]:text-[17.5px] tracking-wide shadow-[0_6px_22px_rgba(212,175,55,0.5),inset_0_1.5px_2px_rgba(255,255,255,0.85),inset_0_-2px_4px_rgba(110,75,10,0.35)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2 group"
                      >
                        {/* Top specular glint */}
                        <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-white/80 to-transparent" />
                        <span className="drop-shadow-[0_1px_1px_rgba(255,255,255,0.4)]">Confirm RSVP</span>
                        <ArrowRight className="w-4 h-4 text-[#1A1104] stroke-[2.5] group-hover:translate-x-0.5 transition-transform" />
                      </button>

                      {/* Right Flourish Wing */}
                      <div className="absolute right-0 min-[360px]:right-1 top-1/2 -translate-y-1/2 pointer-events-none hidden min-[320px]:block">
                        <ButtonSideWing flip />
                      </div>
                    </div>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* ======================================================== */}
          {/* 3. BOTTOM LOTUS ACCENT beneath the Card                   */}
          {/* ======================================================== */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7, y: 8 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center pb-1"
          >
            <img
              src="/invitation-5/assets/ornate_lotus_flower.png"
              alt="Golden Lotus Divider"
              className="w-5 sm:w-6 h-auto object-contain drop-shadow-[0_2px_8px_rgba(212,175,55,0.5)]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
