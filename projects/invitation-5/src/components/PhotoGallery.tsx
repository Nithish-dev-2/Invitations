import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';

const reveal = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] as const },
};

interface GalleryItem {
  id: number;
  image: string;
  title: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    image: '/invitation-5/assets/gallery/gallery_1.jpg',
    title: 'Cherished Moments',
  },
  {
    id: 2,
    image: '/invitation-5/assets/gallery/gallery_2.jpg',
    title: 'A Sacred Promise',
  },
  {
    id: 3,
    image: '/invitation-5/assets/gallery/gallery_3.jpg',
    title: 'Eternal Bond',
  },
  {
    id: 4,
    image: '/invitation-5/assets/gallery/gallery_4.jpg',
    title: 'Together Forever',
  },
  {
    id: 5,
    image: '/invitation-5/assets/gallery/gallery_5.jpg',
    title: 'Love & Blessings',
  },
];

// Gold Lotus Emblem SVG
const GoldLotusEmblem: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 48 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} filter drop-shadow-[0_2px_8px_rgba(212,175,55,0.45)]`}
  >
    <defs>
      <linearGradient id="lotusGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFF9E6" />
        <stop offset="35%" stopColor="#F5DF9E" />
        <stop offset="70%" stopColor="#D4AF37" />
        <stop offset="100%" stopColor="#9E7822" />
      </linearGradient>
    </defs>
    <path
      d="M24 2C24 2 28.5 10 28.5 18C28.5 24 24 27 24 27C24 27 19.5 24 19.5 18C19.5 10 24 2 24 2Z"
      stroke="url(#lotusGoldGrad)"
      strokeWidth="1.2"
      fill="none"
    />
    <path
      d="M24 27C21 26 15 21 14 14C13 8 17 4 17 4C17 4 17.5 12 21 18C22.5 20.5 24 27 24 27Z"
      stroke="url(#lotusGoldGrad)"
      strokeWidth="1.1"
      fill="none"
    />
    <path
      d="M24 27C27 26 33 21 34 14C35 8 31 4 31 4C31 4 30.5 12 27 18C25.5 20.5 24 27 24 27Z"
      stroke="url(#lotusGoldGrad)"
      strokeWidth="1.1"
      fill="none"
    />
    <path
      d="M24 27C18 26.5 9 24 6 18C3.5 13 8 9 8 9C8 9 9.5 17 15 22C19 25 24 27 24 27Z"
      stroke="url(#lotusGoldGrad)"
      strokeWidth="0.95"
      fill="none"
    />
    <path
      d="M24 27C30 26.5 39 24 42 18C44.5 13 40 9 40 9C40 9 38.5 17 33 22C29 25 24 27 24 27Z"
      stroke="url(#lotusGoldGrad)"
      strokeWidth="0.95"
      fill="none"
    />
    <path
      d="M16 28C19 30 29 30 32 28M20 31C22 32 26 32 28 31"
      stroke="url(#lotusGoldGrad)"
      strokeWidth="1"
      strokeLinecap="round"
    />
    <circle cx="24" cy="33.5" r="1" fill="url(#lotusGoldGrad)" />
  </svg>
);

// Gold Decorative Divider
const GoldDivider: React.FC<{ className?: string }> = ({ className = 'my-2' }) => (
  <div className={`flex items-center justify-center gap-2 w-32 sm:w-40 mx-auto opacity-80 ${className}`}>
    <div className="h-[0.75px] flex-1 bg-gradient-to-r from-transparent to-[#D4AF37]" />
    <div className="w-1.5 h-1.5 rotate-45 bg-[#F5DF9E] shadow-[0_0_6px_#D4AF37]" />
    <div className="h-[0.75px] flex-1 bg-gradient-to-l from-transparent to-[#D4AF37]" />
  </div>
);

// Traditional Greek Key / Corner Fretwork Ornament
const CornerFretwork: React.FC<{ position: 'tl' | 'tr' | 'bl' | 'br' }> = ({ position }) => {
  const transforms = {
    tl: '',
    tr: 'scale-x-[-1]',
    bl: 'scale-y-[-1]',
    br: 'scale-x-[-1] scale-y-[-1]',
  };
  const positions = {
    tl: 'top-1 left-1',
    tr: 'top-1 right-1',
    bl: 'bottom-1 left-1',
    br: 'bottom-1 right-1',
  };

  return (
    <div className={`absolute ${positions[position]} ${transforms[position]} pointer-events-none z-10 w-4 h-4`}>
      <svg viewBox="0 0 16 16" fill="none" className="w-full h-full">
        <path
          d="M0 0H14V5H6V11H12V8H9M0 0V14H5V6H11V12H8V9"
          stroke="#E5C378"
          strokeWidth="0.85"
          fill="none"
          opacity="0.9"
        />
        <rect x="0" y="0" width="2" height="2" fill="#FFF9E6" />
      </svg>
    </div>
  );
};

export const PhotoGallery: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? GALLERY_ITEMS.length - 1 : prev - 1));
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev === GALLERY_ITEMS.length - 1 ? 0 : prev + 1));
  }, []);

  // Keyboard navigation for lightbox modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isModalOpen) return;
      if (e.key === 'Escape') setIsModalOpen(false);
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen, prevSlide, nextSlide]);

  const current = GALLERY_ITEMS[currentIndex];

  return (
    <section
      id="gallery"
      className="relative w-full bg-[#050D18] flex items-center justify-center overflow-hidden select-none"
    >
      {/* Master 9:16 Aspect-Ratio Locked Frame matching Hero & SacredBeginning */}
      <div className="relative w-full max-w-[500px] aspect-[9/16] mx-auto overflow-hidden">
        {/* Layer 0: Seamless High-Resolution Backdrop Image */}
        <motion.img
          src="/invitation-5/assets/opulent_mandap_gallery_backdrop.png"
          alt="Opulent Navy and Gold Wedding Mandap Backdrop"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none drop-shadow-[0_8px_30px_rgba(0,0,0,0.9)]"
        />

        {/* Soft radial golden sheen over center to elevate photo & text contrast */}
        <div className="absolute inset-0 bg-radial from-[#00142C]/10 via-transparent to-[#000A1A]/40 pointer-events-none" />

        {/* ========================================================== */}
        {/* Content Container with Choreographed Staggered Reveal      */}
        {/* ========================================================== */}
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-between py-6 sm:py-8 px-4 sm:px-6 select-none">
          {/* --- 1. Top Area: Lotus Emblem & Simple Gallery Title Alone --- */}
          <div className="w-full flex flex-col items-center text-center pt-2 sm:pt-3 flex-shrink-0">
            {/* Golden Lotus Icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex justify-center mb-1 sm:mb-1.5 transform hover:scale-105 transition-transform duration-300"
            >
              <GoldLotusEmblem className="w-8 h-8 sm:w-9 sm:h-9" />
            </motion.div>

            {/* Main Title: Gallery alone */}
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="font-playfair text-[28px] min-[360px]:text-[32px] sm:text-[36px] text-[#FFF9EE] font-normal leading-tight m-0 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] tracking-wide"
            >
              Gallery
            </motion.h2>

            {/* Gold Decorative Divider */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0.7 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              <GoldDivider className="my-1.5 sm:my-2" />
            </motion.div>
          </div>

          {/* --- 2. Centerpiece: Clickable Portrait Photo Frame with Full View --- */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-[80%] max-w-[320px] h-[280px] sm:h-[305px] mx-auto flex items-center justify-center flex-shrink-0 my-auto"
          >
            {/* Outer Gold Border Frame */}
            <div className="absolute inset-0 border border-[#D4AF37]/80 rounded-[4px] shadow-[0_16px_40px_rgba(0,0,0,0.85)] pointer-events-none z-10" />

            {/* Inset Second Gold Pinstripe */}
            <div className="absolute inset-1.5 border border-[#D4AF37]/45 rounded-[2px] pointer-events-none z-10" />

            {/* Corner Fretwork / Greek-Key Filigree Brackets */}
            <CornerFretwork position="tl" />
            <CornerFretwork position="tr" />
            <CornerFretwork position="bl" />
            <CornerFretwork position="br" />

            {/* Left Circular Navigation Arrow Button (<) */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevSlide();
              }}
              aria-label="Previous photo"
              className="absolute -left-4 sm:-left-5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#D4AF37]/75 bg-[#050D18]/90 text-[#E5C378] flex items-center justify-center hover:scale-105 active:scale-95 shadow-[0_4px_16px_rgba(0,0,0,0.9)] cursor-pointer transition-all"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Right Circular Navigation Arrow Button (>) */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextSlide();
              }}
              aria-label="Next photo"
              className="absolute -right-4 sm:-right-5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#D4AF37]/75 bg-[#050D18]/90 text-[#E5C378] flex items-center justify-center hover:scale-105 active:scale-95 shadow-[0_4px_16px_rgba(0,0,0,0.9)] cursor-pointer transition-all"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Clickable Image Container to trigger Full View */}
            <div
              onClick={() => setIsModalOpen(true)}
              className="relative w-full h-full overflow-hidden rounded-[2px] bg-[#0A1322] cursor-pointer group"
              title="Click to view full image"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={current.image}
                  alt={current.title}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: 'easeInOut' }}
                  className="w-full h-full object-cover object-center select-none transition-transform duration-500 group-hover:scale-105"
                />
              </AnimatePresence>

              {/* Hover Full-View Icon Cue */}
              <div className="absolute bottom-2.5 right-2.5 z-20 w-7 h-7 rounded-full bg-[#050D18]/80 border border-[#D4AF37]/70 text-[#E5C378] flex items-center justify-center opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all shadow-md">
                <Maximize2 className="w-3.5 h-3.5" />
              </div>
            </div>
          </motion.div>

          {/* --- 3. Bottom Area: Very Minimal Content Below Image --- */}
          <div className="w-full flex flex-col items-center text-center pb-3 sm:pb-4 flex-shrink-0">
            {/* Minimal Single Line Title */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="font-cormorant italic text-[15px] min-[360px]:text-[16.5px] sm:text-[17.5px] text-[#EADDCF] leading-tight m-0 mb-2 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
            >
              {current.title}
            </motion.p>

            {/* Minimal Pagination Dots */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center justify-center gap-2"
            >
              {GALLERY_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`cursor-pointer transition-all duration-300 ${
                    idx === currentIndex
                      ? 'w-6 sm:w-7 h-1.5 rounded-full bg-[#E5C378] shadow-[0_0_8px_#D4AF37]'
                      : 'w-1.5 h-1.5 rounded-full bg-[#CBB998]/40 hover:bg-[#CBB998]/75'
                  }`}
                />
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* 4. Full-View Lightbox Modal on Click                         */}
      {/* ============================================================ */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 z-[2000] bg-black/92 backdrop-blur-md flex flex-col items-center justify-center p-4 select-none cursor-zoom-out"
          >
            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              aria-label="Close full view"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-30 w-10 h-10 rounded-full bg-[#050D18]/85 border border-[#D4AF37]/80 text-[#F9E8B8] flex items-center justify-center hover:bg-[#D4AF37]/20 active:scale-95 transition-all shadow-lg cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Nav Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevSlide();
              }}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-[#050D18]/85 border border-[#D4AF37]/80 text-[#F9E8B8] flex items-center justify-center hover:bg-[#D4AF37]/20 active:scale-95 transition-all shadow-lg cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Right Nav Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextSlide();
              }}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-[#050D18]/85 border border-[#D4AF37]/80 text-[#F9E8B8] flex items-center justify-center hover:bg-[#D4AF37]/20 active:scale-95 transition-all shadow-lg cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Full Image Frame */}
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-[90vw] max-h-[82vh] flex flex-col items-center justify-center cursor-default"
            >
              <img
                src={current.image}
                alt={current.title}
                className="max-w-[90vw] max-h-[78vh] object-contain rounded-[8px] border border-[#D4AF37]/65 shadow-[0_20px_60px_rgba(0,0,0,0.95)]"
              />

              {/* Minimal caption below modal image */}
              <div className="mt-3 flex items-center justify-center gap-3 text-center">
                <span className="font-playfair text-[16px] sm:text-[18px] text-[#FFF9EE]">
                  {current.title}
                </span>
                <span className="text-[#D4AF37]/60">•</span>
                <span className="font-numbers text-[13px] text-[#CBB998]">
                  {currentIndex + 1} / {GALLERY_ITEMS.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PhotoGallery;
