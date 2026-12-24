import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface WelcomePhoto {
  id: number;
  src: string;
  alt: string;
  objectPosition?: string;
}

const WELCOME_PHOTOS: WelcomePhoto[] = [
  {
    id: 1,
    src: '/invitation-10/assets/welcome/photo-1.jpeg',
    alt: 'Together in warmth and blossoms',
  },
  {
    id: 2,
    src: '/invitation-10/assets/welcome/photo-3.jpeg',
    alt: 'Under a canopy of stars',
  },
  {
    id: 3,
    src: '/invitation-10/assets/welcome/photo-2.jpeg',
    alt: 'Moments at the garden pavilion',
  },
  {
    id: 4,
    src: '/invitation-10/assets/welcome/photo-4.jpeg',
    alt: 'Surrounded by nature and grace',
  },
  {
    id: 5,
    src: '/invitation-10/assets/welcome/photo-5.jpeg',
    alt: 'Cherished memories in sunlight',
  },
  {
    id: 7,
    src: '/invitation-10/assets/welcome/photo-7.jpeg',
    alt: 'A journey of pure love and faith',
  },
  {
    id: 8,
    src: '/invitation-10/assets/welcome/photo-8.jpeg',
    alt: 'Smiling together in cozy warmth',
    objectPosition: '55% center',
  },
  {
    id: 9,
    src: '/invitation-10/assets/welcome/photo-9.jpeg',
    alt: 'Tender gaze filled with devotion',
    objectPosition: '50% center',
  },
  {
    id: 10,
    src: '/invitation-10/assets/welcome/photo-10.jpeg',
    alt: 'Warm winter smiles side by side',
  },
  {
    id: 11,
    src: '/invitation-10/assets/welcome/photo-11.jpeg',
    alt: 'Hand in hand on the cathedral steps',
  },
  {
    id: 12,
    src: '/invitation-10/assets/welcome/photo-12.jpeg',
    alt: 'Cherished indoor moments together',
    objectPosition: '82% center',
  },
  {
    id: 13,
    src: '/invitation-10/assets/welcome/photo-13.jpeg',
    alt: 'Golden hour laughter and love',
  },
];

export const WelcomeSection: React.FC = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<WelcomePhoto | null>(null);

  // Seamless loop by duplicating the 12 photos
  const marqueePhotos = [...WELCOME_PHOTOS, ...WELCOME_PHOTOS];

  return (
    <section
      id="welcome-section"
      className="relative w-full py-12 sm:py-16 select-none overflow-hidden flex flex-col items-center justify-center bg-[#FBEADC]"
    >
      {/* 1. Subtle top fade from Hero section */}
      <div
        className="absolute top-0 inset-x-0 h-8 sm:h-12 pointer-events-none z-[1]"
        style={{
          background:
            'linear-gradient(to bottom, #FDDDC9 0%, rgba(253, 221, 201, 0.4) 50%, transparent 100%)',
        }}
      />

      {/* 2. Top Header & Welcome Note */}
      <div className="relative z-10 w-full max-w-[420px] mx-auto px-5 sm:px-6 flex flex-col items-center text-center">
        {/* Calligraphic Heading: Welcome! */}
        <motion.h2
          initial={{ opacity: 0, scale: 0.9, y: 18 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-heart text-[#63432B] font-normal tracking-wide leading-[1.05] drop-shadow-[0_1px_1px_rgba(255,255,255,0.7)]"
          style={{
            fontSize: 'clamp(3rem, 9.5vw, 4rem)',
          }}
        >
          Welcome!
        </motion.h2>

        {/* Minimal Gold Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#C5A46D] to-transparent my-3 sm:my-3.5"
        />

        {/* Top Invitation Text matching exact reference wording */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-20px' }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-cormorant italic font-normal text-[#634832] tracking-wide leading-[1.75] sm:leading-[1.85] max-w-[340px] sm:max-w-[380px] mx-auto text-center"
          style={{
            fontSize: 'clamp(1.1rem, 3.4vw, 1.25rem)',
          }}
        >
          Together with our families, we cordially invite you to celebrate this beautiful beginning with us, as we come together in love, faith and joy!
        </motion.p>
      </div>

      {/* 3. Continuous Infinite Marquee of Photos */}
      <div className="relative z-10 w-full mt-7 sm:mt-9 mb-4 overflow-hidden">
        {/* Infinite Moving Marquee Track */}
        <div
          className="animate-welcome-marquee gap-3.5 sm:gap-4 py-2 px-2"
          style={{
            animationPlayState: selectedPhoto !== null ? 'paused' : 'running',
          }}
        >
          {marqueePhotos.map((photo, index) => (
            <div
              key={`${photo.id}-${index}`}
              onClick={() => setSelectedPhoto(photo)}
              className="flex-shrink-0 w-[215px] xs:w-[235px] sm:w-[255px] aspect-[3/4] rounded-none overflow-hidden shadow-[0_6px_20px_rgba(40,25,12,0.12)] bg-[#F5EBE1] border border-[#D5C2AF]/70 cursor-pointer group transition-transform duration-300 active:scale-[0.98]"
            >
              <div className="w-full h-full relative overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading={index < 4 ? 'eager' : 'lazy'}
                  style={photo.objectPosition ? { objectPosition: photo.objectPosition } : undefined}
                  className="w-full h-full object-cover rounded-none select-none pointer-events-none group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                {/* Subtle warm border overlay */}
                <div className="absolute inset-0 border border-white/40 pointer-events-none" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Bottom Text matching exact reference wording */}
      <div className="relative z-10 w-full max-w-[380px] mx-auto px-5 sm:px-6 flex flex-col items-center text-center mt-3">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-20px' }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-cormorant italic font-normal text-[#634832] tracking-wide leading-[1.7] sm:leading-[1.8] max-w-[320px] sm:max-w-[350px] mx-auto text-center"
          style={{
            fontSize: 'clamp(1.12rem, 3.5vw, 1.28rem)',
          }}
        >
          We look forward to sharing this unforgettable moment with our most special people.
        </motion.p>
      </div>

      {/* 5. Lightbox Modal for Full View */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-[90vw] max-h-[85vh] rounded-lg overflow-hidden border border-[#C5A46D]/50 shadow-2xl bg-[#1F1510]"
            >
              <button
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close modal"
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/90 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                className="max-w-full max-h-[85vh] object-contain select-none"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default WelcomeSection;
