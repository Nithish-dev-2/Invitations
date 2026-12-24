import { useState, useEffect, useRef, useCallback } from 'react';

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  subtitle: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'sunset-terrace',
    src: '/invitation-6/assets/gallery/photo-1.webp',
    alt: 'Bride and Groom overlooking Mediterranean Sunset Terrace',
    title: 'Sunset Serenade',
    subtitle: 'Valldemossa Overlook',
  },
  {
    id: 'candlelit-dinner',
    src: '/invitation-6/assets/gallery/photo-3.webp',
    alt: 'Candlelit Wedding Reception Table Setting with Florals',
    title: 'Candlelit Evening',
    subtitle: 'Celebration Feast',
  },
  {
    id: 'golden-hour',
    src: '/invitation-6/assets/gallery/photo-4.webp',
    alt: 'Newlyweds in Golden Sunset Light',
    title: 'Golden Hour',
    subtitle: 'First Walk Together',
  },
  {
    id: 'bridal-bouquet',
    src: '/invitation-6/assets/gallery/photo-5.webp',
    alt: 'Delicate Peony and Rose Bridal Bouquet with Lace Gown',
    title: 'Blush Elegance',
    subtitle: 'Garden Blooms',
  },
  {
    id: 'ceremony-arch',
    src: '/invitation-6/assets/gallery/photo-6.webp',
    alt: 'Floral Archway for Outdoor Sacred Ceremony',
    title: 'Sacred Vows',
    subtitle: 'The Altar Under The Sky',
  },
  {
    id: 'wedding-rings',
    src: '/invitation-6/assets/gallery/photo-2.webp',
    alt: 'Diamond Wedding Rings on Velvet with Blush Roses',
    title: 'Eternal Promise',
    subtitle: 'The Sacred Bands',
  },
];

export interface GallerySectionProps {
  className?: string;
}

