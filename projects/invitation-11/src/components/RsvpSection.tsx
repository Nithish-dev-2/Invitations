import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Minus, Plus, Check, Send, CheckCircle2 } from 'lucide-react';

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

  useEffect(() => {
    const saved = localStorage.getItem('wedding_rsvp_suthaparan_krishobana');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setFormData(parsed);
        setIsSubmitted(true);
      } catch (e) {
        console.error(e);
      }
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

    // Festive burgundy & gold confetti shower matching the opening wax seal theme
    if (formData.attendance === 'accept') {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.68 },
          colors: ['#640D17', '#B68B49', '#E5BA76', '#FAF6EE', '#FFFFFF'],
        });
      } catch {
        // Ignore confetti error
      }
    }
  };

  const handleEdit = () => {
    setIsSubmitted(false);
  };

  return (
    <section
      id="rsvp"
      className="relative py-18 sm:py-26 px-4 overflow-hidden select-none flex flex-col items-center justify-center bg-[#EFE3D7]"
      style={{
        backgroundImage: "url('/invitation-11/assets/opening/ivory-envelope-backplate.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* 1. Exact Warm Ambient Sunlit Wash (Matching Opening Envelope Backdrop) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(255, 238, 205, 0.48) 0%, rgba(250, 225, 185, 0.22) 50%, transparent 80%)',
        }}
      />

      {/* 2. Gentle Diagonal Sunbeam Highlights (Matching Opening Envelope) */}
      <div
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          background:
            'linear-gradient(135deg, rgba(255, 255, 255, 0.55) 0%, rgba(255, 235, 195, 0.20) 35%, transparent 70%)',
        }}
      />

      {/* 3. Smooth continuous color transitions: Top meets Timeline; Bottom meets Footer */}
      <div
        className="absolute inset-x-0 top-0 h-24 sm:h-32 pointer-events-none z-10"
        style={{
          background:
            'linear-gradient(to bottom, #FAF7F1 0%, rgba(250, 247, 241, 0.7) 45%, transparent 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-24 sm:h-32 pointer-events-none z-10"
        style={{
          background:
            'linear-gradient(to bottom, transparent 0%, rgba(250, 246, 238, 0.75) 50%, #FAF6EE 100%)',
        }}
      />

      {/* Main Centered RSVP Card with Double Gold Border & Opening Theme Styling */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 35 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-[375px] sm:max-w-[420px] mx-auto rounded-3xl border-2 border-[#C69F54]/85 bg-[#FFFDF9]/92 backdrop-blur-[4px] p-6 sm:p-8 shadow-[0_18px_50px_rgba(101,15,32,0.10),0_0_30px_rgba(229,186,118,0.20)] text-center flex flex-col items-center"
      >
        {/* Subtle inner framing border for stationery elegance */}
        <div className="absolute inset-2 sm:inset-2.5 rounded-[22px] border border-[#C69F54]/30 pointer-events-none" />

        {isSubmitted ? (
          /* ================= SUCCESS CONFIRMATION STATE ================= */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="py-6 space-y-4 w-full flex flex-col items-center text-center relative z-10"
          >
            <div className="w-14 h-14 rounded-full bg-[#FAF0E6] border border-[#640D17]/40 flex items-center justify-center mx-auto text-[#640D17] shadow-[0_4px_16px_rgba(100,13,23,0.15)]">
              <CheckCircle2 className="w-8 h-8 text-[#640D17]" />
            </div>

            <h3 className="font-cinzel text-3xl sm:text-4xl text-[#640D17] tracking-[0.1em] font-medium leading-tight">
              Thank You, {formData.fullName.split(' ')[0]}!
            </h3>

            <p className="font-cormorant text-base sm:text-lg text-[#5C4028] leading-relaxed max-w-xs mx-auto">
              {formData.attendance === 'decline'
                ? 'Your warm wishes have been lovingly received. We will deeply miss your presence on our special day.'
                : `Your RSVP for ${formData.guestsCount} ${
                    formData.guestsCount === 1 ? 'guest' : 'guests'
                  } has been joyfully recorded!`}
            </p>

            <button
              type="button"
              onClick={handleEdit}
              className="mt-4 inline-flex items-center gap-1.5 px-5 py-2 text-xs font-cormorant tracking-[0.2em] uppercase text-[#B68B49] hover:text-[#640D17] transition-colors underline underline-offset-4 decoration-[#B68B49]/60 cursor-pointer"
            >
              Update or Change Response
            </button>
          </motion.div>
        ) : (
          /* ================= LIVE RSVP FORM (100% Center Aligned) ================= */
          <form onSubmit={handleSubmit} noValidate className="flex flex-col items-center text-center w-full relative z-10">
            {/* Decorative Gold Star Flourish matching Opening Theme */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex items-center justify-center gap-3 mb-2.5"
            >
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="w-8 sm:w-12 h-[1px] bg-gradient-to-r from-transparent via-[#C69F54]/70 to-[#C69F54] origin-right"
              />
              <motion.span
                initial={{ rotate: -90, scale: 0 }}
                whileInView={{ rotate: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.34, 1.56, 0.64, 1] }}
                className="text-[#C69F54] text-xs leading-none"
              >
                ✦
              </motion.span>
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="w-8 sm:w-12 h-[1px] bg-gradient-to-l from-transparent via-[#C69F54]/70 to-[#C69F54] origin-left"
              />
            </motion.div>

            {/* 1. Classical Roman Serif RSVP Heading with Tracking Expand */}
            <motion.h2
              initial={{ opacity: 0, scale: 0.9, letterSpacing: '0.14em', y: 15 }}
              whileInView={{ opacity: 1, scale: 1, letterSpacing: '0.26em', y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
              className="font-cinzel text-4xl sm:text-[44px] font-semibold text-[#640D17] leading-none mb-2.5 drop-shadow-xs"
            >
              RSVP
            </motion.h2>

            {/* 2. Intro Subtitle (Center Aligned) */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, delay: 0.12, ease: 'easeOut' }}
              className="font-cormorant text-sm sm:text-base text-[#5C4028] leading-relaxed max-w-[290px] mx-auto mb-2 font-normal text-center"
            >
              Kindly let us know if you'll be joining our celebration.
            </motion.p>

            {/* 3. RSVP Deadline Notice in Antique Gold (Center Aligned) */}
            <motion.p
              initial={{ opacity: 0, letterSpacing: '0.16em', y: 10 }}
              whileInView={{ opacity: 1, letterSpacing: '0.24em', y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, delay: 0.2, ease: 'easeOut' }}
              className="font-cormorant font-semibold uppercase text-[11px] sm:text-[12px] text-[#B68B49] leading-tight mb-5 sm:mb-6 drop-shadow-2xs text-center"
            >
              PLEASE RSVP BY 15TH NOVEMBER 2026
            </motion.p>

            {/* Error Message if any */}
            {errorMessage && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-[320px] mx-auto p-2.5 mb-4 rounded-xl bg-rose-50/90 border border-rose-200 text-rose-800 text-xs font-cormorant text-center"
              >
                {errorMessage}
              </motion.div>
            )}

            {/* 4. FIELD: FULL NAME (Left-aligned label and left-aligned text input) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, delay: 0.28, ease: 'easeOut' }}
              className="w-full max-w-[320px] flex flex-col items-start text-left mb-4 sm:mb-5"
            >
              <label
                htmlFor="rsvp-fullname"
                className="block font-cormorant font-semibold uppercase tracking-[0.24em] text-[11px] sm:text-[12px] text-[#B68B49] mb-1.5 text-left pl-1"
              >
                FULL NAME
              </label>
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
                className="w-full rounded-2xl border border-[#C69F54]/60 bg-[#FFFDF9] px-4 py-2.5 sm:py-3 font-cormorant text-base sm:text-[17px] text-[#4A331E] text-left placeholder:text-left placeholder:text-[#A5825E]/40 focus:outline-none focus:border-[#A97A47] focus:ring-1 focus:ring-[#A97A47]/25 focus:bg-white transition-all shadow-2xs"
              />
            </motion.div>

            {/* 5. FIELD: NUMBER OF GUESTS (Left-aligned label, + - Stepper alone centered) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, delay: 0.36, ease: 'easeOut' }}
              className="w-full max-w-[320px] flex flex-col items-start mb-5 sm:mb-6"
            >
              <label className="block font-cormorant font-semibold uppercase tracking-[0.24em] text-[11px] sm:text-[12px] text-[#B68B49] mb-2 text-left pl-1">
                NUMBER OF GUESTS
              </label>
              <div className="w-full flex items-center justify-center gap-4 my-1">
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  type="button"
                  onClick={handleDecrement}
                  disabled={formData.guestsCount <= 1 || formData.attendance === 'decline'}
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#C69F54]/70 bg-[#FAF5ED] flex items-center justify-center text-[#B68B49] hover:text-[#640D17] hover:border-[#640D17] hover:bg-[#FAF0E6] disabled:opacity-35 disabled:hover:bg-transparent transition-all cursor-pointer select-none"
                  aria-label="Decrease guest count"
                >
                  <Minus className="w-4 h-4 stroke-[2]" />
                </motion.button>

                {/* Classical Stately Numeral in Cinzel Roman Serif */}
                <motion.span
                  key={formData.attendance === 'decline' ? '0' : formData.guestsCount}
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                  className="font-cinzel font-semibold text-2xl sm:text-[27px] text-[#640D17] w-12 text-center select-none tabular-nums leading-none inline-block"
                >
                  {formData.attendance === 'decline' ? 0 : formData.guestsCount}
                </motion.span>

                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  type="button"
                  onClick={handleIncrement}
                  disabled={formData.guestsCount >= 10 || formData.attendance === 'decline'}
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#C69F54]/70 bg-[#FAF5ED] flex items-center justify-center text-[#B68B49] hover:text-[#640D17] hover:border-[#640D17] hover:bg-[#FAF0E6] disabled:opacity-35 disabled:hover:bg-transparent transition-all cursor-pointer select-none"
                  aria-label="Increase guest count"
                >
                  <Plus className="w-4 h-4 stroke-[2]" />
                </motion.button>
              </div>
            </motion.div>

            {/* 6. FIELD: KINDLY INDICATE YOUR ATTENDANCE (Left-aligned label and left-faced options) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, delay: 0.44, ease: 'easeOut' }}
              className="w-full max-w-[320px] flex flex-col items-start mb-6 sm:mb-7"
            >
              <label className="block font-cormorant font-bold uppercase tracking-[0.24em] text-[10.5px] sm:text-[11.5px] text-[#B68B49] mb-2.5 text-left pl-1">
                KINDLY INDICATE YOUR ATTENDANCE
              </label>

              {/* Attendance Box: Left-faced options with aligned checkboxes */}
              <div className="w-full rounded-2xl border border-[#C69F54]/60 bg-[#FFFDF9] overflow-hidden divide-y divide-[#EBDDC5]/80 shadow-2xs">
                {/* Option 1: Joyfully Accepts */}
                <button
                  type="button"
                  onClick={handleSelectAccept}
                  className={`w-full flex items-center justify-start gap-3.5 px-5 sm:px-6 py-3.5 sm:py-4 text-left transition-colors select-none cursor-pointer ${
                    formData.attendance === 'accept'
                      ? 'bg-[#FAF0E6]'
                      : 'hover:bg-[#FAF5ED]'
                  }`}
                  aria-pressed={formData.attendance === 'accept'}
                >
                  <div
                    className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all shrink-0 ${
                      formData.attendance === 'accept'
                        ? 'bg-[#A97A47] border-[#A97A47]'
                        : 'bg-white/90 border-[#C69F54]/70'
                    }`}
                  >
                    {formData.attendance === 'accept' && (
                      <Check className="w-3.5 h-3.5 text-[#FFFDF9] stroke-[2.5]" />
                    )}
                  </div>
                  <span
                    className={`font-cormorant text-[16.5px] sm:text-[17.5px] leading-none transition-colors ${
                      formData.attendance === 'accept'
                        ? 'text-[#8C6538] font-semibold'
                        : 'text-[#4A331E] font-medium'
                    }`}
                  >
                    Joyfully Accepts
                  </span>
                </button>

                {/* Option 2: Regretfully Declines */}
                <button
                  type="button"
                  onClick={handleSelectDecline}
                  className={`w-full flex items-center justify-start gap-3.5 px-5 sm:px-6 py-3.5 sm:py-4 text-left transition-colors select-none cursor-pointer ${
                    formData.attendance === 'decline'
                      ? 'bg-[#FAF0E6]'
                      : 'hover:bg-[#FAF5ED]'
                  }`}
                  aria-pressed={formData.attendance === 'decline'}
                >
                  <div
                    className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all shrink-0 ${
                      formData.attendance === 'decline'
                        ? 'bg-[#A97A47] border-[#A97A47]'
                        : 'bg-white/90 border-[#C69F54]/70'
                    }`}
                  >
                    {formData.attendance === 'decline' && (
                      <Check className="w-3.5 h-3.5 text-[#FFFDF9] stroke-[2.5]" />
                    )}
                  </div>
                  <span
                    className={`font-cormorant text-[16.5px] sm:text-[17.5px] leading-none transition-colors ${
                      formData.attendance === 'decline'
                        ? 'text-[#8C6538] font-semibold'
                        : 'text-[#4A331E] font-medium'
                    }`}
                  >
                    Regretfully Declines
                  </span>
                </button>
              </div>
            </motion.div>

            {/* 7. SUBMIT BUTTON: Warm Golden Bronze Button matching Hero Text Tone (#A97A47) */}
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex justify-center mt-1 mb-1"
            >
              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                type="submit"
                className="w-full max-w-[275px] sm:max-w-[300px] py-3.5 px-6 rounded-full bg-[#A97A47] hover:bg-[#946938] text-[#FFFDF9] font-montserrat text-xs sm:text-[12.5px] uppercase tracking-[0.22em] font-semibold shadow-[0_8px_25px_rgba(169,122,71,0.32),0_0_15px_rgba(229,186,118,0.22)] hover:shadow-[0_10px_30px_rgba(169,122,71,0.45),0_0_20px_rgba(229,186,118,0.30)] transition-all flex items-center justify-center gap-2.5 cursor-pointer group mx-auto"
              >
                <Send className="w-4 h-4 text-[#FFFDF9] -rotate-12 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                <span>SEND RSVP</span>
              </motion.button>
            </motion.div>
          </form>
        )}
      </motion.div>
    </section>
  );
};

export default RsvpSection;
