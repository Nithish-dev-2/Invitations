import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, type PanInfo } from 'framer-motion';
import type { StoryPhoto } from './galleryData';

export interface StoryLightboxProps {
  photos: readonly StoryPhoto[];
  selectedIndex: number | null;
  originRect: DOMRect | null;
  reducedMotion: boolean;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

function wrapIndex(index: number, len: number): number {
  return ((index % len) + len) % len;
}

/**
 * Minimal fullscreen story reader with simple neutral frosted blur backdrop,
 * uncropped `object-contain` photograph, borderless typography, top-right close button,
 * and bottom `< counter >` navigation controls (`createPortal` sits cleanly above floating chrome).
 */
export const StoryLightbox: React.FC<StoryLightboxProps> = ({
  photos,
  selectedIndex,
  originRect,
  reducedMotion,
  onClose,
  onNavigate,
}) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [direction, setDirection] = useState(0);
  const swipeLockRef = useRef(false);
  const isOpen = selectedIndex !== null;

  const currentPhoto = selectedIndex !== null ? photos[selectedIndex] : null;
  const totalCount = photos.length;

  const goPrev = () => {
    if (selectedIndex === null) return;
    setDirection(-1);
    onNavigate(wrapIndex(selectedIndex - 1, totalCount));
  };

  const goNext = () => {
    if (selectedIndex === null) return;
    setDirection(1);
    onNavigate(wrapIndex(selectedIndex + 1, totalCount));
  };

  // Preload adjacent fullscreen photographs whenever active slide changes
  useEffect(() => {
    if (selectedIndex === null || typeof Image === 'undefined') return;
    const adjIndices = [
      wrapIndex(selectedIndex - 1, totalCount),
      wrapIndex(selectedIndex + 1, totalCount),
    ];
    adjIndices.forEach((idx) => {
      const img = new Image();
      img.src = photos[idx].image;
    });
  }, [selectedIndex, photos, totalCount]);

  // Lock page scroll and hide floating audio button smoothly while modal is open
  useEffect(() => {
    if (!isOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    document.body.classList.add('our-stories-lightbox-open');

    const rafId = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.classList.remove('our-stories-lightbox-open');
    };
  }, [isOpen]);

  // Desktop keyboard support: Escape to close, Left/Right arrows for circular story cycling
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setDirection(-1);
        onNavigate(wrapIndex((selectedIndex ?? 0) - 1, totalCount));
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setDirection(1);
        onNavigate(wrapIndex((selectedIndex ?? 0) + 1, totalCount));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, selectedIndex, totalCount, onClose, onNavigate]);

  // Compute initial expanding coordinates from clicked Polaroid's viewport position
  const initialOffsets = (() => {
    if (!originRect || typeof window === 'undefined' || reducedMotion) {
      return { x: 0, y: 0, scale: 0.94 };
    }
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const dx = originRect.left + originRect.width / 2 - vw / 2;
    const dy = originRect.top + originRect.height / 2 - vh * 0.42;
    const initScale = Math.max(0.28, Math.min(0.7, originRect.width / Math.min(vw * 0.85, 420)));
    return { x: dx, y: dy, scale: initScale };
  })();

  const handlePanEnd = (_event: PointerEvent | MouseEvent | TouchEvent, info: PanInfo) => {
    if (swipeLockRef.current) return;
    if (Math.abs(info.offset.x) > 40 && Math.abs(info.offset.x) > Math.abs(info.offset.y) * 1.15) {
      swipeLockRef.current = true;
      if (info.offset.x < 0) {
        goNext();
      } else {
        goPrev();
      }
      window.setTimeout(() => {
        swipeLockRef.current = false;
      }, 240);
    }
  };

  const formattedCounter =
    selectedIndex !== null
      ? `${String(selectedIndex + 1).padStart(2, '0')} / ${String(totalCount).padStart(2, '0')}`
      : '';

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && currentPhoto && (
        <motion.div
          key="story-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Story: ${currentPhoto.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.01 : 0.26, ease: 'easeOut' }}
          onClick={onClose}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-between bg-[#141112]/48 px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))] backdrop-blur-2xl"
        >
          {/* Minimal Top Bar: Top-right Close button only (zero music toggle) */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex w-full max-w-[480px] items-center justify-end"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close fullscreen story"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/12 text-white backdrop-blur-md transition-colors hover:bg-white/22 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M6 6L18 18M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          {/* Center Photo Stage + Borderless Minimal Caption */}
          <motion.div
            onClick={(e) => e.stopPropagation()}
            onPanEnd={handlePanEnd}
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: initialOffsets.x, y: initialOffsets.y, scale: initialOffsets.scale }
            }
            animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.94, transition: { duration: 0.22, ease: 'easeIn' } }
            }
            transition={{ duration: reducedMotion ? 0.01 : 0.38, ease: [0.22, 1, 0.36, 1] }}
            style={{ touchAction: 'pan-y' }}
            className="relative flex w-full max-w-[460px] flex-1 min-h-0 flex-col items-center justify-center gap-4 py-2"
          >
            <div className="relative flex w-full min-h-0 items-center justify-center">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentPhoto.id}
                  custom={direction}
                  initial={
                    reducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction === 0 ? 0 : direction > 0 ? 32 : -32 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    reducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction === 0 ? 0 : direction > 0 ? -32 : 32 }
                  }
                  transition={{ duration: reducedMotion ? 0.01 : 0.24, ease: 'easeOut' }}
                  className="flex max-h-[54svh] w-full items-center justify-center px-2"
                >
                  <div className="relative flex max-h-full max-w-full items-center justify-center rounded-[3px] bg-[#fdfaf5] p-2 shadow-[0_18px_46px_rgba(0,0,0,0.34)] sm:p-2.5">
                    <img
                      src={currentPhoto.image}
                      alt={currentPhoto.alt}
                      draggable={false}
                      className="max-h-[48svh] w-auto max-w-full select-none object-contain"
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Clean borderless story title & scrollable narrative directly over blurred garden */}
            <div className="w-full max-w-[360px] px-3 text-center">
              <h3
                className="m-0 font-['Rosemartin','Playfair_Display',Georgia,serif] text-[clamp(22px,6.2cqw,28px)] font-normal leading-snug text-white"
                style={{ textShadow: '0 1px 12px rgba(0, 0, 0, 0.45)' }}
              >
                {currentPhoto.title}
              </h3>

              <div className="mt-2 max-h-[18svh] overflow-y-auto overscroll-contain px-1">
                <p
                  className="m-0 font-['Cormorant_Garamond',Georgia,serif] text-[16px] leading-[1.48] text-white/90 sm:text-[17px]"
                  style={{ textShadow: '0 1px 10px rgba(0, 0, 0, 0.45)' }}
                >
                  {currentPhoto.story}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Bottom Centered Minimal Navigation Bar (<   01 / 04   >) */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex w-full max-w-[320px] items-center justify-center gap-6 pb-1"
          >
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photo"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/18 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/22 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M12.5 4L6.5 10L12.5 16"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <span
              className="min-w-[64px] text-center font-['PlayfairDisplayLocal','Playfair_Display',Georgia,serif] text-[13px] tracking-[0.2em] text-white/90 tabular-nums"
              style={{
                fontVariantNumeric: 'lining-nums tabular-nums',
                textShadow: '0 1px 8px rgba(0, 0, 0, 0.4)',
              }}
            >
              {formattedCounter}
            </span>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next photo"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/18 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/22 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M7.5 4L13.5 10L7.5 16"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
};

export default StoryLightbox;
