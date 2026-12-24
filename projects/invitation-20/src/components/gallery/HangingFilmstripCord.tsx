import React, { useCallback, useEffect, useRef } from 'react';
import type { GalleryPhoto } from '../../weddingDetails';

interface HangingFilmstripCordProps {
  photos: GalleryPhoto[];
  activeIndex: number;
  isPaused: boolean;
  isReducedMotion: boolean;
  onSelect: (index: number) => void;
}

const FRAME_TILTS = [-5.4, 4.4, -3.6, 5.8, -4.6, 3.8];
const SPROCKET_SLOTS = [0, 1, 2, 3, 4, 5];
const MARQUEE_SPEED_PX_PER_SEC = 24;

const BrassClip: React.FC = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 28 32"
    className="h-[4.6cqw] w-[4cqw] drop-shadow-[0_2px_2px_rgba(32,14,4,0.45)]"
  >
    <defs>
      <linearGradient id="brassClipBody" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f2ca6b" />
        <stop offset="45%" stopColor="#c98b24" />
        <stop offset="100%" stopColor="#7a4c0f" />
      </linearGradient>
    </defs>
    {/* Circular brass handle ring gripping over brown cord */}
    <circle
      cx="14"
      cy="7.5"
      r="5.2"
      fill="none"
      stroke="url(#brassClipBody)"
      strokeWidth="2.6"
    />
    <circle cx="14" cy="7.5" r="2.6" fill="none" stroke="#5b3609" strokeWidth="0.9" opacity="0.5" />
    {/* Wide trapezoidal vintage brass spring jaw */}
    <path
      d="M7.5 12.5 L20.5 12.5 L23.5 27.5 C23.7 28.8, 22.7 29.8, 21.4 29.8 L6.6 29.8 C5.3 29.8, 4.3 28.8, 4.5 27.5 Z"
      fill="url(#brassClipBody)"
      stroke="#5c380a"
      strokeWidth="1.2"
    />
    {/* Metallic spring rib highlight */}
    <path d="M8.5 15.8 H19.5" stroke="#fae2a2" strokeWidth="1.4" strokeLinecap="round" opacity="0.85" />
    <circle cx="14" cy="22" r="2.2" fill="#6b400c" opacity="0.72" />
  </svg>
);

const SprocketRail: React.FC = () => (
  <div aria-hidden="true" className="flex w-[1.25cqw] shrink-0 flex-col justify-between py-[0.35cqw]">
    {SPROCKET_SLOTS.map((slot) => (
      <span
        key={slot}
        className="h-[0.95cqw] w-full rounded-[0.16cqw] bg-[#ecc98d]/92 shadow-[inset_0_0.6px_1px_rgba(32,14,4,0.55)]"
      />
    ))}
  </div>
);

/**
 * Lower wall hanging filmstrip marquee below the wooden shelf:
 * - Positioned cleanly beneath the shelf corbels (top: 78.6%)
 * - Gently sagging brown cord with 4 tilted walnut/celluloid 35mm film frames visible at once
 * - Clips track the exact parabolic sag of the brown cord during continuous marquee scrolling
 * - Supports native finger swipe, mouse drag scrolling, tap selection & pause/play control
 */
