import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { User, MessageSquare, ChevronLeft, ChevronRight, Check } from 'lucide-react';

interface Wish {
  id: string;
  name: string;
  message: string;
  date?: string;
}

const DEFAULT_WISHES: Wish[] = [
  {
    id: '1',
    name: 'Ishaanvi Darshan Kurlawala',
    message: 'Sending the newlyweds all our love and warmest wishes as they begin their journey together. Cheers to a lifetime of happiness',
  },
  {
    id: '2',
    name: 'Uncle Michael & Aunt Rosemary',
    message: 'May your marriage be blessed with unending joy, deep companionship, and God’s richest graces as you build your holy home together.',
  },
  {
    id: '3',
    name: 'The Sandrasures Family',
    message: 'Wishing our beloved Suthaparan and Krishobana a lifetime of shared laughter, quiet comfort, and adventures beyond your sweetest dreams.',
  },
  {
    id: '4',
    name: 'Anthonythas & Family',
    message: 'May the sacred vows you seal today at the altar guide and fortify your hearts through every season of life. With all our love!',
  },
  {
    id: '5',
    name: 'Father David & Parish Community',
    message: 'May Christ remain the cornerstone of your love and union. Walking with you in prayer as you celebrate the Holy Sacrament of Matrimony.',
  },
  {
    id: '6',
    name: 'Kavitha & Priya',
    message: 'So incredibly overjoyed to celebrate this unforgettable milestone with you both. Here is to love, endless happiness, and happily ever after!',
  },
];

const STORAGE_KEY = 'wedding_wishes_suthaparan_krishobana';

