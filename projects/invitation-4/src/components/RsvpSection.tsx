import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { CheckCircle2, ChevronDown, MessageCircle } from 'lucide-react';

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1] as const },
};

export const RsvpSection: React.FC = () => {
  const [formData, setFormData] = useState({
    guestName: '',
    guestCount: '1',
    message: '',
  });

  const [isSelectOpen, setIsSelectOpen] = useState(false);
  const [isCustom, setIsCustom] = useState(false);
  const [customCount, setCustomCount] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const guestOptions = [
    { value: '1', label: '1 Guest' },
    { value: '2', label: '2 Guests' },
    { value: '3', label: '3 Guests' },
    { value: '4', label: '4 Guests' },
    { value: '5', label: '5 Guests' },
    { value: 'custom', label: 'Custom' },
  ];

  // Close dropdown on outside click
  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('#guest-select-container')) {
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.guestName.trim()) return;

    confetti({
      particleCount: 85,
      spread: 70,
      origin: { y: 0.65 },
      colors: ['#0C1B2E', '#C5A059', '#EAD8AE', '#D4AF37', '#FAF5EB'],
    });

    setSubmitted(true);
  };

  const currentGuestLabel = isCustom
    ? customCount ? `${customCount} ${parseInt(customCount) === 1 ? 'Guest' : 'Guests'}` : 'Custom Count'
    : `${formData.guestCount} ${formData.guestCount === '1' ? 'Guest' : 'Guests'}`;

  const whatsappMessage = encodeURIComponent(
    `Hello M. Asan Abbas & H. Ayisha Safa!\n\nRSVP Confirmation for Wedding Ceremony on Sunday, 15 November 2026 at Geo Palace Marriage Hall, Pudukottai:\n• Name: ${formData.guestName}\n• Guests: ${currentGuestLabel}\n${formData.message ? `• Message: "${formData.message}"` : ''}\n\nWarmest regards!`
  );

  return (
    <section id="rsvp" className="relative w-full bg-[#0A3056] pt-24 min-[380px]:pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 flex justify-center overflow-hidden">
      {/* ============================================================ */}
      {/* Background Image: Original Navy Gold Corner Mandala         */}
      {/* ============================================================ */}
      <img
        src="/invitation-4/assets/navy_mandala_bg.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none z-0"
      />

      {/* Centered Editorial Container matching Canva portrait card */}
      <motion.div
        {...reveal}
        className="relative z-10 w-full max-w-[420px] mx-auto flex flex-col items-center select-none"
      >
        {/* ============================================================ */}
        {/* 1. Header Typography with RSVP Gold Line Badge              */}
        {/* ============================================================ */}
        <div className="flex items-center justify-center gap-3 w-full mb-3">
          <div className="w-10 sm:w-14 h-[1px] bg-[#C5A059]" />
          <span className="font-manrope text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.3em] text-[#C5A059]">
            RSVP
          </span>
          <div className="w-10 sm:w-14 h-[1px] bg-[#C5A059]" />
        </div>

        <h2 className="font-playfair text-[38px] min-[380px]:text-[44px] sm:text-[48px] font-medium text-[#FFFDF9] leading-[1.06] tracking-tight text-center m-0 drop-shadow-md">
          We’ve saved<br />you a place.
        </h2>

        <p className="font-cormorant text-[15.5px] min-[380px]:text-[17px] sm:text-[18px] text-[#E2E8F0] tracking-wide text-center mt-2.5 mb-6 sm:mb-8 font-normal">
          Celebrate this beautiful beginning with us.
        </p>

        {/* ============================================================ */}
        {/* 2. Form Card: Cream Paper with Double Gold Line Frame        */}
        {/* ============================================================ */}
        <div className="w-full bg-[#FAF5EB] rounded-none border-[1.5px] border-[#C5A059] p-4.5 min-[380px]:p-5 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.55)] relative text-left">
          {/* Inner Inset Hairline Border */}
          <div className="absolute inset-1.5 border border-[#C5A059]/40 pointer-events-none" />

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center text-center py-6 px-2 relative z-10"
            >
              <div className="w-12 h-12 rounded-full bg-[#FAF5EB] border-2 border-[#C5A059] flex items-center justify-center text-[#8C6D2B] mb-3 shadow-sm">
                <CheckCircle2 className="w-6 h-6 text-[#8C6D2B]" />
              </div>
              <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-[#0C1B2E] leading-snug">
                Thank You, {formData.guestName}!
              </h3>
              <p className="font-cormorant italic text-[16px] text-[#556778] mt-1.5 mb-5 max-w-[280px]">
                Your RSVP response has been received. We eagerly look forward to celebrating together at SM Palace!
              </p>

              <a
                href={`https://wa.me/?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="relative w-full flex items-center justify-center gap-2.5 py-3.5 px-4 bg-gradient-to-r from-[#0C1B2E] via-[#162D4A] to-[#0C1B2E] border-[1.5px] border-[#C5A059] text-[#FFFDF9] text-xs font-cinzel font-bold uppercase tracking-[0.18em] transition-all shadow-md hover:shadow-lg active:scale-[0.98] group overflow-hidden"
              >
                <div className="absolute inset-1 border border-[#C5A059]/40 pointer-events-none group-hover:border-[#C5A059]/80 transition-colors" />
                <MessageCircle className="w-4 h-4 text-[#25D366] relative z-10" />
                <span className="relative z-10 text-[#F5E8CB] group-hover:text-white transition-colors">Share via WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-4 text-xs text-[#8C6D2B] underline font-manrope cursor-pointer hover:text-[#0C1B2E] transition-colors"
              >
                Edit RSVP response
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col space-y-3.5 min-[380px]:space-y-4 relative z-10">
              {/* Field 1: Your name */}
              <div>
                <label className="block font-playfair text-[16px] min-[380px]:text-[17px] font-bold text-[#0C1B2E] mb-1.5">
                  Your name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={formData.guestName}
                  onChange={(e) => setFormData({ ...formData, guestName: e.target.value })}
                  className="w-full h-11 px-3.5 bg-[#FAF5EB] rounded-none border border-[#C5A059]/80 text-[#0C1B2E] placeholder-[#8C9DAE] text-[14px] font-manrope focus:outline-none focus:border-[#0C1B2E] focus:ring-1 focus:ring-[#0C1B2E] transition-colors"
                />
              </div>

              {/* Field 2: Number of guests (Custom Minimal Select Dropdown) */}
              <div id="guest-select-container" className="relative">
                <label className="block font-playfair text-[16px] min-[380px]:text-[17px] font-bold text-[#0C1B2E] mb-1.5">
                  Number of guests
                </label>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsSelectOpen((prev) => !prev)}
                    aria-haspopup="listbox"
                    aria-expanded={isSelectOpen}
                    className={`w-full h-11 px-3.5 bg-[#FAF5EB] rounded-none border text-[14px] font-manrope flex items-center justify-between transition-all cursor-pointer ${
                      isSelectOpen
                        ? 'border-[#0C1B2E] ring-1 ring-[#0C1B2E] shadow-sm'
                        : 'border-[#C5A059]/80 hover:border-[#C5A059]'
                    }`}
                  >
                    <span className="font-semibold text-[#0C1B2E] truncate">
                      {currentGuestLabel}
                    </span>
                    <motion.div
                      animate={{ rotate: isSelectOpen ? 180 : 0 }}
                      transition={{ duration: 0.2, ease: 'easeInOut' }}
                      className="text-[#8C6D2B] flex-shrink-0 ml-2"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.div>
                  </button>

                  {/* Minimal Dropdown Options Menu */}
                  {isSelectOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.15, ease: 'easeOut' }}
                      role="listbox"
                      className="absolute left-0 right-0 top-full mt-1 z-40 bg-[#FFFDF9] border border-[#C5A059] shadow-[0_12px_28px_rgba(12,27,46,0.22)] overflow-hidden"
                    >
                      <div className="py-1">
                        {guestOptions.map((opt) => {
                          const isSelected = opt.value === 'custom'
                            ? isCustom
                            : !isCustom && formData.guestCount === opt.value;
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              onClick={() => {
                                if (opt.value === 'custom') {
                                  setIsCustom(true);
                                } else {
                                  setIsCustom(false);
                                  setFormData({ ...formData, guestCount: opt.value });
                                }
                                setIsSelectOpen(false);
                              }}
                              className={`w-full px-3.5 py-2 flex items-center justify-between text-left transition-colors cursor-pointer text-[13.5px] font-manrope ${
                                isSelected
                                  ? 'bg-[#C5A059]/20 text-[#0C1B2E] font-semibold'
                                  : 'hover:bg-[#C5A059]/10 text-[#2C3E50]'
                              }`}
                            >
                              <span>{opt.label}</span>
                              {isSelected && (
                                <span className="text-[#8C6D2B] text-xs font-bold">
                                  ✦
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Custom count input if custom is selected */}
                {isCustom && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-2"
                  >
                    <input
                      type="number"
                      min="1"
                      max="100"
                      autoFocus
                      placeholder="Enter number of guests (e.g. 6)"
                      value={customCount}
                      onChange={(e) => {
                        const val = e.target.value;
                        setCustomCount(val);
                        setFormData({ ...formData, guestCount: val || '1' });
                      }}
                      className="w-full h-10 px-3.5 bg-[#FAF5EB] rounded-none border border-[#C5A059] text-[#0C1B2E] placeholder-[#8C9DAE] text-[13.5px] font-manrope focus:outline-none focus:border-[#0C1B2E] focus:ring-1 focus:ring-[#0C1B2E] transition-colors"
                    />
                  </motion.div>
                )}
              </div>

              {/* Field 3: Your wishes */}
              <div>
                <label className="block font-playfair text-[16px] min-[380px]:text-[17px] font-bold text-[#0C1B2E] mb-1.5">
                  Your wishes
                </label>
                <textarea
                  rows={3}
                  placeholder="Share your wishes for the couple"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full p-3 bg-[#FAF5EB] rounded-none border border-[#C5A059]/80 text-[#0C1B2E] placeholder-[#8C9DAE] text-[14px] font-manrope focus:outline-none focus:border-[#0C1B2E] focus:ring-1 focus:ring-[#0C1B2E] transition-colors resize-none"
                />
              </div>

              {/* Submit Button: Luxury Royal SEND RSVP */}
              <button
                type="submit"
                className="relative w-full h-12 min-[380px]:h-13 mt-2 bg-gradient-to-r from-[#0C1B2E] via-[#162D4A] to-[#0C1B2E] border-[1.5px] border-[#C5A059] text-[#FFFDF9] font-cinzel font-bold text-[13.5px] min-[380px]:text-[14.5px] tracking-[0.24em] uppercase flex items-center justify-center gap-3 transition-all duration-300 shadow-[0_8px_25px_rgba(12,27,46,0.35),0_0_15px_rgba(197,160,89,0.2)] hover:shadow-[0_12px_32px_rgba(12,27,46,0.5),0_0_24px_rgba(197,160,89,0.4)] active:scale-[0.985] cursor-pointer overflow-hidden group"
              >
                {/* Inner hairline gold frame */}
                <div className="absolute inset-1 border border-[#C5A059]/40 pointer-events-none group-hover:border-[#C5A059]/80 transition-colors" />

                {/* Subtle metallic sheen sweep */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-[#C5A059]/20 to-transparent pointer-events-none" />

                {/* Button Content */}
                <span className="relative z-10 text-[#C5A059] text-xs">✦</span>
                <span className="relative z-10 text-[#F5E8CB] group-hover:text-white transition-colors">
                  SEND RSVP
                </span>
                <span className="relative z-10 text-[#D4AF37] text-base leading-none transform group-hover:translate-x-1.5 transition-transform duration-300">
                  →
                </span>
              </button>
            </form>
          )}
        </div>

        {/* ============================================================ */}
        {/* 3. Bottom Flourish & Sign-off: With love, M. Asan Abbas & H. Ayisha Safa */}
        {/* ============================================================ */}
        <div className="flex items-center justify-center gap-2.5 mt-7 mb-2.5">
          <div className="w-10 sm:w-14 h-[1px] bg-[#C5A059]/70" />
          <div className="w-1.5 h-1.5 rotate-45 bg-[#C5A059]" />
          <div className="w-10 sm:w-14 h-[1px] bg-[#C5A059]/70" />
        </div>

        <p className="font-cormorant italic text-[17px] min-[380px]:text-[19px] sm:text-[20px] text-[#FFFDF9] text-center m-0">
          With love, M. Asan Abbas &amp; H. Ayisha Safa
        </p>
      </motion.div>
    </section>
  );
};
