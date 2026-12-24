import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import './our-stories.css';
import { OUR_STORIES_ASSETS, STORY_PHOTOS, type StoryPhoto } from './galleryData';
import { HangingGallery } from './HangingGallery';
import { GalleryNavigation } from './GalleryNavigation';
import { StoryLightbox } from './StoryLightbox';

export interface OurStoriesSectionProps {
  /** Optional custom photos array overriding the default curated faceless memories. */
  photos?: readonly StoryPhoto[];
  /** Section heading text (defaults to "Our Stories"). */
  heading?: string;
}

const FALLING_PETALS = [
  { id: 1, left: '16%', delay: '0s', variant: 'petal-a', size: 14 },
  { id: 2, left: '84%', delay: '3.6s', variant: 'petal-b', size: 13 },
  { id: 3, left: '34%', delay: '7.2s', variant: 'petal-a', size: 12 },
  { id: 4, left: '74%', delay: '2.1s', variant: 'petal-b', size: 15 },
] as const;

/** Delicate line-heart accent rule crowning "Our Stories" (`media_1796721322437_f83ce3db.jpg`). */
const HeaderHeartDivider: React.FC = () => (
  <div aria-hidden="true" className="mb-1 flex items-center justify-center gap-2.5">
    <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#7c6143]/75" />
    <svg width="16" height="14" viewBox="0 0 18 16" fill="none" className="shrink-0">
      <path
        d="M9 14.5C8.65 14.5 8.35 14.36 8.1 14.12C4.85 11.15 1.7 8.2 1.7 5.1C1.7 3.15 3.18 1.75 4.98 1.75C6.15 1.75 7.25 2.38 8.02 3.38L9 4.55L9.98 3.38C10.75 2.38 11.85 1.75 13.02 1.75C14.82 1.75 16.3 3.15 16.3 5.1C16.3 8.2 13.15 11.15 9.9 14.12C9.65 14.36 9.35 14.5 9 14.5Z"
        stroke="#6e0f28"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
    <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#7c6143]/75" />
  </div>
);

/** Curved antique olive-gold botanical stem flourish below the "Our Stories" title. */
const HeadingStemFlourish: React.FC = () => {
  const gradId = useId();
  return (
    <svg
      width="126"
      height="18"
      viewBox="0 0 140 20"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 block opacity-90"
    >
      <defs>
        <linearGradient id={gradId} x1="6" y1="10" x2="134" y2="10" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9f7f4c" stopOpacity="0.1" />
          <stop offset="48%" stopColor="#9f7f4c" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#9f7f4c" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      <path
        d="M8 10.5 C36 13.5, 62 7.5, 92 10.5 C109 12.2, 122 9.5, 134 7.5"
        stroke={`url(#${gradId})`}
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      {/* Twin olive leaves perched delicately right at the middle arch */}
      <path
        d="M68 9.2 C65 5.2, 61.5 4.2, 59 5.5 C61 8.5, 64.5 9.5, 68 9.2 Z"
        fill="#a3844f"
        fillOpacity="0.88"
      />
      <path
        d="M70 9.4 C73.5 5.6, 77 4.8, 79 6.2 C76.8 8.9, 73.5 9.8, 70 9.4 Z"
        fill="#a3844f"
        fillOpacity="0.88"
      />
    </svg>
  );
};

/** Small symmetrical twin-leaf sprig divider placed beneath the spotlight story title. */
const StoryCaptionDivider: React.FC = () => (
  <div aria-hidden="true" className="my-1.5 flex items-center justify-center gap-2.5">
    <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#8d7048]/75" />
    <svg width="16" height="11" viewBox="0 0 20 14" fill="none" className="shrink-0">
      <path
        d="M9.5 10.5 C7.5 6.8, 4.5 4.5, 2.2 4.8 C3.5 8.2, 6.2 10.4, 9.5 10.5 Z"
        fill="#9a7d4a"
        fillOpacity="0.9"
      />
      <path
        d="M10.5 10.5 C12.5 6.8, 15.5 4.5, 17.8 4.8 C16.5 8.2, 13.8 10.4, 10.5 10.5 Z"
        fill="#9a7d4a"
        fillOpacity="0.9"
      />
      <path d="M10 11.2V5.5" stroke="#85693c" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
    <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#8d7048]/75" />
  </div>
);

