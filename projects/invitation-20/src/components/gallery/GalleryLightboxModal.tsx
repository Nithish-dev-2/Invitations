import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPhoto } from '../../weddingDetails';

interface GalleryLightboxModalProps {
  photos: GalleryPhoto[];
  activeIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onSelect: (index: number) => void;
  onNext: () => void;
  onPrev: () => void;
}

/**
 * Fullscreen wedding gallery lightbox modal:
 * - Warm obsidian glass backdrop with full uncropped photo framing (object-contain)
 * - Top-right X close button (+ Escape key & backdrop click)
 * - Bottom `< . . . . >` prev button, clickable pagination dots & next button
 * - Supports horizontal swipe gestures & Left/Right arrow keyboard navigation
 */
export const GalleryLightboxModal: React.FC<GalleryLightboxModalProps> = ({
  photos,
  activeIndex,
  isOpen,
  onClose,
  onSelect,
  onNext,
  onPrev,
}) => {
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const current = photos[activeIndex] ?? photos[0];

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onPrev();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose, onNext, onPrev]);

  if (typeof document === 'undefined') return null;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current;
    dragStartRef.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      if (dx < 0) onNext();
      else onPrev();
    }
  };

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Fullscreen photo ${activeIndex + 1} of ${photos.length}`}
          data-gallery-lightbox
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0d0806]/94 px-4 backdrop-blur-md select-none"
        >
          {/* Top-right X close button */}
          <motion.button
            type="button"
            data-lightbox-close
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            aria-label="Close fullscreen gallery"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            className="fixed top-4 right-4 z-50 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#f4cb89]/60 bg-[#26140c]/85 text-[#fdf3d7] shadow-[0_4px_16px_rgba(0,0,0,0.45)] transition-colors hover:border-[#ffe5ab] hover:bg-[#3f2114] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f4cb89] sm:top-6 sm:right-6"
          >
            <X className="h-5 w-5" />
          </motion.button>

          {/* Main fullscreen image stage (uncropped object-contain with swipe support) */}
          <div
            onClick={(e) => e.stopPropagation()}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => {
              dragStartRef.current = null;
            }}
            className="relative flex h-[76dvh] w-full max-w-[92vw] touch-pan-y items-center justify-center sm:max-w-[84vw]"
          >
            <AnimatePresence initial={false} mode="sync">
              <motion.img
                key={current.src}
                src={current.src}
                alt={current.alt}
                draggable={false}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="max-h-full max-w-full rounded-sm object-contain shadow-[0_18px_60px_rgba(0,0,0,0.68)] ring-1 ring-[#f4cb89]/25"
              />
            </AnimatePresence>
          </div>

          {/* Bottom < . . . . > navigation control bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="fixed bottom-5 z-50 flex items-center gap-2 rounded-full border border-[#f4cb89]/40 bg-[#1e100a]/85 px-2.5 py-1.5 text-[#fdf3d7] shadow-[0_8px_24px_rgba(0,0,0,0.5)] backdrop-blur-md sm:bottom-7 sm:gap-3 sm:px-3"
          >
            <button
              type="button"
              data-lightbox-prev
              onClick={onPrev}
              aria-label="Previous photo"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#f4cb89] transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f4cb89]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-1.5 px-1" role="tablist" aria-label="Fullscreen photo indicator">
              {photos.map((photo, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={photo.src}
                    type="button"
                    role="tab"
                    data-lightbox-dot={idx}
                    aria-selected={isActive}
                    aria-label={`View photo ${idx + 1} of ${photos.length}`}
                    onClick={() => onSelect(idx)}
                    className={`cursor-pointer rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f4cb89] ${
                      isActive
                        ? 'h-2 w-5 bg-[#f3c663]'
                        : 'h-2 w-2 bg-[#fdf3d7]/40 hover:bg-[#fdf3d7]/75'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              data-lightbox-next
              onClick={onNext}
              aria-label="Next photo"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#f4cb89] transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f4cb89]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
