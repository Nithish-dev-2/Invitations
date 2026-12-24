import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ArrowRight, CheckCircle2, MessageCircle, Minus, Plus } from 'lucide-react';

export const RsvpSection: React.FC = () => {
  const [formData, setFormData] = useState({
    guestName: '',
    attendance: 'attending' as 'attending' | 'declined',
    guestCount: 1,
    vegetarianCount: 0,
    vegetarianGuests: '',
    allergyCount: 0,
    allergyGuests: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.guestName.trim()) return;

    if (formData.attendance === 'attending') {
      confetti({
        particleCount: 85,
        spread: 75,
        origin: { y: 0.65 },
        colors: ['#DFBE82', '#F7EEDB', '#0D223B', '#FFFFFF', '#C5A059'],
      });
    }

    setSubmitted(true);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Venu & Dhivya!\n\nRSVP Confirmation for Wedding Reception on Saturday, 20 March 2027:\n• Guest(s): ${formData.guestName}\n• Attendance: ${formData.attendance === 'attending' ? 'Accept with Pleasure ❤️' : 'Regretfully Decline'}${formData.attendance === 'attending' ? `\n• Guests: ${formData.guestCount}` : ''}${formData.attendance === 'attending' && formData.vegetarianCount > 0 ? `\n• Vegetarian (${formData.vegetarianCount}): ${formData.vegetarianGuests.trim() || 'Yes'}` : ''}${formData.attendance === 'attending' && (formData.allergyCount > 0 || formData.allergyGuests.trim()) ? `\n• Allergies${formData.allergyCount > 0 ? ` (${formData.allergyCount})` : ''}: ${formData.allergyGuests.trim() || 'Yes'}` : ''}\n\nWarmest wishes!`
  );

  return (
    <section
      id="rsvp-section"
      className="relative w-full pt-14 pb-14 sm:pt-16 sm:pb-16 select-none overflow-hidden bg-[#030D1B]"
    >
      {/* 1. Full-Bleed Stationery Border Background: Navy Watercolor Botanical Corners */}
      <img
        src="/invitation-2/assets/navy_botanical_corners_rsvp_bg.webp"
        alt="RSVP Botanical Background"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none z-0"
      />

      {/* Seamless top fade from Venue Section */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-28 sm:h-36 bg-gradient-to-b from-[#030D1B] via-[#030D1B]/50 to-transparent pointer-events-none z-[5]"
      />

      {/* Seamless bottom fade into next section */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-24 sm:h-32 bg-gradient-to-b from-transparent via-[#030D1B]/60 to-[#030D1B] pointer-events-none z-[5]"
      />

      {/* ================= A. TOP HEADER ================= */}
      <div className="relative z-10 px-6 text-center pointer-events-none flex flex-col items-center mb-4 sm:mb-5">
        <p className="font-cormorant text-[13px] sm:text-[14px] text-[#DFBE82] italic font-normal tracking-wide leading-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          We look forward to celebrating with you
        </p>
        <h2 className="font-cormorant text-[34px] sm:text-[40px] font-bold text-[#F7EEDB] leading-none tracking-[0.08em] mt-1 sm:mt-1.5 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
          RSVP
        </h2>
        <p className="font-cormorant text-[11.5px] sm:text-[12.5px] italic text-[#DFBE82]/90 font-normal tracking-wide leading-tight mt-1 drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
          by 1 February 2027
        </p>
      </div>

      {/* ================= B. SEPARATED ORNATE CARD FRAME & FORM ================= */}
      <div className="relative z-10 mx-[3.2%] flex flex-col">
        {/* The Card Frame Asset: Ornate Navy and Gold Empty Frame */}
        <img
          src="/invitation-2/assets/ornate_navy_gold_rsvp_card_frame.webp"
          alt="RSVP Card Frame"
          className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none z-0 drop-shadow-[0_12px_32px_rgba(0,0,0,0.6)]"
        />

        {/* Content inside the card - balanced padding snugly inside the ornate gold border */}
        <div className="relative z-10 w-full px-[11%] sm:px-[11.5%] pt-[42px] pb-[44px] sm:pt-[48px] sm:pb-[50px] flex flex-col justify-center">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center text-center py-2 px-3"
            >
              <div className="w-12 h-12 rounded-full bg-[#DFBE82]/15 border border-[#DFBE82]/50 flex items-center justify-center text-[#DFBE82] mb-2.5 shadow-md">
                <CheckCircle2 className="w-6 h-6 text-[#DFBE82]" />
              </div>
              <h3 className="font-cormorant text-[22px] sm:text-[25px] font-bold text-[#F7EEDB] leading-snug drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">
                Thank You, {formData.guestName}!
              </h3>
              <p className="font-cormorant text-[13.5px] sm:text-[14.5px] text-[#DFBE82] italic mt-1 mb-4 leading-relaxed">
                {formData.attendance === 'attending'
                  ? 'We are delighted you will celebrate our wedding reception with us!'
                  : 'Thank you for letting us know. Your warm wishes remain with us!'}
              </p>

              {/* Confirm via WhatsApp */}
              <a
                href={`https://wa.me/?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center space-x-2 py-2 px-3.5 rounded-xl bg-[#25D366] hover:bg-[#20BE5C] text-white text-xs font-montserrat font-bold tracking-wide transition-all shadow-md active:scale-[0.99]"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Share via WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-3 text-[11px] text-[#DFBE82]/80 underline font-montserrat cursor-pointer hover:text-[#F7EEDB] transition-colors"
              >
                Edit RSVP response
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col space-y-3 sm:space-y-3.5">
              {/* 1. Name */}
              <div>
                <label className="block font-cormorant text-[13px] sm:text-[14px] font-bold text-[#F7EEDB] leading-none mb-1.5 text-left">
                  Name of Guest(s) <span className="text-[#DFBE82]">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Please include names of all guests"
                  value={formData.guestName}
                  onChange={(e) => setFormData({ ...formData, guestName: e.target.value })}
                  className="w-full h-9 sm:h-10 px-2.5 sm:px-3 py-1 rounded-lg border border-[#DFBE82]/40 bg-[#081526]/85 text-[#F7EEDB] placeholder-[#DFBE82]/40 text-[12.5px] sm:text-[13.5px] font-cormorant font-medium focus:outline-none focus:ring-1.5 focus:ring-[#DFBE82]/70 focus:border-[#DFBE82] shadow-[inset_0_1px_3px_rgba(0,0,0,0.4)] transition-colors"
                />
              </div>

              {/* 2. Attendance */}
              <div>
                <label className="block font-cormorant text-[13px] sm:text-[14px] font-bold text-[#F7EEDB] leading-none mb-1.5 text-left">
                  Attendance <span className="text-[#DFBE82]">*</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {/* Accept with Pleasure */}
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, attendance: 'attending' })}
                    className={`min-h-[38px] sm:min-h-[40px] py-1 px-1.5 rounded-xl border-[1.5px] transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer active:scale-[0.98] ${
                      formData.attendance === 'attending'
                        ? 'bg-[#0D223B] border-[#DFBE82] text-[#F7EEDB] shadow-[0_4px_14px_rgba(0,0,0,0.5)] ring-1 ring-[#DFBE82]/40'
                        : 'bg-[#081526]/80 border-[#DFBE82]/30 text-[#DFBE82]/70 hover:bg-[#0D223B]/60 hover:border-[#DFBE82]/50'
                    }`}
                  >
                    <svg viewBox="0 0 32 28" className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" fill="none">
                      <path
                        d="M16 24 C12 20 3 15 3 8.5 C3 4 7 1.5 10.5 1.5 C12.8 1.5 14.5 2.5 16 4.5 C17.5 2.5 19.2 1.5 21.5 1.5 C25 1.5 29 4 29 8.5 C29 15 20 20 16 24 Z"
                        fill={formData.attendance === 'attending' ? '#DFBE82' : 'transparent'}
                        stroke={formData.attendance === 'attending' ? '#DFBE82' : '#DFBE82'}
                        strokeWidth="1.5"
                      />
                    </svg>
                    <span className={`text-[11px] sm:text-[12px] font-cormorant font-bold whitespace-nowrap tracking-tight ${
                      formData.attendance === 'attending' ? 'text-[#F7EEDB]' : 'text-[#DFBE82]/70'
                    }`}>
                      Accept with Pleasure
                    </span>
                  </button>

                  {/* Regretfully Decline */}
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, attendance: 'declined' })}
                    className={`min-h-[38px] sm:min-h-[40px] py-1 px-1.5 rounded-xl border-[1.5px] transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer active:scale-[0.98] ${
                      formData.attendance === 'declined'
                        ? 'bg-[#2A1D20] border-[#DFBE82] text-[#F7EEDB] shadow-[0_4px_14px_rgba(0,0,0,0.5)] ring-1 ring-[#DFBE82]/40'
                        : 'bg-[#081526]/80 border-[#DFBE82]/30 text-[#DFBE82]/70 hover:bg-[#0D223B]/60 hover:border-[#DFBE82]/50'
                    }`}
                  >
                    <svg viewBox="0 0 32 28" className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" fill="none">
                      <path
                        d="M16 24 C12 20 3 15 3 8.5 C3 4 7 1.5 10.5 1.5 C12.8 1.5 14.5 2.5 16 4.5 C17.5 2.5 19.2 1.5 21.5 1.5 C25 1.5 29 4 29 8.5 C29 15 20 20 16 24 Z"
                        fill={formData.attendance === 'declined' ? '#DFBE82' : 'transparent'}
                        stroke={formData.attendance === 'declined' ? '#DFBE82' : '#DFBE82'}
                        strokeWidth="1.5"
                      />
                    </svg>
                    <span className={`text-[11px] sm:text-[12px] font-cormorant font-bold whitespace-nowrap tracking-tight ${
                      formData.attendance === 'declined' ? 'text-[#F7EEDB]' : 'text-[#DFBE82]/70'
                    }`}>
                      Regretfully Decline
                    </span>
                  </button>
                </div>
              </div>

              {/* 3. Number of Guests (Shown when attending) */}
              {formData.attendance === 'attending' && (
                <div>
                  <label className="block font-cormorant text-[13px] sm:text-[14px] font-bold text-[#F7EEDB] leading-none mb-1.5 text-left">
                    Number of Guests
                  </label>
                  <div className="w-full h-9 sm:h-10 rounded-lg border border-[#DFBE82]/40 bg-[#081526]/85 flex items-center p-0.5 overflow-hidden shadow-[inset_0_1px_3px_rgba(0,0,0,0.4)]">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, guestCount: Math.max(1, formData.guestCount - 1) })}
                      className="w-8 sm:w-9 h-full flex items-center justify-center rounded-md border border-[#DFBE82]/30 bg-[#0D223B]/80 text-[#DFBE82] hover:bg-[#122A47] active:scale-95 transition-all cursor-pointer"
                      aria-label="Decrease guest count"
                    >
                      <Minus className="w-3 h-3 text-[#DFBE82]" strokeWidth={2.2} />
                    </button>
                    <span className="flex-1 text-center font-cinzel text-[14px] sm:text-[15px] font-bold text-[#F7EEDB] select-none leading-none">
                      {formData.guestCount}
                    </span>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, guestCount: Math.min(10, formData.guestCount + 1) })}
                      className="w-8 sm:w-9 h-full flex items-center justify-center rounded-md bg-[#DFBE82] hover:bg-[#C9A96E] text-[#030D1B] active:scale-95 shadow-xs transition-all cursor-pointer"
                      aria-label="Increase guest count"
                    >
                      <Plus className="w-3 h-3 text-[#030D1B]" strokeWidth={2.4} />
                    </button>
                  </div>
                </div>
              )}

              {/* 4. Vegetarian & Vegetarian Guest Names */}
              {formData.attendance === 'attending' && (
                <div className="grid grid-cols-[92px_1fr] sm:grid-cols-[105px_1fr] gap-2">
                  {/* Vegetarian Stepper */}
                  <div>
                    <label className="block font-cormorant text-[13px] sm:text-[14px] font-bold text-[#F7EEDB] leading-none mb-1.5 text-left whitespace-nowrap">
                      Vegetarian
                    </label>
                    <div className="w-full h-9 sm:h-10 rounded-lg border border-[#DFBE82]/40 bg-[#081526]/85 flex items-center p-0.5 overflow-hidden shadow-[inset_0_1px_3px_rgba(0,0,0,0.4)]">
                      <button
                        type="button"
                        onClick={() =>
                          setFormData({
                            ...formData,
                            vegetarianCount: Math.max(0, formData.vegetarianCount - 1),
                          })
                        }
                        className="w-7 sm:w-8 h-full flex items-center justify-center rounded-md border border-[#DFBE82]/30 bg-[#0D223B]/80 text-[#DFBE82] hover:bg-[#122A47] active:scale-95 transition-all cursor-pointer"
                        aria-label="Decrease vegetarian count"
                      >
                        <Minus className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#DFBE82]" strokeWidth={2.2} />
                      </button>
                      <span className="flex-1 text-center font-cinzel text-[14px] sm:text-[15px] font-bold text-[#F7EEDB] select-none leading-none">
                        {formData.vegetarianCount}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setFormData({
                            ...formData,
                            vegetarianCount: Math.min(10, formData.vegetarianCount + 1),
                          })
                        }
                        className="w-7 sm:w-8 h-full flex items-center justify-center rounded-md bg-[#DFBE82] hover:bg-[#C9A96E] text-[#030D1B] active:scale-95 shadow-xs transition-all cursor-pointer"
                        aria-label="Increase vegetarian count"
                      >
                        <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#030D1B]" strokeWidth={2.4} />
                      </button>
                    </div>
                  </div>

                  {/* Name of Guest(s) */}
                  <div>
                    <label className="block font-cormorant text-[13px] sm:text-[14px] font-bold text-[#F7EEDB] leading-none mb-1.5 text-left whitespace-nowrap">
                      Name of Guest(s)
                    </label>
                    <input
                      type="text"
                      placeholder="Names of vegetarian guests"
                      value={formData.vegetarianGuests}
                      onChange={(e) => setFormData({ ...formData, vegetarianGuests: e.target.value })}
                      className="w-full h-9 sm:h-10 px-2.5 sm:px-3 py-1 rounded-lg border border-[#DFBE82]/40 bg-[#081526]/85 text-[#F7EEDB] placeholder-[#DFBE82]/40 text-[12px] sm:text-[13px] font-cormorant font-medium focus:outline-none focus:ring-1.5 focus:ring-[#DFBE82]/70 focus:border-[#DFBE82] shadow-[inset_0_1px_3px_rgba(0,0,0,0.4)] transition-colors truncate"
                    />
                  </div>
                </div>
              )}

              {/* 5. Allergies & Guest Names / Allergy Type */}
              {formData.attendance === 'attending' && (
                <div className="grid grid-cols-[92px_1fr] sm:grid-cols-[105px_1fr] gap-2">
                  {/* Allergies Stepper */}
                  <div>
                    <label className="block font-cormorant text-[13px] sm:text-[14px] font-bold text-[#F7EEDB] leading-none mb-1.5 text-left whitespace-nowrap">
                      Allergies
                    </label>
                    <div className="w-full h-9 sm:h-10 rounded-lg border border-[#DFBE82]/40 bg-[#081526]/85 flex items-center p-0.5 overflow-hidden shadow-[inset_0_1px_3px_rgba(0,0,0,0.4)]">
                      <button
                        type="button"
                        onClick={() =>
                          setFormData({
                            ...formData,
                            allergyCount: Math.max(0, formData.allergyCount - 1),
                          })
                        }
                        className="w-7 sm:w-8 h-full flex items-center justify-center rounded-md border border-[#DFBE82]/30 bg-[#0D223B]/80 text-[#DFBE82] hover:bg-[#122A47] active:scale-95 transition-all cursor-pointer"
                        aria-label="Decrease allergy count"
                      >
                        <Minus className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#DFBE82]" strokeWidth={2.2} />
                      </button>
                      <span className="flex-1 text-center font-cinzel text-[14px] sm:text-[15px] font-bold text-[#F7EEDB] select-none leading-none">
                        {formData.allergyCount}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setFormData({
                            ...formData,
                            allergyCount: Math.min(10, formData.allergyCount + 1),
                          })
                        }
                        className="w-7 sm:w-8 h-full flex items-center justify-center rounded-md bg-[#DFBE82] hover:bg-[#C9A96E] text-[#030D1B] active:scale-95 shadow-xs transition-all cursor-pointer"
                        aria-label="Increase allergy count"
                      >
                        <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#030D1B]" strokeWidth={2.4} />
                      </button>
                    </div>
                  </div>

                  {/* Name of Guest(s) */}
                  <div>
                    <label className="block font-cormorant text-[13px] sm:text-[14px] font-bold text-[#F7EEDB] leading-none mb-1.5 text-left whitespace-nowrap">
                      Name of Guest(s)
                    </label>
                    <input
                      type="text"
                      placeholder="Name and allergy type"
                      value={formData.allergyGuests}
                      onChange={(e) => setFormData({ ...formData, allergyGuests: e.target.value })}
                      className="w-full h-9 sm:h-10 px-2.5 sm:px-3 py-1 rounded-lg border border-[#DFBE82]/40 bg-[#081526]/85 text-[#F7EEDB] placeholder-[#DFBE82]/40 text-[12px] sm:text-[13px] font-cormorant font-medium focus:outline-none focus:ring-1.5 focus:ring-[#DFBE82]/70 focus:border-[#DFBE82] shadow-[inset_0_1px_3px_rgba(0,0,0,0.4)] transition-colors truncate"
                    />
                  </div>
                </div>
              )}

              {/* 6. Submit Button */}
              <div className="pt-0.5">
                <button
                  type="submit"
                  className="w-full h-9.5 sm:h-10.5 py-1 px-4 rounded-xl bg-[#0D223B] hover:bg-[#122A47] active:scale-[0.99] border border-[#DFBE82]/60 text-[#F7EEDB] font-cormorant text-[14.5px] sm:text-[15.5px] font-bold tracking-wide flex items-center justify-center space-x-2 shadow-[0_4px_16px_rgba(0,0,0,0.5)] transition-all cursor-pointer group"
                >
                  <span className="text-[#F7EEDB] group-hover:text-white transition-colors">{formData.attendance === 'attending' ? 'Confirm RSVP' : 'Submit Response'}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#DFBE82] group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default RsvpSection;
