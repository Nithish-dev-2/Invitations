import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
  subtitle: string;
}

export interface GalleryCardConfig {
  id: string;
  caption: string;
  subtitle: string;
  aspectClass: string;
  images: {
    src: string;
    alt: string;
  }[];
}

export const GALLERY_CARDS: GalleryCardConfig[] = [
  {
    id: 'together',
    caption: 'Together',
    subtitle: 'Hand in hand beneath sunlit skies, walking where the ocean whispers forever.',
    aspectClass: 'aspect-[16/10]',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
        alt: 'Couple walking hand-in-hand along the sunlit beach shore',
      },
      {
        src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
        alt: 'Bride and groom sunset embrace by the beach',
      },
      {
        src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=80',
        alt: 'Intimate forehead touch in golden hour light',
      },
    ],
  },
  {
    id: 'little-things',
    caption: 'The little things',
    subtitle: 'Shared laughter, sweet glances, and the joyful quiet moments that mean everything.',
    aspectClass: 'aspect-[4/3]',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80',
        alt: 'Bride and groom laughing candidly with champagne glasses',
      },
      {
        src: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=800&q=80',
        alt: 'Couple whispering and smiling in botanical garden',
      },
      {
        src: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=800&q=80',
        alt: 'Romantic twirl and laughter in white wedding gown',
      },
    ],
  },
  {
    id: 'always-us',
    caption: 'Always us',
    subtitle: 'Two hands intertwined, sealed with sacred promises of a lifetime together.',
    aspectClass: 'aspect-[4/3]',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=800&q=80',
        alt: 'Close-up of interlocked hands showing gold band and diamond ring',
      },
      {
        src: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=800&q=80',
        alt: 'Bride holding delicate white floral bouquet with groom hand',
      },
      {
        src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80',
        alt: 'Close up of delicate lace veil and gentle embrace',
      },
    ],
  },
];

