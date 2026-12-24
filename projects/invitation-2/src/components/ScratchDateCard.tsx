import React from 'react';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';

export const ScratchDateCard: React.FC = () => {
  // Add to Google Calendar URL
  const googleCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    "Wedding Reception of Venu & Dhivya"
  )}&dates=20270320T103000Z/20270320T153000Z&details=${encodeURIComponent(
    "Dinner reception celebrating the marriage of Venu & Dhivya on Saturday, 20 March 2027 at The Estate on Federal Hill, Kuala Lumpur."
  )}&location=${encodeURIComponent(
    "The Estate on Federal Hill, 333, Jalan Damansara, 50490 Kuala Lumpur, Malaysia"
  )}`;

  // Botanical Leaf Sprig Divider
  const LeafDivider = () => (
    <div className="flex items-center justify-center space-x-2.5 my-1.5 pointer-events-none select-none">
      <div className="w-12 sm:w-16 h-[1px] bg-[#B8A793]/70" />
      <svg width="34" height="14" viewBox="0 0 34 14" fill="none" className="text-[#A4917C]">
        <path d="M1 7h32" stroke="currentColor" strokeWidth="1" />
        <path
          d="M17 1c-2 2-3 4-3 6 0 2 1 4 3 6 2-2 3-4 3-6 0-2-1-4-3-6z"
          fill="#B8A793"
          opacity="0.8"
        />
        <circle cx="10" cy="5" r="1.8" fill="#B8A793" />
        <circle cx="24" cy="5" r="1.8" fill="#B8A793" />
        <circle cx="7" cy="9" r="1.5" fill="#B8A793" />
        <circle cx="27" cy="9" r="1.5" fill="#B8A793" />
      </svg>
      <div className="w-12 sm:w-16 h-[1px] bg-[#B8A793]/70" />
    </div>
  );

  return (
    <section id="scratch-date-section" className="w-full flex justify-center bg-[#111814] select-none">
      {/* 9:16 Aspect Frame matching backdrop image (941x1672 / 576x1024) */}
      <div
        className="w-full max-w-[440px] aspect-[941/1672] relative bg-cover bg-center overflow-hidden shadow-2xl"
        style={{
          backgroundImage: 'url(/invitation-2/assets/scratch_backdrop.webp)',
        }}
      >
        {/* ================= 1. TOP QUOTE HEADER ================= */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="absolute top-[21.2%] sm:top-[22.0%] inset-x-6 text-center pointer-events-none flex flex-col items-center"
        >
          <p className="font-cormorant text-[18px] sm:text-[21px] italic text-[#1E3040] font-medium leading-snug max-w-[320px] mx-auto drop-shadow-xs">
            “Please join us for a fun-filled night to celebrate our marriage!”
          </p>
        </motion.div>

        {/* ================= 2. ELEGANT BLUE-GOLD WEDDING RECEPTION CARD ================= */}
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="absolute top-[32.0%] sm:top-[32.5%] inset-x-2 sm:inset-x-3 flex justify-center z-10"
        >
          <div className="relative w-full max-w-[425px] select-none">
            <img
              src="/invitation-2/assets/reception_blue_gold_card.webp"
              alt="Wedding Reception Card"
              className="w-full h-auto object-contain drop-shadow-[0_12px_32px_rgba(20,44,63,0.18)]"
            />
          </div>
        </motion.div>

        {/* ================= 3. BOTTOM FOOTER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="absolute top-[67.5%] sm:top-[68.2%] inset-x-4 flex flex-col items-center text-center space-y-2 z-10"
        >
          {/* Add to Google Calendar Pill Button */}
          <a
            href={googleCalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 py-1.5 px-4 rounded-full bg-white/85 hover:bg-white border border-[#C5A059]/60 shadow-[0_2px_10px_rgba(20,44,63,0.08)] backdrop-blur-xs transition-all duration-200 group cursor-pointer active:scale-95"
          >
            <Calendar className="w-3.5 h-3.5 text-[#8C7443] group-hover:scale-110 transition-transform" />
            <span className="font-cinzel text-[10px] sm:text-[10.5px] font-bold tracking-[0.16em] uppercase text-[#1B3245]">
              Add to Google Calendar
            </span>
          </a>

          {/* Botanical Divider */}
          <LeafDivider />

          {/* "YOU'RE INVITED!" Footer */}
          <p className="font-cinzel text-[12.5px] sm:text-[13.5px] tracking-[0.32em] uppercase text-[#1B3245] font-semibold pt-0.5">
            You&apos;re Invited!
          </p>
        </motion.div>
      </div>
    </section>
  );
};
