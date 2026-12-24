import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Phone, MessageSquare, Send, CheckCircle2, Heart, Users } from 'lucide-react';
import { WEDDING_DATA } from '../data/invitationData';

export const RsvpSection: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [attendance, setAttendance] = useState<'attending' | 'regretful'>('attending');
  const [guestsCount, setGuestsCount] = useState(2);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    // Trigger Golden Confetti Shower
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#D4AF37', '#FFF5CC', '#E8C872', '#B88E3E'],
    });

    setSubmitted(true);
  };

  return (
    <section
      id="rsvp"
      className="relative w-full py-16 sm:py-20 px-5 sm:px-8 bg-[#17120E] text-[#F3E8DB] overflow-hidden select-none"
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
              BRIDE TEAM RSVP
            </span>
            <span className="w-6 h-[1px] bg-[#D4AF37]" />
          </div>
          <h2 className="font-cormorant text-3xl sm:text-4xl text-[#FFFFFF] font-normal tracking-wide">
            Be Our Honoured Guest
          </h2>
          <p className="font-silian text-xs text-[#E8C872] uppercase tracking-[0.2em] mt-1">
            PLEASE RESPOND AT YOUR EARLIEST CONVENIENCE
          </p>
        </motion.div>

        {/* ── DIRECT FAMILY CONTACT CARD ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="w-full p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#291F17]/90 via-[#33261C]/90 to-[#291F17]/90 border border-[#D4AF37]/40 shadow-[0_8px_30px_rgba(0,0,0,0.5)] mb-8 flex flex-col items-center text-center"
        >
          <p className="font-silian text-xs uppercase tracking-wider text-[#CBB288]">
            For Enquiries &amp; Wishes (Bride Family)
          </p>
          <h3 className="font-cinzel text-lg font-bold text-[#FFF5CC] mt-1">
            {WEDDING_DATA.contact.contactPerson}
          </h3>
          <p className="font-silian text-sm text-[#F7E2A8] font-semibold mt-0.5">
            {WEDDING_DATA.contact.phone}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <a
              href={WEDDING_DATA.contact.callLink}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1A130E] border border-[#D4AF37]/50 text-xs text-[#E8C872] hover:bg-[#D4AF37]/20 transition-all font-silian"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Direct</span>
            </a>
            <a
              href={WEDDING_DATA.contact.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1F4027] border border-emerald-500/60 text-xs text-emerald-200 hover:bg-[#285734] transition-all font-silian shadow-[0_4px_15px_rgba(31,64,39,0.4)]"
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-300" />
              <span>WhatsApp Message</span>
            </a>
          </div>
        </motion.div>

        {/* ── INTERACTIVE RSVP FORM ── */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="w-full p-6 sm:p-7 rounded-2xl bg-[#241B14]/90 border-2 border-[#D4AF37]/40 shadow-[0_12px_40px_rgba(0,0,0,0.6)] relative"
        >
          {submitted ? (
            <div className="py-8 flex flex-col items-center text-center">
              <CheckCircle2 className="w-14 h-14 text-[#E8C872] mb-3 animate-bounce" />
              <h3 className="font-cormorant text-2xl sm:text-3xl text-[#FFFFFF] font-normal tracking-wide">
                Jazakallahu Khair!
              </h3>
              <p className="font-silian text-xs text-[#E8D3B9] mt-2 max-w-sm leading-relaxed">
                Thank you, <strong>{name}</strong>! Your warm response and prayers have been recorded.
                The family of Dr. Shafeeq &amp; Amal Diya eagerly awaits celebrating with you!
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 text-xs text-[#E8C872] underline font-silian hover:text-[#FFF] cursor-pointer"
              >
                Submit another response
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              {/* Attendance toggle */}
              <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#1A130E] border border-[#D4AF37]/30">
                <button
                  type="button"
                  onClick={() => setAttendance('attending')}
                  className={`py-2.5 px-3 rounded-lg font-silian text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                    attendance === 'attending'
                      ? 'bg-gradient-to-r from-[#C69F54] to-[#B88E3E] text-[#140D07] shadow-[0_2px_10px_rgba(212,175,55,0.4)]'
                      : 'text-[#CBB288] hover:text-[#FFF]'
                  }`}
                >
                  Joyfully Attending
                </button>
                <button
                  type="button"
                  onClick={() => setAttendance('regretful')}
                  className={`py-2.5 px-3 rounded-lg font-silian text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                    attendance === 'regretful'
                      ? 'bg-gradient-to-r from-[#8B3A3A] to-[#682424] text-[#FFF] shadow-[0_2px_10px_rgba(139,58,58,0.4)]'
                      : 'text-[#CBB288] hover:text-[#FFF]'
                  }`}
                >
                  Sending Prayers
                </button>
              </div>

              {/* Name */}
              <div>
                <label className="block font-silian text-[10px] uppercase tracking-wider text-[#CBB288] mb-1">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Faisal &amp; Family"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#1A130E] border border-[#D4AF37]/35 text-sm text-[#F5EDE4] placeholder-[#7D6B57] focus:outline-none focus:border-[#E8C872]"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block font-silian text-[10px] uppercase tracking-wider text-[#CBB288] mb-1">
                  Contact Mobile Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 9876543210"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#1A130E] border border-[#D4AF37]/35 text-sm text-[#F5EDE4] placeholder-[#7D6B57] focus:outline-none focus:border-[#E8C872]"
                />
              </div>

              {/* Number of Guests */}
              {attendance === 'attending' && (
                <div>
                  <label className="block font-silian text-[10px] uppercase tracking-wider text-[#CBB288] mb-1">
                    Number of Attendees
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setGuestsCount(num)}
                        className={`flex-1 py-2 rounded-lg font-cinzel text-xs font-bold transition-all cursor-pointer ${
                          guestsCount === num
                            ? 'bg-[#E8C872] text-[#140D07] shadow-[0_0_10px_rgba(232,200,114,0.5)]'
                            : 'bg-[#1A130E] border border-[#D4AF37]/30 text-[#CBB288] hover:text-[#FFF]'
                        }`}
                      >
                        {num === 5 ? '5+' : num}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Warm Message / Dua */}
              <div>
                <label className="block font-silian text-[10px] uppercase tracking-wider text-[#CBB288] mb-1">
                  Heartfelt Blessings &amp; Dua
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your loving prayers for Dr. Shafeeq &amp; Amal Diya..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#1A130E] border border-[#D4AF37]/35 text-sm text-[#F5EDE4] placeholder-[#7D6B57] focus:outline-none focus:border-[#E8C872] resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#C69F54] via-[#F2D795] to-[#B88E3E] text-[#1B1209] font-cinzel text-xs font-bold tracking-[0.2em] uppercase transition-all shadow-[0_4px_20px_rgba(212,175,55,0.35)] hover:shadow-[0_6px_30px_rgba(212,175,55,0.6)] hover:scale-[1.01] active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                <span>CONFIRM RSVP</span>
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default RsvpSection;

