import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  CheckCircle,
  Calendar,
  Share2,
  Users,
  Sparkles,
  QrCode,
  Download,
  Clock,
  MapPin,
} from 'lucide-react';
import { EVENT_DATA } from '../data/invitationData';

interface RsvpFormState {
  fullName: string;
  phone: string;
  email: string;
  attending: 'yes' | 'no';
  guestCount: number;
  timeSlot: string;
  dietary: string;
  message: string;
}

export const RsvpSection: React.FC<{ onNewWishSubmitted?: (name: string, msg: string) => void }> = ({
  onNewWishSubmitted,
}) => {
  const [formData, setFormData] = useState<RsvpFormState>({
    fullName: '',
    phone: '',
    email: '',
    attending: 'yes',
    guestCount: 1,
    timeSlot: 'Grand Opening & Ribbon Cutting (6:00 PM)',
    dietary: 'Standard Champagne & Canapés',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [attendeeCount, setAttendeeCount] = useState(EVENT_DATA.initialAttendeeCount);
  const [passId, setPassId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim()) return;

    const generatedId = `ZV-${Math.floor(1000 + Math.random() * 9000)}`;
    setPassId(generatedId);

    if (formData.attending === 'yes') {
      setAttendeeCount((prev) => prev + Number(formData.guestCount));
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#102C23', '#F3E5AB', '#FFFFFF'],
      });
    }

    if (formData.message.trim() && onNewWishSubmitted) {
      onNewWishSubmitted(formData.fullName, formData.message);
    }

    setIsSubmitted(true);
  };

  // Google Calendar link
  const googleCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    'ZIVA Fine Jewellery Grand Opening & Ribbon Cutting'
  )}&dates=20261218T100000Z/20261218T140000Z&details=${encodeURIComponent(
    'Grand Opening & Inauguration Ceremony of ZIVA Fine Jewellery. VIP Pass Code: ' +
      EVENT_DATA.vipCode
  )}&location=${encodeURIComponent(
    'No. 42 Boulevard de Royale, Pavilion Luxury Quarter, Kuala Lumpur 50450'
  )}`;

  // Download iCal (.ics) function
  const downloadIcs = () => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//ZIVA//Grand Opening//EN',
      'BEGIN:VEVENT',
      'UID:ziva-grand-opening-2026',
      'DTSTAMP:20261124T000000Z',
      'DTSTART:20261218T180000',
      'DTEND:20261218T220000',
      'SUMMARY:ZIVA Fine Jewellery Grand Opening',
      'DESCRIPTION:Grand Opening & Ribbon Cutting Ceremony of ZIVA Fine Jewellery. VIP Code: ' +
        EVENT_DATA.vipCode,
      'LOCATION:No. 42 Boulevard de Royale, Kuala Lumpur',
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', 'ziva-grand-opening.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Share on WhatsApp
  const shareWhatsApp = () => {
    const text = encodeURIComponent(
      `✨ You're invited to the Grand Opening of ZIVA Fine Jewellery on Friday, December 18, 2026 at 6:00 PM, No. 42 Boulevard de Royale, Kuala Lumpur! RSVP and view invitation here: ${window.location.href}`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  return (
    <section id="rsvp" className="relative w-full px-4 sm:px-6 py-12 bg-[#F8F5EE] text-[#19221D]">
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#122A21] text-[#F3E5AB] text-[10px] uppercase tracking-[0.2em] font-semibold mb-2">
            <Users className="w-3.5 h-3.5" />
            <span>VIP Guest Registration</span>
          </div>

          <h2 className="font-cinzel text-2xl sm:text-3xl text-[#122A21] tracking-wide">
            Kindly Confirm Attendance
          </h2>

          <div className="flex items-center justify-center gap-2 mt-2">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping" />
            <span className="text-xs font-semibold text-[#122A21]">
              {attendeeCount} Esteemed Guests Confirmed
            </span>
          </div>

          <p className="text-xs text-[#5D7065] mt-1 font-light">
            Kindly RSVP by December 11, 2026 to ensure personalized hospitality
          </p>

          <div className="w-16 h-[1.5px] bg-gradient-to-r from-transparent via-[#C5A059] to-transparent mx-auto mt-2.5" />
        </div>

        {/* Content Box */}
        <div className="bg-[#FFFDF9] rounded-2xl p-6 sm:p-8 border border-[#E3D6BA] shadow-[0_8px_30px_rgba(0,0,0,0.06)] relative overflow-hidden">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="space-y-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Attendance Radio Buttons */}
                <div>
                  <label className="block text-xs font-cinzel font-semibold text-[#122A21] mb-2">
                    Will you be joining us?
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, attending: 'yes' })}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-medium transition-all cursor-pointer flex items-center justify-center gap-2 ${
                        formData.attending === 'yes'
                          ? 'bg-[#122A21] text-[#F3E5AB] border-[#122A21] shadow-sm'
                          : 'bg-[#FAF7F0] text-[#5D7065] border-[#D8CBB0] hover:bg-[#F2ECE0]'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Joyfully Attending</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, attending: 'no' })}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-medium transition-all cursor-pointer flex items-center justify-center gap-2 ${
                        formData.attending === 'no'
                          ? 'bg-[#122A21] text-[#F3E5AB] border-[#122A21] shadow-sm'
                          : 'bg-[#FAF7F0] text-[#5D7065] border-[#D8CBB0] hover:bg-[#F2ECE0]'
                      }`}
                    >
                      <span>Regretfully Cannot</span>
                    </button>
                  </div>
                </div>

                {/* Full Name */}
                <div>
                  <label className="block text-xs font-cinzel font-semibold text-[#122A21] mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Lady Vivienne Montgomery"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB0] bg-[#FAF8F3] text-sm text-[#122A21] placeholder-[#9EAF9F] focus:outline-none focus:border-[#C5A059] focus:bg-white transition-colors"
                  />
                </div>

                {/* Phone & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-cinzel font-semibold text-[#122A21] mb-1">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+60 12 345 6789"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB0] bg-[#FAF8F3] text-sm text-[#122A21] placeholder-[#9EAF9F] focus:outline-none focus:border-[#C5A059] focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-cinzel font-semibold text-[#122A21] mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="vivienne@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB0] bg-[#FAF8F3] text-sm text-[#122A21] placeholder-[#9EAF9F] focus:outline-none focus:border-[#C5A059] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                {formData.attending === 'yes' && (
                  <>
                    {/* Guest Count & Preferred Session */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-cinzel font-semibold text-[#122A21] mb-1">
                          Number of Guests
                        </label>
                        <select
                          value={formData.guestCount}
                          onChange={(e) =>
                            setFormData({ ...formData, guestCount: Number(e.target.value) })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB0] bg-[#FAF8F3] text-sm text-[#122A21] focus:outline-none focus:border-[#C5A059] focus:bg-white transition-colors"
                        >
                          <option value={1}>1 Guest (Myself)</option>
                          <option value={2}>2 Guests (Plus One)</option>
                          <option value={3}>3 Guests</option>
                          <option value={4}>4 Guests (Party of 4)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-cinzel font-semibold text-[#122A21] mb-1">
                          Preferred Session
                        </label>
                        <select
                          value={formData.timeSlot}
                          onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB0] bg-[#FAF8F3] text-sm text-[#122A21] focus:outline-none focus:border-[#C5A059] focus:bg-white transition-colors"
                        >
                          <option>Grand Opening &amp; Ribbon Cutting (6:00 PM)</option>
                          <option>Champagne &amp; Collection Preview (7:00 PM)</option>
                          <option>Jazz Soirée &amp; Canapés (8:00 PM)</option>
                          <option>Full Evening VIP Access</option>
                        </select>
                      </div>
                    </div>

                    {/* Dietary Preference */}
                    <div>
                      <label className="block text-xs font-cinzel font-semibold text-[#122A21] mb-1">
                        Catering &amp; Dietary Preferences
                      </label>
                      <select
                        value={formData.dietary}
                        onChange={(e) => setFormData({ ...formData, dietary: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB0] bg-[#FAF8F3] text-sm text-[#122A21] focus:outline-none focus:border-[#C5A059] focus:bg-white transition-colors"
                      >
                        <option>Standard Champagne &amp; Gourmet Canapés</option>
                        <option>Vegetarian / Vegan Gourmet</option>
                        <option>Halal-Friendly Menu</option>
                        <option>Gluten-Free &amp; Nut-Free</option>
                        <option>Non-Alcoholic Refreshments Only</option>
                      </select>
                    </div>
                  </>
                )}

                {/* Congratulatory Blessing */}
                <div>
                  <label className="block text-xs font-cinzel font-semibold text-[#122A21] mb-1">
                    Congratulatory Message / Blessing
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Leave a message for Camille, Christian and the ZIVA team..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB0] bg-[#FAF8F3] text-sm text-[#122A21] placeholder-[#9EAF9F] focus:outline-none focus:border-[#C5A059] focus:bg-white transition-colors"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E8CE7E] to-[#B38D33] text-[#0A1E18] font-cinzel text-xs uppercase tracking-widest font-bold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                >
                  Confirm RSVP &amp; Generate VIP Pass
                </button>
              </motion.form>
            ) : (
              /* CONFIRMED VIP PASS CARD */
              <motion.div
                key="pass"
                className="flex flex-col items-center text-center space-y-5"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center">
                  <CheckCircle className="w-7 h-7" />
                </div>

                <div>
                  <h3 className="font-cinzel text-xl sm:text-2xl text-[#122A21] font-bold">
                    RSVP Confirmed
                  </h3>
                  <p className="text-xs text-[#5D7065] mt-1">
                    Thank you, <strong className="text-[#122A21]">{formData.fullName}</strong>! We look forward to celebrating together.
                  </p>
                </div>

                {/* DIGITAL VIP PASS EMBOSSED TICKET */}
                <div className="w-full max-w-sm rounded-2xl bg-gradient-to-b from-[#102C23] via-[#0B1E18] to-[#071410] border-2 border-[#D4AF37] p-5 text-[#FAF6EF] shadow-2xl relative overflow-hidden">
                  {/* Decorative filigree */}
                  <div className="absolute inset-2 border border-[#D4AF37]/25 rounded-xl pointer-events-none" />

                  {/* Pass Header */}
                  <div className="flex items-center justify-between border-b border-[#D4AF37]/30 pb-3">
                    <div className="text-left">
                      <span className="font-cinzel text-sm font-bold text-[#F3E5AB]">
                        MAISON ÉTOILE
                      </span>
                      <p className="text-[9px] uppercase tracking-widest text-[#D4AF37]">
                        VIP INAUGURAL PASS
                      </p>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#183E31] text-[#F3E5AB] border border-[#D4AF37]/40">
                      {passId}
                    </span>
                  </div>

                  {/* Pass Details */}
                  <div className="py-4 text-left space-y-2 text-xs">
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-[#8DA89A]">
                        GUEST NAME
                      </span>
                      <div className="font-semibold text-sm text-[#F3E5AB]">
                        {formData.fullName}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[11px]">
                      <div>
                        <span className="text-[9px] uppercase tracking-wider text-[#8DA89A]">
                          DATE &amp; TIME
                        </span>
                        <div className="text-[#FAF6EF]">Dec 18, 2026 • 6 PM</div>
                      </div>
                      <div>
                        <span className="text-[9px] uppercase tracking-wider text-[#8DA89A]">
                          ATTENDEES
                        </span>
                        <div className="text-[#FAF6EF]">
                          {formData.guestCount} {formData.guestCount === 1 ? 'Guest' : 'Guests'}
                        </div>
                      </div>
                    </div>

                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-[#8DA89A]">
                        SELECTED SESSION
                      </span>
                      <div className="text-[#FAF6EF] text-[11px]">{formData.timeSlot}</div>
                    </div>
                  </div>

                  {/* QR Code Graphic & Barcode */}
                  <div className="pt-3 border-t border-[#D4AF37]/30 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-12 bg-white rounded-lg p-1 flex items-center justify-center">
                        <QrCode className="w-10 h-10 text-[#102C23]" />
                      </div>
                      <div className="text-left text-[9px] text-[#A6C0B2]">
                        <div>Scan at reception desk</div>
                        <div className="text-[#D4AF37] font-semibold">Priority Entry</div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-[8.5px] uppercase tracking-widest text-[#8DA89A]">
                        VIP CODE
                      </div>
                      <div className="font-mono text-xs font-bold text-[#F3E5AB]">
                        {EVENT_DATA.vipCode}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Calendar & Share Actions */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 w-full max-w-sm pt-2">
                  <a
                    href={googleCalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-2 rounded-xl bg-[#122A21] hover:bg-[#1A3D31] text-[#FAF6EF] text-[10px] font-cinzel tracking-wider flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Google Cal</span>
                  </a>

                  <button
                    onClick={downloadIcs}
                    className="py-2.5 px-2 rounded-xl bg-[#122A21] hover:bg-[#1A3D31] text-[#FAF6EF] text-[10px] font-cinzel tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Save iCal</span>
                  </button>

                  <button
                    onClick={shareWhatsApp}
                    className="py-2.5 px-2 rounded-xl bg-[#25D366]/20 hover:bg-[#25D366]/30 text-emerald-900 text-[10px] font-cinzel tracking-wider flex items-center justify-center gap-1.5 border border-emerald-400 transition-colors cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Share</span>
                  </button>
                </div>

                <button
                  onClick={() => setIsSubmitted(false)}
                  className="text-xs text-[#8DA89A] hover:text-[#122A21] underline cursor-pointer pt-2"
                >
                  Edit RSVP response
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