/** Hand-painted pastel pink petal SVG drifting gently over the watercolor backdrop. */
const SoftChapelPetal: React.FC<{ size: number }> = ({ size }) => {
  const gradId = useId();
  return (
    <svg width={size} height={size * 0.72} viewBox="0 0 28 20" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="2" y1="14" x2="26" y2="5" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#df6e8d" />
          <stop offset="55%" stopColor="#f3a3ba" />
          <stop offset="100%" stopColor="#fde0e6" />
        </linearGradient>
      </defs>
      <path
        d="M2.2 13.5C5.2 6.4 13.5 2.4 25.4 4.1C21.8 11.4 14.5 16.9 3.6 15.8C2.6 15.7 1.8 14.5 2.2 13.5Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
};

/**
 * Mobile-first "Our Stories" wedding scrapbook section (`100svh`, 393x876 reference):
 * Painterly Blush Wedding Garden backdrop, top/bottom floral accents, 3-photo taped Vintage Polaroid
 * collage showcasing faceless Christian wedding photographs, live story caption, pagination, and fullscreen lightbox.
 */
export const OurStoriesSection: React.FC<OurStoriesSectionProps> = ({
  photos = STORY_PHOTOS,
  heading = 'Our Stories',
}) => {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLElement>(null);
  const returnFocusElRef = useRef<HTMLButtonElement | null>(null);

  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [virtualOffset, setVirtualOffset] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [originRect, setOriginRect] = useState<DOMRect | null>(null);
  const [collageScale, setCollageScale] = useState(1);

  const isModalOpen = selectedIndex !== null;
  const shouldPauseAmbient = !isInView || isModalOpen;
  const activeIndex = ((virtualOffset % photos.length) + photos.length) % photos.length;
  const activePhoto = photos[activeIndex] ?? photos[0];

  useEffect(() => {
    if (typeof Image === 'undefined') return;
    const urls = [
      OUR_STORIES_ASSETS.background,
      OUR_STORIES_ASSETS.polaroidTapeFrame,
      ...photos.map((p) => p.thumbnail),
    ];
    urls.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, [photos]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setHasEnteredView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting && entry.intersectionRatio >= 0.22) {
          setHasEnteredView(true);
        }
      },
      { threshold: [0.05, 0.22, 0.4] },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Scale collage gracefully so 3 large overlapping frames fit cleanly inside section buffer
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const updateCollageScale = () => {
      const rect = el.getBoundingClientRect();
      const ratio = rect.height / Math.max(1, rect.width);
      const nextScale = Math.max(0.76, Math.min(1, ratio / 2.22));
      setCollageScale(Number(nextScale.toFixed(3)));
    };
    updateCollageScale();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateCollageScale) : null;
    ro?.observe(el);
    return () => ro?.disconnect();
  }, []);

  const handleShift = useCallback((delta: number) => {
    setVirtualOffset((prev) => prev + delta);
  }, []);

  const handleJumpToIndex = useCallback(
    (targetIdx: number) => {
      setVirtualOffset((prev) => {
        const len = photos.length;
        const curr = ((prev % len) + len) % len;
        let diff = targetIdx - curr;
        if (diff > len / 2) diff -= len;
        if (diff < -len / 2) diff += len;
        return prev + diff;
      });
    },
    [photos.length],
  );

  const handleSelectPhoto = useCallback(
    (index: number, rect: DOMRect | null, triggerEl: HTMLButtonElement | null) => {
      returnFocusElRef.current = triggerEl;
      setOriginRect(rect);
      handleJumpToIndex(index);
      setSelectedIndex(index);
    },
    [handleJumpToIndex],
  );

  const handleCloseLightbox = useCallback(() => {
    const restoreEl = returnFocusElRef.current;
    setSelectedIndex(null);
    window.requestAnimationFrame(() => {
      restoreEl?.focus();
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="our-stories"
      aria-label="Our Stories wedding photo collage"
      className={`our-stories-section relative isolate z-[25] -mt-24 flex min-h-[123svh] w-full flex-col justify-between overflow-hidden bg-transparent pt-[clamp(6.2rem,14svh,8.8rem)] pb-[max(clamp(6.8rem,15svh,8.8rem),env(safe-area-inset-bottom))] [container-type:inline-size] ${
        shouldPauseAmbient ? 'is-paused' : ''
      }`}
      style={{
        WebkitMaskImage:
          'linear-gradient(to bottom, transparent 0px, rgba(0, 0, 0, 0.08) 20px, rgba(0, 0, 0, 0.4) 52px, rgba(0, 0, 0, 0.82) 86px, #000 120px, #000 100%)',
        maskImage:
          'linear-gradient(to bottom, transparent 0px, rgba(0, 0, 0, 0.08) 20px, rgba(0, 0, 0, 0.4) 52px, rgba(0, 0, 0, 0.82) 86px, #000 120px, #000 100%)',
      }}
    >
      {/* Layer 0: Painterly Blush Wedding Garden canvas (top bougainvillea, chapel lake, bottom hibiscus) */}
      <img
        src={OUR_STORIES_ASSETS.background}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full select-none object-cover object-top"
      />

      {/* Soft upper dusk-to-blush atmospheric wash softening the transition below twilight lake water */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-32"
        style={{
          background:
            'linear-gradient(to bottom, rgba(212, 162, 182, 0.34) 0%, rgba(249, 220, 214, 0.12) 55%, rgba(249, 220, 214, 0) 100%)',
        }}
      />

      {/* Soft lower peach-cream wash softening Our Stories bottom edge into Wedding Timeline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-28"
        style={{
          background:
            'linear-gradient(to top, rgba(252, 213, 204, 0.92) 0%, rgba(252, 216, 207, 0.45) 52%, rgba(252, 216, 207, 0) 100%)',
        }}
      />

      {/* Layer 1: Subtle falling painted pink petals matching floral motif */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5] overflow-hidden">
          {FALLING_PETALS.map((petal) => (
            <div
              key={petal.id}
              className={`our-stories-${petal.variant} absolute top-[-6%]`}
              style={{ left: petal.left, animationDelay: petal.delay }}
            >
              <SoftChapelPetal size={petal.size} />
            </div>
          ))}
        </div>
      )}

      {/* Layer 2: Serif Editorial "Our Stories" Heading Lockup */}
      <header className="relative z-10 flex shrink-0 flex-col items-center px-4 text-center select-none">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
          animate={hasEnteredView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.65, ease: 'easeOut' }}
        >
          <HeaderHeartDivider />
        </motion.div>

        <motion.h2
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={hasEnteredView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.78, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="m-0 font-[family-name:var(--font-corinthia)] text-[clamp(48px,15cqw,64px)] font-normal leading-[0.86] tracking-[0.005em] text-[#6e0f28]"
          style={{
            textShadow: '0 1px 12px rgba(255, 244, 240, 0.85)',
          }}
        >
          {heading}
        </motion.h2>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scaleX: 0.76 }}
          animate={hasEnteredView ? { opacity: 1, scaleX: 1 } : undefined}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.72, delay: 0.16, ease: 'easeOut' }}
        >
          <HeadingStemFlourish />
        </motion.div>
      </header>

      {/* Layer 3: 3-Card Taped Vintage Polaroid Collage */}
      <div className="relative z-10 flex flex-1 min-h-0 w-full items-center justify-center">
        <HangingGallery
          photos={photos}
          virtualOffset={virtualOffset}
          hasEnteredView={hasEnteredView}
          isPaused={shouldPauseAmbient}
          reducedMotion={prefersReducedMotion}
          collageScale={collageScale}
          onShift={handleShift}
          onSelectPhoto={handleSelectPhoto}
        />
      </div>

      {/* Layer 4: Active Story Title, Soft Pastel Backdrop Halo, Caption & Chevron/Dot Navigation */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        animate={hasEnteredView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: prefersReducedMotion ? 0.01 : 0.72, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 flex shrink-0 flex-col items-center px-5 pt-2 text-center"
      >
        {/* Feathered warm pastel peach-cream watercolor veil softening leaves cleanly behind caption */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-4 -inset-y-4 -z-10"
          style={{
            background:
              'radial-gradient(ellipse 96% 94% at 50% 52%, rgba(254, 236, 226, 0.94) 0%, rgba(252, 229, 220, 0.78) 54%, rgba(250, 224, 215, 0) 88%)',
          }}
        />

        {activePhoto && (
          <AnimatePresence mode="wait">
            <motion.div
              key={activePhoto.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: prefersReducedMotion ? 0.01 : 0.32, ease: 'easeOut' }}
              className="mb-3 flex max-w-[330px] flex-col items-center"
            >
              <h3
                className="m-0 font-[family-name:var(--font-rosemartin)] text-[clamp(21px,6.1cqw,26px)] font-normal leading-[1.08] tracking-[0.01em] text-[#5e0a21]"
                style={{ textShadow: '0 1px 10px rgba(255, 246, 242, 0.95)' }}
              >
                {activePhoto.title}
              </h3>

              <StoryCaptionDivider />

              <p
                className="m-0 font-[family-name:var(--font-serif-body)] text-[clamp(14px,3.95cqw,16px)] font-semibold leading-[1.42] text-[#3a161e]"
                style={{ textShadow: '0 1px 10px rgba(255, 246, 242, 0.92)' }}
              >
                {activePhoto.story}
              </p>
            </motion.div>
          </AnimatePresence>
        )}

        <GalleryNavigation
          totalCount={photos.length}
          activeIndex={activeIndex}
          onPrev={() => handleShift(-1)}
          onNext={() => handleShift(1)}
          onSelectDot={handleJumpToIndex}
          disabled={isModalOpen}
        />
      </motion.div>

      {/* Interactive Fullscreen Story Lightbox Modal */}
      <StoryLightbox
        photos={photos}
        selectedIndex={selectedIndex}
        originRect={originRect}
        reducedMotion={prefersReducedMotion}
        onClose={handleCloseLightbox}
        onNavigate={(nextIdx) => {
          handleJumpToIndex(nextIdx);
          setSelectedIndex(nextIdx);
        }}
      />
    </section>
  );
};

export default OurStoriesSection;
