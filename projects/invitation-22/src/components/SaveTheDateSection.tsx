import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CalendarDays, MapPin, Send } from 'lucide-react';
import { WEDDING_DETAILS } from '../weddingDetails';
import { SilkCurtainMesh, canUseHighPerfWebGL } from './SilkCurtainMesh';
import { SilkCurtainFallback } from './SilkCurtainFallback';
import { SaveTheDatePullRope } from './SaveTheDatePullRope';

const SAVE_DATE_BG = '/invitation-22/assets/save-the-date/Temple%20Lake%20Pavilion%20at%20Golden%20Hour.webp';
const CURTAIN_PNG = '/invitation-22/assets/save-the-date/burgundy-silk-curtain-light.webp';
const CURTAIN_ROD_IMG = '/invitation-22/assets/save-the-date/curtain-rod-hardware.webp';

const seededRandom = (seed: number) => {
  const value = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return value - Math.floor(value);
};

// Invitation-13 style celebration shower of 3D petals, blossoms & buds when curtain opens
const SHOWER_FLOWERS = Array.from({ length: 104 }, (_, index) => {
  const shapeRoll = seededRandom(index * 17 + 1);
  const kind = shapeRoll < 0.57 ? 'petal' : shapeRoll < 0.88 ? 'blossom' : 'bud';
  const depth = seededRandom(index * 17 + 2);
  const direction = seededRandom(index * 17 + 3) > 0.5 ? 1 : -1;
  const sway =
    (kind === 'petal' ? 24 : kind === 'blossom' ? 17 : 11) +
    seededRandom(index * 17 + 4) * (kind === 'petal' ? 28 : 17);
  const startRotation = -24 + seededRandom(index * 17 + 5) * 48;
  const spin = direction * (150 + seededRandom(index * 17 + 6) * 390);
  const tilt = -30 + seededRandom(index * 17 + 7) * 60;

  return {
    kind,
    left: -3 + seededRandom(index * 17 + 8) * 106,
    delay:
      seededRandom(index * 17 + 9) * 2.65 +
      seededRandom(index * 17 + 10) * 0.35,
    duration: 2.45 + (1 - depth) * 0.35 + seededRandom(index * 17 + 11) * 0.42,
    size:
      (kind === 'petal' ? 11 : kind === 'blossom' ? 10 : 8) +
      depth * (kind === 'petal' ? 13 : kind === 'blossom' ? 12 : 8),
    flutter: 0.48 + seededRandom(index * 17 + 12) * 0.58,
    tilt,
    tiltMid: tilt + direction * (8 + seededRandom(index * 17 + 13) * 11),
    tiltEnd: tilt - direction * (6 + seededRandom(index * 17 + 14) * 9),
    driftOne: direction * sway * 0.52,
    driftTwo: -direction * sway * 0.72,
    driftThree: direction * sway,
    driftFour: -direction * sway * 0.58,
    driftEnd: direction * sway * 0.22,
    rotationStart: startRotation,
    rotationOne: startRotation + spin * 0.16,
    rotationTwo: startRotation + spin * 0.39,
    rotationThree: startRotation + spin * 0.68,
    rotationFour: startRotation + spin * 0.86,
    rotationEnd: startRotation + spin,
    fallDistance: 108 + seededRandom(index * 17 + 15) * 17,
    fallScale: 0.74 + depth * 0.38,
    opacity: 0.72 + depth * 0.26,
    blur: depth < 0.2 ? (0.2 - depth) * 2.2 : depth > 0.92 ? 0.3 : 0,
  };
});