export function GallerySection({ className = '' }: GallerySectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchDelta, setTouchDelta] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const total = GALLERY_PHOTOS.length;

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  // Intersection observer for entrance animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Subtle auto-advance when not interacting and in view
  useEffect(() => {
    if (!isAutoPlaying || isLightboxOpen || !isVisible) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 5500);
    return () => clearInterval(interval);
  }, [isAutoPlaying, isLightboxOpen, isVisible, nextSlide]);

  // Touch Swipe Handlers for Mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsAutoPlaying(false);
    setTouchStart(e.targetTouches[0].clientX);
    setTouchDelta(0);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const currentTouch = e.targetTouches[0].clientX;
    setTouchDelta(currentTouch - touchStart);
  };

  const handleTouchEnd = () => {
    if (touchDelta < -40) {
      nextSlide();
    } else if (touchDelta > 40) {
      prevSlide();
    }
    setTouchStart(null);
    setTouchDelta(0);
  };

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className={`relative w-full h-[100svh] bg-[#031627] overflow-hidden flex items-center justify-center select-none ${className}`}
      aria-label="Wedding Photo Gallery"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* Centered Gallery Artboard Canvas with Proportional Spacing */}
      <div className="relative w-full h-full max-h-[100svh] max-w-[520px] aspect-auto overflow-hidden bg-[#031627] select-none shadow-[0_0_90px_rgba(0,0,0,0.9)] flex flex-col items-center justify-between pt-4 sm:pt-6 pb-4 sm:pb-6 px-3 sm:px-4">
        {/* Layer 0: Midnight Navy Textured Background with Gold Corner Foliage */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src="/invitation-6/assets/gallery/bg.webp"
            alt="Midnight Navy Textured Canvas"
            className="w-full h-full object-cover object-center pointer-events-none"
            loading="eager"
          />
          <div className="absolute inset-0 bg-radial from-transparent via-black/10 to-black/30 pointer-events-none" />
        </div>

        {/* 1. Top Header Region */}
        <div className="relative z-20 text-center flex flex-col items-center shrink-0">
          {/* Top Decorative Rule with Gold Diamond */}
          <div className="flex items-center justify-center gap-2.5 w-[140px] sm:w-[170px] mb-2 sm:mb-2.5">
            <div className="h-[0.85px] flex-1 bg-gradient-to-r from-transparent via-[#eed18c]/80 to-[#eed18c]" />
            <div className="w-2.5 h-2.5 rotate-45 border border-[#fae5b8] bg-[#d4af37]/60 shadow-[0_0_8px_rgba(212,175,55,0.7)]" />
            <div className="h-[0.85px] flex-1 bg-gradient-to-l from-transparent via-[#eed18c]/80 to-[#eed18c]" />
          </div>

          {/* Heading: "Gallery" in Great Vibes Calligraphy Script - Wrapped & Padded to Guarantee Zero Cuts */}
          <div className="overflow-visible filter drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)] drop-shadow-[0_0_24px_rgba(212,175,55,0.3)] flex items-center justify-center">
            <h2 className="font-['Great_Vibes',cursive] text-[46px] sm:text-[52px] md:text-[58px] leading-[1.3] pt-3 pb-4 px-6 sm:pt-4 sm:pb-5 sm:px-8 tracking-normal text-transparent bg-clip-text bg-gradient-to-b from-[#ffffff] via-[#fae5b8] to-[#cca45a] select-none overflow-visible m-0 inline-block">
              Gallery
            </h2>
          </div>

          {/* Bottom Decorative Rule with Gold Diamond - Spaced cleanly below y descender */}
          <div className="flex items-center justify-center gap-2 w-[105px] sm:w-[130px] mt-2 sm:mt-2.5 mb-1.5 sm:mb-2">
            <div className="h-[0.85px] flex-1 bg-gradient-to-r from-transparent via-[#eed18c]/80 to-[#eed18c]" />
            <div className="w-1.5 h-1.5 rotate-45 border border-[#fae5b8] bg-[#d4af37]/50" />
            <div className="h-[0.85px] flex-1 bg-gradient-to-l from-transparent via-[#eed18c]/80 to-[#eed18c]" />
          </div>

          {/* Subtitle: "M O M E N T S   T O   C H E R I S H" */}
          <p className="font-['Cinzel',serif] text-[9.5px] sm:text-[11px] tracking-[0.32em] uppercase text-[#eddcc4] font-medium drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] select-none m-0">
            Moments to Cherish
          </p>
        </div>

        {/* 2. Center Region: 3D Horizontal Carousel - Substantially Larger Image Presence */}
        <div
          className="relative z-20 w-full flex-1 flex flex-col items-center justify-center my-auto touch-pan-y py-0.5"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="relative w-full h-[45svh] min-h-[270px] max-h-[365px] sm:max-h-[415px] flex items-center justify-center">
            {GALLERY_PHOTOS.map((photo, idx) => {
              // Calculate circular relative offset from currentIndex
              let offset = idx - currentIndex;
              if (offset > total / 2) offset -= total;
              if (offset < -total / 2) offset += total;

              const isCenter = offset === 0;
              const isLeft = offset === -1;
              const isRight = offset === 1;
              const isVisibleSlide = isCenter || isLeft || isRight;

              if (!isVisibleSlide) return null;

              let translateX = '0%';
              let scale = 1;
              let opacity = 1;
              let zIndex = 30;
              let filter = 'none';

              if (isCenter) {
                translateX = '0%';
                scale = 1;
                opacity = 1;
                zIndex = 30;
                filter = 'none';
              } else if (isLeft) {
                translateX = 'calc(-100% - 12px)';
                scale = 0.95;
                opacity = 0.8;
                zIndex = 10;
                filter = 'brightness(0.85)';
              } else if (isRight) {
                translateX = 'calc(100% + 12px)';
                scale = 0.95;
                opacity = 0.8;
                zIndex = 10;
                filter = 'brightness(0.85)';
              }

              return (
                <div
                  key={photo.id}
                  onClick={() => {
                    if (isLeft) prevSlide();
                    else if (isRight) nextSlide();
                    else if (isCenter) setIsLightboxOpen(true);
                  }}
                  className={`absolute top-1/2 left-1/2 h-full aspect-[3/4] max-w-[260px] sm:max-w-[300px] md:max-w-[335px] cursor-pointer will-change-transform rounded-[18px] sm:rounded-[22px] overflow-hidden transition-all duration-500 ease-out ${
                    isCenter
                      ? 'border-[1.5px] border-[#fae5b8] shadow-[0_16px_44px_rgba(0,0,0,0.75),0_0_28px_rgba(212,175,55,0.35)]'
                      : 'border-[1.5px] border-[#eed18c]/70 shadow-[0_8px_25px_rgba(0,0,0,0.55)]'
                  }`}
                  style={{
                    transform: `translate(-50%, -50%) translateX(${translateX}) scale(${scale})`,
                    opacity,
                    zIndex,
                    filter,
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={isCenter ? `View photo full screen` : `Go to photo ${idx + 1}`}
                >
                  {/* Subtle Gold Diamond Accent inside top of Center Card */}
                  {isCenter && (
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 border border-[#fff2d1] bg-[#d4af37] shadow-[0_0_8px_rgba(212,175,55,0.85)] z-40 pointer-events-none" />
                  )}

                  {/* Photo Image */}
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover object-center pointer-events-none transition-transform duration-700 ease-out hover:scale-105"
                    loading="eager"
                  />

                  {/* Soft subtle inner gold border shine */}
                  <div className="absolute inset-0 rounded-[18px] sm:rounded-[22px] ring-1 ring-inset ring-[#fff4db]/20 pointer-events-none" />
                </div>
              );
            })}
          </div>

          {/* Active Photo Title & Subtitle Caption */}
          <div className="mt-2 sm:mt-2.5 text-center pointer-events-none">
            <p className="font-['Cinzel',serif] text-[10.5px] sm:text-[12px] text-[#f5e5c9] tracking-[0.2em] uppercase font-semibold drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] m-0">
              {GALLERY_PHOTOS[currentIndex].title}
            </p>
            <p className="font-['Ivory_Cormorant',serif] italic text-[12px] sm:text-[13.5px] text-[#cca662] mt-0.5 m-0 drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
              {GALLERY_PHOTOS[currentIndex].subtitle}
            </p>
          </div>
        </div>

        {/* 3. Bottom Region: Controls + Flourish */}
        <div className="relative z-20 shrink-0 flex flex-col items-center gap-2 sm:gap-2.5">
          {/* Controls Region: Left Arrow, Pagination Dots, Right Arrow */}
          <div className="px-4 flex items-center justify-center gap-5 sm:gap-6">
            {/* Previous Button */}
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous Photo"
              className="w-8.5 h-8.5 sm:w-9 sm:h-9 rounded-full border border-[#eed18c]/75 bg-[#041d33]/70 backdrop-blur-sm flex items-center justify-center text-[#eed18c] hover:bg-[#eed18c]/20 hover:border-[#ffd700] hover:text-[#ffd700] active:scale-90 transition-all duration-200 shadow-[0_4px_14px_rgba(0,0,0,0.5)] cursor-pointer"
            >
              <svg
                className="w-4 h-4 -translate-x-[1px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            {/* Pagination Dots */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              {GALLERY_PHOTOS.map((_, dotIdx) => {
                const isActive = dotIdx === currentIndex;
                return (
                  <button
                    key={dotIdx}
                    type="button"
                    onClick={() => goToSlide(dotIdx)}
                    aria-label={`Jump to photo ${dotIdx + 1}`}
                    className={`transition-all duration-300 rounded-full cursor-pointer ${
                      isActive
                        ? 'w-2.5 h-2.5 bg-[#f5e5c9] shadow-[0_0_8px_rgba(245,229,201,0.95)] scale-110'
                        : 'w-1.5 h-1.5 bg-[#405b7a]/80 hover:bg-[#789bbb] hover:scale-125'
                    }`}
                  />
                );
              })}
            </div>

            {/* Next Button */}
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next Photo"
              className="w-8.5 h-8.5 sm:w-9 sm:h-9 rounded-full border border-[#eed18c]/75 bg-[#041d33]/70 backdrop-blur-sm flex items-center justify-center text-[#eed18c] hover:bg-[#eed18c]/20 hover:border-[#ffd700] hover:text-[#ffd700] active:scale-90 transition-all duration-200 shadow-[0_4px_14px_rgba(0,0,0,0.5)] cursor-pointer"
            >
              <svg
                className="w-4 h-4 translate-x-[1px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>

          {/* Bottom Flourish: Delicate Botanical Sprig Rule matching user mockup */}
          <div className="opacity-85 pointer-events-none" aria-hidden="true">
            <svg width="150" height="20" viewBox="0 0 150 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <line x1="12" y1="10" x2="64" y2="10" stroke="url(#goldGradGalleryBottom)" strokeWidth="0.85" strokeLinecap="round" />
              <g transform="translate(75, 10)">
                {/* Center upward delicate leaf */}
                <path d="M0 -6.5 C0 -6.5 1.8 -2.5 1.8 1 C1.8 2.5 -1.8 2.5 -1.8 1 C-1.8 -2.5 0 -6.5 Z" fill="url(#goldGradGalleryBottom)" />
                {/* Left curving leaf */}
                <path d="M0 0 C-4.2 -1.5 -8 -3 -9.5 -5 C-10.5 -1 -6.8 1.8 0 1.5 Z" fill="url(#goldGradGalleryBottom)" />
                {/* Right curving leaf */}
                <path d="M0 0 C4.2 -1.5 8 -3 9.5 -5 C10.5 -1 6.8 1.8 0 1.5 Z" fill="url(#goldGradGalleryBottom)" />
                {/* Center bottom dot */}
                <circle cx="0" cy="4.5" r="1.1" fill="url(#goldGradGalleryBottom)" />
              </g>
              <line x1="86" y1="10" x2="138" y2="10" stroke="url(#goldGradGalleryBottom)" strokeWidth="0.85" strokeLinecap="round" />
              <defs>
                <linearGradient id="goldGradGalleryBottom" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#eed18c" stopOpacity="0.2" />
                  <stop offset="40%" stopColor="#fae5b8" stopOpacity="0.95" />
                  <stop offset="50%" stopColor="#ffd88a" stopOpacity="1" />
                  <stop offset="60%" stopColor="#fae5b8" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#eed18c" stopOpacity="0.2" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>

      {/* Luxury Full-Screen Lightbox Modal */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#031627]/95 backdrop-blur-md flex flex-col items-center justify-center p-4 select-none animate-fadeIn"
          role="dialog"
          aria-modal="true"
          aria-label="Full screen photo view"
          onClick={() => setIsLightboxOpen(false)}
        >
          {/* Close button */}
          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            aria-label="Close photo preview"
            className="absolute top-5 right-5 w-10 h-10 rounded-full border border-[#eed18c]/40 bg-[#041d33]/80 text-[#eed18c] flex items-center justify-center hover:bg-[#eed18c]/20 hover:border-[#eed18c] transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {/* Modal image */}
          <div
            className="relative max-w-[90vw] max-h-[80vh] rounded-[24px] overflow-hidden border-[1.5px] border-[#eed18c] shadow-[0_20px_60px_rgba(0,0,0,0.8)]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={GALLERY_PHOTOS[currentIndex].src}
              alt={GALLERY_PHOTOS[currentIndex].alt}
              className="max-w-full max-h-[75vh] object-contain"
            />
            <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-center">
              <p className="font-['Cinzel'] text-sm text-[#f5e5c9] tracking-widest uppercase m-0">
                {GALLERY_PHOTOS[currentIndex].title}
              </p>
              <p className="font-['Ivory_Cormorant'] italic text-xs text-[#eed18c]/90 mt-0.5 m-0">
                {GALLERY_PHOTOS[currentIndex].subtitle}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default GallerySection;
