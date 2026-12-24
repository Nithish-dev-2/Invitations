import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  User,
  Mail,
  Send,
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
} from 'lucide-react';

/* ─────────────────────────────────────────────
   Gold Heart Divider (matching reference image style)
───────────────────────────────────────────── */
const GoldHeartDivider: React.FC<{ className?: string }> = ({ className = 'w-48' }) => (
  <div className={`flex items-center justify-center ${className} mx-auto my-2`}>
    <div className="h-[0.8px] flex-1 bg-gradient-to-r from-transparent to-[#C9A84C] opacity-80" />
    <svg viewBox="0 0 40 20" className="w-10 h-5 mx-1.5" fill="none">
      {/* left curl */}
      <path d="M2 10 Q6 4 10 10" stroke="#C9A84C" strokeWidth="1.4" strokeLinecap="round" fill="none" />
      {/* heart */}
      <path
        d="M20 16 C17 13 12 10 12 6.5 C12 4 14 2.5 16 2.5 C17.5 2.5 18.5 3.2 20 5 C21.5 3.2 22.5 2.5 24 2.5 C26 2.5 28 4 28 6.5 C28 10 23 13 20 16 Z"
        fill="#C9A84C"
        opacity="0.9"
      />
      {/* right curl */}
      <path d="M38 10 Q34 4 30 10" stroke="#C9A84C" strokeWidth="1.4" strokeLinecap="round" fill="none" />
    </svg>
    <div className="h-[0.8px] flex-1 bg-gradient-to-l from-transparent to-[#C9A84C] opacity-80" />
  </div>
);

/* ─────────────────────────────────────────────
   Simple gold line divider (bottom style from reference)
───────────────────────────────────────────── */
const GoldLineDivider: React.FC<{ className?: string }> = ({ className = 'w-48' }) => (
  <div className={`flex items-center justify-center ${className} mx-auto my-3`}>
    <div className="h-[0.8px] flex-1 bg-gradient-to-r from-transparent to-[#C9A84C] opacity-70" />
    <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] mx-2" />
    <div className="h-[0.8px] flex-1 bg-gradient-to-l from-transparent to-[#C9A84C] opacity-70" />
  </div>
);

/* ─────────────────────────────────────────────
   Envelope Badge (top of arch card — reference image)
───────────────────────────────────────────── */
const EnvelopeBadge: React.FC = () => (
  <div className="flex flex-col items-center -mt-7 mb-3 z-20">
    <div className="relative w-14 h-14 rounded-full bg-[#FAF5EB] border-[1.5px] border-[#C9A84C] shadow-[0_4px_12px_rgba(180,140,80,0.18)] flex items-center justify-center">
      {/* Decorative sprigs left and right */}
      <svg viewBox="0 0 60 20" className="absolute -left-6 top-1/2 -translate-y-1/2 w-6 h-5" fill="none">
        <path d="M40 10 Q30 4 20 8 Q28 8 36 12" stroke="#C9A84C" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <circle cx="18" cy="8" r="1.5" fill="#C9A84C" opacity="0.7" />
      </svg>
      {/* Envelope Icon */}
      <Mail className="w-6 h-6 text-[#9A7228]" strokeWidth={1.8} />
      <svg viewBox="0 0 60 20" className="absolute -right-6 top-1/2 -translate-y-1/2 w-6 h-5" fill="none">
        <path d="M20 10 Q30 4 40 8 Q32 8 24 12" stroke="#C9A84C" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <circle cx="42" cy="8" r="1.5" fill="#C9A84C" opacity="0.7" />
      </svg>
    </div>
  </div>
);

