import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { weddingData } from '../data/weddingData';
import { RevealOnScroll } from '../components/RevealOnScroll';

interface PolaroidPhoto {
  id: string;
  title: string;
  src: string;
  alt: string;
}

interface PhotoSet {
  id: string;
  top: PolaroidPhoto;
  bottomLeft: PolaroidPhoto;
  bottomRight: PolaroidPhoto;
}

const photoSets: PhotoSet[] = [
  {
    id: 'set-1',
    top: {
      id: 'p1',
      title: 'Together',
      src: '/invitation-8/assets/gallery-together.webp',
      alt: 'Wedding rings resting on delicate blush bouquet',
    },
    bottomLeft: {
      id: 'p2',
      title: 'The little things',
      src: '/invitation-8/assets/gallery-little-things.webp',
      alt: 'Couple walking hand-in-hand along scenic mountain ridge at golden hour',
    },
    bottomRight: {
      id: 'p3',
      title: 'Always us',
      src: '/invitation-8/assets/gallery-always-us.webp',
      alt: 'Couple romantic embrace on moody coastal beach with sea stacks',
    },
  },
  {
    id: 'set-2',
    top: {
      id: 'p4',
      title: 'First Dance',
      src: '/invitation-8/assets/gallery-first-dance.webp',
      alt: 'Arjun and Kiara romantic candlelit evening celebration',
    },
    bottomLeft: {
      id: 'p5',
      title: 'Golden Moments',
      src: '/invitation-8/assets/gallery-golden-moments.webp',
      alt: 'Dreamy floral wedding arch ceremony bathed in golden sunlight',
    },
    bottomRight: {
      id: 'p6',
      title: 'Forever Yours',
      src: '/invitation-8/assets/gallery-forever-yours.webp',
      alt: 'Romantic walk through the estate gardens',
    },
  },
  {
    id: 'set-3',
    top: {
      id: 'p7',
      title: 'Sacred Vows',
      src: '/invitation-8/assets/gallery-sacred-vows.webp',
      alt: 'Arjun and Kiara walking down the flower-lined wedding aisle',
    },
    bottomLeft: {
      id: 'p8',
      title: 'Sunset Walk',
      src: '/invitation-8/assets/gallery-sunset-walk.webp',
      alt: 'Intimate sunset embrace in golden hour light',
    },
    bottomRight: {
      id: 'p9',
      title: 'Pure Joy',
      src: '/invitation-8/assets/gallery-pure-joy.webp',
      alt: 'Walking hand in hand together as husband and wife',
    },
  },
  {
    id: 'set-4',
    top: {
      id: 'p10',
      title: 'Romantic Embrace',
      src: '/invitation-8/assets/gallery-romantic-embrace.webp',
      alt: 'Couple forehead touch in romantic golden light',
    },
    bottomLeft: {
      id: 'p11',
      title: 'Garden Stroll',
      src: '/invitation-8/assets/gallery-garden-stroll.webp',
      alt: 'Whispering and smiling in botanical gardens',
    },
    bottomRight: {
      id: 'p12',
      title: 'Sweet Glances',
      src: '/invitation-8/assets/gallery-sweet-glances.webp',
      alt: 'Laughing candidly together celebrating the evening',
    },
  },
];

// All photos flattened for lightbox navigation (12 total photos)
const allPhotos: PolaroidPhoto[] = photoSets.flatMap((s) => [s.top, s.bottomLeft, s.bottomRight]);

