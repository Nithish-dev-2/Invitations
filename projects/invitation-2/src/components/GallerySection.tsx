import React from 'react';
import { motion } from 'framer-motion';

interface GalleryPhoto {
  id: number;
  src: string;
  alt: string;
}

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=900&q=80',
    alt: 'Promise of Forever',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80',
    alt: 'Sweet Sacred Beginnings',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80',
    alt: 'Walking Hand in Hand',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=80',
    alt: 'Celebration of Pure Joy',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=80',
    alt: 'Together for Eternity',
  },
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
    alt: 'Moments of Love & Serenity',
  },
];

export const GallerySection: React.FC = () => {
  return (
    <section
      id="gallery-section"
      className="relative w-full py-12 sm:py-16 select-none overflow-hidden bg-[#FAF9F5]"
    >
      {/* ================= BACKGROUND IMAGE ================= */}
      <img
        src="/invitation-2/assets/gallery_background.webp"
        alt="Gallery background"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none z-0"
      />

      {/* ================= HEADING ================= */}
      <div className="relative z-10 text-center mb-4 sm:mb-5 px-4">
        <motion.span
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-cinzel text-[10px] sm:text-[11px] tracking-[0.28em] font-bold text-[#1E364A] uppercase block"
        >
          CAPTURED MOMENTS
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-cormorant text-[34px] sm:text-[42px] font-bold text-[#142C3F] leading-tight tracking-tight mt-1"
        >
          Moments of Love
        </motion.h2>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-12 h-[1px] bg-[#355066]/30 mx-auto mt-2.5"
        />
      </div>

      {/* ================= HORIZONTAL IMAGE STREAM (SWIPE LEFT TO RIGHT - NO ROUNDED CORNERS) ================= */}
      <div
        className="relative z-10 w-full flex overflow-x-auto snap-x snap-mandatory scroll-smooth space-x-3.5 sm:space-x-4 px-5 sm:px-6 no-scrollbar pb-2"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        {GALLERY_PHOTOS.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index === 0 ? 0.1 : 0 }}
            className="flex-shrink-0 snap-center w-[78%] sm:w-[310px] aspect-[3/4] sm:aspect-[4/5] rounded-none overflow-hidden shadow-md bg-[#EAE5DC] border border-white/60"
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading={index < 2 ? 'eager' : 'lazy'}
              className="w-full h-full object-cover rounded-none select-none pointer-events-none hover:scale-105 transition-transform duration-700 ease-out"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default GallerySection;
