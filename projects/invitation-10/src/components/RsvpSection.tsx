import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Minus, Plus, Check, Send, CheckCircle2, User, Users, CalendarCheck, ChevronDown } from 'lucide-react';

interface RsvpData {
  fullName: string;
  guestsCount: number;
  attendance: 'accept' | 'decline' | '';
}

export const RsvpSection: React.FC = () => {
  const [formData, setFormData] = useState<RsvpData>({
    fullName: '',
    guestsCount: 1,
    attendance: '',
  });

  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    // Ensure form is always open fresh on refresh and never locked into edit response state
    try {
      localStorage.removeItem('wedding_rsvp_suthaparan_krishobana');
    } catch {
      // Ignore
    }
  }, []);

  const handleDecrement = () => {
    if (formData.attendance === 'decline') return;
    setFormData((prev) => ({
      ...prev,
      guestsCount: Math.max(1, prev.guestsCount - 1),
    }));
  };

  const handleIncrement = () => {
    if (formData.attendance === 'decline') return;
    setFormData((prev) => ({
      ...prev,
      guestsCount: Math.min(10, prev.guestsCount + 1),
    }));
  };

  const handleSelectAccept = () => {
    setFormData((prev) => ({
      ...prev,
      attendance: prev.attendance === 'accept' ? '' : 'accept',
      guestsCount: prev.guestsCount > 0 ? prev.guestsCount : 1,
    }));
    if (errorMessage) setErrorMessage('');
  };

  const handleSelectDecline = () => {
    setFormData((prev) => ({
      ...prev,
      attendance: prev.attendance === 'decline' ? '' : 'decline',
      guestsCount: 0,
    }));
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullName.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    if (!formData.attendance) {
      setErrorMessage('Please indicate your attendance.');
      return;
    }

    setErrorMessage('');
    localStorage.setItem('wedding_rsvp_suthaparan_krishobana', JSON.stringify(formData));
    setIsSubmitted(true);

    // Festive celebratory confetti pop shower like before
    try {
      confetti({
        particleCount: 85,
        spread: 75,
        origin: { y: 0.65 },
        colors: ['#640D17', '#B68B49', '#E5BA76', '#FAF6EE', '#FFFFFF'],
      });
      setTimeout(() => {
        confetti({
          particleCount: 45,
          angle: 60,
          spread: 55,
          origin: { x: 0.2, y: 0.7 },
          colors: ['#B68B49', '#E5BA76', '#FFFFFF'],
        });
        confetti({
          particleCount: 45,
          angle: 120,
          spread: 55,
          origin: { x: 0.8, y: 0.7 },
          colors: ['#640D17', '#B68B49', '#FFFFFF'],
        });
      }, 150);
    } catch {
      // Ignore confetti error
    }
  };


  return (
    <section
      id="rsvp"
      className="relative pt-10 sm:pt-14 pb-12 sm:pb-16 px-4 overflow-x-hidden select-none flex flex-col items-center justify-center bg-[#FBEADC]"
    >
      {/* 1. Subtle Warm Ambient Sunlit Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(251, 234, 220, 0.6) 0%, rgba(251, 234, 220, 0.3) 60%, transparent 100%)',
        }}
      />

      {/* 2. Smooth continuous color transitions: Top meets Timeline (#FBEADC); Bottom seamlessly meets Footer (#FBEADC) */}
      <div
        className="absolute inset-x-0 top-0 h-16 sm:h-24 pointer-events-none z-[1]"
        style={{
          background:
            'linear-gradient(to bottom, #FBEADC 0%, rgba(251, 234, 220, 0.7) 45%, transparent 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-28 sm:h-36 pointer-events-none z-[1]"
        style={{
          background:
            'linear-gradient(to bottom, transparent 0%, rgba(251, 234, 220, 0.7) 40%, #FBEADC 85%, #FBEADC 100%)',
        }}
      />

      {/* 3. Main Centered Tall Ornate Floral RSVP Card Frame (No envelope background flaps) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 35 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-[360px] xs:max-w-[380px] sm:max-w-[400px] mx-auto select-none"
      >
        <div className="relative w-full aspect-[936/1681] drop-shadow-[0_10px_22px_rgba(78,51,23,0.11)]">
          {/* Ornate Frame Graphic with Wax Seal (with Gold Embossed Mail Icon), Gold Border, Floral Sprigs & Bottom Star */}
          <img
            src="/invitation-10/assets/rsvp/tall_ornate_floral_rsvp_card.png?v=mail"
            alt="RSVP Invitation Card Frame"
            className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none"
            draggable={false}
          />

          {/* Inner Content Area precisely positioned:
              Using `top-[17%]` and `bottom-[14%]` anchored directly to HEIGHT so it
              starts 90px below the wax seal (which ends at 11.6%) and leaves the bottom
              star ornament (at 93.6%) completely clear and visible.
          */}
          <div className="absolute inset-x-0 top-[17%] bottom-[14%] px-[8.5%] xs:px-[9.5%] sm:px-[10.5%] flex flex-col justify-between text-center">
            {isSubmitted ? (
              /* ================= SUCCESS CONFIRMATION STATE ================= */
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="w-full h-full flex flex-col items-center justify-center py-6 px-2 space-y-3.5 relative z-10 text-center my-auto"
              >
                <div className="w-12 h-12 rounded-full bg-[#FAF0E6] border border-[#640D17]/40 flex items-center justify-center mx-auto text-[#640D17] shadow-[0_4px_16px_rgba(100,13,23,0.15)]">
                  <CheckCircle2 className="w-7 h-7 text-[#640D17]" />
                </div>

                <h3 className="font-cinzel text-2xl sm:text-3xl text-[#640D17] tracking-[0.1em] font-medium leading-tight">
                  Thank You, {formData.fullName.split(' ')[0]}!
                </h3>

                <p className="font-cormorant italic text-sm sm:text-base text-[#5C4028] leading-relaxed max-w-[240px] mx-auto">
                  {formData.attendance === 'decline'
                    ? 'Your warm wishes have been lovingly received. We will deeply miss your presence on our special day.'
                    : `Your RSVP for ${formData.guestsCount} ${
                        formData.guestsCount === 1 ? 'guest' : 'guests'
                      } has been joyfully recorded!`}
                </p>


              </motion.div>
            ) : (
              /* ================= LIVE RSVP FORM (Exact Mockup Layout with Even Spacing) ================= */
              <form
                onSubmit={handleSubmit}
                noValidate
                className="w-full h-full flex flex-col justify-between text-center relative z-10"
              >
                {/* 1. Header: RSVP Title, Star Divider & Subtitle */}
                <div className="w-full flex flex-col items-center text-center">
                  {/* RSVP Roman Serif Heading */}
                  <motion.h2
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                    className="font-cinzel text-3xl xs:text-4xl sm:text-[42px] font-normal text-[#640D17] tracking-[0.28em] leading-none mb-1.5"
                  >
                    RSVP
                  </motion.h2>

                  {/* Delicate Gold Star Rule: ── ✦ ── */}
                  <div className="flex items-center justify-center gap-2 w-full my-0.5 opacity-90">
                    <span className="w-8 sm:w-10 h-[1px] bg-gradient-to-r from-transparent via-[#C69F54]/70 to-[#C69F54]" />
                    <span className="text-[#C69F54] text-[9.5px] sm:text-[10.5px] leading-none">✦</span>
                    <span className="w-8 sm:w-10 h-[1px] bg-gradient-to-l from-transparent via-[#C69F54]/70 to-[#C69F54]" />
                  </div>

                  {/* Elegant Subtitle */}
                  <p className="font-cormorant italic text-[12.5px] xs:text-[13.5px] sm:text-[14.5px] text-[#5C4028] leading-tight max-w-[250px] sm:max-w-[270px] mx-auto mt-0.5">
                    Kindly let us know if you'll be joining our celebration.
                  </p>
                </div>

                {/* Error Notification Banner if any */}
                {errorMessage && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full p-1.5 rounded-lg bg-rose-50/95 border border-rose-200 text-rose-800 text-[11px] font-cormorant text-center"
                  >
                    {errorMessage}
                  </motion.div>
                )}

                {/* 3. Field: FULL NAME */}
                <div className="w-full flex flex-col items-start gap-1.5">
                  <div className="w-full flex items-center gap-1.5 pl-0.5 text-[#640D17]">
                    <User className="w-3.5 h-3.5 text-[#B68B49] stroke-[1.8]" />
                    <label
                      htmlFor="rsvp-fullname"
                      className="font-cinzel font-semibold tracking-[0.2em] text-[9.5px] xs:text-[10px] sm:text-[10.5px] uppercase cursor-pointer"
                    >
                      FULL NAME
                    </label>
                  </div>
                  <input
                    id="rsvp-fullname"
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.fullName}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, fullName: e.target.value }));
                      if (errorMessage) setErrorMessage('');
                    }}
                    className="w-full h-11 xs:h-12 sm:h-12.5 rounded-xl sm:rounded-2xl border border-[#D1B48C]/90 bg-[#FFFDF9]/95 px-4 font-cormorant italic text-[15px] xs:text-[16px] text-[#4A331E] placeholder:font-cormorant placeholder:italic placeholder:text-[#A5825E]/50 focus:outline-none focus:border-[#A97A47] focus:ring-1 focus:ring-[#A97A47]/25 focus:bg-white transition-all shadow-[inset_0_1px_3px_rgba(0,0,0,0.03)]"
                  />
                </div>

                {/* 4. Field: NUMBER OF GUESTS */}
                <div className="w-full flex flex-col items-start gap-1.5">
                  <div className="w-full flex items-center gap-1.5 pl-0.5 text-[#640D17]">
                    <Users className="w-3.5 h-3.5 text-[#B68B49] stroke-[1.8]" />
                    <span className="font-cinzel font-semibold tracking-[0.2em] text-[9.5px] xs:text-[10px] sm:text-[10.5px] uppercase">
                      NUMBER OF GUESTS
                    </span>
                  </div>
                  <div className="w-full h-11 xs:h-12 sm:h-12.5 rounded-xl sm:rounded-2xl border border-[#D1B48C]/90 bg-[#FFFDF9]/95 px-3.5 flex items-center justify-between shadow-[inset_0_1px_3px_rgba(0,0,0,0.03)]">
                    <button
                      type="button"
                      onClick={handleDecrement}
                      disabled={formData.guestsCount <= 1 || formData.attendance === 'decline'}
                      className="w-7.5 h-7.5 xs:w-8.5 xs:h-8.5 rounded-full border border-[#D1B48C] bg-[#FFFDF9] flex items-center justify-center text-[#B68B49] hover:text-[#640D17] hover:border-[#640D17] hover:bg-[#FAF0E6] disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer shadow-2xs"
                      aria-label="Decrease guest count"
                    >
                      <Minus className="w-3.5 h-3.5 stroke-[2]" />
                    </button>

                    <div className="w-[1px] h-5 xs:h-6 bg-[#D1B48C]/50" />

                    <span className="font-cinzel font-bold text-lg xs:text-xl sm:text-[22px] text-[#640D17] w-12 text-center select-none tabular-nums leading-none">
                      {formData.attendance === 'decline' ? 0 : formData.guestsCount}
                    </span>

                    <div className="w-[1px] h-5 xs:h-6 bg-[#D1B48C]/50" />

                    <button
                      type="button"
                      onClick={handleIncrement}
                      disabled={formData.guestsCount >= 10 || formData.attendance === 'decline'}
                      className="w-7.5 h-7.5 xs:w-8.5 xs:h-8.5 rounded-full border border-[#D1B48C] bg-[#FFFDF9] flex items-center justify-center text-[#B68B49] hover:text-[#640D17] hover:border-[#640D17] hover:bg-[#FAF0E6] disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer shadow-2xs"
                      aria-label="Increase guest count"
                    >
                      <Plus className="w-3.5 h-3.5 stroke-[2]" />
                    </button>
                  </div>
                </div>

                {/* 5. Field: ATTENDANCE (Custom Luxury Dropdown Select) */}
                <div ref={dropdownRef} className="w-full flex flex-col items-start gap-1.5 relative">
                  <div className="w-full flex items-center gap-1.5 pl-0.5 text-[#640D17]">
                    <CalendarCheck className="w-3.5 h-3.5 text-[#B68B49] stroke-[1.8] shrink-0" />
                    <label
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      className="font-cinzel font-semibold tracking-[0.2em] text-[9.5px] xs:text-[10px] sm:text-[10.5px] uppercase cursor-pointer text-left whitespace-nowrap"
                    >
                      ATTENDANCE
                    </label>
                  </div>

                  {/* Custom Dropdown Trigger Button */}
                  <div
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    role="button"
                    tabIndex={0}
                    aria-haspopup="listbox"
                    aria-expanded={isDropdownOpen}
                    className={`w-full h-11 xs:h-12 sm:h-12.5 rounded-xl sm:rounded-2xl border bg-[#FFFDF9]/95 px-4 flex items-center justify-between cursor-pointer transition-all shadow-[inset_0_1px_3px_rgba(0,0,0,0.03)] select-none ${
                      isDropdownOpen
                        ? 'border-[#A97A47] ring-1 ring-[#A97A47]/25 bg-white'
                        : 'border-[#D1B48C]/90 hover:border-[#A97A47] hover:bg-white'
                    }`}
                  >
                    {!formData.attendance ? (
                      <span className="font-cormorant italic text-[14.5px] xs:text-[15.5px] text-[#A5825E]/70">
                        Select your attendance...
                      </span>
                    ) : formData.attendance === 'accept' ? (
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-5 h-5 xs:w-5.5 xs:h-5.5 rounded-full bg-[#640D17] text-[#FFFDF9] flex items-center justify-center shadow-2xs shrink-0">
                          <Check className="w-3 h-3 xs:w-3.5 xs:h-3.5 stroke-[2.5]" />
                        </span>
                        <span className="font-cormorant italic font-bold text-[15px] xs:text-[16px] text-[#640D17] truncate">
                          Joyfully Accepts
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-5 h-5 xs:w-5.5 xs:h-5.5 rounded-full border border-[#D1B48C] bg-[#FAF4EA] text-[#8C6D4A] flex items-center justify-center shrink-0 text-xs font-serif font-bold leading-none">
                          &times;
                        </span>
                        <span className="font-cormorant italic font-medium text-[15px] xs:text-[16px] text-[#4A331E] truncate">
                          Regretfully Declines
                        </span>
                      </div>
                    )}

                    <div className="text-[#B68B49] shrink-0 ml-2">
                      <ChevronDown
                        className={`w-4 h-4 stroke-[2] transition-transform duration-300 ${
                          isDropdownOpen ? 'rotate-180 text-[#640D17]' : ''
                        }`}
                      />
                    </div>
                  </div>

                  {/* Custom Dropdown Menu Floating Popup */}
                  <AnimatePresence>
                    {isDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -4, scale: 0.98 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute left-0 right-0 top-full mt-1.5 z-50 rounded-xl sm:rounded-2xl border border-[#D1B48C] bg-[#FFFDF9] shadow-[0_12px_36px_rgba(100,13,23,0.18),0_2px_8px_rgba(209,180,140,0.25)] overflow-hidden p-1.5 flex flex-col gap-1 backdrop-blur-md"
                      >
                        {/* Option 1: Joyfully Accepts */}
                        <button
                          type="button"
                          onClick={() => {
                            setFormData((prev) => ({
                              ...prev,
                              attendance: 'accept',
                              guestsCount: prev.guestsCount > 0 ? prev.guestsCount : 1,
                            }));
                            if (errorMessage) setErrorMessage('');
                            setIsDropdownOpen(false);
                          }}
                          className={`w-full px-3.5 py-2.5 rounded-lg sm:rounded-xl flex items-center justify-between transition-all cursor-pointer text-left ${
                            formData.attendance === 'accept'
                              ? 'bg-[#FAF0E6] border border-[#D5BA8F]/70 shadow-2xs'
                              : 'hover:bg-[#FAF4EA]/80 border border-transparent'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                              formData.attendance === 'accept'
                                ? 'bg-[#640D17] text-[#FFFDF9] shadow-xs'
                                : 'bg-[#FAF0E6] text-[#640D17] border border-[#D1B48C]/70'
                            }`}>
                              <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                            </div>
                            <div className="flex flex-col">
                              <span className="font-cormorant italic font-bold text-[15px] xs:text-[16px] text-[#640D17] leading-tight">
                                Joyfully Accepts
                              </span>
                              <span className="font-cinzel text-[8px] xs:text-[8.5px] tracking-[0.16em] uppercase text-[#A5783E] mt-0.5">
                                Will attend with pleasure
                              </span>
                            </div>
                          </div>
                          {formData.attendance === 'accept' && (
                            <span className="text-[#640D17] text-xs font-bold mr-1">✦</span>
                          )}
                        </button>

                        {/* Delicate divider rule */}
                        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#D1B48C]/40 to-transparent my-0.5" />

                        {/* Option 2: Regretfully Declines */}
                        <button
                          type="button"
                          onClick={() => {
                            setFormData((prev) => ({
                              ...prev,
                              attendance: 'decline',
                              guestsCount: 0,
                            }));
                            if (errorMessage) setErrorMessage('');
                            setIsDropdownOpen(false);
                          }}
                          className={`w-full px-3.5 py-2.5 rounded-lg sm:rounded-xl flex items-center justify-between transition-all cursor-pointer text-left ${
                            formData.attendance === 'decline'
                              ? 'bg-[#FAF0E6] border border-[#D5BA8F]/70 shadow-2xs'
                              : 'hover:bg-[#FAF4EA]/80 border border-transparent'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                              formData.attendance === 'decline'
                                ? 'bg-[#5A3F26] text-[#FFFDF9] shadow-xs'
                                : 'bg-[#FAF0E6] text-[#8C6D4A] border border-[#D1B48C]/70'
                            }`}>
                              <span className="text-sm font-serif font-bold leading-none">&times;</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="font-cormorant italic font-semibold text-[14.5px] xs:text-[15.5px] text-[#4A331E] leading-tight">
                                Regretfully Declines
                              </span>
                              <span className="font-cinzel text-[8px] xs:text-[8.5px] tracking-[0.16em] uppercase text-[#8C6D4A] mt-0.5">
                                Sending blessings from afar
                              </span>
                            </div>
                          </div>
                          {formData.attendance === 'decline' && (
                            <span className="text-[#5A3F26] text-xs font-bold mr-1">✦</span>
                          )}
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* 6. Button: SEND RSVP */}
                <div className="w-full flex justify-center pt-0.5">
                  <motion.button
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    className="w-full max-w-[210px] xs:max-w-[230px] sm:max-w-[245px] py-2.5 xs:py-3 px-6 rounded-full bg-gradient-to-r from-[#640D17] via-[#7B1822] to-[#640D17] hover:from-[#520A12] hover:to-[#520A12] text-[#FFFDF9] border border-[#E5BA76]/70 shadow-[0_5px_18px_rgba(100,13,23,0.35),0_0_12px_rgba(229,186,118,0.22)] hover:shadow-[0_7px_22px_rgba(100,13,23,0.45)] transition-all flex items-center justify-center gap-2 cursor-pointer group mx-auto"
                  >
                    <Send className="w-3.5 h-3.5 text-[#FFFDF9] -rotate-12 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                    <span className="font-montserrat font-bold text-[10px] xs:text-[11px] sm:text-[11.5px] tracking-[0.22em] text-[#FFFDF9] uppercase">
                      SEND RSVP
                    </span>
                  </motion.button>
                </div>
              </form>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default RsvpSection;