export const HangingFilmstripCord: React.FC<HangingFilmstripCordProps> = ({
  photos,
  activeIndex,
  isPaused,
  isReducedMotion,
  onSelect,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const firstSetItemRef = useRef<HTMLButtonElement | null>(null);
  const secondSetItemRef = useRef<HTMLButtonElement | null>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const floatPosRef = useRef(0);
  const isInteractingRef = useRef(false);
  const resumeTimerRef = useRef<number | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    moved: boolean;
    startX: number;
    startScroll: number;
  }>({ active: false, moved: false, startX: 0, startScroll: 0 });

  const repeatedPhotos = [...photos, ...photos];

  const getLoopWidth = useCallback(() => {
    const a = firstSetItemRef.current;
    const b = secondSetItemRef.current;
    if (!a || !b) return 0;
    return Math.max(0, b.offsetLeft - a.offsetLeft);
  }, []);

  /** Position every hanging card's brass clip directly on the parabolic sagging cord curve. */
  const syncCordCurveOffsets = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const trackWidth = track.clientWidth;
    if (!trackWidth) return;
    // Matches SVG `M 0 4 Q 200 22 400 4` in viewBox 400x24 -> sag depth = 0.5*(22-4)/400 = 0.0225 * width
    const maxSagPx = trackWidth * 0.0225;
    const scrollLeft = track.scrollLeft;

    itemRefs.current.forEach((el) => {
      if (!el) return;
      const centerX = el.offsetLeft + el.offsetWidth / 2 - scrollLeft;
      const u = (centerX / trackWidth) * 2 - 1;
      const sag = Math.max(0, 1 - u * u) * maxSagPx;
      el.style.transform = `translateY(${sag.toFixed(2)}px)`;
    });
  }, []);

  // Continuous 60fps seamless horizontal marquee loop + live cord parabolic tracking
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    syncCordCurveOffsets();

    if (isPaused || isReducedMotion || photos.length <= 1) {
      return;
    }

    let rafId = 0;
    let lastTs = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      const loopWidth = getLoopWidth();
      if (!isInteractingRef.current && loopWidth > 0) {
        floatPosRef.current += MARQUEE_SPEED_PX_PER_SEC * dt;
        if (floatPosRef.current >= loopWidth) {
          floatPosRef.current -= loopWidth;
        }
        track.scrollLeft = floatPosRef.current;
      } else if (loopWidth > 0) {
        floatPosRef.current = track.scrollLeft % loopWidth;
      }

      syncCordCurveOffsets();
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [getLoopWidth, isPaused, isReducedMotion, photos.length, syncCordCurveOffsets]);

  // Keep parabolic positions aligned when user scrolls manually while paused
  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const loopWidth = getLoopWidth();
    if (loopWidth > 0) {
      if (track.scrollLeft >= loopWidth) {
        track.scrollLeft -= loopWidth;
      }
      floatPosRef.current = track.scrollLeft;
    }
    syncCordCurveOffsets();
  };

  // Gently recenter active thumbnail when switched externally while paused
  useEffect(() => {
    if (!isPaused && !isReducedMotion) return;
    const track = trackRef.current;
    const targetItem = itemRefs.current[activeIndex];
    if (!track || !targetItem) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 2) return;
    const targetLeft = Math.max(
      0,
      Math.min(maxScroll, targetItem.offsetLeft - track.clientWidth / 2 + targetItem.offsetWidth / 2)
    );
    floatPosRef.current = targetLeft;
    track.scrollTo({
      left: targetLeft,
      behavior: isReducedMotion ? 'auto' : 'smooth',
    });
  }, [activeIndex, isPaused, isReducedMotion]);

  const scheduleMarqueeResume = (delayMs = 1100) => {
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = window.setTimeout(() => {
      isInteractingRef.current = false;
      resumeTimerRef.current = null;
    }, delayMs);
  };

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, []);

  const handleTouchStart = () => {
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
    isInteractingRef.current = true;
  };

  const handleTouchEnd = () => {
    scheduleMarqueeResume(1200);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const track = trackRef.current;
    if (!track) return;
    isInteractingRef.current = true;
    dragStateRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startScroll: track.scrollLeft,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    const track = trackRef.current;
    if (!drag.active || !track) return;
    const delta = e.clientX - drag.startX;
    if (Math.abs(delta) > 4) {
      drag.moved = true;
    }
    if (drag.moved) {
      const loopWidth = getLoopWidth();
      let next = drag.startScroll - delta;
      if (loopWidth > 0) {
        if (next < 0) next += loopWidth;
        else if (next >= loopWidth) next -= loopWidth;
      }
      track.scrollLeft = next;
      floatPosRef.current = next;
      syncCordCurveOffsets();
    }
  };

  const finishPointerDrag = () => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    scheduleMarqueeResume(900);
  };

  return (
    <div
      data-gallery-filmstrip
      className="absolute inset-x-0 z-20 select-none"
      style={{ top: '80.8%', bottom: '0.8%' }}
    >
      {/* Gently sagging brown cord anchored cleanly below wooden corbels */}
      <svg
        data-gallery-cord
        aria-hidden="true"
        viewBox="0 0 400 24"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-[2.5%] top-[0.55cqw] h-[3.8cqw] w-[95%] origin-left overflow-visible"
      >
        <path
          d="M 0 5.5 Q 200 23.5 400 5.5"
          fill="none"
          stroke="rgba(42, 18, 5, 0.24)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M 0 4 Q 200 22 400 4"
          fill="none"
          stroke="#4f2d16"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path
          d="M 0 3.6 Q 200 21.6 400 3.6"
          fill="none"
          stroke="#7e4f2c"
          strokeWidth="0.9"
          strokeDasharray="3 3"
          strokeLinecap="round"
        />
      </svg>

      {/* Seamless Marquee + Finger-Draggable Hanging Film Frame Row */}
      <div
        ref={trackRef}
        role="tablist"
        aria-label="Gallery photo thumbnails"
        onScroll={handleTrackScroll}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        onMouseEnter={() => {
          isInteractingRef.current = true;
        }}
        onMouseLeave={() => {
          finishPointerDrag();
          scheduleMarqueeResume(450);
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishPointerDrag}
        onPointerCancel={finishPointerDrag}
        className="no-scrollbar relative mx-[3%] flex h-full w-[94%] cursor-grab touch-pan-x items-start gap-[2.8%] overflow-x-auto px-[1%] pt-[0.1cqw] pb-[2.2cqw] active:cursor-grabbing"
      >
        {repeatedPhotos.map((photo, slotIdx) => {
          const logicalIdx = slotIdx % photos.length;
          const isSecondSet = slotIdx >= photos.length;
          const isActive = logicalIdx === activeIndex;
          const tilt = FRAME_TILTS[logicalIdx % FRAME_TILTS.length];

          return (
            <button
              key={`${slotIdx}-${photo.src}`}
              ref={(el) => {
                itemRefs.current[slotIdx] = el;
                if (slotIdx === 0) firstSetItemRef.current = el;
                if (slotIdx === photos.length) secondSetItemRef.current = el;
              }}
              type="button"
              role={isSecondSet ? undefined : 'tab'}
              aria-hidden={isSecondSet ? true : undefined}
              tabIndex={isSecondSet ? -1 : 0}
              aria-selected={isSecondSet ? undefined : isActive}
              aria-label={isSecondSet ? undefined : `View photo ${logicalIdx + 1} of ${photos.length}`}
              data-gallery-thumb={isSecondSet ? undefined : logicalIdx}
              data-active={isActive ? 'true' : 'false'}
              onClick={() => {
                if (dragStateRef.current.moved) {
                  dragStateRef.current.moved = false;
                  return;
                }
                onSelect(logicalIdx);
              }}
              className="group relative flex w-[22.4%] shrink-0 cursor-pointer flex-col items-center focus:outline-none"
            >
              {/* Reveal swing wrapper isolated from cord parabolic translateY */}
              <div data-gallery-thumb-card className="w-full origin-[50%_4%]">
                {/* Individually tilted dark walnut filmstrip frame + top brass clip */}
                <div
                  className="relative flex w-full flex-col items-center"
                  style={{
                    transform: `rotate(${tilt}deg)`,
                    transformOrigin: '50% 6%',
                  }}
                >
                  {/* Brass clip overlapping frame top border and cord */}
                  <div className="relative z-20 -mb-[1.25cqw]">
                    <BrassClip />
                  </div>

                  {/* Rich dark brown-espresso 35mm film border with sprocket perforations */}
                  <div
                    className={`relative w-full rounded-[0.65cqw] px-[0.75cqw] py-[1.05cqw] transition-all duration-300 ${
                      isActive
                        ? 'scale-[1.04] ring-2 ring-[#f3c663] shadow-[0_0_12px_rgba(243,198,99,0.82),0_7px_13px_rgba(32,14,4,0.44)]'
                        : 'opacity-95 ring-1 ring-[#60391e]/85 shadow-[0_6px_11px_rgba(34,15,4,0.38)] group-hover:opacity-100 group-hover:ring-[#dfb462]/80'
                    }`}
                    style={{
                      background:
                        'linear-gradient(155deg, #3c2313 0%, #2b170c 55%, #1d0e06 100%)',
                    }}
                  >
                    <div className="flex items-stretch gap-[0.6cqw]">
                      <SprocketRail />
                      <div className="relative aspect-[1/1.04] flex-1 overflow-hidden rounded-[0.25cqw] bg-[#140a05] ring-1 ring-black/40">
                        <img
                          src={photo.src}
                          alt=""
                          draggable={false}
                          loading="eager"
                          decoding="async"
                          className="pointer-events-none h-full w-full object-cover"
                          style={{ objectPosition: photo.cropPosition }}
                        />
                      </div>
                      <SprocketRail />
                    </div>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