export interface GallerySectionProps {
  className?: string;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ className = '' }) => {
  // Current active photo index (0, 1, or 2) across all cards simultaneously
  const [galleryStep, setGalleryStep] = useState<number>(0);
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  // Flattened array of all photos for full lightbox browsing
  const allPhotos = useMemo<GalleryPhoto[]>(() => {
    const list: GalleryPhoto[] = [];
    GALLERY_CARDS.forEach((card) => {
      card.images.forEach((img) => {
        list.push({
          src: img.src,
          alt: img.alt,
          caption: card.caption,
          subtitle: card.subtitle,
        });
      });
    });
    return list;
  }, []);

  // Automatic slideshow: changes images across all cards simultaneously
  useEffect(() => {
    const interval = setInterval(() => {
      setGalleryStep((prev) => (prev + 1) % 3);
    }, 3800);

    return () => clearInterval(interval);
  }, []);

  // Single common < and > navigation handlers for all three images
  const handlePrevGallery = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setGalleryStep((prev) => (prev - 1 + 3) % 3);
  };

  const handleNextGallery = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setGalleryStep((prev) => (prev + 1) % 3);
  };

  // Open lightbox at a specific card's currently displayed image
  const handleOpenCardInLightbox = (cardIdx: number) => {
    setActiveLightboxIndex(cardIdx * 3 + galleryStep);
  };

  // Keyboard navigation for lightbox
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (activeLightboxIndex === null) return;
      if (e.key === 'Escape') {
        setActiveLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveLightboxIndex((prev) => (prev !== null ? (prev + 1) % allPhotos.length : 0));
      } else if (e.key === 'ArrowLeft') {
        setActiveLightboxIndex((prev) =>
          prev !== null ? (prev - 1 + allPhotos.length) % allPhotos.length : 0
        );
      }
    },
    [activeLightboxIndex, allPhotos.length]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const activePhoto = activeLightboxIndex !== null ? allPhotos[activeLightboxIndex] : null;

  return (
    <section
      id="gallery"
      className={`relative w-full bg-cover bg-top overflow-hidden pt-8 pb-14 sm:pt-12 sm:pb-20 px-3 sm:px-6 flex flex-col items-center justify-center select-none ${className}`}
      style={{
        backgroundImage: `url('/invitation-7/assets/wedding-journey/journey-background.webp')`,
        backgroundRepeat: 'no-repeat',
      }}
      aria-label="Moments to Treasure Wedding Photo Gallery"
    >



      {/* Decorative Golden Wire Flourish Curves looping behind the photo cards */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="absolute inset-0 pointer-events-none overflow-hidden z-[1]"
      >
        <svg
          className="w-full h-full opacity-65"
          viewBox="0 0 540 960"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Left sweeping golden loop */}
          <path
            d="M -30,420 C 60,380 110,480 80,580 C 50,680 -20,710 40,790 C 80,840 180,820 220,780"
            stroke="#cfa856"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          {/* Central subtle circular arc */}
          <path
            d="M 160,340 C 320,290 480,330 520,440 C 550,520 490,620 440,650"
            stroke="#d4af37"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          {/* Right sweeping golden loop */}
          <path
            d="M 490,380 C 560,420 570,540 510,610 C 460,670 480,740 520,770 C 550,790 580,780 610,740"
            stroke="#cca45a"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          {/* Lower connecting flourish */}
          <path
            d="M 240,680 C 300,670 380,680 430,710"
            stroke="#d4af37"
            strokeWidth="0.9"
            strokeDasharray="3 3"
          />
        </svg>
      </motion.div>

      {/* Content Container constrained to mobile wedding artboard width */}
      <div className="relative z-10 w-full max-w-[440px] flex flex-col items-center">
        {/* ============================================================ */}
        {/* 1. HEADER REGION (No camera icon, refined fonts & alignment) */}
        {/* ============================================================ */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center mb-6 sm:mb-8 px-2"
        >
          {/* Eyebrow: OUR GALLERY */}
          <span className="font-['Montserrat',sans-serif] text-[12px] sm:text-[13px] tracking-[0.28em] uppercase text-[#8a5f0f] font-bold mb-1 drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]">
            OUR GALLERY
          </span>

          {/* Main Title: Moments to Treasure */}
          <h2 className="font-['Cormorant_Garamond',serif] font-bold text-[34px] sm:text-[42px] leading-tight text-[#071830] tracking-[-0.01em] mt-1 mb-2 drop-shadow-[0_1px_2px_rgba(255,255,255,0.85)]">
            Moments to Treasure
          </h2>

          {/* Delicate Gold Divider: — ◆ — */}
          <div className="flex items-center justify-center gap-2.5 w-[140px] sm:w-[170px] my-1.5">
            <div className="h-[0.85px] flex-1 bg-gradient-to-r from-transparent via-[#8a5f0f]/80 to-[#8a5f0f]" />
            <div className="w-1.5 h-1.5 rotate-45 bg-[#8a5f0f]" />
            <div className="h-[0.85px] flex-1 bg-gradient-to-l from-transparent via-[#8a5f0f]/80 to-[#8a5f0f]" />
          </div>

          {/* Subtitle: Little memories, a lifetime together. */}
          <p className="font-['Cormorant_Garamond',serif] text-[16px] sm:text-[18px] text-[#0f2c52] italic font-semibold leading-relaxed max-w-[340px] drop-shadow-[0_1px_2px_rgba(255,255,255,0.85)]">
            Little memories, a lifetime together.
          </p>
        </motion.div>

        {/* ============================================================ */}
        {/* 2. POLAROID PHOTO COMPOSITION WITH AUTO-CHANGE & < > ARROWS */}
        {/* ============================================================ */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full flex flex-col items-center"
        >
          {/* ---------------------------------------------------------- */}
          {/* CARD 1: TOP MAIN CARD (Beach Walk) */}
          {/* ---------------------------------------------------------- */}
          <div
            className="group relative z-10 w-full mb-3 sm:mb-4 transition-transform duration-300 ease-out hover:scale-[1.015] cursor-pointer"
            style={{
              transform: 'rotate(-1.6deg)',
              transformOrigin: 'center center',
            }}
            onClick={() => handleOpenCardInLightbox(0)}
            role="button"
            tabIndex={0}
            aria-label="View gallery photo 1"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') handleOpenCardInLightbox(0);
            }}
          >
            {/* Polaroid Paper Frame */}
            <div className="relative bg-[#fcfbf9] rounded-[2px] p-2.5 sm:p-3 pb-3 sm:pb-3.5 shadow-[0_12px_32px_rgba(13,34,64,0.18)] border border-[#ede7d8] transition-shadow duration-300 hover:shadow-[0_18px_42px_rgba(13,34,64,0.25)]">
              {/* Inner Photo Container with Paper-Matte Cut */}
              <div className="relative w-full aspect-[16/10] overflow-hidden rounded-[1px] bg-[#e8e2d4] shadow-inner">
                {/* Images with smooth cross-dissolve & scale transitions */}
                {GALLERY_CARDS[0].images.map((img, idx) => (
                  <img decoding="async"
                    key={idx}
                    src={img.src}
                    alt={img.alt}
                    className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-in-out ${
                      idx === galleryStep
                        ? 'opacity-100 scale-100'
                        : 'opacity-0 scale-102 pointer-events-none'
                    }`}
                    loading="lazy"
                  />
                ))}
              </div>
            </div>

            {/* Overlapping Botanical Floral Sprig on the Lower-Left Corner */}
            <div
              className="absolute -bottom-6 sm:-bottom-7 -left-5 sm:-left-6 w-24 sm:w-28 pointer-events-none z-20 filter drop-shadow-[0_8px_18px_rgba(13,34,64,0.22)]"
              style={{
                transform: 'rotate(-10deg)',
              }}
            >
              <img decoding="async"
                src="/invitation-7/assets/gallery/gallery-flower-sprig.webp"
                alt="Jasmine flower and olive foliage sprig"
                className="w-full h-auto object-contain"
                loading="lazy"
              />
            </div>
          </div>

          {/* ---------------------------------------------------------- */}
          {/* CARDS 2 & 3: DUAL BOTTOM CARDS (Church Couple & Hands) */}
          {/* ---------------------------------------------------------- */}
          <div className="relative z-10 w-full flex items-start justify-between gap-2.5 sm:gap-4 mt-1">
            {/* Card 2: Bottom-Left (Church Couple) */}
            <div
              className="group relative w-[48.5%] transition-transform duration-300 ease-out hover:scale-[1.025] cursor-pointer"
              style={{
                transform: 'rotate(-3.6deg) translateY(-2px)',
                transformOrigin: 'top center',
              }}
              onClick={() => handleOpenCardInLightbox(1)}
              role="button"
              tabIndex={0}
              aria-label="View gallery photo 2"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') handleOpenCardInLightbox(1);
              }}
            >
              <div className="relative bg-[#fcfbf9] rounded-[2px] p-2 sm:p-2.5 pb-2.5 sm:pb-3 shadow-[0_12px_28px_rgba(13,34,64,0.16)] border border-[#ede7d8] transition-shadow duration-300 hover:shadow-[0_16px_36px_rgba(13,34,64,0.22)]">
                {/* Photo container */}
                <div className="relative w-full aspect-[4/3] overflow-hidden rounded-[1px] bg-[#e8e2d4] shadow-inner">
                  {/* Images with smooth cross-dissolve & scale transitions */}
                  {GALLERY_CARDS[1].images.map((img, idx) => (
                    <img decoding="async"
                      key={idx}
                      src={img.src}
                      alt={img.alt}
                      className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-in-out ${
                        idx === galleryStep
                          ? 'opacity-100 scale-100'
                          : 'opacity-0 scale-102 pointer-events-none'
                      }`}
                      loading="lazy"
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Card 3: Bottom-Right (Hands with Rings) */}
            <div
              className="group relative w-[48.5%] transition-transform duration-300 ease-out hover:scale-[1.025] cursor-pointer"
              style={{
                transform: 'rotate(3.6deg) translateY(4px)',
                transformOrigin: 'top center',
              }}
              onClick={() => handleOpenCardInLightbox(2)}
              role="button"
              tabIndex={0}
              aria-label="View gallery photo 3"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') handleOpenCardInLightbox(2);
              }}
            >
              <div className="relative bg-[#fcfbf9] rounded-[2px] p-2 sm:p-2.5 pb-2.5 sm:pb-3 shadow-[0_12px_28px_rgba(13,34,64,0.16)] border border-[#ede7d8] transition-shadow duration-300 hover:shadow-[0_16px_36px_rgba(13,34,64,0.22)]">
                {/* Photo container */}
                <div className="relative w-full aspect-[4/3] overflow-hidden rounded-[1px] bg-[#e8e2d4] shadow-inner">
                  {/* Images with smooth cross-dissolve & scale transitions */}
                  {GALLERY_CARDS[2].images.map((img, idx) => (
                    <img decoding="async"
                      key={idx}
                      src={img.src}
                      alt={img.alt}
                      className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-in-out ${
                        idx === galleryStep
                          ? 'opacity-100 scale-100'
                          : 'opacity-0 scale-102 pointer-events-none'
                      }`}
                      loading="lazy"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ============================================================ */}
        {/* 3. COMMON GALLERY CONTROLS (Single unified < > for all cards) */}
        {/* ============================================================ */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="w-full flex flex-col items-center"
        >
          <div className="flex items-center justify-center gap-3.5 mt-5 sm:mt-6 z-10">
            {/* Common Previous Button: < */}
            <button
              type="button"
              onClick={handlePrevGallery}
              className="w-9 h-9 rounded-full bg-[#fcfbf9] border border-[#ede7d8] hover:border-[#8a5f0f] shadow-[0_4px_14px_rgba(13,34,64,0.12)] text-[#071830] hover:text-[#8a5f0f] flex items-center justify-center transition-all duration-200 hover:scale-108 active:scale-95 cursor-pointer"
              aria-label="Previous photos"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Active Set Indicator Dots */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#fcfbf9]/85 border border-[#ede7d8] shadow-xs backdrop-blur-xs">
              {[0, 1, 2].map((step) => (
                <button
                  key={step}
                  type="button"
                  onClick={() => setGalleryStep(step)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    step === galleryStep ? 'w-5 bg-[#8a5f0f]' : 'w-2 bg-[#8a5f0f]/30 hover:bg-[#8a5f0f]/60'
                  }`}
                  aria-label={`Go to photo set ${step + 1}`}
                />
              ))}
            </div>

            {/* Common Next Button: > */}
            <button
              type="button"
              onClick={handleNextGallery}
              className="w-9 h-9 rounded-full bg-[#fcfbf9] border border-[#ede7d8] hover:border-[#8a5f0f] shadow-[0_4px_14px_rgba(13,34,64,0.12)] text-[#071830] hover:text-[#8a5f0f] flex items-center justify-center transition-all duration-200 hover:scale-108 active:scale-95 cursor-pointer"
              aria-label="Next photos"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Bottom Explore Callout */}
          <div
            className="flex items-center justify-center gap-2 mt-3 cursor-pointer group transition-all duration-300 py-1 px-4 rounded-full hover:bg-white/40"
            onClick={() => handleOpenCardInLightbox(0)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') handleOpenCardInLightbox(0);
            }}
          >
            {/* Four Golden Corner Brackets Icon: [ ] */}
            <svg
              className="w-4 h-4 text-[#8a5f0f] transition-transform duration-300 group-hover:scale-110"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 8V5a1 1 0 0 1 1-1h3" />
              <path d="M16 4h3a1 1 0 0 1 1 1v3" />
              <path d="M20 16v3a1 1 0 0 1-1 1h-3" />
              <path d="M8 20H5a1 1 0 0 1-1-1v-3" />
            </svg>

            {/* Text: Tap a photo to explore */}
            <span className="font-['Cormorant_Garamond',serif] text-[16px] sm:text-[17px] font-medium text-[#132844] tracking-wide group-hover:text-[#0b1c33] transition-colors">
              Tap a photo to explore
            </span>
          </div>
        </motion.div>
      </div>

      {/* ============================================================ */}
      {/* 4. INTERACTIVE LIGHTBOX MODAL */}
      {/* ============================================================ */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071322]/85 backdrop-blur-md p-4 animate-in fade-in duration-200"
          onClick={() => setActiveLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
        >
          {/* Minimalist Photo-Focused Modal Container */}
          <div
            className="relative w-full max-w-[430px] sm:max-w-[470px] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar: Clean Title, Counter & Close Button */}
            <div className="w-full flex items-center justify-between mb-2.5 px-1 text-white">
              <div className="flex items-baseline gap-2">
                <span className="font-['Cormorant_Garamond',serif] italic font-semibold text-[22px] sm:text-[24px] text-[#fcfbf9] tracking-wide drop-shadow-sm">
                  {activePhoto.caption}
                </span>
                <span className="font-['Montserrat',sans-serif] text-[11px] text-[#cfa856] font-medium tracking-widest uppercase">
                  {activeLightboxIndex! + 1} / {allPhotos.length}
                </span>
              </div>

              {/* Close Button */}
              <button
                type="button"
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center backdrop-blur-xs transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer"
                onClick={() => setActiveLightboxIndex(null)}
                aria-label="Close photo preview"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Photo Container with Elegant Framed Border: Full Image Visible without cropping */}
            <div className="relative w-full max-h-[72vh] flex items-center justify-center overflow-hidden rounded-[3px] bg-[#fcfbf9] p-2 sm:p-2.5 pb-2.5 sm:pb-3 shadow-[0_24px_60px_rgba(0,0,0,0.65)] border border-[#ede7d8]">
              <div className="relative w-full max-h-[67vh] flex items-center justify-center overflow-hidden rounded-[2px] bg-[#141e2a]">
                <img decoding="async"
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  className="max-h-[67vh] w-auto max-w-full object-contain select-none block"
                />
              </div>
            </div>

            {/* Bottom Controls Bar: < > placed in bottom of image */}
            <div className="flex items-center justify-center gap-3.5 mt-3 z-30">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveLightboxIndex((prev) => (prev! - 1 + allPhotos.length) % allPhotos.length);
                }}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/15 hover:bg-white/30 text-white border border-white/25 flex items-center justify-center shadow-lg backdrop-blur-sm transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer"
                aria-label="Previous photo"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveLightboxIndex((prev) => (prev! + 1) % allPhotos.length);
                }}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/15 hover:bg-white/30 text-white border border-white/25 flex items-center justify-center shadow-lg backdrop-blur-sm transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer"
                aria-label="Next photo"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default GallerySection;