const CELEBRATION_PETALS = [
  { x: -118, y: -44, rot: -32, scale: 0.9, delay: 0.04, color: '#f4c2c2' },
  { x: 112, y: -52, rot: 38, scale: 1.0, delay: 0.06, color: '#fff3d6' },
  { x: -136, y: 12, rot: -65, scale: 0.85, delay: 0.08, color: '#ffe3b3' },
  { x: 138, y: 18, rot: 72, scale: 0.92, delay: 0.1, color: '#f3b8c8' },
  { x: -94, y: -88, rot: -18, scale: 0.78, delay: 0.05, color: '#fff7e6' },
  { x: 96, y: -86, rot: 24, scale: 0.82, delay: 0.07, color: '#ffd996' },
  { x: -102, y: 74, rot: -48, scale: 0.88, delay: 0.12, color: '#f8d2d2' },
  { x: 108, y: 78, rot: 52, scale: 0.86, delay: 0.14, color: '#ffe5a3' },
  { x: -48, y: -108, rot: -12, scale: 0.72, delay: 0.09, color: '#f7c5cc' },
  { x: 54, y: -104, rot: 16, scale: 0.74, delay: 0.11, color: '#fff2cf' },
  { x: -64, y: 98, rot: -26, scale: 0.75, delay: 0.16, color: '#ffdfa0' },
  { x: 68, y: 94, rot: 28, scale: 0.8, delay: 0.18, color: '#f5c0cb' },
];

const LotusFlourishDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 280 26"
    fill="none"
    className={`mx-auto h-auto w-[clamp(200px,62vw,270px)] ${className}`}
  >
    <defs>
      <linearGradient id="stdGoldLineL" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#c49549" stopOpacity="0" />
        <stop offset="100%" stopColor="#b98638" stopOpacity="0.95" />
      </linearGradient>
      <linearGradient id="stdGoldLineR" x1="1" y1="0" x2="0" y2="0">
        <stop offset="0%" stopColor="#c49549" stopOpacity="0" />
        <stop offset="100%" stopColor="#b98638" stopOpacity="0.95" />
      </linearGradient>
    </defs>
    <path d="M8 14C46 14 82 12.5 114 14" stroke="url(#stdGoldLineL)" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M272 14C234 14 198 12.5 166 14" stroke="url(#stdGoldLineR)" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="121" cy="14" r="1.4" fill="#b98638" />
    <circle cx="159" cy="14" r="1.4" fill="#b98638" />
    <g fill="#b98638">
      <path d="M140 2.5C143.2 7.2 143.2 13.5 140 17.5C136.8 13.5 136.8 7.2 140 2.5Z" />
      <path d="M140 17.5C134.8 15.8 131.6 11 133.6 7.2C136 8.8 138.2 12.2 140 17.5Z" />
      <path d="M140 17.5C145.2 15.8 148.4 11 146.4 7.2C144 8.8 141.8 12.2 140 17.5Z" />
      <path d="M140 17.8C132.5 18.2 128 15.2 129.2 11.6C132.1 12.5 135.2 14.8 140 17.8Z" />
      <path d="M140 17.8C147.5 18.2 152 15.2 150.8 11.6C147.9 12.5 144.8 14.8 140 17.8Z" />
      <path d="M130 20.2C135.8 21.8 144.2 21.8 150 20.2" stroke="#b98638" strokeWidth="1.2" strokeLinecap="round" fill="none" />
    </g>
  </svg>
);

/**
 * Interactive Save the Date & Venue section with multi-layer silk curtain reveal:
 * 1) Fixed Temple Lake Pavilion artwork preserving existing theme and colors.
 * 2) Stationary Wedding Date copy progressively revealed via Framer Motion stagger.
 * 3) Transparent burgundy gold damask PNG rendered on a subdivided Three.js cloth mesh
 *    (with GSAP + SVG clip fallback for low-power/reduced-motion devices), lifting and
 *    remaining naturally gathered at the top when open.
 * 4) Separate left-side golden cord & tassel PNGs driven smoothly by GSAP.
 * 5) HTML instruction copy above the curtain fading organically during pull.
 */
