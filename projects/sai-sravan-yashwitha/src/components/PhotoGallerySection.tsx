import React, { useState, useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { createPortal } from 'react-dom';

interface PhotoItem {
  id: number;
  src: string;
  title: string;
  subtitle: string;
}

const photos: PhotoItem[] = [
  {
    id: 1,
    src: '/gallery-1.webp',
    title: 'Together in Love',
    subtitle: 'Where every heartbeat finds its home',
  },
  {
    id: 2,
    src: '/gallery-2.webp',
    title: 'Endless Smiles',
    subtitle: 'Moments filled with laughter and warmth',
  },
  {
    id: 3,
    src: '/gallery-3.webp',
    title: 'Gentle Promises',
    subtitle: 'Walking hand in hand toward tomorrow',
  },
  {
    id: 4,
    src: '/gallery-4.webp',
    title: 'Timeless Grace',
    subtitle: 'Cherished memories woven in tradition',
  },
  {
    id: 5,
    src: '/sai-sravan-yashwitha/couples/WhatsApp%20Image%202026-11-19%20at%207.19.39%20PM.webp',
    title: 'Bound by Destiny',
    subtitle: 'Two souls united in love and blessing',
  },
  {
    id: 6,
    src: '/sai-sravan-yashwitha/couples/WhatsApp%20Image%202026-11-19%20at%207.19.40%20PM.webp',
    title: 'Forever Yours',
    subtitle: 'The beginning of our greatest adventure',
  },
];

export const PhotoGallerySection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Touch swipe handling
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const prevPhoto = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
    setTimeout(() => setIsTransitioning(false), 350);
  };

  const nextPhoto = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setActiveIndex((prev) => (prev + 1) % photos.length);
    setTimeout(() => setIsTransitioning(false), 350);
  };

  const goToPhoto = (index: number) => {
    if (index === activeIndex || isTransitioning) return;
    setIsTransitioning(true);
    setActiveIndex(index);
    setTimeout(() => setIsTransitioning(false), 350);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 45;

    if (distance > minSwipeDistance) {
      nextPhoto();
    } else if (distance < -minSwipeDistance) {
      prevPhoto();
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const prevLightbox = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev! - 1 + photos.length) % photos.length);
    }
  };

  const nextLightbox = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev! + 1) % photos.length);
    }
  };

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevLightbox();
      if (e.key === 'ArrowRight') nextLightbox();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const bodyOverflow = document.body.style.overflow;
    const rootOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = bodyOverflow;
      document.documentElement.style.overflow = rootOverflow;
    };
  }, [lightboxIndex]);

  const currentPhoto = photos[activeIndex];

  return (
    <section
      id="gallery"
      className="relative w-full min-h-[720px] sm:min-h-[780px] pt-10 pb-10 sm:py-14 px-4 sm:px-6 overflow-hidden flex flex-col items-center justify-between"
      style={{
        background: `
          radial-gradient(ellipse 90% 50% at 50% 0%, rgba(255,210,160,0.50) 0%, transparent 65%),
          radial-gradient(ellipse 70% 35% at 50% 75%, rgba(255,225,180,0.30) 0%, transparent 60%),
          radial-gradient(ellipse 35% 60% at 5% 50%, rgba(255,220,175,0.20) 0%, transparent 55%),
          radial-gradient(ellipse 35% 60% at 95% 50%, rgba(255,220,175,0.20) 0%, transparent 55%),
          #FFEBD2
        `,
      }}
      aria-labelledby="gallery-heading"
    >
      {/* Top seamless blend from Engagement & Reception (#FFEBD2 → transparent) */}
      <div className="absolute top-0 inset-x-0 h-20 sm:h-28 bg-gradient-to-b from-[#FFEBD2] via-[#FFEBD2]/80 to-transparent pointer-events-none z-10" />

      {/* Bottom seamless blend into Guest Guide (#FFEBD2) */}
      <div
        className="absolute bottom-0 inset-x-0 h-24 sm:h-28 pointer-events-none z-10"
        style={{
          background: 'linear-gradient(to bottom, transparent 0%, rgba(255,235,210,0.6) 45%, #FFEBD2 100%)',
        }}
        aria-hidden="true"
      />

      {/* Main Content Column */}
      <div className="gallery-layout relative z-10 w-full max-w-lg mx-auto flex flex-col items-center">
        {/* Section Header */}
        <header className="gallery-layout__header text-center mb-6 sm:mb-8 select-none">
          <p className="reveal-fade-down font-['Cinzel',serif] text-[10px] sm:text-[11px] uppercase tracking-[0.28em] font-bold text-[#96703B]">
            Moments We Treasure
          </p>

          <h2
            id="gallery-heading"
            className="reveal-fade-up reveal-delay-1 mt-1 font-['Cormorant_Garamond',serif] italic text-[42px] sm:text-[48px] font-normal text-[#4A1016] leading-tight drop-shadow-xs"
          >
            Our Memories
          </h2>

          <p className="reveal-fade-up reveal-delay-2 mt-1.5 font-['Cormorant_Garamond',serif] italic text-[15px] sm:text-[17px] text-[#6E4E3A] max-w-xs sm:max-w-sm mx-auto leading-snug">
            A glimpse into our journey of love, laughter, and forever.
          </p>
        </header>

        {/* ── Central Showcase Container ── */}
        <div className="gallery-layout__showcase reveal-photo-drop reveal-delay-2 relative w-full max-w-[360px] sm:max-w-[390px] aspect-[910/1270] mx-auto select-none">
          {/* Photo & Frame Showcase Wrapper (Card Level, Straight / No Tilt on Full Frame) */}
          <div
            className="relative w-full h-full transition-transform duration-300 ease-out cursor-pointer hover:scale-[1.008]"
            onClick={() => openLightbox(activeIndex)}
          >
            {/* Photo Slot inside the Ornate Stationery Card Frame */}
            <div
              className="absolute z-10 overflow-hidden cursor-pointer select-none"
              style={{
                top: '10.24%',
                left: '11.54%',
                width: '74.72%',
                height: '74.41%',
              }}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              role="button"
              tabIndex={0}
              aria-label={`View photo ${activeIndex + 1}: ${currentPhoto.title} in full screen`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') openLightbox(activeIndex);
              }}
            >
              <img
                key={currentPhoto.src}
                src={currentPhoto.src}
                alt={currentPhoto.title}
                className={`w-full h-full object-cover object-center transition-opacity duration-350 ease-out ${
                  isTransitioning ? 'opacity-70' : 'opacity-100'
                }`}
                style={{
                   transform: 'rotate(-3.5deg) scale(1.1)',
                   transformOrigin: 'center center',
                 }}
                loading="eager"
                fetchPriority="high"
              />
            </div>

            {/* Ornate Stationery Card Frame Overlay (Authentic Gold Rope, Filigree Corners, Ivory Parchment, Burgundy Ribbon) */}
            <img
              src="/stationery-card-frame.webp"
              alt="Ornate Ivory Stationery Card Frame"
              className="absolute inset-0 w-full h-full object-contain pointer-events-none drop-shadow-[0_16px_38px_rgba(50,25,12,0.18)] z-20"
              loading="eager"
            />
          </div>
        </div>

        {/* ── Photo Title & Subtitle Below Card ── */}
        <div className="gallery-layout__caption reveal-fade-up reveal-delay-3 mt-4 sm:mt-5 text-center select-none min-h-[64px] flex flex-col items-center justify-center">
          <h3
            key={`title-${currentPhoto.id}`}
            className="font-['Cormorant_Garamond',serif] text-[26px] sm:text-[30px] font-bold text-[#4A1016] leading-tight transition-opacity duration-300"
          >
            {currentPhoto.title}
          </h3>
          <p
            key={`sub-${currentPhoto.id}`}
            className="font-['Cormorant_Garamond',serif] italic text-[15px] sm:text-[16px] text-[#6E4E3A] mt-0.5 transition-opacity duration-300"
          >
            {currentPhoto.subtitle}
          </p>
        </div>

        {/* ── Desktop-only thumbnail strip (display: none below 900px) ── */}
        <div className="gallery-layout__thumbs" role="group" aria-label="Choose a photograph">
          {photos.map((photo, index) => (
            <button
              type="button"
              key={photo.id}
              onClick={() => goToPhoto(index)}
              className={index === activeIndex ? 'is-active' : ''}
              aria-label={`Show photo ${index + 1}: ${photo.title}`}
              aria-pressed={index === activeIndex}
            >
              <img src={photo.src} alt="" loading="lazy" decoding="async" />
            </button>
          ))}
        </div>

        {/* ── Navigation Controls: < PREV  • • • • • •  NEXT > ── */}
        <div className="gallery-layout__nav reveal-fade-up reveal-delay-4 mt-5 sm:mt-6 w-full max-w-[340px] flex items-center justify-between px-2 select-none">
          {/* PREV button */}
          <button
            type="button"
            onClick={prevPhoto}
            aria-label="Previous photograph"
            className="flex items-center gap-2 text-[#8C6239] hover:text-[#4A1016] active:scale-95 transition-all cursor-pointer group"
          >
            <span className="w-8 h-8 rounded-full border border-[#C59B4B] bg-[#FAF5EE] group-hover:bg-[#F2E5D0] flex items-center justify-center shadow-xs transition-colors">
              <ChevronLeft className="w-4 h-4 text-[#8C6239] group-hover:text-[#4A1016]" />
            </span>
            <span className="font-['Cinzel',serif] text-[11px] sm:text-xs font-bold tracking-[0.16em]">
              PREV
            </span>
          </button>

          {/* 6 Pagination Indicator Dots */}
          <div className="flex items-center gap-2" role="tablist" aria-label="Photo carousel pagination">
            {photos.map((photo, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  type="button"
                  key={photo.id}
                  onClick={() => goToPhoto(index)}
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Jump to photo ${index + 1}: ${photo.title}`}
                  className={`transition-all duration-300 cursor-pointer rounded-full ${
                    isActive
                      ? 'w-2.5 h-2.5 bg-[#4A1016] scale-110 shadow-xs'
                      : 'w-2 h-2 bg-[#C9A050] hover:bg-[#8C6239] opacity-75 hover:opacity-100'
                  }`}
                />
              );
            })}
          </div>

          {/* NEXT button */}
          <button
            type="button"
            onClick={nextPhoto}
            aria-label="Next photograph"
            className="flex items-center gap-2 text-[#8C6239] hover:text-[#4A1016] active:scale-95 transition-all cursor-pointer group"
          >
            <span className="font-['Cinzel',serif] text-[11px] sm:text-xs font-bold tracking-[0.16em]">
              NEXT
            </span>
            <span className="w-8 h-8 rounded-full border border-[#C59B4B] bg-[#FAF5EE] group-hover:bg-[#F2E5D0] flex items-center justify-center shadow-xs transition-colors">
              <ChevronRight className="w-4 h-4 text-[#8C6239] group-hover:text-[#4A1016]" />
            </span>
          </button>
        </div>
      </div>

      {/* ── Fullscreen Lightbox Modal ── */}
      {lightboxIndex !== null && createPortal(
        <div
          className="fixed inset-0 z-50 flex h-dvh w-screen items-center justify-center overflow-hidden overscroll-none bg-black/95 p-4 backdrop-blur-xl select-none transition-opacity duration-300 sm:p-6"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Full screen photo gallery"
        >
          <div
            className="gallery-lightbox__panel flex h-full w-full max-w-[420px] flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex w-full shrink-0 justify-start pb-4">
              <button
                type="button"
                onClick={closeLightbox}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F0D99F] bg-[#C9A46A] text-[#4A1016] shadow-lg transition-colors hover:bg-[#F4DFB2] active:scale-95"
                aria-label="Close photo preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex min-h-0 w-full flex-1 items-center justify-center">
              <img
                src={photos[lightboxIndex].src}
                alt=""
                className="max-h-full max-w-full object-contain shadow-2xl drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)] select-none"
              />
            </div>

            <div className="shrink-0 pt-5">
              <div className="z-50 flex items-center justify-center gap-2 rounded-full border border-[#C9A46A]/55 bg-[#241B18]/90 p-1.5 shadow-lg backdrop-blur-md">
                <button
                  type="button"
                  onClick={prevLightbox}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F0D99F] bg-[#C9A46A] text-[#4A1016] transition-colors hover:bg-[#F4DFB2] active:scale-95"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="w-7 h-7" />
                </button>

                <span
                  className="min-w-[3.5rem] text-center font-['Cinzel',serif] text-[10px] font-bold tracking-[0.12em] text-[#FFF7E8] tabular-nums"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  {String(lightboxIndex + 1).padStart(2, '0')}
                  <span className="px-1 text-[#C9A46A]">/</span>
                  {String(photos.length).padStart(2, '0')}
                </span>

                <button
                  type="button"
                  onClick={nextLightbox}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F0D99F] bg-[#C9A46A] text-[#4A1016] transition-colors hover:bg-[#F4DFB2] active:scale-95"
                  aria-label="Next photo"
                >
                  <ChevronRight className="w-7 h-7" />
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </section>
  );
};