export const GallerySection: React.FC = () => {
  const { assets } = weddingData;
  const [currentSetIndex, setCurrentSetIndex] = useState(0);
  const [lightboxPhoto, setLightboxPhoto] = useState<PolaroidPhoto | null>(null);

  // Preload all gallery images in background for instantaneous transitions
  React.useEffect(() => {
    allPhotos.forEach((photo) => {
      const img = new Image();
      img.src = photo.src;
    });
  }, []);

  const currentSet = photoSets[currentSetIndex];

  const handlePrev = () => {
    setCurrentSetIndex((prev) => (prev === 0 ? photoSets.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSetIndex((prev) => (prev === photoSets.length - 1 ? 0 : prev + 1));
  };

  const openLightbox = (photo: PolaroidPhoto) => {
    setLightboxPhoto(photo);
  };

  const closeLightbox = () => {
    setLightboxPhoto(null);
  };

  const handleLightboxPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!lightboxPhoto) return;
    const currentIndex = allPhotos.findIndex((p) => p.id === lightboxPhoto.id);
    const prevIndex = currentIndex === 0 ? allPhotos.length - 1 : currentIndex - 1;
    setLightboxPhoto(allPhotos[prevIndex]);
  };

  const handleLightboxNext = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!lightboxPhoto) return;
    const currentIndex = allPhotos.findIndex((p) => p.id === lightboxPhoto.id);
    const nextIndex = currentIndex === allPhotos.length - 1 ? 0 : currentIndex + 1;
    setLightboxPhoto(allPhotos[nextIndex]);
  };

  // Keyboard navigation for Lightbox
  React.useEffect(() => {
    if (!lightboxPhoto) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        const currentIndex = allPhotos.findIndex((p) => p.id === lightboxPhoto.id);
        const prevIndex = currentIndex === 0 ? allPhotos.length - 1 : currentIndex - 1;
        setLightboxPhoto(allPhotos[prevIndex]);
      } else if (e.key === 'ArrowRight') {
        const currentIndex = allPhotos.findIndex((p) => p.id === lightboxPhoto.id);
        const nextIndex = currentIndex === allPhotos.length - 1 ? 0 : currentIndex + 1;
        setLightboxPhoto(allPhotos[nextIndex]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxPhoto]);

  return (
    <section
      id="gallery"
      className="relative w-full pt-[72px] sm:pt-[88px] pb-10 sm:pb-14 bg-[#F4E7DF] text-[#321D20] overflow-hidden select-none"
      aria-label="Photo Gallery"
    >
      {/* 1. Dreamy Watercolor Sky Wash centered behind cards, fading to transparent at top and bottom */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 85% 60% at 50% 50%, rgba(206, 226, 242, 0.45) 0%, rgba(225, 238, 248, 0.2) 50%, transparent 80%)',
        }}
      />

      {/* 2. Organic paper texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25 mix-blend-multiply"
        style={{
          backgroundImage: `url(${assets.paperTexture})`,
          backgroundSize: '400px 400px',
          backgroundRepeat: 'repeat',
        }}
      />


      {/* 4. Left Botanical Greenery Sprig peaking out on the left edge */}
      <div className="absolute left-[-22px] sm:left-[-16px] top-[58%] -translate-y-1/2 w-28 sm:w-36 pointer-events-none z-10 opacity-90 drop-shadow-[0_8px_16px_rgba(50,29,32,0.18)]">
        <img decoding="async"
          src="/invitation-8/assets/gallery-botanical-left.webp"
          alt="Watercolor Botanical Olive Leaves"
          className="w-full h-auto object-contain"
          loading="lazy"
        />
      </div>

      {/* Main Gallery Container */}
      <div className="relative z-20 max-w-lg mx-auto px-4 sm:px-6 flex flex-col items-center">
        
        {/* Section Heading: Our Gallery (Compact height, no eyebrow) */}
        <RevealOnScroll className="flex flex-col items-center text-center mb-5 sm:mb-6">
          <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl text-[#321D20] font-normal leading-tight tracking-normal drop-shadow-xs">
            Our Gallery
          </h2>
          <div className="flex items-center justify-center gap-2 mt-2.5 sm:mt-3">
            <div className="h-[1.5px] w-12 sm:w-16 bg-[#D8B17C]" />
            <div className="w-1.5 h-1.5 rotate-45 bg-[#D8B17C]" />
            <div className="h-[1.5px] w-12 sm:w-16 bg-[#D8B17C]" />
          </div>
        </RevealOnScroll>

        {/* Fixed Stationary Cards Container: Cards do NOT re-render, only inner images change */}
        <div className="w-full flex flex-col items-center">
          
          {/* =========================================================================
              TOP CARD: Reduced border, no text below, only image crossfades
              ========================================================================= */}
          <div className="w-full flex justify-center">
            <div
              onClick={() => openLightbox(currentSet.top)}
              className="w-full max-w-[395px] sm:max-w-[440px] bg-white p-2 sm:p-2.5 rounded-[2px] shadow-[0_12px_32px_rgba(50,29,32,0.14),0_2px_6px_rgba(0,0,0,0.06)] border border-[#ECE2DB]/90 cursor-pointer group transition-all duration-300 hover:shadow-[0_18px_40px_rgba(50,29,32,0.18)] hover:-translate-y-0.5"
              role="button"
              tabIndex={0}
              aria-label="View featured wedding photo"
            >
              {/* Photo Frame: Aspect 4:3 with smooth image-only crossfade */}
              <div className="relative w-full aspect-[4/3] overflow-hidden rounded-[1px] bg-[#EAE2DC]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img decoding="async"
                    key={currentSet.top.src}
                    src={currentSet.top.src}
                    alt={currentSet.top.alt}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: 'easeInOut' }}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                </AnimatePresence>
                {/* Subtle vignette inner overlay */}
                <div className="absolute inset-0 ring-1 ring-inset ring-black/5 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* =========================================================================
              BOTTOM ROW: Two Stationary Tilted Frames, Reduced Border, No Text
              Left card tilted -2.5deg, Right card tilted +2.5deg
              Only images inside crossfade on slide change!
              ========================================================================= */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4.5 w-full max-w-[420px] sm:max-w-[465px] mt-3.5 sm:mt-4">
            
            {/* Bottom Left Card: Tilted -rotate-[2.5deg] */}
            <div className="w-full flex justify-center">
              <div
                onClick={() => openLightbox(currentSet.bottomLeft)}
                className="w-full bg-white p-1.5 sm:p-2 rounded-[2px] shadow-[0_10px_24px_rgba(50,29,32,0.12),0_2px_5px_rgba(0,0,0,0.05)] border border-[#ECE2DB]/90 cursor-pointer group transition-all duration-300 hover:shadow-[0_16px_32px_rgba(50,29,32,0.16)] hover:-translate-y-0.5 hover:rotate-0 -rotate-[2.5deg]"
                role="button"
                tabIndex={0}
                aria-label="View wedding moment photo"
              >
                {/* Photo Frame: Aspect 4:3 with smooth image-only crossfade */}
                <div className="relative w-full aspect-[4/3] overflow-hidden rounded-[1px] bg-[#EAE2DC]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.img decoding="async"
                      key={currentSet.bottomLeft.src}
                      src={currentSet.bottomLeft.src}
                      alt={currentSet.bottomLeft.alt}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                  </AnimatePresence>
                  <div className="absolute inset-0 ring-1 ring-inset ring-black/5 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Bottom Right Card: Tilted rotate-[2.5deg] */}
            <div className="w-full flex justify-center">
              <div
                onClick={() => openLightbox(currentSet.bottomRight)}
                className="w-full bg-white p-1.5 sm:p-2 rounded-[2px] shadow-[0_10px_24px_rgba(50,29,32,0.12),0_2px_5px_rgba(0,0,0,0.05)] border border-[#ECE2DB]/90 cursor-pointer group transition-all duration-300 hover:shadow-[0_16px_32px_rgba(50,29,32,0.16)] hover:-translate-y-0.5 hover:rotate-0 rotate-[2.5deg]"
                role="button"
                tabIndex={0}
                aria-label="View wedding moment photo"
              >
                {/* Photo Frame: Aspect 4:3 with smooth image-only crossfade */}
                <div className="relative w-full aspect-[4/3] overflow-hidden rounded-[1px] bg-[#EAE2DC]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.img decoding="async"
                      key={currentSet.bottomRight.src}
                      src={currentSet.bottomRight.src}
                      alt={currentSet.bottomRight.alt}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                  </AnimatePresence>
                  <div className="absolute inset-0 ring-1 ring-inset ring-black/5 pointer-events-none" />
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* =========================================================================
            BOTTOM NAVIGATION CONTROLS:
            - Styled in our wedding theme colors (Burgundy #6F2335, Champagne Gold #D8B17C, Warm Blush #D7B5AF)
            - Circular Burgundy buttons with champagne gold borders & ivory chevrons
            - Active slide indicator in Burgundy, inactive dots in soft blush
            - Next button highlighted with signature gold accent ring
            ========================================================================= */}
        <div className="flex items-center justify-end w-full max-w-[425px] sm:max-w-[465px] gap-3 sm:gap-3.5 mt-6 sm:mt-7 mb-2 z-20 pr-0.5 sm:pr-1">
          {/* Previous Button < */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous photo set"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#6F2335] hover:bg-[#581927] active:scale-95 text-[#F4E7DF] flex items-center justify-center shadow-[0_4px_16px_rgba(111,35,53,0.25)] transition-all duration-200 hover:scale-105 cursor-pointer border border-[#D8B17C]/70 hover:border-[#D8B17C] focus:outline-none"
          >
            <svg
              className="w-4 h-4 sm:w-4.5 sm:h-4.5 stroke-[#F4E7DF]"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Dots Indicator: Inactive soft blush dot, Active elongated burgundy pill */}
          <div className="flex items-center gap-2 px-1">
            {photoSets.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentSetIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`transition-all duration-300 cursor-pointer ${
                  currentSetIndex === idx
                    ? 'w-6 h-2 rounded-full bg-[#6F2335] shadow-[0_1px_4px_rgba(111,35,53,0.3)]'
                    : 'w-2 h-2 rounded-full bg-[#D7B5AF] hover:bg-[#B86670]'
                }`}
              />
            ))}
          </div>

          {/* Next Button > with Luxury Gold Border Ring Theme in Burgundy */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next photo set"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#6F2335] hover:bg-[#581927] active:scale-95 text-[#F4E7DF] flex items-center justify-center shadow-[0_4px_18px_rgba(216,177,124,0.45)] transition-all duration-200 hover:scale-105 cursor-pointer border-2 border-[#D8B17C] focus:outline-none focus:ring-2 focus:ring-[#D8B17C]"
          >
            <svg
              className="w-4 h-4 sm:w-4.5 sm:h-4.5 stroke-[#F4E7DF]"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

      </div>

      {/* =========================================================================
          INTERACTIVE FULLSCREEN LIGHTBOX MODAL
          Clean photography focus with bottom < > navigation controls
          ========================================================================= */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
          >
            {/* Close Button ✕ */}
            <button
              onClick={closeLightbox}
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer z-50 border border-white/20"
              aria-label="Close photo preview"
            >
              <svg className="w-5 h-5 stroke-white" fill="none" viewBox="0 0 24 24" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Container for Photo & Bottom Controls */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full flex flex-col items-center"
            >
              {/* Clean Framed Photo in Lightbox with slim border */}
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="w-full bg-white p-2 sm:p-2.5 pb-3.5 sm:pb-4 rounded-[2px] shadow-[0_24px_60px_rgba(0,0,0,0.7)]"
              >
                <div className="relative w-full aspect-[4/3] overflow-hidden rounded-[1px] bg-neutral-900">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.img decoding="async"
                      key={lightboxPhoto.src}
                      src={lightboxPhoto.src}
                      alt={lightboxPhoto.alt}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="w-full h-full object-cover select-none"
                      loading="lazy"
                    />
                  </AnimatePresence>
                </div>

                {/* Photo Caption in Full View Modal matching reference design */}
                {lightboxPhoto.title && (
                  <div className="pt-3 pb-1 text-center">
                    <p className="font-editorial italic text-2xl sm:text-[26px] text-[#321D20] font-normal tracking-wide">
                      {lightboxPhoto.title}
                    </p>
                    <div className="w-10 h-[1.5px] bg-[#D8B17C] mx-auto mt-2 rounded-full" />
                  </div>
                )}
              </motion.div>

              {/* Bottom Navigation Controls: < and > with dots at the bottom of full view in Burgundy and Gold */}
              <div className="flex items-center justify-center gap-3.5 sm:gap-4 mt-5 sm:mt-6 z-50">
                {/* Previous Button < */}
                <button
                  type="button"
                  onClick={handleLightboxPrev}
                  aria-label="Previous photo in gallery"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#6F2335] hover:bg-[#581927] active:scale-95 text-[#F4E7DF] flex items-center justify-center shadow-[0_4px_16px_rgba(0,0,0,0.5)] transition-all cursor-pointer border border-[#D8B17C]/70 hover:border-[#D8B17C]"
                >
                  <svg
                    className="w-4.5 h-4.5 stroke-[#F4E7DF]"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2.5"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                {/* Photo dots indicator */}
                <div className="flex items-center gap-2 px-2">
                  {allPhotos.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setLightboxPhoto(p)}
                      aria-label={`View photo ${idx + 1}`}
                      className={`transition-all duration-300 cursor-pointer ${
                        lightboxPhoto.id === p.id
                          ? 'w-6 h-2 rounded-full bg-[#D8B17C] shadow-[0_0_8px_rgba(216,177,124,0.6)]'
                          : 'w-2 h-2 rounded-full bg-white/40 hover:bg-white/70'
                      }`}
                    />
                  ))}
                </div>

                {/* Next Button > with Signature Gold Ring */}
                <button
                  type="button"
                  onClick={handleLightboxNext}
                  aria-label="Next photo in gallery"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#6F2335] hover:bg-[#581927] active:scale-95 text-[#F4E7DF] flex items-center justify-center shadow-[0_0_16px_rgba(216,177,124,0.5)] transition-all cursor-pointer border-2 border-[#D8B17C]"
                >
                  <svg
                    className="w-4.5 h-4.5 stroke-[#F4E7DF]"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2.5"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