export const RsvpSection: React.FC = () => {
  const [formData, setFormData] = useState({
    guestName: '',
    attendance: 'attending' as 'attending' | 'declined',
    guestCount: 2,
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.guestName.trim()) return;
    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.65 },
      colors: ['#D4AF37', '#F3E5AB', '#E8788A', '#2C3E2C', '#FFFFFF'],
    });
    setSubmitted(true);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Venu & Dhivya! Warm greetings.\n\nRSVP Confirmation for Wedding on 17 March 2027:\n• Guest(s): ${formData.guestName}\n• Attendance: ${formData.attendance === 'attending' ? 'Accept with Pleasure ❤️' : 'Regretfully Decline'}${formData.attendance === 'attending' ? `\n• Total Attendees: ${formData.guestCount} ${formData.guestCount === 1 ? 'person' : 'persons'}` : ''}\n\nCan't wait to celebrate with you!`
  );

  return (
    <section
      id="rsvp-section"
      className="relative w-full overflow-hidden select-none flex flex-col items-center"
      style={{ minHeight: '100vh' }}
    >
      {/* ── BACKGROUND: botanical venue template, fixed so it fills the section ── */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: 'url(/invitation-1/assets/botanical_venue_template.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundColor: '#F5EFE3',
        }}
      />
      {/* Soft cream overlay to keep text readable */}
      <div className="absolute inset-0 bg-[#FAF6EF]/60" />

      {/* ── CONTENT ── */}
      <div className="relative z-10 w-full max-w-[380px] px-4 py-12 flex flex-col items-center">

        {/* ── TOP LABEL ── */}
        <div className="text-center mb-6">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-cormorant text-[16px] sm:text-[17px] text-[#5C4A38] italic font-normal block mb-2"
          >
            We look forward to celebrating with you
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="font-cormorant text-[52px] font-normal text-[#2A3E2A] leading-none tracking-wide"
          >
            RSVP
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.75, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="font-cormorant text-[13px] sm:text-[13.5px] text-[#7A6040] italic font-normal mt-1"
          >
            by 1 February 2027
          </motion.p>
        </div>

        {/* ── ARCH FRAME CARD ── */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.85, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="w-full relative"
        >
          {/* Standard rounded card */}
          <div
            className="w-full relative"
            style={{
              background: 'linear-gradient(160deg, #FEFCF8 0%, #FBF7EE 60%, #F5EDE0 100%)',
              border: '1.5px solid #C9A84C',
              borderRadius: '28px',
              boxShadow: '0 12px 40px rgba(100,80,40,0.14)',
              paddingTop: '8px',
            }}
          >
            {/* Envelope Badge at the top */}
            <EnvelopeBadge />

            {/* Top diamond divider */}
            <div className="flex items-center justify-center mb-4 px-6">
              <div className="h-[0.8px] flex-1 bg-[#C9A84C] opacity-50" />
              <div className="w-1.5 h-1.5 rotate-45 bg-[#C9A84C] mx-2 opacity-70" />
              <div className="h-[0.8px] flex-1 bg-[#C9A84C] opacity-50" />
            </div>

            {/* Form content */}
            <div className="px-5 pb-7">
              {submitted ? (
                /* ── SUCCESS STATE ── */
                <div className="text-center py-4">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#EBF7EE] border border-[#BBE5C5] flex items-center justify-center text-[#2A7E3E]">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="font-cormorant text-2xl font-bold text-[#231A14]">
                    Thank You, {formData.guestName}!
                  </h3>
                  <p className="text-xs text-[#685A4E] font-montserrat mt-1.5 mb-5 leading-relaxed">
                    {formData.attendance === 'attending'
                      ? 'We are delighted you will celebrate this auspicious day with us!'
                      : 'Thank you for letting us know. Your blessings remain with us!'}
                  </p>
                  <GoldHeartDivider className="w-40 mb-4" />
                  <a
                    href={`https://wa.me/?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center space-x-2 py-3.5 px-4 rounded-2xl bg-[#25D366] hover:bg-[#20BE5C] text-white text-xs font-montserrat font-bold tracking-wide transition-all shadow-md"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Confirm via WhatsApp</span>
                  </a>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-[11px] text-[#9A7228] underline font-montserrat cursor-pointer"
                  >
                    Edit RSVP Response
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">

                  {/* ── FIELD 1: Name ── */}
                  <div>
                    <label className="block text-[10px] font-cinzel font-bold tracking-[0.16em] text-[#5C4432] uppercase mb-1.5">
                      Name of Guest(s) <span className="text-[#C4883B]">*</span>
                    </label>
                    <div className="relative flex items-center">
                      <User className="w-3.5 h-3.5 text-[#9A8470] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        required
                        placeholder="Please include names of all guests"
                        value={formData.guestName}
                        onChange={(e) => setFormData({ ...formData, guestName: e.target.value })}
                        className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-[#D9CDBB] bg-[#FDFAF5] text-sm text-[#2C2420] placeholder-[#A09080] placeholder:text-[12.5px] sm:placeholder:text-[13.5px] focus:outline-none focus:border-[#C9A84C] focus:bg-white transition-all font-cormorant text-[14.5px]"
                      />
                    </div>
                  </div>

                  {/* ── FIELD 2: Attendance ── */}
                  <div>
                    <label className="block text-[10px] font-cinzel font-bold tracking-[0.16em] text-[#5C4432] uppercase mb-2">
                      Attendance <span className="text-[#C4883B]">*</span>
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      {/* Accept */}
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, attendance: 'attending' })}
                        className={`py-3 px-2 rounded-2xl border-[1.5px] transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
                          formData.attendance === 'attending'
                            ? 'bg-gradient-to-b from-[#FFFBF0] via-[#FAF3E0] to-[#F5E8C7] border-[#C9A84C] shadow-[0_4px_16px_rgba(201,168,76,0.28)]'
                            : 'bg-[#FDFAF5] border-[#DDD0BB] hover:bg-[#FDF9EE] hover:border-[#C9A84C]/60'
                        }`}
                      >
                        {/* Antique gold filled heart for 'Accept' */}
                        <svg viewBox="0 0 32 28" className="w-6 h-6" fill="none">
                          <path
                            d="M16 24 C12 20 3 15 3 8.5 C3 4 7 1.5 10.5 1.5 C12.8 1.5 14.5 2.5 16 4.5 C17.5 2.5 19.2 1.5 21.5 1.5 C25 1.5 29 4 29 8.5 C29 15 20 20 16 24 Z"
                            fill={formData.attendance === 'attending' ? '#C59B3F' : '#DDD0BB'}
                            stroke={formData.attendance === 'attending' ? '#9E7420' : '#C0B0A0'}
                            strokeWidth="1.2"
                          />
                        </svg>
                        <div className="text-center font-cormorant leading-tight">
                          <div className={`text-[12.5px] font-semibold ${formData.attendance === 'attending' ? 'text-[#523A14]' : 'text-[#6E5A4A]'}`}>Accept with</div>
                          <div className={`text-[12.5px] font-semibold ${formData.attendance === 'attending' ? 'text-[#523A14]' : 'text-[#6E5A4A]'}`}>Pleasure</div>
                        </div>
                      </button>

                      {/* Decline */}
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, attendance: 'declined' })}
                        className={`py-3 px-2 rounded-2xl border-[1.5px] transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
                          formData.attendance === 'declined'
                            ? 'bg-[#F5F1E8] border-[#B8A88E] shadow-[0_3px_12px_rgba(140,120,90,0.16)]'
                            : 'bg-[#FDFAF5] border-[#DDD0BB] hover:bg-[#F8F5EE] hover:border-[#B8A88E]/60'
                        }`}
                      >
                        {/* Outline heart for 'Decline' */}
                        <svg viewBox="0 0 32 28" className="w-6 h-6" fill="none">
                          <path
                            d="M16 24 C12 20 3 15 3 8.5 C3 4 7 1.5 10.5 1.5 C12.8 1.5 14.5 2.5 16 4.5 C17.5 2.5 19.2 1.5 21.5 1.5 C25 1.5 29 4 29 8.5 C29 15 20 20 16 24 Z"
                            fill={formData.attendance === 'declined' ? '#E5DFD3' : 'transparent'}
                            stroke={formData.attendance === 'declined' ? '#8E7E68' : '#C0B0A0'}
                            strokeWidth="1.4"
                          />
                        </svg>
                        <div className="text-center font-cormorant leading-tight">
                          <div className={`text-[12.5px] font-semibold ${formData.attendance === 'declined' ? 'text-[#554738]' : 'text-[#6E5A4A]'}`}>Regretfully</div>
                          <div className={`text-[12.5px] font-semibold ${formData.attendance === 'declined' ? 'text-[#554738]' : 'text-[#6E5A4A]'}`}>Decline</div>
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* ── FIELD 3: Number of Guests (centered) ── */}
                  <AnimatePresence>
                    {formData.attendance === 'attending' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <label className="block text-[10px] font-cinzel font-bold tracking-[0.16em] text-[#5C4432] uppercase mb-2 text-center">
                          Number of Attendees
                        </label>
                        {/* ── Centered stepper ── */}
                        <div className="flex items-center justify-center gap-4">
                          <button
                            type="button"
                            disabled={formData.guestCount <= 1}
                            onClick={() => setFormData({ ...formData, guestCount: Math.max(1, formData.guestCount - 1) })}
                            className="w-10 h-10 rounded-full bg-gradient-to-b from-[#FFFDF5] to-[#F5EBD0] border border-[#C9A84C] text-[#7A5518] flex items-center justify-center transition-all active:scale-90 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer shadow-[0_2px_8px_rgba(201,168,76,0.2)] hover:bg-[#EFE1BD] hover:border-[#B88938]"
                            aria-label="Decrease"
                          >
                            <Minus className="w-4 h-4 stroke-[2.5]" />
                          </button>

                          <div className="flex items-center justify-center min-w-[50px]">
                            <span className="font-cormorant text-[38px] font-bold text-[#2A201A] leading-none select-none">
                              {formData.guestCount}
                            </span>
                          </div>

                          <button
                            type="button"
                            disabled={formData.guestCount >= 10}
                            onClick={() => setFormData({ ...formData, guestCount: Math.min(10, formData.guestCount + 1) })}
                            className="w-10 h-10 rounded-full bg-gradient-to-b from-[#FFFDF5] to-[#F5EBD0] border border-[#C9A84C] text-[#7A5518] flex items-center justify-center transition-all active:scale-90 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer shadow-[0_2px_8px_rgba(201,168,76,0.2)] hover:bg-[#EFE1BD] hover:border-[#B88938]"
                            aria-label="Increase"
                          >
                            <Plus className="w-4 h-4 stroke-[2.5]" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* ── Bottom gold line divider ── */}
                  <GoldLineDivider className="w-full my-1.5" />

                  {/* ── FIELD 6: Submit ── */}
                  <button
                    type="submit"
                    className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-[#B8843A] via-[#D4A84C] to-[#A06828] hover:opacity-95 text-[#FEFAF2] text-[11px] font-cinzel font-bold tracking-[0.24em] uppercase transition-all shadow-[0_6px_22px_rgba(180,130,50,0.32)] flex items-center justify-center space-x-2.5 active:scale-[0.99] cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5 text-[#FEFAF2] -rotate-12" />
                    <span>SUBMIT RSVP</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
