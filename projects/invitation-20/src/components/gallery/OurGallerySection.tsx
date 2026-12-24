import React, { useCallback, useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../../gsap';
import type { WeddingDetails } from '../../weddingDetails';
import { GalleryHeader } from './GalleryHeader';
import { ShelfPortraitFrame } from './ShelfPortraitFrame';
import { HangingFilmstripCord } from './HangingFilmstripCord';
import { GalleryLightboxModal } from './GalleryLightboxModal';

interface OurGallerySectionProps {
  details: WeddingDetails;
  onActiveInViewChange?: (inView: boolean) => void;
}

const AUTOPLAY_INTERVAL_MS = 6000;

const VERANDA_MOTES = [
  { id: 1, left: '22%', top: '18%', size: 4, dx: 16, dy: 26, duration: 5.2, delay: 0.2 },
  { id: 2, left: '34%', top: '24%', size: 3.5, dx: 12, dy: 22, duration: 4.8, delay: 1.1 },
  { id: 3, left: '72%', top: '20%', size: 4, dx: -14, dy: 24, duration: 5.6, delay: 0.6 },
  { id: 4, left: '64%', top: '31%', size: 3.2, dx: -10, dy: 18, duration: 4.9, delay: 1.8 },
  { id: 5, left: '16%', top: '42%', size: 3.6, dx: 14, dy: 20, duration: 5.4, delay: 1.4 },
];

/**
 * OurGallerySection.tsx
 * South Indian vintage wall-and-shelf gallery showcase:
 * - Full 9:16 wall & wooden shelf backdrop smoothly blended from Save the Date above
 * - Choreographed Sunlit Veranda Reveal: Kolam stroke draw, calligraphic "Our Gallery" sweep,
 *   matte portrait shelf placement with corner-mount snap & window sunbeam glaze,
 *   sagging cord draw-in, and staggered pendulum drop for the hanging 35mm filmstrip frames
 * - Living dappled veranda sunlight & drifting sunlit dust motes
 * - Touch swipe, keyboard controls (ArrowLeft/Right, Home/End, Space), fullscreen lightbox & 6s autoplay
 */
export const OurGallerySection: React.FC<OurGallerySectionProps> = ({
  details,
  onActiveInViewChange,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const { photos, heading, subheading } = details.gallery;

  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(() => prefersReducedMotion());
  const [isInView, setIsInView] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Sync reduced-motion media preference live
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => {
      setReducedMotion(mq.matches);
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  // Track section visibility so desktop cream side margins & autoplay activate smoothly when scrolled here
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        setIsInView(visible);
        onActiveInViewChange?.(visible);
      },
      { threshold: 0.25 }
    );
    observer.observe(section);
    return () => {
      observer.disconnect();
      onActiveInViewChange?.(false);
    };
  }, [onActiveInViewChange]);

  // Choreographed Sunlit Veranda Gallery Reveal & living dappled sunlight loops
  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    if (prefersReducedMotion()) {
      const revealEls = stage.querySelectorAll<HTMLElement>(
        '[data-gallery-kolam-rule], [data-gallery-kolam-path], [data-gallery-kolam-dot], [data-gallery-kolam-lotus], [data-gallery-heading], [data-gallery-sub], [data-gallery-portrait], [data-gallery-shadow], [data-gallery-corner], [data-gallery-cord], [data-gallery-thumb-card]'
      );
      gsap.set(revealEls, {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        scaleX: 1,
        rotation: 0,
        clearProps: 'clipPath,filter,letterSpacing,strokeDashoffset',
      });
      return;
    }

    const ctx = gsap.context(() => {
      const kolamRules = stage.querySelectorAll<HTMLElement>('[data-gallery-kolam-rule]');
      const kolamPaths = stage.querySelectorAll<SVGPathElement>('[data-gallery-kolam-path]');
      const kolamDots = stage.querySelectorAll<SVGCircleElement>('[data-gallery-kolam-dot]');
      const kolamLotuses = stage.querySelectorAll<SVGElement>('[data-gallery-kolam-lotus]');
      const headingEl = stage.querySelector<HTMLElement>('[data-gallery-heading]');
      const headingSheen = stage.querySelector<HTMLElement>('[data-gallery-heading-sheen]');
      const subEl = stage.querySelector<HTMLElement>('[data-gallery-sub]');

      const portrait = stage.querySelector<HTMLElement>('[data-gallery-portrait]');
      const portraitShadow = stage.querySelector<HTMLElement>('[data-gallery-shadow]');
      const corners = stage.querySelectorAll<HTMLElement>('[data-gallery-corner]');
      const photoWell = stage.querySelector<HTMLElement>('[data-gallery-photo-well]');
      const sunbeam = stage.querySelector<HTMLElement>('[data-gallery-sunbeam]');

      const cord = stage.querySelector<SVGElement>('[data-gallery-cord]');
      const filmstripWrap = stage.querySelector<HTMLElement>('[data-gallery-filmstrip]');
      const thumbCards = stage.querySelectorAll<HTMLElement>('[data-gallery-thumb-card]');
      const sunlightGlow = stage.querySelector<HTMLElement>('[data-gallery-sunlight]');
      const motes = stage.querySelectorAll<HTMLElement>('[data-gallery-mote]');

      kolamPaths.forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      });

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: stage,
          start: 'top 82%',
          toggleActions: 'play none none none',
          once: true,
        },
      });

      // 1. Gold Kolam stroke draw + crimson lotus buds bloom + flanking hairline rules
      if (kolamPaths.length) {
        tl.to(
          kolamPaths,
          {
            strokeDashoffset: 0,
            duration: 0.72,
            stagger: 0.12,
            ease: 'power2.inOut',
          },
          0
        );
      }
      if (kolamRules.length) {
        tl.fromTo(
          kolamRules,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.52, ease: 'power2.out' },
          0.16
        );
      }
      if (kolamDots.length) {
        tl.fromTo(
          kolamDots,
          { scale: 0, transformOrigin: '50% 50%', opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.34, stagger: 0.05, ease: 'back.out(2.2)' },
          0.34
        );
      }
      if (kolamLotuses.length) {
        tl.fromTo(
          kolamLotuses,
          { scale: 0.35, y: 4, transformOrigin: '50% 80%', opacity: 0 },
          { scale: 1, y: 0, opacity: 1, duration: 0.45, stagger: 0.08, ease: 'back.out(1.8)' },
          0.24
        );
      }

      // 2. Calligraphic "Our Gallery" sweep + golden sheen + italic subtitle settle
      if (headingEl) {
        tl.fromTo(
          headingEl,
          { opacity: 0, y: 10, clipPath: 'inset(0 100% 0 0)' },
          {
            opacity: 1,
            y: 0,
            clipPath: 'inset(0 0% 0 0)',
            duration: 0.96,
            ease: 'power2.out',
            clearProps: 'clipPath',
          },
          0.22
        );
      }
      if (headingSheen) {
        tl.fromTo(
          headingSheen,
          { xPercent: -90, opacity: 0 },
          {
            keyframes: [
              { opacity: 0.78, duration: 0.22 },
              { xPercent: 340, opacity: 0, duration: 0.9, ease: 'sine.inOut' },
            ],
          },
          0.62
        );
      }
      if (subEl) {
        tl.fromTo(
          subEl,
          { opacity: 0, y: 8, letterSpacing: '0.09em' },
          {
            opacity: 1,
            y: 0,
            letterSpacing: '0.02em',
            duration: 0.68,
            ease: 'power2.out',
            clearProps: 'letterSpacing',
          },
          0.48
        );
      }

      // 3. Handmade deckle-edge portrait print settles onto the wooden shelf + oxblood corners snap + sunlit print glaze
      if (portrait) {
        tl.fromTo(
          portrait,
          { opacity: 0, y: -18, scale: 0.94, rotation: -1.4 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotation: 0,
            duration: 0.92,
            ease: 'power3.out',
          },
          0.46
        );
      }
      if (portraitShadow) {
        tl.fromTo(
          portraitShadow,
          { opacity: 0, scaleX: 0.78 },
          { opacity: 1, scaleX: 1, duration: 0.85, ease: 'power2.out' },
          0.54
        );
      }
      if (photoWell) {
        tl.fromTo(
          photoWell,
          { filter: 'sepia(0.28) brightness(0.88)' },
          {
            filter: 'sepia(0) brightness(1)',
            duration: 1.1,
            ease: 'power2.out',
            clearProps: 'filter',
          },
          0.58
        );
      }
      if (corners.length) {
        tl.fromTo(
          corners,
          { opacity: 0, scale: 0.94 },
          { opacity: 1, scale: 1, duration: 0.42, stagger: 0.07, ease: 'back.out(1.6)' },
          0.74
        );
      }
      if (sunbeam) {
        tl.fromTo(
          sunbeam,
          { xPercent: -95, opacity: 0 },
          {
            keyframes: [
              { opacity: 0.65, duration: 0.35 },
              { xPercent: 270, opacity: 0, duration: 1.25, ease: 'sine.inOut' },
            ],
          },
          0.86
        );
      }

      // 4. Sagging brown filmstrip cord draws across & clipped 35mm frames drop in with gentle breeze pendulum
      const filmstripTl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: filmstripWrap ?? stage,
          start: filmstripWrap ? 'top 94%' : 'bottom 96%',
          toggleActions: 'play none none none',
          once: true,
        },
      });
      if (cord) {
        filmstripTl.fromTo(
          cord,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.64, ease: 'power2.out' },
          0
        );
      }
      if (thumbCards.length) {
        thumbCards.forEach((card, index) => {
          const swingTilt = index % 2 === 0 ? -4.8 : 4.8;
          const cardDelay = 0.14 + Math.min(index, 5) * 0.085;
          filmstripTl
            .fromTo(
              card,
              { opacity: 0, y: -14, scale: 0.9, rotation: swingTilt },
              {
                opacity: 1,
                y: 0,
                scale: 1,
                rotation: swingTilt * -0.45,
                duration: 0.5,
                ease: 'power2.out',
              },
              cardDelay
            )
            .to(
              card,
              { rotation: 0, duration: 0.56, ease: 'sine.inOut' },
              cardDelay + 0.48
            );
        });
      }

      // Ambient loop: Warm dappled window sunlight & gentle veranda dust motes
      if (sunlightGlow) {
        gsap.to(sunlightGlow, {
          opacity: 0.72,
          scale: 1.08,
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
      motes.forEach((el) => {
        const dx = Number(el.dataset.dx ?? 12);
        const dy = Number(el.dataset.dy ?? 20);
        const duration = Number(el.dataset.duration ?? 5);
        const delay = Number(el.dataset.delay ?? 0);

        const loop = gsap.timeline({ repeat: -1, delay });
        loop
          .fromTo(
            el,
            { opacity: 0, x: 0, y: 0, scale: 0.75 },
            {
              opacity: 0.78,
              x: dx * 0.5,
              y: dy * 0.48,
              scale: 1,
              duration: duration * 0.46,
              ease: 'sine.out',
            }
          )
          .to(el, {
            opacity: 0,
            x: dx,
            y: dy,
            scale: 0.72,
            duration: duration * 0.54,
            ease: 'sine.in',
          });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % photos.length);
  }, [photos.length]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
  }, [photos.length]);

  const handleSelect = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  // Advance automatically every 6 seconds while visible, fullscreen closed, and motion allowed
  useEffect(() => {
    if (!isInView || reducedMotion || isLightboxOpen || photos.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % photos.length);
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [activeIndex, isInView, isLightboxOpen, reducedMotion, photos.length]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (isLightboxOpen) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setActiveIndex(photos.length - 1);
    }
  };

  return (
    <section
      ref={sectionRef}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Our Gallery"
      onKeyDown={handleKeyDown}
      className="relative z-20 -mt-px w-full overflow-hidden bg-[#f4cb91] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#951912]/60"
    >
      <div
        ref={stageRef}
        className="section-stage relative overflow-hidden bg-[#eab978]"
      >
        {/* Full 100vh Vintage Wall & Wooden Shelf Scene */}
        <img
          src={details.assets.galleryBg}
          alt="Warm vintage textured wall with rustic turquoise window shutter and empty wooden shelf"
          loading="eager"
          decoding="async"
          className="pointer-events-none h-full w-full object-fill select-none"
          style={{
            maskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.4) 1.5%, black 3.5%, black 98.4%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.4) 1.5%, black 3.5%, black 98.4%, transparent 100%)',
          }}
        />

        {/* Soft mist matching Save the Date bottom floor glow cleanly into cream vintage wall */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[4.5%]"
          style={{
            background:
              'linear-gradient(to bottom, #eab978 0%, rgba(234, 185, 120, 0.72) 28%, rgba(234, 185, 120, 0.28) 65%, transparent 100%)',
          }}
        />

        {/* Warm bottom mist melting cleanly into the Thank You parchment sky */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[2.8%]"
          style={{
            background:
              'linear-gradient(to top, #f4ba77 0%, rgba(244, 186, 119, 0.65) 35%, rgba(244, 186, 119, 0.2) 72%, transparent 100%)',
          }}
        />

        {/* Living Dappled Veranda Window Sunlight & Floating Dust Motes */}
        <div
          data-gallery-sunlight
          aria-hidden="true"
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 mix-blend-screen"
          style={{
            left: '28%',
            top: '21%',
            width: '48%',
            aspectRatio: '1 / 1',
            background:
              'radial-gradient(circle, rgba(255,248,214,0.45) 0%, rgba(255,222,148,0.16) 46%, transparent 76%)',
          }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {VERANDA_MOTES.map((m) => (
            <span
              key={m.id}
              data-gallery-mote
              data-dx={m.dx}
              data-dy={m.dy}
              data-duration={m.duration}
              data-delay={m.delay}
              className="absolute rounded-full bg-[#fff5d0] opacity-0"
              style={{
                left: m.left,
                top: m.top,
                width: m.size,
                height: m.size,
                boxShadow: '0 0 7px 2px rgba(255, 232, 152, 0.7)',
              }}
            />
          ))}
        </div>

        {/* Top Ornament, "Our Gallery" Heading & Italic Subtitle */}
        <GalleryHeader heading={heading} subheading={subheading} />

        {/* Framed Portrait Resting Directly on Wooden Shelf (top: 23%, bottom: 71.5%) */}
        <ShelfPortraitFrame
          photos={photos}
          activeIndex={activeIndex}
          onNext={goNext}
          onPrev={goPrev}
          onOpenFullscreen={() => setIsLightboxOpen(true)}
        />

        {/* Sagging Brown Cord + 4 Hanging Dark Film Sprocket Thumbnails + Brass Clips */}
        <HangingFilmstripCord
          photos={photos}
          activeIndex={activeIndex}
          isPaused={reducedMotion || isLightboxOpen}
          isReducedMotion={reducedMotion}
          onSelect={handleSelect}
        />
      </div>

      <GalleryLightboxModal
        photos={photos}
        activeIndex={activeIndex}
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        onSelect={handleSelect}
        onNext={goNext}
        onPrev={goPrev}
      />
    </section>
  );
};