export const BestWishesSection: React.FC = () => {
  const [wishes, setWishes] = useState<Wish[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Fallback
    }
    return DEFAULT_WISHES;
  });

  const [currentWishIndex, setCurrentWishIndex] = useState<number>(0);
  const [name, setName] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [showSuccessToast, setShowSuccessToast] = useState<boolean>(false);
  const [slideDirection, setSlideDirection] = useState<'left' | 'right'>('right');
  const wishesListRef = useRef<HTMLDivElement>(null);

  // Sync wishes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // Ignore
    }
  }, [wishes]);

  const handlePrevWish = () => {
    setSlideDirection('left');
    setCurrentWishIndex((prev) => (prev === 0 ? wishes.length - 1 : prev - 1));
  };

  const handleNextWish = () => {
    setSlideDirection('right');
    setCurrentWishIndex((prev) => (prev === wishes.length - 1 ? 0 : prev + 1));
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    if (!name.trim()) {
      setErrorMessage('Please enter your name.');
      return;
    }

    if (!message.trim()) {
      setErrorMessage('Please enter your message.');
      return;
    }

    setErrorMessage('');

    const newWish: Wish = {
      id: Date.now().toString(),
      name: name.trim(),
      message: message.trim(),
    };

    setWishes((prev) => [newWish, ...prev]);
    setName('');
    setMessage('');
    setShowSuccessToast(true);

    // Set carousel to point to the newly submitted wish
    setSlideDirection('left');
    setCurrentWishIndex(0);

    // Festive celebratory confetti shower
    try {
      confetti({
        particleCount: 85,
        spread: 75,
        origin: { y: 0.65 },
        colors: ['#640D17', '#B68B49', '#E5BA76', '#FAF6EE', '#FFFFFF'],
      });
    } catch {
      // Ignore
    }

    // Auto-scroll gently to the wishes display below
    setTimeout(() => {
      wishesListRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 350);

    setTimeout(() => {
      setShowSuccessToast(false);
    }, 4500);
  };

  const formatIndex = (num: number): string => {
    return num < 10 ? `0${num}` : `${num}`;
  };

  const activeWish = wishes[currentWishIndex] || wishes[0];

  return (
    <section
      id="best-wishes"
      className="relative w-full py-12 sm:py-16 px-3 sm:px-6 bg-[#FBEADC] flex flex-col items-center select-none overflow-x-hidden"
    >
      {/* 1. Header with Golden Rules & Centered Diamond */}
      <div className="flex flex-col items-center w-full max-w-[340px] mb-1">
        <div className="flex items-center justify-center gap-3 w-full">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-[#C69F54]/75 to-[#C69F54] flex-1" />
          <span className="font-cinzel font-semibold text-[11px] xs:text-[12px] sm:text-[12.5px] tracking-[0.28em] text-[#8C6D4A] uppercase whitespace-nowrap">
            BEST WISHES
          </span>
          <div className="h-[1px] bg-gradient-to-l from-transparent via-[#C69F54]/75 to-[#C69F54] flex-1" />
        </div>
        <span className="text-[#C69F54] text-[9px] leading-none mt-1">✦</span>
      </div>

      {/* 2. Subtitle: Leave a little love for */}
      <p className="font-cormorant italic font-semibold text-[18px] xs:text-[20px] sm:text-[22px] text-[#7A5722] leading-tight text-center mt-1">
        Leave a little love for
      </p>

      {/* 3. Couple Names in Calligraphy Script */}
      <h3 className="font-montecarlo text-[32px] xs:text-[38px] sm:text-[42px] leading-[1.08] mt-1 mb-1 text-center flex items-center justify-center gap-1.5 drop-shadow-xs">
        <span className="text-[#640D17]">Suthaparan</span>
        <span className="text-[#C69F54] font-montecarlo mx-1 text-[0.95em]">&amp;</span>
        <span className="text-[#640D17]">Krishobana</span>
      </h3>

      {/* 4. Three decorative gold diamonds below couple names */}
      <div className="flex items-center justify-center gap-2 mb-6 sm:mb-8 text-[#C69F54] text-[8px] tracking-[0.3em]">
        <span>✦</span>
        <span className="text-[10px]">✦</span>
        <span>✦</span>
      </div>

      {/* 5. Main Envelope Container with Elegant Tall Card Asset */}
      <div className="relative w-full max-w-[380px] xs:max-w-[420px] sm:max-w-[450px] mx-auto filter drop-shadow-[0_18px_40px_rgba(100,50,20,0.16)]">
        {/* Transparent Tall Envelope Base Image */}
        <img
          src="/invitation-10/assets/wishes/elegant_tall_card_wedding_envelope.png"
          alt="Elegant Tall Card Wedding Envelope"
          className="w-full h-auto block select-none pointer-events-none"
          loading="lazy"
        />

        {/* ==================== CARD INNER WRITING FORM ==================== */}
        {/* Positioned inside the tall ivory card with reduced height as requested */}
        <form
          onSubmit={handleSubmit}
          className="absolute inset-x-[18.5%] top-[9%] bottom-[36%] z-20 flex flex-col justify-between p-1 xs:p-1.5 sm:p-2 gap-2"
        >
          {/* Input 1: Your Name with User Icon */}
          <div className="relative w-full rounded-xl xs:rounded-2xl border border-[#D1B898]/90 bg-[#FFFDF9]/85 backdrop-blur-[1px] flex items-center px-3 py-1.5 xs:py-2 transition-all focus-within:border-[#8C6D4A] focus-within:ring-1 focus-within:ring-[#8C6D4A]/25 shadow-[0_1px_4px_rgba(78,51,23,0.04)]">
            <User className="w-3.5 h-3.5 xs:w-4 xs:h-4 text-[#8C6D4A] shrink-0 mr-2" />
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errorMessage) setErrorMessage('');
              }}
              className="w-full bg-transparent text-[13px] xs:text-[14px] sm:text-[14.5px] font-cormorant text-[#3E2816] placeholder:text-[#9F8A74] placeholder:font-cormorant placeholder:text-[13px] xs:placeholder:text-[14px] focus:outline-none"
            />
          </div>

          {/* Input 2: Your Message with MessageSquare Icon & Character Limit Counter */}
          <div className="relative w-full flex-1 rounded-xl xs:rounded-2xl border border-[#D1B898]/90 bg-[#FFFDF9]/85 backdrop-blur-[1px] p-2 xs:p-2.5 transition-all focus-within:border-[#8C6D4A] focus-within:ring-1 focus-within:ring-[#8C6D4A]/25 shadow-[0_1px_4px_rgba(78,51,23,0.04)] flex flex-col justify-between">
            <div className="flex items-start gap-2 w-full flex-1 min-h-0">
              <MessageSquare className="w-3.5 h-3.5 xs:w-4 xs:h-4 text-[#8C6D4A] shrink-0 mt-0.5" />
              <textarea
                placeholder="Your Message"
                rows={3}
                maxLength={200}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
                className="w-full h-full bg-transparent text-[13px] xs:text-[14px] sm:text-[14.5px] font-cormorant text-[#3E2816] placeholder:text-[#9F8A74] placeholder:font-cormorant placeholder:text-[13px] xs:placeholder:text-[14px] focus:outline-none resize-none leading-relaxed"
              />
            </div>

            {/* Character Counter (0 / 200) */}
            <div className="w-full text-right text-[10px] xs:text-[10.5px] font-cormorant text-[#8C6D4A]/80 tracking-wider pointer-events-none select-none mt-0.5">
              {message.length} / 200
            </div>
          </div>

          {/* Validation Error Message */}
          {errorMessage && (
            <p className="text-[11px] text-[#8B2635] font-cormorant font-semibold tracking-wide text-center -my-0.5">
              {errorMessage}
            </p>
          )}
        </form>

        {/* ==================== WAX SEAL & TEXT SUBMIT BUTTON ==================== */}
        {/* 1. Wax Seal Button Trigger */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.94 }}
          onClick={() => handleSubmit()}
          aria-label="Seal & Send Wishes"
          title="Click to seal and send your wish"
          className="absolute inset-x-[36%] top-[70%] h-[17%] z-30 rounded-full cursor-pointer bg-transparent hover:bg-[#C69F54]/15 active:bg-[#640D17]/20 transition-all focus:outline-none"
        >
          <span className="sr-only">Seal &amp; Send Wishes</span>
        </motion.button>

        {/* 2. SEND WISHES Text Button Trigger */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => handleSubmit()}
          aria-label="Send Wishes"
          title="Click to send your wish"
          className="absolute inset-x-[18%] top-[86%] bottom-[2%] z-30 rounded-2xl cursor-pointer bg-transparent hover:bg-[#C69F54]/10 active:bg-[#640D17]/15 transition-all focus:outline-none"
        >
          <span className="sr-only">Send Wishes</span>
        </motion.button>
      </div>

      {/* Success Notification Alert */}
      <AnimatePresence>
        {showSuccessToast && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            className="w-full max-w-[360px] mt-3 py-2 px-3 rounded-xl bg-[#FAF0E6] border border-[#D5BA8F] text-[#640D17] text-center font-cormorant italic text-[14px] shadow-xs flex items-center justify-center gap-1.5"
          >
            <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
            <span>Your warm blessing has been sealed and added below!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== 6. SUBMITTED WISHES SECTION (BELOW THE IMAGE) ==================== */}
      <div
        ref={wishesListRef}
        className="w-full max-w-[360px] xs:max-w-[400px] sm:max-w-[430px] mt-9 sm:mt-12 flex flex-col items-center"
      >
        {/* Subtle Decorative Subheader */}
        <div className="flex items-center justify-center gap-3 w-full mb-4 opacity-85">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-[#C69F54]/70 to-[#C69F54] flex-1" />
          <span className="font-cinzel font-semibold text-[10.5px] xs:text-[11.5px] tracking-[0.24em] text-[#8C6D4A] uppercase whitespace-nowrap">
            WARM BLESSINGS &amp; WISHES
          </span>
          <div className="h-[1px] bg-gradient-to-l from-transparent via-[#C69F54]/70 to-[#C69F54] flex-1" />
        </div>

        {/* Wishes Display Card */}
        <div className="w-full rounded-2xl xs:rounded-3xl bg-[#FFFDF9] border border-[#E5D5C0] shadow-[0_8px_30px_rgba(78,51,23,0.06)] p-6 xs:p-7 relative min-h-[160px] flex flex-col justify-between transition-all">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeWish?.id || currentWishIndex}
              initial={{ opacity: 0, x: slideDirection === 'right' ? 24 : -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: slideDirection === 'right' ? -24 : 24 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="flex flex-col justify-between h-full"
            >
              {/* Message text in clean elegant serif */}
              <p className="font-cormorant text-[15px] xs:text-[16px] sm:text-[16.5px] text-[#4A3B32] leading-[1.65] text-left">
                "{activeWish?.message}"
              </p>

              {/* Signer Name in flowing calligraphy script */}
              <div className="mt-4 text-right">
                <span className="font-montecarlo text-[24px] xs:text-[27px] sm:text-[29px] text-[#640D17] block leading-tight">
                  {activeWish?.name}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Pagination Controls: <  01 / 06  > */}
        <div className="flex items-center justify-center gap-7 mt-5 w-full">
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={handlePrevWish}
            aria-label="Previous wish"
            className="w-9 h-9 rounded-full border border-[#D5BA8F] bg-[#FFFDF9] text-[#8C6D4A] hover:bg-[#FAF0E6] hover:text-[#5A3F26] flex items-center justify-center transition-all shadow-2xs cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 stroke-[1.8]" />
          </motion.button>

          <span className="font-cinzel text-[13px] xs:text-[14px] font-semibold text-[#8C6D4A] tracking-[0.25em] select-none">
            {formatIndex(currentWishIndex + 1)} / {formatIndex(wishes.length)}
          </span>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={handleNextWish}
            aria-label="Next wish"
            className="w-9 h-9 rounded-full border border-[#D5BA8F] bg-[#FFFDF9] text-[#8C6D4A] hover:bg-[#FAF0E6] hover:text-[#5A3F26] flex items-center justify-center transition-all shadow-2xs cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 stroke-[1.8]" />
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default BestWishesSection;
