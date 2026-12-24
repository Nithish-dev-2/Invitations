import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Quote, Sparkles, Edit3, Check } from 'lucide-react';
import { WEDDING_DATA } from '../data/invitationData';

export const UpperTopQuoteSection: React.FC = () => {
  const [customQuote, setCustomQuote] = useState<string>(
    WEDDING_DATA.upperTopQuotes.customQuoteSlot === "xxxx"
      ? "From 'Qubool Hai' to forever. In love, faith, and companionship."
      : WEDDING_DATA.upperTopQuotes.customQuoteSlot
  );
  const [isEditing, setIsEditing] = useState(false);

  return (
    <section
      id="upper-quotes"
      className="relative w-full py-16 sm:py-20 px-5 sm:px-8 bg-gradient-to-b from-[#17120E] via-[#1E1712] to-[#17120E] text-[#F3E8DB] overflow-hidden select-none"
    >
      {/* Decorative Islamic Jaali Backdrop */}
      <div className="absolute inset-0 arabesque-pattern opacity-30 pointer-events-none" />

      {/* Floating subtle ambient glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-[#D4AF37]/10 blur-[80px] pointer-events-none" />

      <div className="relative z-10 max-w-[500px] mx-auto flex flex-col items-center text-center">
        {/* Top Label */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-2 mb-4"
        >
          <span className="w-6 h-[1px] bg-[#D4AF37]" />
          <p className="font-cinzel text-[9.5px] uppercase tracking-[0.28em] text-[#C69F54]">
            UPPER TOP QUOTES • SACRED BLESSINGS
          </p>
          <span className="w-6 h-[1px] bg-[#D4AF37]" />
        </motion.div>

        {/* 1. Bismillah Calligraphy */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="my-3 px-6 py-4 rounded-2xl bg-[#261E17]/60 border border-[#D4AF37]/30 shadow-[0_8px_30px_rgba(0,0,0,0.5)] w-full"
        >
          <p className="font-arabic text-2xl sm:text-3xl md:text-4xl text-[#F7E2A8] font-normal tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] leading-relaxed">
            {WEDDING_DATA.upperTopQuotes.bismillahArabic}
          </p>
          <p className="font-silian text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-[#D8C5A0]/85 mt-2">
            {WEDDING_DATA.upperTopQuotes.bismillahTranslation}
          </p>
        </motion.div>

        {/* 2. Quranic Ayah on Matrimony (Surah Ar-Rum 30:21) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mt-6 p-6 sm:p-7 rounded-2xl bg-[#221A14]/70 border border-[#D4AF37]/25 backdrop-blur-sm relative w-full shadow-[0_10px_35px_rgba(0,0,0,0.4)]"
        >
          <Quote className="w-8 h-8 text-[#D4AF37]/30 mx-auto mb-2" />

          {/* Arabic Ayah */}
          <p className="font-arabic text-xl sm:text-2xl text-[#FFF2CC] leading-loose mb-3" dir="rtl">
            {WEDDING_DATA.upperTopQuotes.quranVerseArabic}
          </p>

          {/* English Translation */}
          <p className="font-cormorant text-base sm:text-lg text-[#EAE0D5] italic font-light leading-relaxed mb-3">
            &ldquo;{WEDDING_DATA.upperTopQuotes.quranVerseTranslation}&rdquo;
          </p>

          {/* Citation */}
          <span className="font-cinzel text-[10px] tracking-[0.24em] text-[#D4AF37] font-semibold">
            {WEDDING_DATA.upperTopQuotes.quranCitation}
          </span>
        </motion.div>

        {/* 3. Custom Upper Quote Slot ("xxxx") Card with interactive preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="mt-6 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#291F17]/90 via-[#33261C]/90 to-[#291F17]/90 border border-[#E8C872]/40 w-full relative"
        >
          <div className="flex items-center justify-between mb-2 pb-2 border-b border-[#D4AF37]/20">
            <div className="flex items-center gap-1.5 text-[#E8C872]">
              <Sparkles className="w-3.5 h-3.5" />
              <span className="font-cinzel text-[9.5px] uppercase tracking-[0.22em] font-semibold">
                FEATURED TOP QUOTE
              </span>
            </div>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="flex items-center gap-1 text-[9px] font-silian uppercase tracking-[0.16em] text-[#CBB288] hover:text-[#FFF] transition-colors cursor-pointer"
            >
              {isEditing ? <Check className="w-3 h-3 text-emerald-400" /> : <Edit3 className="w-3 h-3" />}
              <span>{isEditing ? 'Save' : 'Customize Quote'}</span>
            </button>
          </div>

          {isEditing ? (
            <div className="flex flex-col gap-2 mt-2">
              <input
                type="text"
                value={customQuote}
                onChange={(e) => setCustomQuote(e.target.value)}
                placeholder="Enter custom quote or text..."
                className="w-full px-3 py-2 rounded-lg bg-[#15100B] border border-[#D4AF37]/50 text-sm text-[#F5EDE4] focus:outline-none focus:border-[#F2D795]"
              />
              <p className="text-[8.5px] font-silian text-[#A6937C] text-left">
                Replaces top quote slot (&quot;xxxx&quot;). You can also edit in <code>invitationData.ts</code>.
              </p>
            </div>
          ) : (
            <p className="font-cormorant text-lg sm:text-xl text-[#FFF5DE] italic font-normal my-1">
              &ldquo;{customQuote}&rdquo;
            </p>
          )}

          <div className="mt-3 flex items-center justify-center gap-3">
            <span className="h-[1px] w-8 bg-[#D4AF37]/40" />
            <span className="font-cinzel text-[8.5px] uppercase tracking-[0.26em] text-[#D4AF37]">
              DR. SHAFEEQ &amp; AMAL DIYA
            </span>
            <span className="h-[1px] w-8 bg-[#D4AF37]/40" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default UpperTopQuoteSection;

