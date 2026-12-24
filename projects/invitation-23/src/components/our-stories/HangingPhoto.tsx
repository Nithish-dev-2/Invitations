import React, { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import {
  OUR_STORIES_ASSETS,
  type CollageSlotSpec,
  type StoryPhoto,
} from './galleryData';

export interface HangingPhotoProps {
  photo: StoryPhoto;
  photoIndex: number;
  slot: CollageSlotSpec;
  /** Responsive multiplier cleanly scaling collage height on shorter screens. */
  collageScale: number;
  /** Virtual slot index across the circular collage for smooth Framer transitions. */
  virtualSlotPos: number;
  /** Highlights Slot 0 matching the active story title & caption displayed below. */
  isSpotlight: boolean;
  /** Enables eager loading for the initial visible batch; remaining cards lazy-load. */
  prioritizeLoad: boolean;
  hasEnteredView: boolean;
  isPaused: boolean;
  reducedMotion: boolean;
  onSelect: (
    photoIndex: number,
    originRect: DOMRect | null,
    triggerEl: HTMLButtonElement | null,
  ) => void;
}

/**
 * Taped vintage Polaroid photograph mounted inside the `Vintage Polaroid Frame with Tape` cutout.
 * - Framer Motion handles horizontal/vertical slot repositioning (`left`, `top`, `width`, `opacity`, `scale`).
 * - GSAP handles ONLY continuous gentle sway (`rotation`) pivoted at the top masking tape (`50% 8%`).
 */
export const HangingPhoto: React.FC<HangingPhotoProps> = ({
  photo,
  photoIndex,
  slot,
  collageScale,
  virtualSlotPos,
  isSpotlight,
  prioritizeLoad,
  hasEnteredView,
  isPaused,
  reducedMotion,
  onSelect,
}) => {
  const tiltRef = useRef<HTMLDivElement>(null);
  const entranceDoneRef = useRef(false);
  const swayTweenRef = useRef<gsap.core.Tween | null>(null);

  const isVisible = virtualSlotPos >= 0 && virtualSlotPos <= 2;
  const scaledLeftCqw = slot.leftCqw * (0.94 + collageScale * 0.06);
  const scaledTopCqw = slot.topCqw * collageScale;
  const scaledWidthCqw = slot.widthCqw * collageScale;

  // GSAP controls subtle gentle tilt ONLY on tiltRef (zero conflict with Framer outer motion)
  useLayoutEffect(() => {
    const el = tiltRef.current;
    if (!el || !hasEnteredView) return;

    const ctx = gsap.context(() => {
      const startDeg = slot.baseRotation;
      if (reducedMotion) {
        gsap.set(el, { rotation: startDeg, transformOrigin: '50% 8%' });
        return;
      }

      const swingStart = startDeg - slot.swingDeltaDeg;
      const swingEnd = startDeg + slot.swingDeltaDeg;

      if (!entranceDoneRef.current) {
        entranceDoneRef.current = true;
        gsap.set(el, {
          rotation: startDeg + 4.8 * (slot.slotIndex % 2 === 0 ? -1 : 1),
          transformOrigin: '50% 8%',
        });
        gsap.to(el, {
          rotation: swingStart,
          duration: 1.05,
          delay: slot.slotIndex * 0.16,
          ease: 'power2.out',
          onComplete: () => {
            if (!tiltRef.current) return;
            swayTweenRef.current = gsap.to(tiltRef.current, {
              rotation: swingEnd,
              duration: slot.swingDuration,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
              paused: isPaused,
            });
          },
        });
      } else {
        gsap.to(el, {
          rotation: swingStart,
          duration: 0.55,
          ease: 'sine.out',
          overwrite: true,
          onComplete: () => {
            if (!tiltRef.current) return;
            swayTweenRef.current = gsap.to(tiltRef.current, {
              rotation: swingEnd,
              duration: slot.swingDuration,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
              paused: isPaused,
            });
          },
        });
      }
    }, tiltRef);

    return () => {
      ctx.revert();
      swayTweenRef.current = null;
    };
  }, [
    hasEnteredView,
    reducedMotion,
    slot.baseRotation,
    slot.swingDeltaDeg,
    slot.swingDuration,
    slot.swingDelay,
    slot.slotIndex,
  ]);

  // Pause / resume continuous GSAP sway when offscreen or lightbox modal opens
  useEffect(() => {
    const tween = swayTweenRef.current;
    if (!tween) return;
    if (isPaused || reducedMotion) {
      tween.pause();
    } else {
      tween.resume();
    }
  }, [isPaused, reducedMotion]);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    const btn = event.currentTarget;
    onSelect(photoIndex, btn.getBoundingClientRect(), btn);
  };

  return (
    <motion.div
      initial={
        reducedMotion
          ? {
              opacity: isVisible ? 1 : 0,
              left: `${scaledLeftCqw}cqw`,
              top: `${scaledTopCqw}cqw`,
              width: `${scaledWidthCqw}cqw`,
            }
          : {
              opacity: 0,
              left: `${scaledLeftCqw}cqw`,
              top: `${scaledTopCqw}cqw`,
              width: `${scaledWidthCqw}cqw`,
              x: slot.entranceX,
              y: slot.entranceY,
              scale: 1.07,
            }
      }
      animate={
        hasEnteredView
          ? {
              opacity: isVisible ? 1 : 0,
              left: `${scaledLeftCqw}cqw`,
              top: `${scaledTopCqw}cqw`,
              width: `${scaledWidthCqw}cqw`,
              x: 0,
              y: 0,
              scale: isSpotlight ? 1.02 : isVisible ? 1 : 0.9,
            }
          : undefined
      }
      exit={
        reducedMotion
          ? { opacity: 0 }
          : {
              opacity: 0,
              scale: 0.9,
              transition: { duration: 0.32, ease: 'easeOut' },
            }
      }
      transition={
        reducedMotion
          ? { duration: 0.01 }
          : {
              duration: entranceDoneRef.current ? 0.65 : 0.88,
              delay: entranceDoneRef.current ? 0 : 0.14 + slot.slotIndex * 0.16,
              ease: [0.18, 1, 0.32, 1],
            }
      }
      style={{
        zIndex: slot.zIndex,
        pointerEvents: isVisible ? 'auto' : 'none',
      }}
      className="absolute"
    >
      {/* Inner GSAP sway wrapper pivoted at the top masking tape strip */}
      <div
        ref={tiltRef}
        style={{ transformOrigin: '50% 8%' }}
        className="relative w-full will-change-transform"
      >
        <button
          type="button"
          onClick={handleClick}
          aria-label={`Open story ${photoIndex + 1}: ${photo.title}`}
          className="our-stories-taped-polaroid group relative block aspect-square w-full cursor-pointer border-0 bg-transparent p-0 transition-transform duration-300 ease-out hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6e0f28] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f9dfd9]"
        >
          {/* Bespoke wedding image nested cleanly behind the frame cutout & top washi tape */}
          <div className="absolute left-[9.8%] top-[13.7%] h-[76.8%] w-[80.4%] overflow-hidden bg-[#f2e2d4]">
            <img
              src={photo.thumbnail}
              alt={photo.alt}
              loading={prioritizeLoad ? 'eager' : 'lazy'}
              decoding="async"
              draggable={false}
              className="pointer-events-none block h-full w-full select-none object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              style={{ objectPosition: photo.objectPosition ?? '50% 48%' }}
            />
          </div>

          {/* Transparent Vintage Polaroid Frame with Kraft Tape overlaid cleanly */}
          <img
            src={OUR_STORIES_ASSETS.polaroidTapeFrame}
            alt=""
            aria-hidden="true"
            draggable={false}
            loading="eager"
            decoding="async"
            className="pointer-events-none relative z-10 h-full w-full select-none object-contain"
          />
        </button>
      </div>
    </motion.div>
  );
};

export default HangingPhoto;
