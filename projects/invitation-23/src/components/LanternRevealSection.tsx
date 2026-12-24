import React, { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'framer-motion';
import { FamilySection } from './FamilySection';

gsap.registerPlugin(ScrollTrigger);

const WELCOME_ASSETS = {
  sunsetBg: '/invitation-23/assets/welcome/garden-gate.webp',
  archFrame: '/invitation-23/assets/welcome/pastel-floral-golden-oval-frame.webp',
  lanternOff: '/invitation-23/assets/welcome/ornate-antique-bronze-lantern-off.webp',
  lanternOn: '/invitation-23/assets/welcome/ornate-antique-brass-lantern-on.webp',
} as const;

interface AmbientMote {
  id: number;
  left: string;
  top: string;
  size: number;
  driftX: number;
  driftY: number;
  duration: number;
  delay: number;
  peakOpacity: number;
}

/** Warm golden light motes suspended near the lantern chamber and drifting across the twilight sky. */
const LANTERN_MOTES: readonly AmbientMote[] = [
  { id: 1, left: '38%', top: '18.5%', size: 2.8, driftX: -6, driftY: -12, duration: 4.8, delay: 0.0, peakOpacity: 0.78 },
  { id: 2, left: '58%', top: '17.2%', size: 2.2, driftX: 6, driftY: -10, duration: 5.4, delay: 0.6, peakOpacity: 0.68 },
  { id: 3, left: '42%', top: '24.2%', size: 3.2, driftX: -5, driftY: -13, duration: 4.4, delay: 1.1, peakOpacity: 0.82 },
  { id: 4, left: '55.5%', top: '25.0%', size: 2.6, driftX: 5, driftY: -11, duration: 5.1, delay: 0.3, peakOpacity: 0.72 },
  { id: 5, left: '34%', top: '22.0%', size: 2.2, driftX: -7, driftY: -9, duration: 6.0, delay: 1.5, peakOpacity: 0.62 },
  { id: 6, left: '63%', top: '21.5%', size: 2.4, driftX: 5, driftY: -11, duration: 5.7, delay: 0.9, peakOpacity: 0.64 },
  { id: 7, left: '22%', top: '34.5%', size: 2.5, driftX: 4, driftY: -10, duration: 6.4, delay: 0.7, peakOpacity: 0.56 },
  { id: 8, left: '76%', top: '36.8%', size: 2.3, driftX: -5, driftY: -11, duration: 6.1, delay: 1.4, peakOpacity: 0.54 },
  { id: 9, left: '19%', top: '48.2%', size: 2.6, driftX: 5, driftY: -9, duration: 5.8, delay: 0.5, peakOpacity: 0.52 },
  { id: 10, left: '78.5%', top: '52.4%', size: 2.4, driftX: -4, driftY: -10, duration: 6.6, delay: 1.9, peakOpacity: 0.50 },
  { id: 11, left: '46.5%', top: '28.5%', size: 2.8, driftX: -3, driftY: -9, duration: 4.9, delay: 1.8, peakOpacity: 0.66 },
  { id: 12, left: '52.5%', top: '29.2%', size: 2.4, driftX: 4, driftY: -8, duration: 5.3, delay: 0.4, peakOpacity: 0.62 },
];

interface FloatingPetal {
  id: number;
  startLeft: string;
  startTop: string;
  size: number;
  driftX: number;
  driftY: number;
  rotateFrom: number;
  rotateTo: number;
  duration: number;
  delay: number;
}

/** Sparse drifting bougainvillea petals echoing the painted breeze across both Lantern and Family stages. */
const AMBIENT_PETALS: readonly FloatingPetal[] = [
  { id: 1, startLeft: '14%', startTop: '20%', size: 12, driftX: 54, driftY: 88, rotateFrom: -18, rotateTo: 42, duration: 13.5, delay: 0.4 },
  { id: 2, startLeft: '78%', startTop: '24%', size: 10, driftX: -48, driftY: 82, rotateFrom: 22, rotateTo: -36, duration: 15.0, delay: 3.1 },
  { id: 3, startLeft: '20%', startTop: '48%', size: 11, driftX: 46, driftY: 64, rotateFrom: -8, rotateTo: 50, duration: 14.2, delay: 5.8 },
  { id: 4, startLeft: '82%', startTop: '58%', size: 10, driftX: -42, driftY: 58, rotateFrom: 14, rotateTo: -44, duration: 16.0, delay: 2.2 },
];

const STANZA_ONE_LINES = [
  { text: 'Together with our families,', accent: false },
  { text: 'we invite you to share in the joy', accent: true },
  { text: 'and blessings of our wedding day.', accent: false },
] as const;

const STANZA_TWO_LINES = [
  'May this light reveal our hearts,',
  'joined forever in sacred love and grace.',
] as const;

/** Ornate golden & garnet filigree botanical crest dividing the calligraphy and poetry. */
const OrnateFloralCrestDivider: React.FC<{ flipped?: boolean; className?: string }> = ({
  flipped = false,
  className = '',
}) => {
  const gradId = useId();
  return (
    <svg
      viewBox="0 0 240 28"
      fill="none"
      aria-hidden="true"
      className={`h-auto ${flipped ? 'rotate-180 w-[clamp(6.2rem,28cqw,9.2rem)]' : 'w-[clamp(9rem,41cqw,13.6rem)]'} ${className}`}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#851C32" stopOpacity="0.15" />
          <stop offset="28%" stopColor="#B87E2A" stopOpacity="0.82" />
          <stop offset="50%" stopColor="#E4B35A" stopOpacity="0.96" />
          <stop offset="72%" stopColor="#B87E2A" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#851C32" stopOpacity="0.15" />
        </linearGradient>
      </defs>

      <path
        d="M10 14 C36 14, 58 14, 88 14"
        stroke={`url(#${gradId})`}
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      <path
        d="M152 14 C182 14, 204 14, 230 14"
        stroke={`url(#${gradId})`}
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      <path
        d="M66 14 C72 8, 82 8.5, 86 14"
        stroke="#96611E"
        strokeOpacity="0.65"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <path
        d="M174 14 C168 8, 158 8.5, 154 14"
        stroke="#96611E"
        strokeOpacity="0.65"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <path
        d="M90 14 C95 8.5, 103 8.5, 108 14 C103 19.5, 95 19.5, 90 14 Z"
        stroke="#6B122C"
        strokeOpacity="0.8"
        strokeWidth="0.95"
        fill="#FFD992"
        fillOpacity="0.38"
      />
      <path
        d="M150 14 C145 8.5, 137 8.5, 132 14 C137 19.5, 145 19.5, 150 14 Z"
        stroke="#6B122C"
        strokeOpacity="0.8"
        strokeWidth="0.95"
        fill="#FFD992"
        fillOpacity="0.38"
      />
      <path
        d="M120 4.2 C123.2 8.8, 123.2 19.2, 120 23.8 C116.8 19.2, 116.8 8.8, 120 4.2 Z"
        stroke="#6B122C"
        strokeOpacity="0.88"
        strokeWidth="1"
        fill="#851C32"
        fillOpacity="0.2"
      />
      <path
        d="M120 8.5 L122.2 14 L120 19.5 L117.8 14 Z"
        fill="#FFE8A8"
        stroke="#A87020"
        strokeWidth="0.7"
      />
      <circle cx="76" cy="14" r="1.35" fill="#B87E2A" fillOpacity="0.75" />
      <circle cx="164" cy="14" r="1.35" fill="#B87E2A" fillOpacity="0.75" />
      <circle cx="48" cy="14" r="1.0" fill="#851C32" fillOpacity="0.45" />
      <circle cx="192" cy="14" r="1.0" fill="#851C32" fillOpacity="0.45" />
    </svg>
  );
};

function preloadAndDecodeImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = src;

    const finish = () => resolve();

    if (img.complete && img.naturalWidth > 0) {
      if (typeof img.decode === 'function') {
        img.decode().then(finish).catch(finish);
      } else {
        finish();
      }
      return;
    }

    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(finish).catch(finish);
      } else {
        finish();
      }
    };
    img.onerror = finish;
  });
}