export const SaveTheDateSection: React.FC = () => {
  const reduced = Boolean(useReducedMotion());

  const [useWebGL, setUseWebGL] = useState<boolean>(() =>
    reduced ? false : canUseHighPerfWebGL(),
  );
  const [curtainProgress, setCurtainProgress] = useState<number>(reduced ? 1 : 0);
  const [isOpened, setIsOpened] = useState<boolean>(reduced);
  const [hasTriggeredOpen, setHasTriggeredOpen] = useState<boolean>(reduced);
  const [showFlowerShower, setShowFlowerShower] = useState<boolean>(false);
  const flowerTimerRef = useRef<number | null>(null);

  // Shared mutable refs read at 60 FPS inside Three.js / GSAP tickers without re-render churn
  const progressRef = useRef<number>(reduced ? 1 : 0);
  const settleImpulseRef = useRef<number>(0);

  const flowerSet = useMemo(
    () =>
      typeof window !== 'undefined' && window.matchMedia('(max-width: 899px)').matches
        ? SHOWER_FLOWERS.slice(0, 56)
        : SHOWER_FLOWERS,
    [],
  );

  useEffect(() => {
    if (reduced) {
      progressRef.current = 1;
      setCurtainProgress(1);
      setHasTriggeredOpen(true);
      setIsOpened(true);
      setShowFlowerShower(false);
    }
  }, [reduced]);

  useEffect(
    () => () => {
      if (flowerTimerRef.current !== null) {
        window.clearTimeout(flowerTimerRef.current);
      }
    },
    [],
  );

  const handleProgressUpdate = useCallback((p: number) => {
    progressRef.current = p;
    setCurtainProgress(p);
  }, []);

  const handleOpenStart = useCallback(() => {
    setHasTriggeredOpen(true);
  }, []);

  const handleOpenComplete = useCallback(() => {
    setIsOpened(true);
    if (!reduced) {
      setShowFlowerShower(true);
      if (flowerTimerRef.current !== null) {
        window.clearTimeout(flowerTimerRef.current);
      }
      flowerTimerRef.current = window.setTimeout(() => {
        setShowFlowerShower(false);
        flowerTimerRef.current = null;
      }, 7600);
    }
  }, [reduced]);

  const handleSettleImpulse = useCallback((strength: number) => {
    settleImpulseRef.current = strength;
  }, []);

  const handleWebGLError = useCallback(() => {
    setUseWebGL(false);
  }, []);

  const muhurtham = WEDDING_DETAILS.ceremonies[1];
  const { venue } = WEDDING_DETAILS;

  // Instruction prompt fades smoothly as user pulls rope downward
  const instructionOpacity = useMemo(
    () => (hasTriggeredOpen || isOpened ? 0 : Math.max(0, 1 - curtainProgress * 1.65)),
    [curtainProgress, hasTriggeredOpen, isOpened],
  );

  // Reveal the content sequence only after the curtain has fully opened.
  const revealActive = isOpened;

  const itemReveal = (delay = 0) =>
    reduced
      ? { initial: false, animate: { opacity: 1, y: 0, scale: 1 } }
      : {
          initial: { opacity: 0, y: 26, scale: 0.92, filter: 'blur(5px)' },
          animate: revealActive
            ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }
            : { opacity: 0, y: 26, scale: 0.92, filter: 'blur(5px)' },
          transition: {
            type: 'spring' as const,
            stiffness: 250,
            damping: 22,
            mass: 0.9,
            delay,
          },
        };

  return (
    <section
      id="save-the-date"
      aria-label="Save the date and wedding venue for Arjun and Meera"
      className="relative z-30 flex aspect-[9/16] min-h-[100dvh] w-full flex-col justify-start overflow-hidden bg-[#f4dec8] text-center text-[#5c162b]"
      style={{
        containerType: 'inline-size',
      }}
    >
      {/* LAYER 1: Fixed Temple Lake Pavilion Background Image */}
      <img
        src={SAVE_DATE_BG}
        alt="Sunset lakeside temple pavilion with floral garlands, lotus blooms, and glowing lamps"
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-bottom"
      />

      {/* Soft top edge blend into previous section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-10 bg-gradient-to-b from-[#e8d5c2]/90 via-[#e8d5c2]/35 to-transparent"
      />

      {/* LAYER 2: Stationary Wedding Date & Venue Content Behind Curtain */}
      <div
        className={`relative z-10 flex flex-col items-center px-4 pt-[15%] text-center ${
          revealActive ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        aria-hidden={!revealActive}
      >
        {/* Celebratory Pop-Up Blossom & Shimmer Burst When Rope Opens */}
        <AnimatePresence>
          {!reduced && isOpened && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[28%] z-0 -translate-x-1/2 -translate-y-1/2"
            >
              {CELEBRATION_PETALS.map((petal, idx) => (
                <motion.span
                  key={idx}
                  initial={{ x: 0, y: 12, scale: 0, opacity: 0, rotate: 0 }}
                  animate={{
                    x: [0, petal.x * 0.78, petal.x],
                    y: [12, petal.y - 10, petal.y + 18],
                    scale: [0, petal.scale * 1.15, 0],
                    opacity: [0, 0.95, 0],
                    rotate: [0, petal.rot * 0.7, petal.rot],
                  }}
                  transition={{
                    duration: 1.9,
                    delay: petal.delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ backgroundColor: petal.color }}
                  className="absolute block h-2.5 w-3.5 rounded-[70%_30%_65%_35%/60%_40%_60%_40%] shadow-[0_1px_4px_rgba(92,22,43,0.18)]"
                />
              ))}
            </div>
          )}
        </AnimatePresence>

        <motion.h2
          {...itemReveal(0)}
          className="relative z-10 m-0 font-['Denora',_Georgia,_serif] text-[clamp(2.85rem,12.2vw,4.1rem)] font-normal leading-none tracking-[-0.02em] text-[#5c162b]"
          style={{ textShadow: '0 1px 16px rgba(255, 248, 240, 0.84)' }}
        >
          Save the Date
        </motion.h2>

        <motion.div {...itemReveal(0.12)} className="relative z-10 mt-2">
          <LotusFlourishDivider />
        </motion.div>

        {/* Sunday | 16 | 6:30 AM */}
        <motion.div
          {...itemReveal(0.24)}
          className="relative z-10 mt-3 inline-flex items-center justify-center gap-4 text-[#5c162b]"
          style={{ textShadow: '0 1px 14px rgba(255, 248, 240, 0.84)' }}
        >
          <span className="font-serif text-[clamp(1.18rem,4.7vw,1.5rem)] font-medium">
            Sunday
          </span>
          <span aria-hidden="true" className="h-10 w-[1px] bg-[#6e2436]/55" />
          <span className="font-['Playfair_Display',_Georgia,_serif] text-[clamp(3.6rem,15.2vw,5rem)] font-bold leading-none">
            16
          </span>
          <span aria-hidden="true" className="h-10 w-[1px] bg-[#6e2436]/55" />
          <span className="font-serif text-[clamp(1.18rem,4.7vw,1.5rem)] font-medium">
            6:30 AM
          </span>
        </motion.div>

        <motion.p
          {...itemReveal(0.36)}
          className="relative z-10 m-0 mt-2 font-serif text-[clamp(1.28rem,5vw,1.62rem)] font-medium tracking-[0.02em] text-[#5c162b]"
        >
          May 2027
        </motion.p>

        {/* Venue Details */}
        <motion.div
          id="venue"
          {...itemReveal(0.5)}
          className="relative z-10 mt-4 flex flex-col items-center text-center"
        >
          <div className="inline-flex items-center gap-1.5">
            <MapPin
              aria-hidden="true"
              className="h-[23px] w-[23px] shrink-0 fill-[#b98638] text-[#fcf5ee]"
              strokeWidth={1.8}
            />
            <h3 className="m-0 font-['Playfair_Display',_Georgia,_serif] text-[clamp(1.46rem,5.8vw,1.88rem)] font-semibold leading-tight text-[#5c162b]">
              {venue.nameLine1}
            </h3>
          </div>

          <address className="mt-1.5 max-w-[360px] not-italic font-serif text-[clamp(0.92rem,3.65vw,1.1rem)] leading-[1.38] text-[#4e1a29]">
            <span className="block">
              42, Lotus Pavilion Road, Sadashivanagar,
            </span>
            <span className="block">
              Near Sankey Tank, Bengaluru, Karnataka, India
            </span>
          </address>
        </motion.div>

        {/* Metallic Gold Pill CTAs (always single horizontal row) */}
        <motion.div
          {...itemReveal(0.65)}
          className="relative z-10 mt-4 flex w-full max-w-[358px] flex-nowrap items-center justify-center gap-2.5"
        >
          <a
            href={muhurtham.calendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[41px] min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full border border-[#fff2c2]/90 bg-[linear-gradient(180deg,#edd188_0%,#d4a547_54%,#bb872b_100%)] px-3 font-serif text-[clamp(0.78rem,3.15vw,0.94rem)] font-semibold text-[#3d111d] shadow-[inset_0_1.5px_1px_rgba(255,250,224,0.75),inset_0_-2px_4px_rgba(122,78,16,0.42),0_4px_14px_rgba(58,28,14,0.2)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
          >
            <CalendarDays className="h-[16px] w-[16px] shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">Add to Calendar</span>
          </a>

          <a
            href={venue.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[41px] min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full border border-[#fff2c2]/90 bg-[linear-gradient(180deg,#edd188_0%,#d4a547_54%,#bb872b_100%)] px-3 font-serif text-[clamp(0.78rem,3.15vw,0.94rem)] font-semibold text-[#3d111d] shadow-[inset_0_1.5px_1px_rgba(255,250,224,0.75),inset_0_-2px_4px_rgba(122,78,16,0.42),0_4px_14px_rgba(58,28,14,0.2)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
          >
            <Send className="h-[15px] w-[15px] shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">{venue.ctaLabel}</span>
          </a>
        </motion.div>

        <motion.div {...itemReveal(0.8)} className="relative z-10 mt-4">
          <LotusFlourishDivider />
        </motion.div>
      </div>

      {/* Invitation-13 Style Falling Celebration Flowers / Petals / Buds on Open */}
      {showFlowerShower && !reduced && (
        <div className="celebration-flower-shower pointer-events-none" aria-hidden="true">
          {flowerSet.map((flower, index) => (
            <i
              key={index}
              className={`flower-drop flower-drop--${flower.kind}`}
              style={
                {
                  left: `${flower.left}%`,
                  animationDelay: `${flower.delay}s`,
                  animationDuration: `${flower.duration * 1.3}s`,
                  fontSize: `${flower.size}px`,
                  '--drift-one': `${flower.driftOne}px`,
                  '--drift-two': `${flower.driftTwo}px`,
                  '--drift-three': `${flower.driftThree}px`,
                  '--drift-four': `${flower.driftFour}px`,
                  '--drift-end': `${flower.driftEnd}px`,
                  '--rotation-start': `${flower.rotationStart}deg`,
                  '--rotation-one': `${flower.rotationOne}deg`,
                  '--rotation-two': `${flower.rotationTwo}deg`,
                  '--rotation-three': `${flower.rotationThree}deg`,
                  '--rotation-four': `${flower.rotationFour}deg`,
                  '--rotation-end': `${flower.rotationEnd}deg`,
                  '--fall-distance': `${flower.fallDistance}dvh`,
                  '--fall-scale': flower.fallScale,
                  '--flower-opacity': flower.opacity,
                  '--flower-blur': `${flower.blur}px`,
                  '--flutter-duration': `${flower.flutter}s`,
                  '--flower-tilt': `${flower.tilt}deg`,
                  '--flower-tilt-mid': `${flower.tiltMid}deg`,
                  '--flower-tilt-end': `${flower.tiltEnd}deg`,
                } as React.CSSProperties
              }
            >
              <span />
            </i>
          ))}
        </div>
      )}

      {/* LAYER 3 + 4 + 5: Ornate Brass Rod Hardware + Muted Silk Curtain + Left Pulley Pull Rope */}
      <AnimatePresence>
        {!isOpened && (
          <motion.div
            key="curtain-stage"
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: reduced ? 0.01 : 0.45, ease: 'easeOut' }}
            className="pointer-events-none absolute left-[1%] top-0 z-20 aspect-[1205/1305] w-[98%]"
          >
            {/* Transparent Light Dusty-Rose Damask Curtain hung from rod rings */}
            {useWebGL && !reduced ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[20]"
                style={{
                  filter: 'drop-shadow(0 14px 22px rgba(42, 16, 20, 0.28))',
                }}
              >
                <SilkCurtainMesh
                  curtainUrl={CURTAIN_PNG}
                  progressRef={progressRef}
                  settleImpulseRef={settleImpulseRef}
                  idleEnabled={!reduced}
                  onWebGLError={handleWebGLError}
                  className="h-full w-full"
                />
              </div>
            ) : (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[20]"
                style={{
                  filter: 'drop-shadow(0 14px 22px rgba(42, 16, 20, 0.28))',
                }}
              >
                <SilkCurtainFallback
                  curtainUrl={CURTAIN_PNG}
                  progressRef={progressRef}
                  settleImpulseRef={settleImpulseRef}
                  idleEnabled={!reduced}
                  className="h-full w-full"
                />
              </div>
            )}

            {/* Separate Golden Rope & Tassel threaded straight from left brass pulley */}
            {!reduced && (
              <SaveTheDatePullRope
                onProgressUpdate={handleProgressUpdate}
                onOpenStart={handleOpenStart}
                onOpenComplete={handleOpenComplete}
                onSettleImpulse={handleSettleImpulse}
                reducedMotion={reduced}
              />
            )}

            {/* Fixed Ornate Golden Rod Hardware + Rings + Left Pulley overlapping top curtain seam */}
            <img
              src={CURTAIN_ROD_IMG}
              alt=""
              aria-hidden="true"
              draggable={false}
              style={{
                filter:
                  'brightness(0.95) saturate(0.92) drop-shadow(0 5px 10px rgba(34, 14, 10, 0.34))',
              }}
              className="pointer-events-none absolute left-[0.75%] top-[2.6%] z-[24] h-auto w-[98.42%] select-none"
            />

            {/* Direct Embossed Instruction Copy Centered Horizontally on Curtain + Arrow Toward Left Pulley Rope */}
            <motion.div
              aria-hidden={instructionOpacity <= 0.02}
              animate={{ opacity: instructionOpacity }}
              transition={{ duration: 0.12, ease: 'linear' }}
              className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
            >
              <div className="relative flex -translate-y-[14cqw] flex-col items-center text-center">
                {/* Animated Pull Indication Arrow anchored left of centered copy, pointing to left rope tassel */}
                <motion.div
                  aria-hidden="true"
                  animate={
                    reduced
                      ? { opacity: 0.92 }
                      : { y: [0, 8, 0], opacity: [0.76, 1, 0.76] }
                  }
                  transition={{ duration: 1.55, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute right-full top-1/2 mr-2 flex -translate-y-1/2 flex-col items-center text-[#fff1cb] drop-shadow-[0_2px_10px_rgba(32,4,12,0.8)]"
                >
                  <svg viewBox="0 0 38 42" className="h-auto w-[32px]" fill="none">
                    {/* Curved guide pointing from centered copy toward left rope tassel + down pull */}
                    <path
                      d="M34 8 C 20 8, 12 16, 12 34"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                    <path
                      d="M6.5 28.5 L 12 35.5 L 17.5 28.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.div>

                <p
                  className="relative m-0 font-['Denora',_Georgia,_serif] text-[clamp(1.75rem,6.9vw,2.35rem)] font-normal leading-[1.06] text-[#fff6df]"
                  style={{
                    textShadow:
                      '0 2px 14px rgba(40, 6, 16, 0.78), 0 1px 4px rgba(24, 2, 10, 0.65)',
                  }}
                >
                  Pull the Rope
                </p>
                <div className="mx-auto my-1.5 h-[1px] w-20 bg-gradient-to-r from-transparent via-[#f3cf78]/90 to-transparent shadow-[0_1px_6px_rgba(32,4,12,0.65)]" />
                <p
                  className="relative m-0 font-['Playfair_Display',_Georgia,_serif] text-[clamp(0.98rem,3.75vw,1.22rem)] italic tracking-[0.02em] text-[#ffe8b2]"
                  style={{
                    textShadow:
                      '0 2px 12px rgba(40, 6, 16, 0.78), 0 1px 4px rgba(24, 2, 10, 0.65)',
                  }}
                >
                  to reveal our wedding date
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
