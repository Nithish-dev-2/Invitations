/**
 * GallerySection.tsx — Gilded Chettinad Photo Gallery with Category Tabs & Swipeable Lightbox
 * GSAP: ScrollTrigger staggered grid reveal + smooth 3D pointer tilt on frames.
 * Framer Motion: interactive filter transitions & fullscreen lightbox.
 */
import React, { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, type PanInfo } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../gsap';
import { useScrollReveal } from '../useGsap';
import { GALLERY_PHOTOS } from '../weddingDetails';
import { SectionHeading } from './ui';

type Filter = 'all' | 'portraits' | 'tradition';

export const GallerySection: React.FC = () => {
  const [filter, setFilter] = useState<Filter>('all');
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const visiblePhotos = GALLERY_PHOTOS.filter((p) =>
    filter === 'all' ? true : p.category === filter
  );

  const gridRef = useScrollReveal<HTMLDivElement>('[data-frame]', {
    stagger: 0.08,
    y: 20,
    start: 'top 90%',
  });

  const go = useCallback(
    (step: number) => {
      setOpenIdx((i) =>
        i === null ? null : (i + step + visiblePhotos.length) % visiblePhotos.length
      );
    },
    [visiblePhotos.length]
  );

  useEffect(() => {
    if (openIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'Escape') setOpenIdx(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openIdx, go]);

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion()) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = -((e.clientY - rect.top) / rect.height - 0.5) * 10;
    gsap.to(el, {
      rotateX: y,
      rotateY: x,
      duration: 0.28,
      ease: 'power2.out',
      transformPerspective: 700,
    });
  };

  const handleLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion()) return;
    gsap.to(e.currentTarget, { rotateX: 0, rotateY: 0, duration: 0.45, ease: 'power3.out' });
  };

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -50) go(1);
    else if (info.offset.x > 50) go(-1);
  };

  return (
    <section
      id="gallery"
      className="blend-soft velvet-maroon relative isolate flex min-h-[100svh] w-full justify-center overflow-hidden"
    >
      {/* Ambient wide blur */}
      <img
        src="/invitation-19/assets/hk/gallery-bg.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 -z-10 h-full w-full scale-110 object-cover blur-2xl brightness-40"
      />

      <div className="relative flex w-full max-w-[30rem] shrink-0 flex-col items-center overflow-hidden bg-maroon-deep">
        {/* Subtle emerald-gold arch texture behind gallery */}
        <img
          src="/invitation-19/assets/hk/gallery-bg.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute inset-x-0 top-0 h-[100svh] w-full object-cover object-top opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(79,11,21,0.72) 0%, rgba(79,11,21,0.88) 65%, rgba(30,15,10,0.96) 100%)',
          }}
        />

        <div className="relative z-10 flex w-full flex-col items-center px-[5.5%] pb-[7svh] pt-[8.5svh]">
          <SectionHeading
            kickerEn="Cherished Moments"
            kickerTa="அழகிய தருணங்கள்"
            titleEn="Photo Gallery"
            titleTa="புகைப்படத் தொகுப்பு"
            tone="dark"
          />

          {/* Filter Tabs (Inv 18 album tab feel) */}
          <div className="mt-[2svh] inline-flex rounded-full border border-gold/45 bg-teak-deep/65 p-[0.35svh] backdrop-blur-sm">
            {[
              { id: 'all', label: 'All · அனைத்தும்' },
              { id: 'portraits', label: 'Couple · மணமக்கள்' },
              { id: 'tradition', label: 'Tradition · பாரம்பரியம்' },
            ].map((t) => {
              const on = filter === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setFilter(t.id as Filter);
                    setOpenIdx(null);
                  }}
                  className={`rounded-full px-[1.5svh] py-[0.55svh] font-label text-[min(1svh,2.2vw)] tracking-wider transition-colors ${
                    on ? 'bg-gold text-teak-deep font-semibold' : 'text-gold-light/85 hover:text-ivory'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          {/* Gilded Masonry Grid */}
          <div ref={gridRef} className="mt-[2.4svh] grid w-full grid-cols-2 gap-[1.3svh]">
            {visiblePhotos.map((photo, idx) => {
              const isHeroTile = idx === 0;
              return (
                <motion.button
                  layout
                  data-frame
                  key={photo.src}
                  type="button"
                  onClick={() => setOpenIdx(idx)}
                  onMouseMove={handleMove}
                  onMouseLeave={handleLeave}
                  aria-label={`View full screen: ${photo.alt}`}
                  style={{
                    background:
                      'linear-gradient(145deg, #fae8b8 0%, #c89238 28%, #8f631b 55%, #ebd196 80%, #a77828 100%)',
                    transformStyle: 'preserve-3d',
                  }}
                  className={`group relative overflow-hidden rounded-[0.9svh] p-[0.45svh] shadow-[0_10px_24px_rgba(12,4,6,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-light ${
                    isHeroTile ? 'col-span-2 aspect-[4/3]' : 'aspect-[4/5]'
                  }`}
                >
                  <span className="block h-full w-full rounded-[0.55svh] border border-teak/40 bg-ivory p-[0.5svh]">
                    <span className="relative block h-full w-full overflow-hidden rounded-[0.35svh]">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        draggable={false}
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.06]"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-teak-deep/85 via-teak-deep/35 to-transparent px-[1svh] pb-[0.8svh] pt-[2.8svh] text-left"
                      >
                        <p className="font-serif text-[min(1.4svh,3vw)] font-semibold italic leading-tight text-ivory">
                          {photo.captionEn}
                        </p>
                        <p className="tamil text-[min(1.05svh,2.3vw)] text-gold-light">
                          {photo.captionTa}
                        </p>
                      </span>
                    </span>
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Swipeable Fullscreen Lightbox */}
      {openIdx !== null &&
        visiblePhotos[openIdx] &&
        createPortal(
          <AnimatePresence>
            <motion.div
              key="lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-teak-deep/95 px-4 backdrop-blur-md"
              onClick={() => setOpenIdx(null)}
            >
              <motion.div
                key={visiblePhotos[openIdx].src}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={handleDragEnd}
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex max-h-[82svh] max-w-[92vw] flex-col items-center"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={visiblePhotos[openIdx].src}
                  alt={visiblePhotos[openIdx].alt}
                  className="max-h-[72svh] max-w-[90vw] rounded-[1.2svh] border-2 border-gold/60 object-contain shadow-[0_24px_64px_rgba(0,0,0,0.8)]"
                />
                <p className="mt-[1.4svh] text-center font-serif text-[min(2svh,4.2vw)] italic text-ivory">
                  {visiblePhotos[openIdx].captionEn}
                </p>
                <p className="tamil text-center text-[min(1.45svh,3.1vw)] text-gold-light">
                  {visiblePhotos[openIdx].captionTa}
                </p>
              </motion.div>

              <button
                type="button"
                aria-label="Close gallery"
                onClick={() => setOpenIdx(null)}
                className="absolute right-[2svh] top-[2svh] rounded-full border border-gold/45 bg-teak/85 p-[1.1svh] text-ivory hover:text-gold-light"
              >
                <X className="h-[2.4svh] w-[2.4svh]" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                aria-label="Previous photo"
                onClick={(e) => {
                  e.stopPropagation();
                  go(-1);
                }}
                className="absolute left-[1.5svh] top-1/2 -translate-y-1/2 rounded-full border border-gold/45 bg-teak/85 p-[1svh] text-ivory hover:text-gold-light"
              >
                <ChevronLeft className="h-[2.4svh] w-[2.4svh]" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={(e) => {
                  e.stopPropagation();
                  go(1);
                }}
                className="absolute right-[1.5svh] top-1/2 -translate-y-1/2 rounded-full border border-gold/45 bg-teak/85 p-[1svh] text-ivory hover:text-gold-light"
              >
                <ChevronRight className="h-[2.4svh] w-[2.4svh]" strokeWidth={1.6} />
              </button>

              <div className="absolute bottom-[2.4svh] flex gap-[0.8svh]">
                {visiblePhotos.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Photo ${i + 1}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpenIdx(i);
                    }}
                    className={`h-[0.8svh] rounded-full transition-all duration-300 ${
                      i === openIdx ? 'w-[2.4svh] bg-gold' : 'w-[0.8svh] bg-gold/40'
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};