const INITIAL_OVAL_CLIP = 'inset(9.5% 9.0% 10.7% 6.2% round 42% 42% 42% 42% / 22% 22% 22% 22%)';
const EXPANDED_OVAL_CLIP = 'inset(0% 0% 0% 0% round 0% 0% 0% 0% / 0% 0% 0% 0%)';

/** Keeps the gold oval rim (~83.65% of stage width) comfortably inside narrow portrait viewports with minimal height reduction. */
function computeWelcomeStageScale(el: HTMLElement): number {
  const vw = el.clientWidth || 393;
  const vh = el.clientHeight || 852;
  const boxW = Math.max(vw * 1.035, vh * 0.538938);
  const fitScale = (vw * 0.938) / (boxW * 0.8365);
  return Math.min(1, Math.max(0.86, fitScale));
}

/**
 * Shared pinned cinematic stage connecting LanternRevealSection ("With Love")
 * into FamilySection ("Our Families") by travelling smoothly through the oval lakeside painting.
 */
export const LanternRevealSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [assetsReady, setAssetsReady] = useState(false);
  const [particlesActive, setParticlesActive] = useState(false);
  const [lanternLit, setLanternLit] = useState(prefersReducedMotion);
  const [tapPulseKey, setTapPulseKey] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const revealTimelineRef = useRef<gsap.core.Timeline | null>(null);

  // Shared zoom & transition layer refs (controlled exclusively by scrub ScrollTrigger timeline)
  const stageScaleWrapRef = useRef<HTMLDivElement>(null);
  const ovalClipMaskRef = useRef<HTMLDivElement>(null);
  const paintingZoomRef = useRef<HTMLDivElement>(null);
  const ovalDuskLayerRef = useRef<HTMLDivElement>(null);
  const outerFrameLayerRef = useRef<HTMLDivElement>(null);
  const lanternStageGroupRef = useRef<HTMLDivElement>(null);
  const lanternButtonRef = useRef<HTMLButtonElement>(null);
  const familyBgVeilRef = useRef<HTMLDivElement>(null);
  const edgeFeathersRef = useRef<HTMLDivElement>(null);

  // Inner Lantern reveal refs (controlled exclusively by one-shot reveal timeline)
  const bgLightingOverlayRef = useRef<HTMLDivElement>(null);
  const ovalGlowLayerRef = useRef<HTMLDivElement>(null);
  const lightFlashBloomRef = useRef<HTMLDivElement>(null);
  const lightWavePrimaryRef = useRef<HTMLDivElement>(null);
  const lanternSwingRef = useRef<HTMLDivElement>(null);
  const bulbIgnitionRef = useRef<HTMLDivElement>(null);
  const filamentStarRef = useRef<HTMLDivElement>(null);
  const lanternOffRef = useRef<HTMLImageElement>(null);
  const lanternOnRef = useRef<HTMLImageElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const topDividerRef = useRef<HTMLDivElement>(null);
  const stanzaDividerRef = useRef<HTMLDivElement>(null);
  const bottomDividerRef = useRef<HTMLDivElement>(null);
  const closingLineRef = useRef<HTMLParagraphElement>(null);
  const coupleSignOffRef = useRef<HTMLParagraphElement>(null);
  const bodyLineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const motesContainerRef = useRef<HTMLDivElement>(null);

  // FamilySection single-arch-card refs (controlled exclusively by scrub ScrollTrigger timeline)
  const familyHeaderGroupRef = useRef<HTMLDivElement>(null);
  const familyCardWrapperRef = useRef<HTMLDivElement>(null);
  const familyCardSurfaceRef = useRef<HTMLDivElement>(null);
  const familyCardContentRef = useRef<HTMLDivElement>(null);
  const familyCrossRef = useRef<HTMLDivElement>(null);
  const familyGroomBlockRef = useRef<HTMLDivElement>(null);
  const familyDividerRef = useRef<HTMLDivElement>(null);
  const familyBrideBlockRef = useRef<HTMLDivElement>(null);

  // Preload and decode all four WebP assets before arming ScrollTrigger animations.
  useEffect(() => {
    let active = true;
    const sources = Object.values(WELCOME_ASSETS);

    Promise.all(sources.map(preloadAndDecodeImage)).then(() => {
      if (active) {
        setAssetsReady(true);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  useLayoutEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    ScrollTrigger.config({ ignoreMobileResize: true });

    const lineEls = bodyLineRefs.current.filter((el): el is HTMLSpanElement => el !== null);
    const revealEls = [
      headingRef.current,
      topDividerRef.current,
      ...lineEls,
      stanzaDividerRef.current,
      bottomDividerRef.current,
      closingLineRef.current,
      coupleSignOffRef.current,
    ].filter((el): el is HTMLElement => el !== null);

    // Accessibility: reduced-motion shows static completed Lantern section + static Family section below.
    if (prefersReducedMotion) {
      if (stageScaleWrapRef.current) {
        gsap.set(stageScaleWrapRef.current, { scale: computeWelcomeStageScale(sectionEl) });
      }
      if (lanternSwingRef.current) gsap.set(lanternSwingRef.current, { rotation: 0 });
      if (lanternOffRef.current) gsap.set(lanternOffRef.current, { opacity: 0 });
      if (lanternOnRef.current) gsap.set(lanternOnRef.current, { opacity: 1 });
      if (bulbIgnitionRef.current) gsap.set(bulbIgnitionRef.current, { opacity: 0.78, scale: 1 });
      if (filamentStarRef.current) gsap.set(filamentStarRef.current, { opacity: 0.9, scale: 1 });
      if (bgLightingOverlayRef.current) gsap.set(bgLightingOverlayRef.current, { opacity: 1 });
      if (ovalGlowLayerRef.current) gsap.set(ovalGlowLayerRef.current, { opacity: 1, scale: 1 });
      if (lightFlashBloomRef.current) gsap.set(lightFlashBloomRef.current, { opacity: 0 });
      if (lightWavePrimaryRef.current) gsap.set(lightWavePrimaryRef.current, { opacity: 0 });
      if (ovalDuskLayerRef.current) gsap.set(ovalDuskLayerRef.current, { opacity: 0 });
      if (paintingZoomRef.current) gsap.set(paintingZoomRef.current, { clearProps: 'filter' });
      if (motesContainerRef.current) gsap.set(motesContainerRef.current, { opacity: 0 });
      if (lanternStageGroupRef.current) gsap.set(lanternStageGroupRef.current, { opacity: 1 });
      gsap.set(revealEls, { opacity: 1, y: 0, filter: 'blur(0px)' });
      setParticlesActive(false);
      setLanternLit(true);
      return;
    }

    let refreshTimer: number | undefined;
    let lockSafetyTimer: number | undefined;
    let breathTween: gsap.core.Tween | null = null;
    let coreBreathTween: gsap.core.Tween | null = null;
    let starTween: gsap.core.Tween | null = null;

    let revealStarted = false;
    let isScrollLocked = false;
    let lockScrollY = 0;
    let touchStartY = 0;
    let checkScrollTriggerReached: (() => void) | null = null;

    const releaseScrollLock = () => {
      isScrollLocked = false;
      if (lockSafetyTimer !== undefined) {
        window.clearTimeout(lockSafetyTimer);
        lockSafetyTimer = undefined;
      }
    };

    const handleWheelBlock = (e: WheelEvent) => {
      if (isScrollLocked && e.deltaY > 0) {
        e.preventDefault();
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        touchStartY = e.touches[0].clientY;
      }
    };

    const handleTouchMoveBlock = (e: TouchEvent) => {
      if (!isScrollLocked || e.touches.length === 0) return;
      const currentY = e.touches[0].clientY;
      if (currentY < touchStartY - 2) {
        e.preventDefault();
      }
    };

    const handleKeyDownBlock = (e: KeyboardEvent) => {
      if (!isScrollLocked) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === 'End' || (e.key === ' ' && !e.shiftKey)) {
        e.preventDefault();
      }
    };

    const handleScrollClamp = () => {
      if (!revealStarted) {
        checkScrollTriggerReached?.();
      }
      if (isScrollLocked && window.scrollY > lockScrollY + 1) {
        window.scrollTo({ top: lockScrollY, behavior: 'instant' as ScrollBehavior });
      }
    };

    window.addEventListener('wheel', handleWheelBlock, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMoveBlock, { passive: false });
    window.addEventListener('keydown', handleKeyDownBlock);
    window.addEventListener('scroll', handleScrollClamp, { passive: true });

    const ctx = gsap.context(() => {
      // 1. Initial unlit state: dull twilight inside oval, bronze lantern unlit, invitation text hidden
      gsap.set(lanternSwingRef.current, { rotation: -0.52 });
      gsap.set(lanternOffRef.current, { opacity: 1 });
      gsap.set(lanternOnRef.current, { opacity: 0 });
      gsap.set(bulbIgnitionRef.current, { opacity: 0, scale: 0.22 });
      gsap.set(filamentStarRef.current, { opacity: 0, scale: 0.25, rotation: -18 });
      gsap.set(bgLightingOverlayRef.current, { opacity: 0 });
      gsap.set(ovalGlowLayerRef.current, { opacity: 0, scale: 0.14 });
      gsap.set(lightFlashBloomRef.current, { opacity: 0, scale: 0.22 });
      gsap.set(lightWavePrimaryRef.current, { xPercent: -50, yPercent: -50, scale: 0.04, opacity: 0 });
      gsap.set(ovalDuskLayerRef.current, { opacity: 1 });
      gsap.set(motesContainerRef.current, { opacity: 0 });
      gsap.set(revealEls, {
        opacity: 0,
        y: 8,
        filter: 'blur(4px)',
        willChange: 'transform, opacity, filter',
      });

      // 2. Initial states for the scroll-driven Zoom -> Family transition layers
      gsap.set(stageScaleWrapRef.current, {
        scale: computeWelcomeStageScale(sectionEl),
        transformOrigin: '50% 50%',
        force3D: true,
      });
      gsap.set(lanternStageGroupRef.current, { opacity: 1, y: 0 });
      gsap.set(ovalClipMaskRef.current, { clipPath: INITIAL_OVAL_CLIP });
      gsap.set(paintingZoomRef.current, {
        scale: 1,
        transformOrigin: '52% 72%',
        filter: 'brightness(0.84) saturate(0.74) contrast(0.95)',
      });
      gsap.set(outerFrameLayerRef.current, { scale: 1, opacity: 1, transformOrigin: '48.62% 49.4%' });
      gsap.set(familyBgVeilRef.current, { opacity: 0 });
      gsap.set(edgeFeathersRef.current, { opacity: 1 });

      gsap.set(familyHeaderGroupRef.current, { opacity: 0, y: 12 });
      gsap.set(familyCardWrapperRef.current, {
        yPercent: 105,
        opacity: 0,
      });
      gsap.set(familyCardContentRef.current, { opacity: 0, y: 10 });
      gsap.set([familyCrossRef.current, familyGroomBlockRef.current, familyBrideBlockRef.current], {
        opacity: 0,
        y: 8,
      });
      gsap.set(familyDividerRef.current, { opacity: 0, scaleX: 0.72 });

      // Gentle ambient pendulum swing anchored at the top ceiling plate
      if (lanternSwingRef.current) {
        gsap.to(lanternSwingRef.current, {
          rotation: 0.52,
          duration: 4.8,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });
      }

      if (!assetsReady) return;

      // Timeline A: One-shot Lantern ignition & line-by-line "With Love" reveal (starts ONLY at 100vh full view)
      const revealTl = gsap.timeline({
        paused: true,
        onComplete: () => {
          gsap.set(revealEls, { clearProps: 'filter,willChange' });
          gsap.set(paintingZoomRef.current, { clearProps: 'filter' });
          releaseScrollLock();

          if (ovalGlowLayerRef.current) {
            breathTween = gsap.to(ovalGlowLayerRef.current, {
              opacity: 0.9,
              scale: 1.018,
              duration: 3.4,
              ease: 'sine.inOut',
              yoyo: true,
              repeat: -1,
            });
          }
          if (bulbIgnitionRef.current) {
            coreBreathTween = gsap.to(bulbIgnitionRef.current, {
              opacity: 0.62,
              scale: 0.95,
              duration: 3.4,
              ease: 'sine.inOut',
              yoyo: true,
              repeat: -1,
            });
          }
          if (filamentStarRef.current) {
            starTween = gsap.to(filamentStarRef.current, {
              opacity: 0.95,
              scale: 1.15,
              rotation: 18,
              duration: 2.8,
              ease: 'sine.inOut',
              yoyo: true,
              repeat: -1,
            });
          }
        },
      });
      revealTimelineRef.current = revealTl;

      revealTl
        .to({}, { duration: 0.08 }, 0)
        // Bright filament flash spark inside lantern glass
        .to(
          bulbIgnitionRef.current,
          { opacity: 1, scale: 1.5, duration: 0.24, ease: 'power3.out' },
          0.08,
        )
        .to(
          bulbIgnitionRef.current,
          { opacity: 0.78, scale: 1, duration: 0.44, ease: 'power2.out' },
          0.34,
        )
        .to(
          filamentStarRef.current,
          { opacity: 1, scale: 1.78, rotation: 14, duration: 0.28, ease: 'power3.out' },
          0.1,
        )
        .to(
          filamentStarRef.current,
          { opacity: 0.9, scale: 1, rotation: 0, duration: 0.4, ease: 'power2.out' },
          0.4,
        )
        // Crossfade bronze lantern -> illuminated glowing brass lantern
        .to(
          lanternOnRef.current,
          {
            opacity: 1,
            duration: 0.36,
            ease: 'power2.inOut',
            onStart: () => setLanternLit(true),
          },
          0.18,
        )
        .to(
          lanternOffRef.current,
          { opacity: 0, duration: 0.32, ease: 'power2.out' },
          0.34,
        )
        // Mild golden flash bloom radiating softly from bulb
        .to(
          lightFlashBloomRef.current,
          { opacity: 0.72, scale: 1.06, duration: 0.22, ease: 'power2.out' },
          0.1,
        )
        .to(
          lightFlashBloomRef.current,
          { opacity: 0, scale: 1.24, duration: 0.62, ease: 'power2.out' },
          0.34,
        )
        // Single mild, minimal radial light wave gliding from the lantern bulb across the oval
        .to(
          lightWavePrimaryRef.current,
          { scale: 1.24, duration: 1.28, ease: 'power1.out' },
          0.14,
        )
        .to(
          lightWavePrimaryRef.current,
          { opacity: 0.64, duration: 0.22, ease: 'power2.out' },
          0.14,
        )
        .to(
          lightWavePrimaryRef.current,
          { opacity: 0, duration: 0.72, ease: 'power2.inOut' },
          0.74,
        )
        // Lift dusk veil & restore full radiant sunlight color in sync with the wave
        .to(
          ovalDuskLayerRef.current,
          { opacity: 0, duration: 1.05, ease: 'power2.out' },
          0.22,
        )
        .to(
          paintingZoomRef.current,
          {
            filter: 'brightness(1) saturate(1) contrast(1)',
            duration: 1.05,
            ease: 'power2.out',
          },
          0.22,
        )
        .to(
          bgLightingOverlayRef.current,
          { opacity: 1, duration: 0.9, ease: 'power2.out' },
          0.48,
        )
        .to(
          ovalGlowLayerRef.current,
          { opacity: 1, scale: 1, duration: 1.0, ease: 'power2.out' },
          0.26,
        )
        .to(
          motesContainerRef.current,
          {
            opacity: 1,
            duration: 0.65,
            ease: 'power2.out',
            onStart: () => setParticlesActive(true),
          },
          0.85,
        )
        .to(
          headingRef.current,
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.56, ease: 'power2.out' },
          0.95,
        )
        .to(
          topDividerRef.current,
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.45, ease: 'power2.out' },
          1.15,
        );

      const stanzaOneCount = STANZA_ONE_LINES.length;
      lineEls.forEach((lineEl, index) => {
        const stanzaBreakOffset = index >= stanzaOneCount ? 0.14 : 0;
        const startAt = 1.35 + index * 0.16 + stanzaBreakOffset;
        revealTl.to(
          lineEl,
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.46, ease: 'power2.out' },
          startAt,
        );
      });

      revealTl
        .to(
          stanzaDividerRef.current,
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.38, ease: 'power2.out' },
          1.85,
        )
        .to(
          bottomDividerRef.current,
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.42, ease: 'power2.out' },
          2.34,
        )
        .to(
          closingLineRef.current,
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.44, ease: 'power2.out' },
          2.44,
        )
        .to(
          coupleSignOffRef.current,
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.54, ease: 'power2.out' },
          2.54,
        );

      let pinScrollTrigger: ScrollTrigger | null = null;

      const startSequenceOnce = (pinStartY?: number) => {
        if (revealStarted) return;
        revealStarted = true;

        const vh = window.innerHeight || document.documentElement.clientHeight;
        const resolvedPinY =
          typeof pinStartY === 'number'
            ? pinStartY
            : (pinScrollTrigger?.start ?? Math.round(sectionEl.getBoundingClientRect().top + window.scrollY));

        // If the page loaded/jumped far past #welcome, finish reveal cleanly without yanking scroll
        if (window.scrollY > resolvedPinY + vh * 0.25) {
          gsap.set(ovalDuskLayerRef.current, { opacity: 0 });
          gsap.set(paintingZoomRef.current, { clearProps: 'filter' });
          revealTl.progress(1);
          isScrollLocked = false;
          return;
        }

        const pinFloor = Math.max(0, Math.ceil(resolvedPinY));
        // Allow slight natural momentum settle (+14px max) without fighting the trackpad/touch with an instant backward jerk
        if (window.scrollY > pinFloor + 14) {
          lockScrollY = pinFloor;
          window.scrollTo({ top: lockScrollY, behavior: 'instant' as ScrollBehavior });
        } else {
          lockScrollY = Math.max(pinFloor, Math.round(window.scrollY));
        }
        isScrollLocked = true;

        // Failsafe unlock timer in case browser suspends rAF during background tab
        lockSafetyTimer = window.setTimeout(releaseScrollLock, 3600);
        revealTl.play(0);
      };

      // Timeline B: Scroll-driven Pinned Transition (normalized 0.0 -> 10.0 over 400vh for single-arch showcase)
      const transitionTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top top',
          end: '+=400%',
          pin: true,
          scrub: 1.15,
          anticipatePin: 0,
          invalidateOnRefresh: true,
          pinSpacing: true,
          onEnter: (self) => {
            startSequenceOnce(self.start);
          },
          onUpdate: (self) => {
            if (!revealStarted && self.progress > 0.0005) {
              startSequenceOnce(self.start);
            }
            if (lanternButtonRef.current) {
              lanternButtonRef.current.style.pointerEvents =
                self.progress < 0.12 ? 'auto' : 'none';
            }
          },
        },
      });
      pinScrollTrigger = transitionTl.scrollTrigger ?? null;

      // Normalize entire timeline duration to 10 units so positions correspond directly to scroll %
      // 0% - 10.5% (0.0 -> 1.05): Begin fading out lantern & text immediately on scroll
      transitionTl
        .to(
          lanternStageGroupRef.current,
          {
            opacity: 0,
            y: -14,
            duration: 1.05,
            ease: 'power2.inOut',
          },
          0,
        )
        .to(
          edgeFeathersRef.current,
          {
            opacity: 0,
            duration: 0.85,
            ease: 'power1.out',
          },
          0.15,
        )

        // 6% - 49% (0.6 -> 4.9): Smoothly restore full stage bleed, expand oval mask & zoom painting alongside frame exit
        .to(
          stageScaleWrapRef.current,
          {
            scale: 1,
            duration: 1.4,
            ease: 'power2.out',
          },
          0.6,
        )
        .to(
          ovalClipMaskRef.current,
          {
            clipPath: EXPANDED_OVAL_CLIP,
            duration: 1.4,
            ease: 'power2.out',
          },
          0.6,
        )
        .to(
          outerFrameLayerRef.current,
          {
            scale: 1.58,
            duration: 4.3,
            ease: 'power1.inOut',
          },
          0.6,
        )
        .to(
          outerFrameLayerRef.current,
          {
            opacity: 0,
            duration: 1.25,
            ease: 'power1.out',
          },
          3.65,
        )
        .to(
          paintingZoomRef.current,
          {
            scale: 1.14,
            duration: 4.3,
            ease: 'power1.inOut',
          },
          0.6,
        )

        // 49% - 59.5% (4.9 -> 5.95): Settle full-screen blush sky veil & "Our Families" header
        .to(
          familyBgVeilRef.current,
          {
            opacity: 1,
            duration: 0.95,
            ease: 'power1.inOut',
          },
          4.9,
        )
        .to(
          familyHeaderGroupRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power2.out',
          },
          5.1,
        )

        // 54.5% - 82.5% (5.45 -> 8.25): Single unified blush arch card rises smoothly above the chapel & reveals both families
        .to(
          familyCardWrapperRef.current,
          {
            yPercent: 0,
            duration: 2.75,
            ease: 'sine.out',
          },
          5.45,
        )
        .to(
          familyCardWrapperRef.current,
          {
            opacity: 1,
            duration: 1.0,
            ease: 'power1.out',
          },
          5.45,
        )
        .to(
          familyCardContentRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 1.25,
            ease: 'sine.out',
          },
          5.85,
        )
        .to(
          familyCrossRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 1.0,
            ease: 'sine.out',
          },
          6.0,
        )
        .to(
          familyGroomBlockRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 1.25,
            ease: 'sine.out',
          },
          6.2,
        )
        .to(
          familyDividerRef.current,
          {
            opacity: 1,
            scaleX: 1,
            duration: 1.05,
            ease: 'sine.out',
          },
          6.6,
        )
        .to(
          familyBrideBlockRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 1.35,
            ease: 'sine.out',
          },
          6.9,
        )
        // 82.5% - 100%: Hold full single-arch Our Families scene before releasing pin
        .to({}, { duration: 1.75 }, 8.25);

      const checkFullScreenReached = () => {
        if (revealStarted) return;
        const rectTop = sectionEl.getBoundingClientRect().top;
        const triggerStart = pinScrollTrigger?.start;
        if (
          rectTop <= 0.5 ||
          (typeof triggerStart === 'number' && window.scrollY >= triggerStart - 0.5)
        ) {
          startSequenceOnce(
            typeof triggerStart === 'number'
              ? triggerStart
              : Math.round(rectTop + window.scrollY),
          );
        }
      };
      checkScrollTriggerReached = checkFullScreenReached;

      ScrollTrigger.refresh();
      checkFullScreenReached();

      // Re-measure ScrollTrigger after opening screen dissolve settles.
      refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
        checkFullScreenReached();
      }, 950);
    }, sectionRef);

    return () => {
      isScrollLocked = false;
      if (refreshTimer !== undefined) {
        window.clearTimeout(refreshTimer);
      }
      if (lockSafetyTimer !== undefined) {
        window.clearTimeout(lockSafetyTimer);
      }
      window.removeEventListener('wheel', handleWheelBlock);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMoveBlock);
      window.removeEventListener('keydown', handleKeyDownBlock);
      window.removeEventListener('scroll', handleScrollClamp);
      breathTween?.kill();
      coreBreathTween?.kill();
      starTween?.kill();
      revealTimelineRef.current = null;
      ctx.revert();
    };
  }, [assetsReady, prefersReducedMotion]);

  /** Interactive delight: tapping the lit/igniting lantern speeds completion or pulses a warm flare. */
  const handleLanternTap = useCallback(() => {
    if (prefersReducedMotion) return;

    const tl = revealTimelineRef.current;
    if (tl && tl.isActive() && tl.progress() < 1) {
      tl.timeScale(2.2);
    }

    setTapPulseKey((k) => k + 1);

    if (bulbIgnitionRef.current) {
      gsap.fromTo(
        bulbIgnitionRef.current,
        { scale: 1.28, opacity: 1 },
        { scale: 0.96, opacity: 0.78, duration: 0.95, ease: 'power2.out', overwrite: 'auto' },
      );
    }
    if (ovalGlowLayerRef.current && lanternLit) {
      gsap.fromTo(
        ovalGlowLayerRef.current,
        { scale: 1.05, opacity: 1 },
        { scale: 1, opacity: 0.92, duration: 1.1, ease: 'power2.out', overwrite: 'auto' },
      );
    }
  }, [lanternLit, prefersReducedMotion]);

  let refCursor = 0;

  return (
    <>
      <section
        id="welcome"
        ref={sectionRef}
        aria-label="Sacred welcome invitation and our families"
        className="relative isolate h-[100vh] supports-[height:100dvh]:h-[100dvh] w-full overflow-hidden select-none [container-type:size]"
        style={{
          background:
            'linear-gradient(180deg, #F5B9BC 0%, #F7BEC1 48%, #F3B5BC 100%)',
        }}
      >
        {/* Minimal watercolor mist merging Hero above and Story below without hard horizontal seams */}
        <div ref={edgeFeathersRef} aria-hidden="true" className="pointer-events-none">
          <div
            className="absolute inset-x-0 top-0 z-[12] h-[7.5%] min-h-10 max-h-16"
            style={{
              background:
                'linear-gradient(180deg, #F5B9BC 0%, rgba(245, 185, 188, 0.72) 28%, rgba(245, 185, 188, 0.28) 64%, rgba(245, 185, 188, 0) 100%)',
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 z-[12] h-6"
            style={{
              background:
                'linear-gradient(180deg, rgba(243, 181, 188, 0) 0%, rgba(248, 224, 226, 0.48) 100%)',
            }}
          />
        </div>

        {/* Outer responsive scale wrapper reveals left & right oval frame borders cleanly on narrow portrait screens */}
        <div
          ref={stageScaleWrapRef}
          className="pointer-events-none absolute inset-0 z-[2] will-change-transform"
          style={{ transformOrigin: '50% 50%' }}
        >
        {/* Cover-locked 905:1738 visual stage shifted +1.35% right with +3.5% cover bleed so oval centers symmetrically without edge gaps */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[max(103.5cqh,198.7657cqw)] w-[max(103.5cqw,53.8938cqh)] -translate-x-[48.65%] -translate-y-1/2 [container-type:size]">
          {/* OVAL-CLIPPED REGION: Expands smoothly from the oval frame opening to full screen */}
          <div
            ref={ovalClipMaskRef}
            className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
            style={{
              clipPath: INITIAL_OVAL_CLIP,
            }}
          >
            {/* Layer 1: Zoomable Lakeside Sunset Painting (same image from start to full-screen Family) */}
            <div ref={paintingZoomRef} className="relative h-full w-full will-change-transform">
              <motion.div
                className="h-full w-full"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                      scale: [1, 1.022, 1],
                    }
                }
                transition={{
                  duration: 18,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{ transformOrigin: '50% 68%' }}
              >
                <img
                  src={WELCOME_ASSETS.sunsetBg}
                  alt="Hand-painted sunlit garden gates opening along a flower-lined path toward a hillside chapel"
                  loading="eager"
                  decoding="async"
                  draggable={false}
                  className="h-full w-full object-cover object-center"
                />
              </motion.div>

              {/* Subtle breathing sun halo aligned softly above the sunlit hillside chapel */}
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute z-[2] rounded-full"
                style={{
                  left: '28%',
                  top: '55%',
                  width: '42%',
                  height: '20%',
                  background:
                    'radial-gradient(ellipse at 50% 48%, rgba(255, 246, 214, 0.45) 0%, rgba(255, 206, 134, 0.22) 45%, rgba(255, 180, 120, 0) 78%)',
                  mixBlendMode: 'screen',
                }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                      opacity: [0.45, 0.82, 0.45],
                      scale: [0.96, 1.06, 0.96],
                    }
                }
                transition={{
                  duration: 6.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            </div>

            {/* Ambient floating pink bougainvillea petals continuing gracefully into FamilySection */}
            {!prefersReducedMotion && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[3] overflow-hidden">
                {AMBIENT_PETALS.map((petal) => (
                  <motion.svg
                    key={petal.id}
                    viewBox="0 0 24 16"
                    className="absolute"
                    style={{
                      left: petal.startLeft,
                      top: petal.startTop,
                      width: `${petal.size}px`,
                      height: 'auto',
                      filter: 'drop-shadow(0 2px 4px rgba(133, 28, 50, 0.16))',
                    }}
                    initial={{ opacity: 0, x: 0, y: 0, rotate: petal.rotateFrom }}
                    animate={{
                      opacity: [0, 0.85, 0.72, 0],
                      x: [0, petal.driftX * 0.45, petal.driftX],
                      y: [0, petal.driftY * 0.5, petal.driftY],
                      rotate: [petal.rotateFrom, (petal.rotateFrom + petal.rotateTo) / 2, petal.rotateTo],
                    }}
                    transition={{
                      duration: petal.duration,
                      delay: petal.delay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <path
                      d="M2 8 C7 2, 16 2, 22 7 C17 13, 8 14, 2 8 Z"
                      fill="#F4799B"
                      fillOpacity="0.88"
                    />
                    <path
                      d="M4 8 C9 5, 15 5, 20 7.2"
                      stroke="#FFD5E1"
                      strokeOpacity="0.55"
                      strokeWidth="0.9"
                      fill="none"
                    />
                  </motion.svg>
                ))}
              </div>
            )}

            {/* Softer twilight veil dimming the oval interior before ignition while keeping scene recognizable */}
            <div
              ref={ovalDuskLayerRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[6]"
              style={{
                background:
                  'radial-gradient(ellipse 92% 86% at 48.62% 48%, rgba(36, 26, 46, 0.28) 0%, rgba(28, 20, 38, 0.36) 64%, rgba(22, 14, 32, 0.44) 100%)',
              }}
            />

            {/* Very subtle blush-pink atmospheric wash fading in softly for FamilySection header & cards */}
            <div
              ref={familyBgVeilRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[5] opacity-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(255, 232, 239, 0.60) 0%, rgba(252, 224, 232, 0.34) 24%, rgba(252, 224, 232, 0.14) 54%, rgba(252, 224, 232, 0) 80%)',
              }}
            />
          </div>

          {/* Layer 3: Outer Floral Golden Oval Frame (scales beyond screen edges during 15% - 60%) */}
          <div
            ref={outerFrameLayerRef}
            className="pointer-events-none absolute inset-0 z-[10] will-change-transform"
            style={{
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, #000 3.2%, #000 96.8%, transparent 100%), linear-gradient(to right, transparent 0%, #000 2.2%, #000 97.8%, transparent 100%)',
              WebkitMaskComposite: 'source-in',
              maskImage:
                'linear-gradient(to bottom, transparent 0%, #000 3.2%, #000 96.8%, transparent 100%), linear-gradient(to right, transparent 0%, #000 2.2%, #000 97.8%, transparent 100%)',
              maskComposite: 'intersect',
            }}
          >
            <img
              src={WELCOME_ASSETS.archFrame}
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              draggable={false}
              className="h-full w-full object-fill"
            />
          </div>

          {/* Shared Lantern + Glow + Typography + Motes Stage Group (fades out cleanly in 0% - 15%) */}
          <div ref={lanternStageGroupRef} className="pointer-events-none absolute inset-0 z-[15]">
            {/* Layer 2 & 4: Warm Twilight Sky Illumination + Volumetric Lantern Beam inside Oval */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[14]"
              style={{
                clipPath: INITIAL_OVAL_CLIP,
              }}
            >
              <div
                ref={bgLightingOverlayRef}
                className="pointer-events-none absolute inset-0 opacity-0"
                style={{
                  background: [
                    'radial-gradient(ellipse 76% 44% at 48.62% 40%, rgba(255, 245, 224, 0.42) 0%, rgba(255, 226, 178, 0.24) 48%, rgba(255, 210, 150, 0) 82%)',
                    'radial-gradient(ellipse 88% 58% at 48.62% 31%, rgba(255, 212, 135, 0.28) 0%, rgba(255, 187, 104, 0.14) 52%, rgba(255, 187, 104, 0) 86%)',
                  ].join(', '),
                }}
              />
              <div
                ref={ovalGlowLayerRef}
                className="h-full w-full opacity-0"
                style={{
                  transformOrigin: '48.62% 20.4%',
                  background: [
                    'radial-gradient(ellipse 26% 17% at 48.62% 20.4%, rgba(255, 246, 216, 0.56) 0%, rgba(255, 246, 216, 0) 76%)',
                    'radial-gradient(ellipse 50% 34% at 48.62% 27.5%, rgba(255, 218, 146, 0.42) 0%, rgba(255, 212, 135, 0.16) 48%, rgba(255, 212, 135, 0) 84%)',
                    'radial-gradient(ellipse 78% 56% at 48.62% 43.5%, rgba(255, 198, 120, 0.30) 0%, rgba(255, 224, 166, 0.14) 54%, rgba(255, 187, 104, 0) 86%)',
                  ].join(', '),
                  mixBlendMode: 'screen',
                }}
              />
              {/* Mild warm golden flash bloom radiating downward from the lantern */}
              <div
                ref={lightFlashBloomRef}
                className="pointer-events-none absolute inset-0 opacity-0 will-change-transform"
                style={{
                  transformOrigin: '48.62% 20.4%',
                  background:
                    'radial-gradient(ellipse 84% 72% at 48.62% 22%, rgba(255, 250, 224, 0.72) 0%, rgba(255, 226, 152, 0.42) 34%, rgba(255, 200, 118, 0.16) 66%, rgba(255, 187, 104, 0) 92%)',
                  mixBlendMode: 'screen',
                }}
              />
              {/* Single mild, minimal golden light shimmer wave sweeping across the oval painting */}
              <div
                ref={lightWavePrimaryRef}
                className="pointer-events-none absolute rounded-full opacity-0 will-change-transform"
                style={{
                  left: '48.62%',
                  top: '20.4%',
                  width: '250cqw',
                  height: '250cqw',
                  background:
                    'radial-gradient(circle, rgba(255, 246, 210, 0.04) 0%, rgba(255, 232, 170, 0.08) 44%, rgba(255, 224, 146, 0.28) 54%, rgba(255, 248, 218, 0.48) 58.5%, rgba(255, 222, 144, 0.24) 63%, rgba(255, 192, 108, 0) 71%)',
                  mixBlendMode: 'screen',
                }}
              />
            </div>

            {/* Layer 5: Hanging Swinging Lantern anchored cleanly at Top Gold Arch Apex */}
            <div
              className="absolute z-[20] aspect-[1024/1536] w-[21.8%]"
              style={{
                left: '37.72%',
                top: '9.45%',
              }}
            >
              <div
                ref={lanternSwingRef}
                className="relative h-full w-full"
                style={{ transformOrigin: '50% 4.5%' }}
              >
                {tapPulseKey > 0 && !prefersReducedMotion && (
                  <motion.span
                    key={tapPulseKey}
                    aria-hidden="true"
                    className="pointer-events-none absolute z-[25] rounded-full border border-[#FFE9A6]/75"
                    style={{
                      left: '25%',
                      top: '46%',
                      width: '50%',
                      height: '36%',
                    }}
                    initial={{ scale: 0.4, opacity: 0.9 }}
                    animate={{ scale: 2.35, opacity: 0 }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                  />
                )}

                <div
                  ref={bulbIgnitionRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute z-[24] rounded-full opacity-0"
                  style={{
                    left: '21%',
                    top: '42%',
                    width: '58%',
                    height: '45%',
                    background:
                      'radial-gradient(circle, rgba(255, 248, 220, 0.98) 0%, rgba(255, 214, 136, 0.72) 38%, rgba(255, 187, 104, 0.25) 66%, rgba(255, 187, 104, 0) 84%)',
                    mixBlendMode: 'screen',
                  }}
                />

                <div
                  ref={filamentStarRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute z-[25] opacity-0"
                  style={{
                    left: '37%',
                    top: '55%',
                    width: '26%',
                    height: '18%',
                  }}
                >
                  <svg viewBox="0 0 40 40" className="h-full w-full" fill="none">
                    <path
                      d="M20 2 L22.2 17.8 L38 20 L22.2 22.2 L20 38 L17.8 22.2 L2 20 L17.8 17.8 Z"
                      fill="#FFF8DF"
                      fillOpacity="0.92"
                    />
                  </svg>
                </div>

                <img
                  ref={lanternOffRef}
                  src={WELCOME_ASSETS.lanternOff}
                  alt="Hanging antique wedding lantern"
                  loading="eager"
                  decoding="async"
                  draggable={false}
                  className="pointer-events-none absolute inset-0 z-[21] h-full w-full object-contain drop-shadow-[0_4px_10px_rgba(92,42,46,0.16)]"
                />

                <img
                  ref={lanternOnRef}
                  src={WELCOME_ASSETS.lanternOn}
                  alt=""
                  aria-hidden="true"
                  loading="eager"
                  decoding="async"
                  draggable={false}
                  className="pointer-events-none absolute inset-0 z-[22] h-full w-full object-contain opacity-0 drop-shadow-[0_4px_16px_rgba(255,187,104,0.42)]"
                  style={{
                    transformOrigin: '50% 5%',
                    transform: 'translate(0.39%, 1.3%) scale(1.085, 1.028)',
                  }}
                />

                <button
                  ref={lanternButtonRef}
                  type="button"
                  onClick={handleLanternTap}
                  aria-label="Illuminate or pulse the hanging wedding lantern"
                  className="pointer-events-auto absolute inset-x-[15%] top-[34%] bottom-[12%] z-[26] cursor-pointer rounded-full border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF5D6]"
                />
              </div>
            </div>

            {/* Layer 6: Enlarged Editorial Typography & Ornate Botanical Crest inside Open Sky */}
            <div
              className="pointer-events-none absolute z-[30] flex flex-col items-center justify-center text-center"
              style={{
                left: '6.2%',
                top: '23.8%',
                width: '87.6%',
                height: '42.4%',
              }}
            >
              <h2
                ref={headingRef}
                className="m-0 font-[family-name:var(--font-corinthia)] font-normal tracking-[0.012em] text-[#5E0F26]"
                style={{
                  fontSize: 'clamp(2.65rem, 16.0cqw, 4.95rem)',
                  lineHeight: 0.85,
                  textShadow:
                    '0 1px 14px rgba(255, 246, 224, 0.88), 0 0 28px rgba(255, 214, 145, 0.55)',
                  opacity: 0,
                }}
              >
                With love
              </h2>

              <div
                ref={topDividerRef}
                className="my-[1.85cqw] flex items-center justify-center"
                style={{ opacity: 0 }}
              >
                <OrnateFloralCrestDivider />
              </div>

              <div
                className="font-[family-name:var(--font-serif-body)] font-semibold text-[#4D0C20]"
                style={{
                  textShadow:
                    '0 1px 12px rgba(255, 248, 234, 0.90), 0 0 22px rgba(255, 228, 178, 0.50)',
                }}
              >
                <p
                  className="m-0 flex flex-col items-center"
                  style={{
                    fontSize: 'clamp(0.92rem, 4.45cqw, 1.42rem)',
                    lineHeight: 1.32,
                    letterSpacing: '0.008em',
                  }}
                >
                  {STANZA_ONE_LINES.map((line) => {
                    const idx = refCursor++;
                    return (
                      <span
                        key={line.text}
                        ref={(el) => {
                          bodyLineRefs.current[idx] = el;
                        }}
                        className={`block whitespace-nowrap ${line.accent ? 'italic text-[#751330]' : ''}`}
                        style={{ opacity: 0 }}
                      >
                        {line.text}
                      </span>
                    );
                  })}
                </p>

                <div
                  ref={stanzaDividerRef}
                  aria-hidden="true"
                  className="my-[2.0cqw] flex items-center justify-center gap-[1.8cqw] text-[#9A631D]"
                  style={{ opacity: 0 }}
                >
                  <span className="h-[1px] w-[5.5cqw] bg-gradient-to-r from-transparent to-[#B87E2A]/75" />
                  <span className="text-[2.1cqw] leading-none text-[#B87E2A] drop-shadow-[0_0_6px_rgba(255,232,168,0.85)]">
                    ✦
                  </span>
                  <span className="h-[1px] w-[5.5cqw] bg-gradient-to-l from-transparent to-[#B87E2A]/75" />
                </div>

                <p
                  className="m-0 flex flex-col items-center italic text-[#5D1229]"
                  style={{
                    fontSize: 'clamp(0.9rem, 4.35cqw, 1.38rem)',
                    lineHeight: 1.32,
                    letterSpacing: '0.01em',
                  }}
                >
                  {STANZA_TWO_LINES.map((line) => {
                    const idx = refCursor++;
                    return (
                      <span
                        key={line}
                        ref={(el) => {
                          bodyLineRefs.current[idx] = el;
                        }}
                        className="block whitespace-nowrap"
                        style={{ opacity: 0 }}
                      >
                        {line}
                      </span>
                    );
                  })}
                </p>
              </div>

              <div
                ref={bottomDividerRef}
                className="mt-[1.95cqw] mb-[0.9cqw] flex items-center justify-center"
                style={{ opacity: 0 }}
              >
                <OrnateFloralCrestDivider flipped />
              </div>

              <p
                ref={closingLineRef}
                className="m-0 font-[family-name:var(--font-serif-body)] italic font-medium text-[#68132B]/92"
                style={{
                  fontSize: 'clamp(0.82rem, 3.65cqw, 1.12rem)',
                  lineHeight: 1.15,
                  letterSpacing: '0.02em',
                  textShadow: '0 1px 10px rgba(255, 246, 224, 0.85)',
                  opacity: 0,
                }}
              >
                {/* <em>Our words are revealed</em> */}
              </p>

              <p
                ref={coupleSignOffRef}
                className="m-0 mt-[1.0cqw] font-[family-name:var(--font-corinthia)] font-normal tracking-[0.012em] text-[#5E0F26]"
                style={{
                  fontSize: 'clamp(1.95rem, 10.6cqw, 3.2rem)',
                  lineHeight: 0.9,
                  textShadow:
                    '0 1px 14px rgba(255, 246, 224, 0.92), 0 0 24px rgba(255, 214, 145, 0.60)',
                  opacity: 0,
                }}
              >
                Adam &amp; Eve
              </p>
            </div>

            {/* Layer 7: Warm Golden Light Motes & Twilight Sparkles inside the Illuminated Sky */}
            {!prefersReducedMotion && (
              <div
                ref={motesContainerRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[35] opacity-0"
              >
                {particlesActive &&
                  LANTERN_MOTES.map((mote) => (
                    <motion.span
                      key={mote.id}
                      aria-hidden="true"
                      className="absolute rounded-full"
                      style={{
                        left: mote.left,
                        top: mote.top,
                        width: `${mote.size}px`,
                        height: `${mote.size}px`,
                        background:
                          'radial-gradient(circle, #FFF5D6 0%, #FFD487 58%, rgba(255, 187, 104, 0) 100%)',
                        boxShadow: '0 0 7px 1.5px rgba(255, 212, 135, 0.62)',
                      }}
                      initial={{ opacity: 0, x: 0, y: 0, scale: 0.7 }}
                      animate={{
                        opacity: [0, mote.peakOpacity, mote.peakOpacity * 0.45, 0],
                        x: [0, mote.driftX * 0.5, mote.driftX],
                        y: [0, mote.driftY * 0.55, mote.driftY],
                        scale: [0.7, 1.1, 0.8],
                      }}
                      transition={{
                        duration: mote.duration,
                        delay: mote.delay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                  ))}
              </div>
            )}
          </div>
        </div>
        </div>

        {/* Shared-stage single-arch FamilySection uniting Groom's & Bride's families */}
        {!prefersReducedMotion && (
          <FamilySection
            cardRefs={{
              headerGroupRef: familyHeaderGroupRef,
              cardWrapperRef: familyCardWrapperRef,
              cardSurfaceRef: familyCardSurfaceRef,
              cardContentRef: familyCardContentRef,
              crossRef: familyCrossRef,
              groomBlockRef: familyGroomBlockRef,
              dividerRef: familyDividerRef,
              brideBlockRef: familyBrideBlockRef,
            }}
          />
        )}
      </section>

      {/* Reduced-motion fallback: displays FamilySection cleanly below without zoom or pinning */}
      {prefersReducedMotion && (
        <FamilySection
          reducedMotionFallback
          fallbackBgSrc={WELCOME_ASSETS.sunsetBg}
        />
      )}
    </>
  );
};

export default LanternRevealSection;
