import React, { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import lotusWeddingPlaqueImg from '../assets/lotus-wedding-plaque.png';
import './save-the-date.css';

const SAVE_DATE_ASSETS = {
  background: '/invitation-23/images/save-date/save-date-bg.webp',
  lilyPads: '/invitation-23/images/save-date/lily-pads.png',
  lotusClosed: '/invitation-23/images/save-date/lotus-bud-dewy.png',
  lotusOpen: lotusWeddingPlaqueImg,
  lotusFinalOpen: '/invitation-23/images/save-date/lotus-glowing-open.png',
} as const;

const PRELOAD_IMAGES = [
  SAVE_DATE_ASSETS.background,
  SAVE_DATE_ASSETS.lilyPads,
  SAVE_DATE_ASSETS.lotusClosed,
  SAVE_DATE_ASSETS.lotusOpen,
  SAVE_DATE_ASSETS.lotusFinalOpen,
] as const;

/** Default wedding timestamp: midnight IST on 21 May 2027 until confirmed ceremony time. */
export const DEFAULT_WEDDING_TIMESTAMP = '2027-05-21T00:00:00+05:30';

export interface SaveTheDateProps {
  /** Groom name displayed in the upper invitation copy. */
  groomName?: string;
  /** Bride name displayed in the upper invitation copy. */
  brideName?: string;
  /** ISO 8601 wedding timestamp used for the live countdown (defaults to 21 May 2027 00:00 IST). */
  weddingTimestamp?: string;
  /** Date lockup pieces revealed inside the bloomed lotus flower. */
  dateParts?: {
    month: string;
    day: string;
    year: string;
    weekday?: string;
    timeLabel?: string;
  };
}

interface CountdownValues {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface StardustMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
  twinkle: number;
}

interface RibbonSample {
  x: number;
  y: number;
  age: number;
}

interface FireworkRocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  paletteIndex: number;
  scale: number;
  kind: 'chrysanthemum' | 'willow';
  trail: Array<{ x: number; y: number }>;
}

interface FireworkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  drag: number;
  gravity: number;
  alpha: number;
  decay: number;
  size: number;
  maxTrail: number;
  hotColor: string;
  coreColor: string;
  bodyColor: string;
  glowColor: string;
  contrastColor: string;
  twinklePhase: number;
  crackle: boolean;
  spawnedSparks: boolean;
  trail: Array<{ x: number; y: number }>;
}

interface FireworkSparkle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  hotColor: string;
  haloColor: string;
  phase: number;
}

interface FireworkBurstFlash {
  x: number;
  y: number;
  radius: number;
  hotColor: string;
  coreColor: string;
  haloColor: string;
  contrastColor: string;
  alpha: number;
  decay: number;
}

interface FireworkWaterFlash {
  x: number;
  y: number;
  radius: number;
  color: string;
  alpha: number;
  decay: number;
}

const DRIFTING_PETALS = [
  { id: 1, left: '15%', top: '60%', size: 17, variant: 'petal-a', delay: '0s', rotate: -18 },
  { id: 2, left: '84%', top: '57%', size: 15, variant: 'petal-b', delay: '1.8s', rotate: 24 },
  { id: 3, left: '13%', top: '76%', size: 18, variant: 'petal-water', delay: '0.4s', rotate: -10 },
  { id: 4, left: '86%', top: '79%', size: 16, variant: 'petal-water', delay: '2.1s', rotate: 14 },
  { id: 5, left: '24%', top: '87%', size: 15, variant: 'petal-a', delay: '4.2s', rotate: -22 },
  { id: 6, left: '74%', top: '89%', size: 14, variant: 'petal-b', delay: '3.1s', rotate: 19 },
] as const;

function calculateRemainingTime(targetIso: string): CountdownValues {
  const targetMs = Date.parse(targetIso);
  if (Number.isNaN(targetMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const diff = Math.max(0, targetMs - Date.now());
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1_000) % 60),
  };
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

function formatMonthDisplay(monthStr: string): string {
  const trimmed = monthStr.trim();
  if (!trimmed) return 'May';
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase();
}

function getOrdinalSuffix(dayStr: string): string {
  const num = parseInt(dayStr, 10);
  if (Number.isNaN(num)) return '';
  const mod100 = num % 100;
  if (mod100 >= 11 && mod100 <= 13) return 'th';
  switch (num % 10) {
    case 1:
      return 'st';
    case 2:
      return 'nd';
    case 3:
      return 'rd';
    default:
      return 'th';
  }
}
function getWeekdayUppercase(targetIso: string): string {
  const ms = Date.parse(targetIso);
  if (Number.isNaN(ms)) return 'FRIDAY';
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    timeZone: 'Asia/Kolkata',
  })
    .format(new Date(ms))
    .toUpperCase();
}

function preloadAsset(src: string): Promise<void> {
  return new Promise((resolve) => {
    if (typeof Image === 'undefined') {
      resolve();
      return;
    }
    const img = new Image();
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      resolve();
    };
    const fallbackTimer = window.setTimeout(finish, 4500);
    img.src = src;
    const onLoad = () => {
      window.clearTimeout(fallbackTimer);
      if (typeof img.decode === 'function') {
        img.decode().then(finish, finish);
      } else {
        finish();
      }
    };
    if (img.complete && img.naturalWidth > 0) {
      onLoad();
      return;
    }
    img.onload = onLoad;
    img.onerror = () => {
      window.clearTimeout(fallbackTimer);
      finish();
    };
  });
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;
}

function cubicBezierValue(p0: number, p1: number, p2: number, p3: number, t: number): number {
  const u = 1 - t;
  return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3;
}

function cubicBezierDeriv(p0: number, p1: number, p2: number, p3: number, t: number): number {
  const u = 1 - t;
  return 3 * u * u * (p1 - p0) + 6 * u * t * (p2 - p1) + 3 * t * t * (p3 - p2);
}

/** Luminous warm-gold butterfly SVG tuned for sunlit peach sky contrast. */
const GlowingGoldenButterfly: React.FC = () => {
  const glowId = useId();
  const wingFillId = useId();
  return (
    <div className="relative flex h-12 w-14 items-center justify-center">
      {/* Radiant golden amber sun-orb behind the butterfly body */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[56%] h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255,250,224,0.92) 0%, rgba(255,210,118,0.68) 38%, rgba(189,133,66,0.22) 68%, rgba(189,133,66,0) 100%)',
        }}
      />
      <svg
        width="52"
        height="40"
        viewBox="0 0 64 48"
        fill="none"
        aria-hidden="true"
        className="relative overflow-visible drop-shadow-[0_2px_4px_rgba(120,27,46,0.2)]"
      >
        <defs>
          <radialGradient id={glowId} cx="50%" cy="55%" r="50%">
            <stop offset="0%" stopColor="#fffdf2" />
            <stop offset="55%" stopColor="#f5c66c" />
            <stop offset="100%" stopColor="#bd8542" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={wingFillId} x1="32" y1="24" x2="6" y2="6" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fff4cf" stopOpacity="0.98" />
            <stop offset="56%" stopColor="#f8cf86" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#e89b72" stopOpacity="0.82" />
          </linearGradient>
        </defs>

        <circle cx="32" cy="25" r="9" fill={`url(#${glowId})`} />

        {/* Left wing pair */}
        <g className="save-date-butterfly-wing-left">
          <path
            d="M 31 23 C 23 11, 9 4, 4 10 C 1 15, 8 24, 21 25 C 25 25.5, 29 24.8, 31 23 Z"
            fill={`url(#${wingFillId})`}
            stroke="rgba(189,133,66,0.78)"
            strokeWidth="0.7"
          />
          <path
            d="M 31 25 C 24 25, 13 27, 14 34 C 15 39, 24 38, 29 30 C 30.2 28, 31 26.5, 31 25 Z"
            fill="#ffe7b6"
            fillOpacity="0.88"
            stroke="rgba(189,133,66,0.68)"
            strokeWidth="0.6"
          />
          <path
            d="M 28 22 C 21 16, 14 13, 9 13"
            stroke="rgba(189,133,66,0.65)"
            strokeWidth="0.6"
            strokeLinecap="round"
          />
        </g>

        {/* Right wing pair */}
        <g className="save-date-butterfly-wing-right">
          <path
            d="M 33 23 C 41 11, 55 4, 60 10 C 63 15, 56 24, 43 25 C 39 25.5, 35 24.8, 33 23 Z"
            fill={`url(#${wingFillId})`}
            stroke="rgba(189,133,66,0.78)"
            strokeWidth="0.7"
          />
          <path
            d="M 33 25 C 40 25, 51 27, 50 34 C 49 39, 40 38, 35 30 C 33.8 28, 33 26.5, 33 25 Z"
            fill="#ffe7b6"
            fillOpacity="0.88"
            stroke="rgba(189,133,66,0.68)"
            strokeWidth="0.6"
          />
          <path
            d="M 36 22 C 43 16, 50 13, 55 13"
            stroke="rgba(189,133,66,0.65)"
            strokeWidth="0.6"
            strokeLinecap="round"
          />
        </g>

        {/* Delicate golden-bronze thorax & curled antennae */}
        <ellipse cx="32" cy="25" rx="1.6" ry="5.5" fill="#7c4616" />
        <ellipse cx="32" cy="24" rx="0.9" ry="4" fill="#fff2be" fillOpacity="0.85" />
        <path
          d="M 31.3 19.5 C 29.8 15.8, 28 14.5, 26.5 14.8 M 32.7 19.5 C 34.2 15.8, 36 14.5, 37.5 14.8"
          stroke="#9d6428"
          strokeWidth="0.75"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

/** Organic hand-painted lotus petal SVG matching the artwork palette. */
const PaintedPetalIcon: React.FC<{ size: number; className?: string }> = ({ size, className = '' }) => {
  const gradId = useId();
  return (
    <svg
      width={size}
      height={size * 0.72}
      viewBox="0 0 28 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={gradId} x1="2" y1="14" x2="26" y2="5" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#d96787" />
          <stop offset="55%" stopColor="#f09bb4" />
          <stop offset="100%" stopColor="#fbd0d8" />
        </linearGradient>
      </defs>
      <path
        d="M2.2 13.5C5.2 6.4 13.5 2.4 25.4 4.1C21.8 11.4 14.5 16.9 3.6 15.8C2.6 15.7 1.8 14.5 2.2 13.5Z"
        fill={`url(#${gradId})`}
      />
      <path
        d="M4.5 13.4C10.5 11.6 16.6 8.8 22.8 5.2"
        stroke="rgba(255,240,238,0.45)"
        strokeWidth="0.7"
        strokeLinecap="round"
      />
    </svg>
  );
};

/** Editorial sky date lockup matching Rosemartin MAY 21st 2027 / FRIDAY alignment in wine #781B2E. */
const SkyHeroDateCrest: React.FC<{
  weekdayText: string;
  day: string;
  month: string;
  year: string;
  timeLabel?: string;
}> = ({ weekdayText, day, month, year, timeLabel }) => {
  const ordinal = getOrdinalSuffix(day);
  const monthUpper = month.trim().toUpperCase();
  return (
    <div className="relative flex w-full max-w-[min(92cqw,380px)] flex-col items-center px-2 pt-[clamp(6px,1.8cqw,10px)] pb-1 text-center select-none">
      {/* Row 1: MAY   21st   2027 (62% total width, 21 mathematically centered) */}
      <div className="grid w-full grid-cols-[1fr_auto_1fr] items-center">
        <span
          className="justify-self-end pr-[clamp(16px,4.8cqw,24px)] whitespace-nowrap font-[family-name:var(--font-rosemartin)] text-[clamp(15px,4.4cqw,20px)] font-normal uppercase tracking-[0.22em] leading-none text-[#781B2E]"
          style={{ textShadow: '0 1px 10px rgba(255, 246, 236, 0.74)' }}
        >
          {monthUpper}
        </span>

        <div className="relative inline-flex items-start justify-center">
          <span
            className="font-[family-name:var(--font-rosemartin)] text-[clamp(62px,20.8cqw,90px)] font-normal leading-[0.98] tracking-[-0.02em] text-[#781B2E] tabular-nums"
            style={{ textShadow: '0 1px 12px rgba(255, 246, 236, 0.78)' }}
          >
            {day}
          </span>
          {ordinal && (
            <span
              className="absolute left-full top-[0.12em] ml-[0.08em] font-[family-name:var(--font-rosemartin)] text-[clamp(18px,5.6cqw,25px)] font-normal leading-none tracking-[0.02em] text-[#781B2E]"
              style={{ textShadow: '0 1px 10px rgba(255, 246, 236, 0.74)' }}
            >
              {ordinal}
            </span>
          )}
        </div>

        <span
          className="justify-self-start pl-[clamp(24px,7.0cqw,34px)] whitespace-nowrap font-[family-name:var(--font-rosemartin)] text-[clamp(15px,4.4cqw,20px)] font-normal tracking-[0.20em] leading-none text-[#781B2E] tabular-nums"
          style={{ textShadow: '0 1px 10px rgba(255, 246, 236, 0.74)' }}
        >
          {year}
        </span>
      </div>

      {/* Row 2: FRIDAY centered strictly under 21 */}
      <span
        className="mt-[clamp(10px,3.0cqw,15px)] whitespace-nowrap pl-[0.30em] font-[family-name:var(--font-rosemartin)] text-[clamp(13.5px,3.95cqw,18px)] font-normal uppercase tracking-[0.30em] leading-none text-[#781B2E]"
        style={{ textShadow: '0 1px 10px rgba(255, 246, 236, 0.72)' }}
      >
        {weekdayText}
      </span>

      {timeLabel && (
        <p
          className="save-date-serif m-0 mt-1.5 pl-[0.22em] text-[clamp(11px,3.2cqw,13.5px)] font-medium uppercase tracking-[0.22em] leading-none text-[#763747]"
          style={{ textShadow: '0 1px 8px rgba(255, 246, 236, 0.7)' }}
        >
          at {timeLabel}
        </p>
      )}
    </div>
  );
};

/** Miniature warm antique-gold (#BD8542) botanical sprig flanking the bottom "Tap to Bloom" cue. */
const GoldenLeafSprig: React.FC<{ mirrored?: boolean }> = ({ mirrored = false }) => {
  const gradId = useId();
  return (
    <svg
      width="24"
      height="16"
      viewBox="0 0 28 18"
      fill="none"
      aria-hidden="true"
      className={mirrored ? '-scale-x-100 shrink-0 opacity-90' : 'shrink-0 opacity-90'}
    >
      <defs>
        <linearGradient id={gradId} x1="2" y1="9" x2="26" y2="9" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#d9a55f" />
          <stop offset="100%" stopColor="#9f6a2b" />
        </linearGradient>
      </defs>
      <path d="M26 9.2H7.5" stroke={`url(#${gradId})`} strokeWidth="0.95" strokeLinecap="round" />
      <path d="M8.5 9.2C5.2 9.4 2.5 7.4 1.6 4.6C4.8 4.4 7.7 6.3 8.5 9.2Z" fill={`url(#${gradId})`} />
      <path d="M12.8 9C9.8 7.5 8.1 5 8.4 2.2C11.2 3.4 12.9 6 12.8 9Z" fill={`url(#${gradId})`} opacity="0.92" />
      <path d="M12.2 9.5C9.2 11 7.6 13.6 8 16.2C10.8 14.9 12.4 12.4 12.2 9.5Z" fill={`url(#${gradId})`} opacity="0.88" />
    </svg>
  );
};

/** Antique gold (#BD8542) pointing hand with concentric tap ripple arcs for daylight backdrop. */
const TapHandRippleIcon: React.FC = () => {
  const strokeId = useId();
  return (
    <svg
      width="34"
      height="36"
      viewBox="0 0 42 44"
      fill="none"
      aria-hidden="true"
      className="mx-auto mb-1.5 drop-shadow-[0_1px_4px_rgba(255,244,234,0.8)]"
    >
      <defs>
        <linearGradient id={strokeId} x1="8" y1="4" x2="34" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#d49c54" />
          <stop offset="100%" stopColor="#9d692c" />
        </linearGradient>
      </defs>
      {/* Concentric tap ripple arcs around index fingertip */}
      <path
        d="M11.8 16.5A6.2 6.2 0 1 1 22.8 12.5"
        stroke={`url(#${strokeId})`}
        strokeWidth="1.45"
        strokeLinecap="round"
        opacity="0.92"
      />
      <path
        d="M8.4 18.2A9.8 9.8 0 1 1 25.8 10.6"
        stroke={`url(#${strokeId})`}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.68"
      />
      {/* Angled pointing hand */}
      <path
        d="M15.8 13.6L19.9 24.4C20.2 25.2 21.1 25.4 21.6 24.9C22.4 24.1 23.8 24.3 24.3 25.5L24.5 26C24.8 25 26.2 24.6 27.1 25.4C27.9 26.1 28.4 27 28.8 28.1C29.4 27.3 30.8 27.5 31.4 28.8L32.8 32.3C33.9 35.1 32.3 38.4 29.1 39.6L26.7 40.5C23.6 41.7 20.1 40.3 18.6 37.3L14.2 31.3C13.4 30.2 13.6 28.7 14.7 27.9C15.6 27.3 16.9 27.5 17.6 28.4L18.5 29.5L13 14.8C12.6 13.8 13.1 12.7 14 12.3C14.9 12 15.5 12.7 15.8 13.6Z"
        stroke={`url(#${strokeId})`}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/** Burnished 4-point antique gold (#BD8542) star spark flanking the month inside the lotus petal plaque. */
const PlaqueSparkStar: React.FC = () => (
  <svg
    viewBox="0 0 12 12"
    fill="none"
    aria-hidden="true"
    className="h-[clamp(7px,2.4cqw,9px)] w-[clamp(7px,2.4cqw,9px)] shrink-0"
  >
    <path
      d="M6 0.6L7.45 4.55L11.4 6L7.45 7.45L6 11.4L4.55 7.45L0.6 6L4.55 4.55Z"
      fill="#BD8542"
    />
  </svg>
);

/** Ornate scalloped antique-gold countdown card frame matching the classic card silhouette. */
const CountdownCardFrame: React.FC = () => {
  const fillId = useId();
  const goldId = useId();
  const pathD =
    'M50 2 Q54 5.5 60 5.5 H77 C83 5.5 85 9.5 87 12 C90 14 94.5 16 94.5 22 V36 Q94.5 41 98 44 Q94.5 47 94.5 52 V66 C94.5 72 90 74 87 76 C85 78.5 83 82.5 77 82.5 H60 Q54 82.5 50 86 Q46 82.5 40 82.5 H23 C17 82.5 15 78.5 13 76 C10 74 5.5 72 5.5 66 V52 Q5.5 47 2 44 Q5.5 41 5.5 36 V22 C5.5 16 10 14 13 12 C15 9.5 17 5.5 23 5.5 H40 Q46 5.5 50 2 Z';
  return (
    <svg
      viewBox="0 0 100 88"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_4px_12px_rgba(104,24,48,0.12)]"
    >
      <defs>
        <linearGradient id={fillId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF9F4" stopOpacity="0.80" />
          <stop offset="55%" stopColor="#FDF0EA" stopOpacity="0.74" />
          <stop offset="100%" stopColor="#FBE5DD" stopOpacity="0.72" />
        </linearGradient>
        <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#DCAC5C" />
          <stop offset="50%" stopColor="#BD8542" />
          <stop offset="100%" stopColor="#9A6627" />
        </linearGradient>
      </defs>
      <path d={pathD} fill={`url(#${fillId})`} stroke={`url(#${goldId})`} strokeWidth="1.45" />
    </svg>
  );
};

/** Delicate 3-petal antique-gold lotus divider placed beneath the 4 countdown cards. */
const CountdownBottomDivider: React.FC = () => (
  <div aria-hidden="true" className="mt-2.5 flex w-[76%] items-center justify-center gap-2.5">
    <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#BD8542]/75" />
    <svg width="16" height="12" viewBox="0 0 20 14" fill="none" className="shrink-0 opacity-90">
      <path d="M10 1C11.6 4.2 11.6 8.2 10 11C8.4 8.2 8.4 4.2 10 1Z" fill="#BD8542" />
      <path d="M10 11C6.8 9.8 4.8 7 6 4.2C7.6 5.6 9 7.8 10 11Z" fill="#BD8542" opacity="0.88" />
      <path d="M10 11C13.2 9.8 15.2 7 14 4.2C12.4 5.6 11 7.8 10 11Z" fill="#BD8542" opacity="0.88" />
      <circle cx="10" cy="12.2" r="1.1" fill="#BD8542" />
    </svg>
    <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#BD8542]/75" />
  </div>
);

export const SaveTheDate: React.FC<SaveTheDateProps> = ({
  groomName = 'Adam',
  brideName = 'Eve',
  weddingTimestamp = DEFAULT_WEDDING_TIMESTAMP,
  dateParts = { month: 'MAY', day: '21', year: '2027' },
}) => {
  const prefersReducedMotion = Boolean(useReducedMotion());

  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const countdownSlotRef = useRef<HTMLDivElement>(null);
  const fireworksCanvasRef = useRef<HTMLCanvasElement>(null);
  const butterflyCanvasRef = useRef<HTMLCanvasElement>(null);
  const butterflyElRef = useRef<HTMLDivElement>(null);
  const flowerStageRef = useRef<HTMLDivElement>(null);
  const flowerFloatRef = useRef<HTMLDivElement>(null);
  const lotusClosedRef = useRef<HTMLImageElement>(null);
  const lotusOpenRef = useRef<HTMLImageElement>(null);
  const lotusFinalRef = useRef<HTMLImageElement>(null);
  const tipWarmGlowRef = useRef<HTMLDivElement>(null);
  const centerWarmGlowRef = useRef<HTMLDivElement>(null);
  const waterReflectionGlowRef = useRef<HTMLDivElement>(null);
  const rippleBurstOneRef = useRef<HTMLDivElement>(null);
  const rippleBurstTwoRef = useRef<HTMLDivElement>(null);
  const dateLockupRef = useRef<HTMLDivElement>(null);

  const hasTriggeredRef = useRef(false);
  const fireworksCompletedRef = useRef(false);
  const gsapCtxRef = useRef<gsap.Context | null>(null);
  const preloadPromiseRef = useRef<Promise<void> | null>(null);
  const butterflyRafRef = useRef<number | null>(null);
  const butterflyFlightRef = useRef<{
    progress: number;
    originX: number;
    originY: number;
    lotusW: number;
    lotusH: number;
    secH: number;
  }>({ progress: 0, originX: 0, originY: 0, lotusW: 0, lotusH: 0, secH: 0 });

  const [assetsReady, setAssetsReady] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isBlooming, setIsBlooming] = useState(false);
  const [isBloomed, setIsBloomed] = useState(false);
  const [butterflyFlightActive, setButterflyFlightActive] = useState(false);
  const [showFireworks, setShowFireworks] = useState(false);
  const [showHeaderDate, setShowHeaderDate] = useState(false);
  const [showCountdown, setShowCountdown] = useState(false);
  const [countdown, setCountdown] = useState<CountdownValues>(() =>
    calculateRemainingTime(weddingTimestamp),
  );

  // Preload all three section images cleanly before bloom animation can start
  useEffect(() => {
    let active = true;
    const promise = Promise.all(PRELOAD_IMAGES.map(preloadAsset)).then(() => {
      if (active) setAssetsReady(true);
    });
    preloadPromiseRef.current = promise;
    return () => {
      active = false;
    };
  }, []);

  // Track viewport visibility to pause idle animations & fireworks when offscreen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsInView(entry.isIntersecting);
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Keep live countdown synchronized every second while visible once bloomed
  useEffect(() => {
    if (!showCountdown) return;
    setCountdown(calculateRemainingTime(weddingTimestamp));
    if (!isInView) return;

    const timerId = window.setInterval(() => {
      setCountdown(calculateRemainingTime(weddingTimestamp));
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [showCountdown, weddingTimestamp, isInView]);

  // Ensure initial hidden state for bloomed layer, warm light, ripples, and date on mount
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (lotusOpenRef.current) {
        gsap.set(lotusOpenRef.current, {
          opacity: 0,
          scaleX: 0.62,
          scaleY: 0.78,
          '--sd-flower-mask-rx': '14%',
          '--sd-flower-mask-ry': '16%',
          transformOrigin: '50% 86.5%',
        });
      }
      if (lotusFinalRef.current) {
        gsap.set(lotusFinalRef.current, {
          opacity: 0,
          scale: 0.985,
          transformOrigin: '50% 87%',
        });
      }
      if (lotusClosedRef.current) {
        gsap.set(lotusClosedRef.current, {
          opacity: 0.85,
          yPercent: 0,
          scaleX: 1,
          scaleY: 1,
          transformOrigin: '50% 86.5%',
        });
      }
      if (tipWarmGlowRef.current) {
        gsap.set(tipWarmGlowRef.current, { opacity: 0, scale: 0.45 });
      }
      if (centerWarmGlowRef.current) {
        gsap.set(centerWarmGlowRef.current, { opacity: 0, scale: 0.48 });
      }
      if (waterReflectionGlowRef.current) {
        gsap.set(waterReflectionGlowRef.current, { opacity: 0.28, scaleX: 0.62 });
      }
      if (dateLockupRef.current) {
        gsap.set(dateLockupRef.current, { opacity: 0, y: 8, scale: 0.94 });
      }
      [rippleBurstOneRef.current, rippleBurstTwoRef.current].forEach((node) => {
        if (node) gsap.set(node, { opacity: 0, scale: 0.65 });
      });
    }, sectionRef);

    gsapCtxRef.current = ctx;
    return () => {
      ctx.revert();
      gsapCtxRef.current = null;
    };
  }, []);

  // Luminous golden butterfly & S-curved stardust wake emerging directly from lotus crown tip on click
  useEffect(() => {
    if (!butterflyFlightActive || prefersReducedMotion) return;

    const canvas = butterflyCanvasRef.current;
    const container = sectionRef.current;
    const butterflyEl = butterflyElRef.current;
    if (!canvas || !container || !butterflyEl) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    let active = true;
    const stardust: StardustMote[] = [];
    const ribbon: RibbonSample[] = [];
    let lastProgress = -1;
    let lastTime = performance.now();
    const SPARKLE_COLORS = ['#bd8542', '#e8a846', '#ffd984', '#fff5d0'] as const;

    const resizeButterflyCanvas = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeButterflyCanvas();
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resizeButterflyCanvas) : null;
    resizeObserver?.observe(container);

    const evaluateCurve = (t: number) => {
      const { originX, originY, lotusW, lotusH, secH } = butterflyFlightRef.current;
      // Curve Segment 1 (0 -> 0.56): swirls left out of the parting top petal, then sweeps gracefully right above shoreline
      const p0x = originX;
      const p0y = originY;
      const p1x = originX - lotusW * 0.29;
      const p1y = originY - lotusH * 0.36;
      const p2x = originX - lotusW * 0.14;
      const p2y = originY - lotusH * 0.78;
      const p3x = originX + lotusW * 0.19;
      const p3y = originY - lotusH * 0.94;

      // Curve Segment 2 (0.56 -> 1): ascends softly upward across blush sky and fades
      const q1x = originX + lotusW * 0.33;
      const q1y = originY - lotusH * 1.18;
      const q2x = originX + lotusW * 0.06;
      const q2y = originY - lotusH * 1.48;
      const q3x = originX - lotusW * 0.08;
      const q3y = Math.max(secH * 0.3, originY - lotusH * 1.76);

      if (t <= 0.56) {
        const u = t / 0.56;
        return {
          x: cubicBezierValue(p0x, p1x, p2x, p3x, u),
          y: cubicBezierValue(p0y, p1y, p2y, p3y, u),
          dx: cubicBezierDeriv(p0x, p1x, p2x, p3x, u),
          dy: cubicBezierDeriv(p0y, p1y, p2y, p3y, u),
        };
      }
      const u = (t - 0.56) / 0.44;
      return {
        x: cubicBezierValue(p3x, q1x, q2x, q3x, u),
        y: cubicBezierValue(p3y, q1y, q2y, q3y, u),
        dx: cubicBezierDeriv(p3x, q1x, q2x, q3x, u),
        dy: cubicBezierDeriv(p3y, q1y, q2y, q3y, u),
      };
    };

    const tick = (now: number) => {
      if (!active) return;

      if (!isInView || document.hidden) {
        lastTime = now;
        butterflyRafRef.current = window.requestAnimationFrame(tick);
        return;
      }

      const dt = Math.min((now - lastTime) / 16.667, 2.2);
      lastTime = now;

      const width = container.clientWidth;
      const height = container.clientHeight;
      const p = Math.max(0, Math.min(1, butterflyFlightRef.current.progress));
      const pos = evaluateCurve(p);

      // Update floating SVG butterfly transform & natural bank/fade
      const fadeIn = Math.min(1, p / 0.09);
      const fadeOut = p > 0.78 ? Math.max(0, 1 - (p - 0.78) / 0.22) : 1;
      const bOpacity = fadeIn * fadeOut;
      const bScale = p < 0.16 ? 0.36 + (p / 0.16) * 0.64 : p > 0.76 ? 1 - (p - 0.76) * 0.8 : 1;
      const leanAngle = Math.max(-28, Math.min(28, (Math.atan2(pos.dx, -pos.dy) * 180) / Math.PI * 0.68));

      butterflyEl.style.opacity = bOpacity.toFixed(3);
      butterflyEl.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0) translate(-50%, -55%) rotate(${leanAngle.toFixed(1)}deg) scale(${bScale.toFixed(3)})`;

      // Record glowing ribbon path & emit golden stardust wake while climbing
      if (p < 0.94 && Math.abs(p - lastProgress) > 0.0005) {
        lastProgress = p;
        ribbon.push({ x: pos.x, y: pos.y, age: 0 });
        if (ribbon.length > 68) ribbon.shift();

        const emitCount = p < 0.65 ? 2 : 1;
        for (let k = 0; k < emitCount; k += 1) {
          stardust.push({
            x: pos.x + (Math.random() - 0.5) * 6,
            y: pos.y + (Math.random() - 0.5) * 5,
            vx: (Math.random() - 0.5) * 0.26,
            vy: 0.08 + Math.random() * 0.22,
            alpha: (0.72 + Math.random() * 0.28) * Math.max(0.25, bOpacity),
            decay: 0.011 + Math.random() * 0.011,
            size: 0.65 + Math.random() * 1.15,
            color: SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)],
            twinkle: Math.random() * Math.PI * 2,
          });
        }
      }

      context.clearRect(0, 0, width, height);
      context.save();
      context.globalCompositeOperation = 'source-over';

      // Draw delicate continuous luminous filament wake (visible cleanly over sunlit blush sky)
      for (let r = ribbon.length - 1; r >= 0; r -= 1) {
        ribbon[r].age += 0.015 * dt;
        if (ribbon[r].age >= 1) {
          ribbon.splice(r, 1);
        }
      }
      if (ribbon.length > 1) {
        for (let i = 1; i < ribbon.length; i += 1) {
          const prev = ribbon[i - 1];
          const curr = ribbon[i];
          const ratio = i / ribbon.length;
          const ageAlpha = Math.max(0, 1 - curr.age);
          const strokeAlpha = Math.pow(ratio, 1.35) * ageAlpha * 0.65 * Math.max(0.2, fadeOut);
          if (strokeAlpha <= 0.01) continue;

          // Antique gold outer filament halo
          context.beginPath();
          context.moveTo(prev.x, prev.y);
          context.lineTo(curr.x, curr.y);
          context.strokeStyle = hexToRgba('#bd8542', strokeAlpha * 0.45);
          context.lineWidth = Math.max(0.9, 3.0 * ratio);
          context.lineCap = 'round';
          context.stroke();

          // Warm champagne inner thread
          context.beginPath();
          context.moveTo(prev.x, prev.y);
          context.lineTo(curr.x, curr.y);
          context.strokeStyle = hexToRgba('#fff5d4', strokeAlpha * 0.9);
          context.lineWidth = Math.max(0.45, 1.15 * ratio);
          context.lineCap = 'round';
          context.stroke();
        }
      }

      // Draw drifting stardust sparkle embers around the path
      for (let s = stardust.length - 1; s >= 0; s -= 1) {
        const m = stardust[s];
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        m.alpha -= m.decay * dt;
        if (m.alpha <= 0.015) {
          stardust.splice(s, 1);
          continue;
        }
        const glint = 0.55 + 0.45 * Math.sin(now * 0.014 + m.twinkle);
        const finalA = m.alpha * glint;
        context.beginPath();
        context.arc(m.x, m.y, m.size, 0, Math.PI * 2);
        context.fillStyle = hexToRgba(m.color, finalA);
        context.fill();
      }

      context.restore();

      const flightDone = p >= 0.999 && stardust.length === 0 && ribbon.length === 0;
      if (flightDone) {
        context.clearRect(0, 0, width, height);
        butterflyEl.style.opacity = '0';
        setButterflyFlightActive(false);
        return;
      }

      butterflyRafRef.current = window.requestAnimationFrame(tick);
    };

    butterflyRafRef.current = window.requestAnimationFrame(tick);

    return () => {
      active = false;
      if (butterflyRafRef.current !== null) {
        window.cancelAnimationFrame(butterflyRafRef.current);
        butterflyRafRef.current = null;
      }
      resizeObserver?.disconnect();
    };
  }, [butterflyFlightActive, prefersReducedMotion, isInView]);

  // Finite slow chrysanthemum fireworks finale: runs once AFTER date & bloom animations complete, then stops
  useEffect(() => {
    if (!showFireworks || prefersReducedMotion || fireworksCompletedRef.current) return;

    const canvas = fireworksCanvasRef.current;
    const container = sectionRef.current;
    if (!canvas || !container) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    let active = true;
    let rafId: number | null = null;
    let lastTime = performance.now();
    let launchedCount = 0;

    const rockets: FireworkRocket[] = [];
    const particles: FireworkParticle[] = [];
    const sparkles: FireworkSparkle[] = [];
    const burstFlashes: FireworkBurstFlash[] = [];
    const waterFlashes: FireworkWaterFlash[] = [];

    // Sunset-harmonized jewel firework palettes: warm burnished amber-gold, royal wine-ruby, and rose-copper
    const PALETTES = [
      {
        hot: '#FFFDF5',
        core: '#FDE68A',
        body: '#D97706',
        halo: '#B45309',
        contrast: '#7C2D12',
      }, // Burnished Champagne & Amber Gold
      {
        hot: '#FFF5F8',
        core: '#FDA4AF',
        body: '#BE123C',
        halo: '#9F1239',
        contrast: '#6B0F2B',
      }, // Royal Wine Crimson & Sunset Rose
      {
        hot: '#FFF8F0',
        core: '#FED7AA',
        body: '#EA580C',
        halo: '#9A3412',
        contrast: '#5C1916',
      }, // Warm Copper & Sunset Ember
    ] as const;

    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resizeCanvas) : null;
    resizeObserver?.observe(container);

    const FINALE_BURSTS: ReadonlyArray<{
      xPct: number;
      yPct: number;
      paletteIndex: number;
      scale: number;
      kind: 'chrysanthemum' | 'willow';
      delayMs: number;
    }> = [
      { xPct: 0.88, yPct: 0.21, paletteIndex: 0, scale: 0.76, kind: 'chrysanthemum', delayMs: 0 },
      { xPct: 0.14, yPct: 0.24, paletteIndex: 1, scale: 0.70, kind: 'chrysanthemum', delayMs: 320 },
      { xPct: 0.83, yPct: 0.44, paletteIndex: 0, scale: 0.82, kind: 'willow', delayMs: 640 },
      { xPct: 0.17, yPct: 0.45, paletteIndex: 1, scale: 0.80, kind: 'chrysanthemum', delayMs: 980 },
      { xPct: 0.50, yPct: 0.46, paletteIndex: 0, scale: 0.90, kind: 'chrysanthemum', delayMs: 1320 },
      { xPct: 0.29, yPct: 0.50, paletteIndex: 2, scale: 0.72, kind: 'willow', delayMs: 1680 },
      { xPct: 0.73, yPct: 0.50, paletteIndex: 1, scale: 0.76, kind: 'chrysanthemum', delayMs: 2040 },
    ];

    const burstChrysanthemum = (
      bx: number,
      by: number,
      paletteIndex: number,
      burstScale: number,
      kind: 'chrysanthemum' | 'willow',
    ) => {
      const w = container.clientWidth || 393;
      const h = container.clientHeight || 760;
      const pal = PALETTES[paletteIndex % PALETTES.length];
      const baseScale = Math.max(0.82, Math.min(1.16, w / 390)) * burstScale;
      const isWillow = kind === 'willow';

      // Delicate sharp central pinpoint flash (stays crisp without becoming a yellow blob)
      burstFlashes.push({
        x: bx,
        y: by,
        radius: 22 * baseScale,
        hotColor: pal.hot,
        coreColor: pal.core,
        haloColor: pal.halo,
        contrastColor: pal.contrast,
        alpha: 0.92,
        decay: 0.011,
      });

      // Warm glowing reflection shimmer on the chapel lake surface below
      waterFlashes.push({
        x: bx,
        y: h * (0.57 + Math.max(0, 0.52 - by / h) * 0.42),
        radius: 38 * baseScale,
        color: pal.body,
        alpha: 0.2,
        decay: 0.005,
      });

      // Outer slender drooping pyrotechnic streams
      const outerCount = isWillow ? 38 : 48;
      for (let i = 0; i < outerCount; i += 1) {
        const angle = (i / outerCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.06;
        const speed = ((isWillow ? 2.05 : 2.38) + Math.random() * 0.65) * baseScale;
        particles.push({
          x: bx + Math.cos(angle) * 2.5,
          y: by + Math.sin(angle) * 2.5,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          drag: isWillow ? 0.972 : 0.967,
          gravity: isWillow ? 0.032 : 0.022,
          alpha: 1.0,
          decay: (isWillow ? 0.0062 : 0.0074) + Math.random() * 0.0024,
          size: (isWillow ? 0.88 : 0.95) + Math.random() * 0.28,
          maxTrail: isWillow ? 28 : 22,
          hotColor: pal.hot,
          coreColor: pal.core,
          bodyColor: pal.body,
          glowColor: pal.halo,
          contrastColor: pal.contrast,
          twinklePhase: Math.random() * Math.PI * 2,
          crackle: i % 2 === 0,
          spawnedSparks: false,
          trail: [{ x: bx + Math.cos(angle) * 2.5, y: by + Math.sin(angle) * 2.5 }],
        });
      }

      // Inner dense luminous core filaments
      const innerCount = isWillow ? 18 : 24;
      for (let j = 0; j < innerCount; j += 1) {
        const angle = (j / innerCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.08;
        const speed = (1.05 + Math.random() * 0.52) * baseScale;
        particles.push({
          x: bx + Math.cos(angle) * 2,
          y: by + Math.sin(angle) * 2,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          drag: 0.962,
          gravity: isWillow ? 0.024 : 0.015,
          alpha: 1.0,
          decay: 0.009 + Math.random() * 0.0028,
          size: 0.8 + Math.random() * 0.25,
          maxTrail: 14,
          hotColor: pal.hot,
          coreColor: pal.hot,
          bodyColor: pal.core,
          glowColor: pal.body,
          contrastColor: pal.halo,
          twinklePhase: Math.random() * Math.PI * 2,
          crackle: j % 2 === 0,
          spawnedSparks: true,
          trail: [{ x: bx + Math.cos(angle) * 2, y: by + Math.sin(angle) * 2 }],
        });
      }
    };

    const spawnScheduledRocket = (spec: (typeof FINALE_BURSTS)[number]) => {
      if (!active) return;
      const w = container.clientWidth || 393;
      const h = container.clientHeight || 760;
      const tx = w * spec.xPct;
      const ty = h * spec.yPct;
      const startX = tx + (Math.random() - 0.5) * 14;
      const startY = h * 0.52;
      const travelDist = Math.max(70, startY - ty);
      const flightFrames = 17;
      const gravity = 0.075;
      const vy = -(travelDist / flightFrames + 0.5 * gravity * flightFrames);
      const vx = (tx - startX) / flightFrames;

      rockets.push({
        x: startX,
        y: startY,
        vx,
        vy,
        targetY: ty,
        paletteIndex: spec.paletteIndex,
        scale: spec.scale,
        kind: spec.kind,
        trail: [],
      });
      launchedCount += 1;
    };

    const finaleTimers: number[] = [];
    FINALE_BURSTS.forEach((spec) => {
      if (spec.delayMs === 0) {
        spawnScheduledRocket(spec);
      } else {
        const tid = window.setTimeout(() => {
          if (active) spawnScheduledRocket(spec);
        }, spec.delayMs);
        finaleTimers.push(tid);
      }
    });

    const tick = (now: number) => {
      if (!active) return;

      if (!isInView || document.hidden) {
        lastTime = now;
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      const dt = Math.min((now - lastTime) / 16.667, 2.0);
      lastTime = now;

      const width = container.clientWidth;
      const height = container.clientHeight;

      context.clearRect(0, 0, width, height);
      context.save();
      context.globalCompositeOperation = 'source-over';

      // Subtle warm atmospheric bloom behind bursts (soft, no muddy center blob)
      for (let b = burstFlashes.length - 1; b >= 0; b -= 1) {
        const bf = burstFlashes[b];
        bf.alpha -= bf.decay * dt;
        if (bf.alpha <= 0.01) {
          burstFlashes.splice(b, 1);
          continue;
        }

        const mistGrad = context.createRadialGradient(
          bf.x,
          bf.y,
          bf.radius * 0.1,
          bf.x,
          bf.y,
          bf.radius * 2.0,
        );
        mistGrad.addColorStop(0, hexToRgba(bf.haloColor, bf.alpha * 0.34));
        mistGrad.addColorStop(0.55, hexToRgba(bf.contrastColor, bf.alpha * 0.14));
        mistGrad.addColorStop(1, hexToRgba(bf.haloColor, 0));
        context.fillStyle = mistGrad;
        context.beginPath();
        context.arc(bf.x, bf.y, bf.radius * 2.0, 0, Math.PI * 2);
        context.fill();
      }

      // Soft matching reflection ripples on the chapel lake
      for (let f = waterFlashes.length - 1; f >= 0; f -= 1) {
        const flash = waterFlashes[f];
        flash.alpha -= flash.decay * dt;
        if (flash.alpha <= 0.005) {
          waterFlashes.splice(f, 1);
          continue;
        }
        context.save();
        context.translate(flash.x, flash.y);
        context.scale(1.9, 0.36);
        const grad = context.createRadialGradient(0, 0, 1, 0, 0, flash.radius);
        grad.addColorStop(0, hexToRgba(flash.color, flash.alpha));
        grad.addColorStop(0.55, hexToRgba(flash.color, flash.alpha * 0.35));
        grad.addColorStop(1, hexToRgba(flash.color, 0));
        context.fillStyle = grad;
        context.beginPath();
        context.arc(0, 0, flash.radius, 0, Math.PI * 2);
        context.fill();
        context.restore();
      }

      // Quick ascending launch streak leading into each slow chrysanthemum bloom
      for (let r = rockets.length - 1; r >= 0; r -= 1) {
        const rk = rockets[r];
        rk.trail.push({ x: rk.x, y: rk.y });
        if (rk.trail.length > 8) rk.trail.shift();

        rk.x += rk.vx * dt;
        rk.y += rk.vy * dt;
        rk.vy += 0.075 * dt;

        const pal = PALETTES[rk.paletteIndex % PALETTES.length];
        if (rk.trail.length > 1) {
          for (let t = 1; t < rk.trail.length; t += 1) {
            const p0 = rk.trail[t - 1];
            const p1 = rk.trail[t];
            const ratio = t / rk.trail.length;
            context.beginPath();
            context.moveTo(p0.x, p0.y);
            context.lineTo(p1.x, p1.y);
            context.strokeStyle = hexToRgba(pal.body, ratio * 0.82);
            context.lineWidth = 1.8 * ratio;
            context.lineCap = 'round';
            context.stroke();
          }
        }

        const rkGlow = context.createRadialGradient(rk.x, rk.y, 0.5, rk.x, rk.y, 7.5);
        rkGlow.addColorStop(0, '#FFFFFF');
        rkGlow.addColorStop(0.35, hexToRgba(pal.core, 0.92));
        rkGlow.addColorStop(1, hexToRgba(pal.body, 0));
        context.fillStyle = rkGlow;
        context.beginPath();
        context.arc(rk.x, rk.y, 7.5, 0, Math.PI * 2);
        context.fill();

        if (rk.y <= rk.targetY || rk.vy >= -0.3) {
          burstChrysanthemum(rk.x, rk.y, rk.paletteIndex, rk.scale, rk.kind);
          rockets.splice(r, 1);
        }
      }

      // Fine drooping pyrotechnic tendrils + delicate crisp diamond star-tips
      for (let p = particles.length - 1; p >= 0; p -= 1) {
        const pt = particles[p];
        pt.trail.push({ x: pt.x, y: pt.y });
        if (pt.trail.length > pt.maxTrail) pt.trail.shift();

        const dragStep = Math.pow(pt.drag, dt);
        pt.vx *= dragStep;
        pt.vy = pt.vy * dragStep + pt.gravity * dt;
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.alpha -= pt.decay * dt;

        // Release fine twinkling micro-sparks along the falling outer wakes
        if (pt.crackle && !pt.spawnedSparks && pt.alpha < 0.72) {
          pt.spawnedSparks = true;
          for (let s = 0; s < 3; s += 1) {
            const ang = Math.random() * Math.PI * 2;
            const spd = 0.22 + Math.random() * 0.45;
            sparkles.push({
              x: pt.x,
              y: pt.y,
              vx: pt.vx * 0.28 + Math.cos(ang) * spd,
              vy: pt.vy * 0.28 + Math.sin(ang) * spd,
              alpha: 0.92,
              decay: 0.017 + Math.random() * 0.012,
              size: 0.85 + Math.random() * 0.35,
              hotColor: pt.hotColor,
              haloColor: pt.bodyColor,
              phase: Math.random() * Math.PI * 2,
            });
          }
        }

        if (pt.alpha <= 0.015) {
          particles.splice(p, 1);
          continue;
        }

        const flicker = pt.crackle
          ? 0.68 + 0.32 * Math.abs(Math.sin(now * 0.02 + pt.twinklePhase))
          : 0.88 + 0.12 * Math.sin(now * 0.012 + pt.twinklePhase);
        const visAlpha = Math.min(1, pt.alpha * flicker);

        if (pt.trail.length > 1) {
          const tailPt = pt.trail[0];

          // Pass 1: Subtle slim warm glow aura around the slender arc
          context.beginPath();
          context.moveTo(tailPt.x, tailPt.y);
          for (let ti = 1; ti < pt.trail.length; ti += 1) {
            context.lineTo(pt.trail[ti].x, pt.trail[ti].y);
          }
          context.lineCap = 'round';
          context.lineJoin = 'round';
          const haloGrad = context.createLinearGradient(tailPt.x, tailPt.y, pt.x, pt.y);
          haloGrad.addColorStop(0, hexToRgba(pt.contrastColor, 0));
          haloGrad.addColorStop(0.45, hexToRgba(pt.glowColor, visAlpha * 0.38));
          haloGrad.addColorStop(1, hexToRgba(pt.bodyColor, visAlpha * 0.55));
          context.strokeStyle = haloGrad;
          context.lineWidth = pt.size * 1.55;
          context.stroke();

          // Pass 2: Needle-crisp incandescent filament with rich dark-jewel body into bright core head
          const rayGrad = context.createLinearGradient(tailPt.x, tailPt.y, pt.x, pt.y);
          rayGrad.addColorStop(0, hexToRgba(pt.contrastColor, visAlpha * 0.14));
          rayGrad.addColorStop(0.35, hexToRgba(pt.glowColor, visAlpha * 0.88));
          rayGrad.addColorStop(0.76, hexToRgba(pt.bodyColor, visAlpha * 0.96));
          rayGrad.addColorStop(1, hexToRgba(pt.hotColor, visAlpha));
          context.strokeStyle = rayGrad;
          context.lineWidth = pt.size * 0.78;
          context.stroke();
        }

        // Pass 3: Tight razor-crisp glowing spark droplet tip (avoids blobby cotton-ball rings)
        const tipRadius = pt.size * 2.4;
        const tipGlow = context.createRadialGradient(pt.x, pt.y, 0.15, pt.x, pt.y, tipRadius);
        tipGlow.addColorStop(0, hexToRgba(pt.hotColor, visAlpha));
        tipGlow.addColorStop(0.32, hexToRgba(pt.coreColor, visAlpha * 0.92));
        tipGlow.addColorStop(0.65, hexToRgba(pt.bodyColor, visAlpha * 0.48));
        tipGlow.addColorStop(1, hexToRgba(pt.glowColor, 0));
        context.fillStyle = tipGlow;
        context.beginPath();
        context.arc(pt.x, pt.y, tipRadius, 0, Math.PI * 2);
        context.fill();
      }

      // Delicate bright pinpoint center flash drawn smoothly over inner ray roots
      context.save();
      context.globalCompositeOperation = 'lighter';
      for (let b = 0; b < burstFlashes.length; b += 1) {
        const bf = burstFlashes[b];
        const fireGrad = context.createRadialGradient(bf.x, bf.y, 0.4, bf.x, bf.y, bf.radius * 0.95);
        fireGrad.addColorStop(0, hexToRgba(bf.hotColor, Math.min(1, bf.alpha * 1.1)));
        fireGrad.addColorStop(0.28, hexToRgba(bf.coreColor, bf.alpha * 0.85));
        fireGrad.addColorStop(0.58, hexToRgba(bf.haloColor, bf.alpha * 0.34));
        fireGrad.addColorStop(1, hexToRgba(bf.haloColor, 0));
        context.fillStyle = fireGrad;
        context.beginPath();
        context.arc(bf.x, bf.y, bf.radius * 0.95, 0, Math.PI * 2);
        context.fill();
      }

      // Glittering crackle sparkles twinkling off outer tips
      for (let sp = sparkles.length - 1; sp >= 0; sp -= 1) {
        const sk = sparkles[sp];
        sk.x += sk.vx * dt;
        sk.y += sk.vy * dt + 0.008 * dt;
        sk.alpha -= sk.decay * dt;
        if (sk.alpha <= 0.02) {
          sparkles.splice(sp, 1);
          continue;
        }
        const twinkle = Math.max(0.15, Math.abs(Math.sin(now * 0.024 + sk.phase)));
        const sa = sk.alpha * twinkle;
        const sr = sk.size * 3.4;
        const sGrad = context.createRadialGradient(sk.x, sk.y, 0.1, sk.x, sk.y, sr);
        sGrad.addColorStop(0, hexToRgba(sk.hotColor, sa));
        sGrad.addColorStop(0.4, hexToRgba(sk.haloColor, sa * 0.55));
        sGrad.addColorStop(1, hexToRgba(sk.haloColor, 0));
        context.fillStyle = sGrad;
        context.beginPath();
        context.arc(sk.x, sk.y, sr, 0, Math.PI * 2);
        context.fill();
      }
      context.restore();

      context.restore();

      // Stop completely once all 4 scheduled bursts have finished blooming and fading
      if (
        launchedCount >= FINALE_BURSTS.length &&
        rockets.length === 0 &&
        particles.length === 0 &&
        sparkles.length === 0 &&
        burstFlashes.length === 0 &&
        waterFlashes.length === 0
      ) {
        context.clearRect(0, 0, width, height);
        fireworksCompletedRef.current = true;
        setShowFireworks(false);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      active = false;
      finaleTimers.forEach((tid) => window.clearTimeout(tid));
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      resizeObserver?.disconnect();
    };
  }, [showFireworks, prefersReducedMotion, isInView]);

  const handleBloomTrigger = useCallback(async () => {
    if (hasTriggeredRef.current) return;
    hasTriggeredRef.current = true;
    setIsBlooming(true);

    // Smoothly frame the full Save the Date composition ("Save the Date" header through bottom countdown)
    if (typeof window !== 'undefined' && headerRef.current) {
      const headerRect = headerRef.current.getBoundingClientRect();
      const slotRect = countdownSlotRef.current?.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const expectedBottom = slotRect
        ? Math.max(slotRect.bottom, slotRect.top + 86)
        : headerRect.bottom + 380;
      const contentHeight = expectedBottom - headerRect.top;
      const desiredHeaderTop = Math.max(14, Math.min(36, (vh - contentHeight) * 0.44));
      const targetScrollY = Math.max(0, window.scrollY + (headerRect.top - desiredHeaderTop));
      if (Math.abs(targetScrollY - window.scrollY) > 4) {
        window.scrollTo({
          top: targetScrollY,
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
      }
    }

    // Ensure all preloaded images (including lily-pads.png) finished decoding before executing the GSAP bloom transition
    if (!assetsReady && preloadPromiseRef.current) {
      await preloadPromiseRef.current;
    }

    // Reduced-motion path: immediate reveal into final glowing pink lotus & transferred header date
    if (prefersReducedMotion) {
      gsapCtxRef.current?.add(() => {
        if (lotusClosedRef.current) gsap.set(lotusClosedRef.current, { opacity: 0 });
        if (lotusOpenRef.current) gsap.set(lotusOpenRef.current, { opacity: 0 });
        if (lotusFinalRef.current) gsap.set(lotusFinalRef.current, { opacity: 0.86, scale: 1 });
        if (tipWarmGlowRef.current) gsap.set(tipWarmGlowRef.current, { opacity: 0 });
        if (centerWarmGlowRef.current) gsap.set(centerWarmGlowRef.current, { opacity: 0.16, scale: 0.96 });
        if (waterReflectionGlowRef.current) gsap.set(waterReflectionGlowRef.current, { opacity: 0.36, scaleX: 1.0 });
        if (dateLockupRef.current) gsap.set(dateLockupRef.current, { opacity: 0 });
      });
      setIsBloomed(true);
      setIsBlooming(false);
      setShowHeaderDate(true);
      setShowCountdown(true);
      return;
    }

    // Reset any idle float offset right before measuring so butterfly & tip light launch accurately at stage (50%, 26%)
    if (flowerFloatRef.current) {
      gsap.set(flowerFloatRef.current, { y: 0, rotation: 0 });
    }

    if (sectionRef.current && flowerStageRef.current) {
      const secRect = sectionRef.current.getBoundingClientRect();
      const stageRect = flowerStageRef.current.getBoundingClientRect();
      butterflyFlightRef.current = {
        progress: 0,
        originX: stageRect.left - secRect.left + stageRect.width * 0.5,
        originY: stageRect.top - secRect.top + stageRect.height * 0.26,
        lotusW: stageRect.width,
        lotusH: stageRect.height,
        secH: secRect.height,
      };
      setButterflyFlightActive(true);
    }

    // Cinematic GSAP bloom reveal sequence (butterfly & tip light launch at 50%/26% -> lotus blooms -> plaque date transfers to sky)
    gsapCtxRef.current?.add(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setIsBloomed(true);
          setIsBlooming(false);
          if (!fireworksCompletedRef.current) {
            setShowFireworks(true);
          }
        },
      });

      // 0. Golden butterfly emerges right from the parting bud tip (50% / 26%) & glides upward leaving stardust wake
      tl.fromTo(
        butterflyFlightRef.current,
        { progress: 0 },
        {
          progress: 1,
          duration: 3.85,
          ease: 'power1.inOut',
        },
        0.04,
      );

      // Tip glow ignites at (50% / 26%) right as butterfly departs, then softens into heart bloom glow
      if (tipWarmGlowRef.current) {
        tl.to(
          tipWarmGlowRef.current,
          { opacity: 0.85, scale: 1.05, duration: 0.38, ease: 'power2.out' },
          0.02,
        ).to(
          tipWarmGlowRef.current,
          { opacity: 0, scale: 1.35, duration: 0.65, ease: 'sine.inOut' },
          0.42,
        );
      }

      // 1. Narrow champagne-gold water ripple + subtle second echo expanding behind pads/flower at (50%, 86.5%)
      const ripples = [
        { ref: rippleBurstOneRef.current, at: 0.14, dur: 1.65, scale: 1.85, opacity: 0.65 },
        { ref: rippleBurstTwoRef.current, at: 0.38, dur: 1.85, scale: 2.18, opacity: 0.32 },
      ];
      ripples.forEach(({ ref, at, dur, scale, opacity }) => {
        if (!ref) return;
        tl.fromTo(
          ref,
          { scale: 0.65, opacity },
          { scale, opacity: 0, duration: dur, ease: 'power2.out' },
          at,
        );
      });

      // Subtle warm reflection pool on water beneath pads intensifies gently during bloom, then settles
      if (waterReflectionGlowRef.current) {
        tl.to(
          waterReflectionGlowRef.current,
          { opacity: 0.72, scaleX: 1.1, duration: 1.85, ease: 'power2.out' },
          0.22,
        ).to(
          waterReflectionGlowRef.current,
          { opacity: 0.36, scaleX: 1.0, duration: 1.05, ease: 'sine.inOut' },
          3.45,
        );
      }

      // 2 & 3. Smooth horizontal expansion & masked transition (bases locked at 50% 86.5%, pads stationary behind)
      if (lotusClosedRef.current) {
        tl.to(
          lotusClosedRef.current,
          {
            scaleX: 1.12,
            scaleY: 1.04,
            duration: 0.78,
            ease: 'sine.inOut',
          },
          0.2,
        ).to(
          lotusClosedRef.current,
          {
            opacity: 0,
            scaleX: 1.2,
            duration: 1.05,
            ease: 'power2.inOut',
          },
          0.52,
        );
      }

      if (lotusOpenRef.current) {
        tl.to(
          lotusOpenRef.current,
          {
            opacity: 0.94,
            duration: 1.15,
            ease: 'sine.inOut',
          },
          0.34,
        )
          .to(
            lotusOpenRef.current,
            {
              scaleX: 1,
              scaleY: 1,
              duration: 1.92,
              ease: 'power2.out',
            },
            0.24,
          )
          .to(
            lotusOpenRef.current,
            {
              '--sd-flower-mask-rx': '148%',
              '--sd-flower-mask-ry': '148%',
              duration: 1.85,
              ease: 'power2.out',
            },
            0.28,
          );
      }

      // Warm aura gently backlights the open cream plaque heart during date reveal
      if (centerWarmGlowRef.current) {
        tl.to(
          centerWarmGlowRef.current,
          {
            opacity: 0.52,
            scale: 0.85,
            duration: 0.55,
            ease: 'power2.out',
          },
          0.26,
        ).to(
          centerWarmGlowRef.current,
          {
            opacity: 0.64,
            scale: 1.06,
            duration: 1.35,
            ease: 'sine.inOut',
          },
          0.7,
        );
      }

      // 6. Smoothly reveal the wedding date inside the cream lotus wedding plaque
      if (dateLockupRef.current) {
        tl.to(
          dateLockupRef.current,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.58,
            ease: 'power2.out',
          },
          1.15,
        );
      }

      // Reveal minimal live countdown digits below the lotus
      tl.call(() => setShowCountdown(true), undefined, 1.85);

      // 7. Transfer date smoothly up to sky header (below "Adam & Eve") while settling final lotus at full opacity
      if (dateLockupRef.current) {
        tl.to(
          dateLockupRef.current,
          {
            opacity: 0,
            y: -36,
            scale: 0.88,
            duration: 0.9,
            ease: 'power2.inOut',
          },
          3.75,
        );
      }

      if (centerWarmGlowRef.current) {
        tl.to(
          centerWarmGlowRef.current,
          {
            opacity: 0.72,
            scale: 1.12,
            duration: 0.45,
            ease: 'sine.out',
          },
          3.78,
        ).to(
          centerWarmGlowRef.current,
          {
            opacity: 0.16,
            scale: 0.96,
            duration: 0.95,
            ease: 'sine.inOut',
          },
          4.05,
        );
      }

      if (lotusOpenRef.current) {
        tl.to(
          lotusOpenRef.current,
          {
            opacity: 0,
            scale: 0.985,
            duration: 1.1,
            ease: 'sine.inOut',
          },
          3.82,
        );
      }

      if (lotusFinalRef.current) {
        tl.to(
          lotusFinalRef.current,
          {
            opacity: 0.86,
            scale: 1,
            duration: 1.18,
            ease: 'sine.inOut',
          },
          3.85,
        );
      }

      tl.call(() => setShowHeaderDate(true), undefined, 3.9);
    });
  }, [assetsReady, prefersReducedMotion]);

  const weekdayText = dateParts.weekday ?? getWeekdayUppercase(weddingTimestamp);
  const monthTitleText = formatMonthDisplay(dateParts.month);

  const countdownItems = [
    { label: 'Days', value: String(countdown.days) },
    { label: 'Hours', value: padTwo(countdown.hours) },
    { label: 'Minutes', value: padTwo(countdown.minutes) },
    { label: 'Seconds', value: padTwo(countdown.seconds) },
  ] as const;

  return (
    <section
      ref={sectionRef}
      id="save-the-date"
      aria-label={`Save the date for ${groomName} and ${brideName}`}
      className={`save-date-section relative isolate z-20 -mt-24 flex min-h-[110svh] w-full flex-col items-center justify-between overflow-hidden bg-transparent px-3 pt-[clamp(5.4rem,12.8svh,7.8rem)] pb-[max(clamp(2.8rem,6.8svh,4.4rem),env(safe-area-inset-bottom))] text-[#781B2E] [container-type:inline-size] ${
        isInView ? '' : 'is-offscreen'
      }`}
      style={{
        WebkitMaskImage:
          'linear-gradient(to bottom, transparent 0px, rgba(0, 0, 0, 0.08) 18px, rgba(0, 0, 0, 0.36) 46px, rgba(0, 0, 0, 0.78) 80px, #000 118px, #000 100%)',
        maskImage:
          'linear-gradient(to bottom, transparent 0px, rgba(0, 0, 0, 0.08) 18px, rgba(0, 0, 0, 0.36) 46px, rgba(0, 0, 0, 0.78) 80px, #000 118px, #000 100%)',
      }}
    >
      {/* Layer 0: Daylight lakeside watercolor chapel & blush sky artwork */}
      <img
        src={SAVE_DATE_ASSETS.background}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="save-date-bg-image pointer-events-none absolute inset-0 z-0 h-full w-full select-none"
      />

      {/* Layer 1: Warm coral-blush top mist bridge blending seam smoothly into sunset sky */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-32"
        style={{
          background:
            'linear-gradient(to bottom, rgba(247, 196, 182, 0.42) 0%, rgba(247, 196, 182, 0.14) 52%, transparent 100%)',
        }}
      />

      {/* Bottom blush mist bridge placed strictly below countdown columns to merge into Our Stories */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-14"
        style={{
          background:
            'linear-gradient(to bottom, transparent 0%, rgba(250, 208, 196, 0.44) 52%, #F8DCD6 100%)',
        }}
      />

      {/* Layer 2: Celebratory sunset-sky fireworks & crackle sparks launching after bloom */}
      <canvas
        ref={fireworksCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
      />

      {/* Layer 2b: Golden butterfly flight & curved stardust trail overlay emerging from the lotus crown */}
      {butterflyFlightActive && !prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[25] overflow-hidden">
          <canvas ref={butterflyCanvasRef} className="absolute inset-0 h-full w-full" />
          <div
            ref={butterflyElRef}
            className="absolute left-0 top-0 opacity-0 will-change-transform"
          >
            <GlowingGoldenButterfly />
          </div>
        </div>
      )}

      {/* Layer 3: Subtle drifting pink petals in atmospheric layer */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[12] overflow-hidden">
          {DRIFTING_PETALS.map((petal) => (
            <div
              key={petal.id}
              className={`absolute save-date-${petal.variant}`}
              style={{
                left: petal.left,
                top: petal.top,
                animationDelay: petal.delay,
              }}
            >
              <div style={{ transform: `rotate(${petal.rotate}deg)` }}>
                <PaintedPetalIcon size={petal.size} />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upper Content Block: Save the Date → [MAY 21st 2027 / FRIDAY on Bloom] → For the wedding celebration of → Adam & Eve */}
      <header
        ref={headerRef}
        className="relative z-20 flex min-h-[clamp(268px,72cqw,332px)] w-full max-w-[min(94cqw,416px)] flex-col items-center justify-start pt-[clamp(1.35rem,3.6svh,2.35rem)] text-center select-none"
      >
        <motion.h2
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="m-0 font-[family-name:var(--font-rosemartin)] text-[clamp(25px,7.0cqw,33px)] font-normal leading-[1.08] tracking-[0.02em] text-[#781B2E] whitespace-nowrap"
          style={{ textShadow: '0 1px 10px rgba(255, 246, 236, 0.72)' }}
        >
          Save the Date
        </motion.h2>

        {/* Smooth height/opacity date reveal strictly between "Save the Date" and "For the wedding celebration of" */}
        <motion.div
          initial={false}
          animate={
            showHeaderDate
              ? { height: 'auto', opacity: 1, y: 0, marginTop: 14, marginBottom: 4 }
              : { height: 0, opacity: 0, y: 8, marginTop: 0, marginBottom: 0 }
          }
          transition={{
            duration: prefersReducedMotion ? 0.01 : 0.95,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={`flex w-full items-center justify-center ${
            showHeaderDate ? 'overflow-visible' : 'overflow-hidden'
          }`}
          aria-hidden={!showHeaderDate}
          aria-label={
            showHeaderDate
              ? `${weekdayText}, ${dateParts.day}${getOrdinalSuffix(dateParts.day)} ${monthTitleText} ${dateParts.year}`
              : undefined
          }
        >
          <SkyHeroDateCrest
            weekdayText={weekdayText}
            day={dateParts.day}
            month={dateParts.month}
            year={dateParts.year}
            timeLabel={dateParts.timeLabel}
          />
        </motion.div>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{
            duration: prefersReducedMotion ? 0.01 : 0.78,
            delay: prefersReducedMotion ? 0 : 0.08,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="save-date-serif m-0 mt-[clamp(16px,4.8cqw,24px)] whitespace-nowrap text-[clamp(14px,4.2cqw,18.5px)] font-semibold leading-[1.2] tracking-[0.015em] text-[#763747]"
          style={{ textShadow: '0 1px 10px rgba(255, 246, 236, 0.72)' }}
        >
          For the wedding celebration of
        </motion.p>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{
            duration: prefersReducedMotion ? 0.01 : 0.82,
            delay: prefersReducedMotion ? 0 : 0.16,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="m-0 mt-[clamp(4px,1.2cqw,8px)] font-[family-name:var(--font-corinthia)] text-[clamp(50px,15.4cqw,70px)] font-bold leading-[0.94] tracking-[0.008em] text-[#781B2E] whitespace-nowrap"
          style={{ textShadow: '0 1px 12px rgba(255, 246, 236, 0.68)' }}
        >
          {groomName} &amp; {brideName}
        </motion.p>
      </header>

      {/* Breathing sky & chapel vista spacer */}
      <div aria-hidden="true" className="min-h-[clamp(0.1rem,0.6svh,0.4rem)] w-full shrink" />

      {/* Lower-Middle Interactive Lotus Flower Stage + Touch Hint / Countdown Cards */}
      <div className="relative z-20 -mt-[clamp(18px,4svh,34px)] flex w-full flex-col items-center">
        {/* Flower Stage: fixed 3:2 (1536x1024) sized delicately to blend naturally into the lakeside scale */}
        <div
          ref={flowerStageRef}
          className="relative flex w-[min(64cqw,285px)] aspect-[1536/1024] items-center justify-center [container-type:inline-size]"
        >
          {/* Narrow antique-gold ambient ripple + low-opacity echo placed strictly behind pads & blooms */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[86.5%] z-[1] h-[19%] w-[84%] -translate-x-1/2 -translate-y-1/2"
          >
            <div className="save-date-water-ripple absolute left-1/2 top-1/2 h-full w-full rounded-[50%] border border-[#BD8542]/50" />
            <div className="save-date-water-ripple save-date-water-ripple--delayed absolute left-1/2 top-1/2 h-full w-full rounded-[50%] border border-[#BD8542]/24" />
          </div>

          {/* Bloom-triggered concentric narrow gold water ripple + low-opacity echo behind pads & flower */}
          <div
            ref={rippleBurstOneRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[86.5%] z-[1] h-[18%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-[#BD8542]/75"
          />
          <div
            ref={rippleBurstTwoRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[86.5%] z-[1] h-[20%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-[#BD8542]/36"
          />

          {/* Subtle grounding water shadow directly beneath lily pads */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[85.5%] z-[1] h-[15%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-[50%]"
            style={{
              background:
                'radial-gradient(ellipse at 50% 50%, rgba(118, 55, 71, 0.22) 0%, rgba(189, 133, 66, 0.1) 52%, transparent 78%)',
            }}
          />

          {/* Small warm sunlit reflection glow directly under the lotus waterline */}
          <div
            ref={waterReflectionGlowRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[86.5%] z-[1] h-[22%] w-[74%] -translate-x-1/2 -translate-y-1/3 rounded-[50%]"
            style={{
              background:
                'radial-gradient(ellipse at 50% 45%, rgba(255, 224, 162, 0.45) 0%, rgba(245, 198, 150, 0.2) 48%, rgba(255, 212, 152, 0) 76%)',
            }}
          />

          {/* Stationary lily-pads.png sibling strictly behind all three animated blooms, softly muted into water */}
          <img
            src={SAVE_DATE_ASSETS.lilyPads}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none absolute inset-0 z-[2] h-full w-full select-none object-contain opacity-[0.78]"
            style={{ filter: 'sepia(0.12) saturate(0.86) brightness(1.03)' }}
          />

          {/* Interactive accessible button containing aligned flower states + central cream petal date reveal */}
          <button
            type="button"
            onClick={handleBloomTrigger}
            disabled={isBlooming || isBloomed}
            aria-label={
              isBloomed
                ? `Wedding date revealed: ${dateParts.day} ${monthTitleText} ${dateParts.year}`
                : 'Tap the flower to bloom and reveal the wedding date'
            }
            aria-expanded={isBloomed}
            className={`group relative z-[3] h-full w-full appearance-none rounded-full border-0 bg-transparent p-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BD8542]/80 focus-visible:ring-offset-4 focus-visible:ring-offset-[#f7ded2] ${
              isBlooming || isBloomed ? 'cursor-default' : 'cursor-pointer'
            }`}
          >
            <div
              ref={flowerFloatRef}
              className={`relative isolate h-full w-full ${
                !isBloomed && !isBlooming && !prefersReducedMotion ? 'save-date-lotus-idle-float' : ''
              }`}
            >
              {/* Soft warm tip light launching right at bud tip (50% / 26%) */}
              <div
                ref={tipWarmGlowRef}
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[26%] z-[4] h-[26%] w-[26%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 50%, rgba(255, 250, 226, 0.92) 0%, rgba(255, 216, 134, 0.56) 44%, rgba(255, 212, 148, 0) 78%)',
                }}
              />

              {/* Gentle warm backlight glow behind open plaque center during reveal */}
              <div
                ref={centerWarmGlowRef}
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[54%] z-[1] h-[68%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0"
                style={{
                  background:
                    'radial-gradient(ellipse at 50% 52%, rgba(255, 246, 210, 0.72) 0%, rgba(255, 210, 148, 0.36) 42%, rgba(248, 178, 198, 0.16) 66%, rgba(255, 204, 138, 0) 82%)',
                }}
              />

              {/* Closed dewy lotus bud softened & feathered along waterline to blend with sunset lake */}
              <img
                ref={lotusClosedRef}
                src={SAVE_DATE_ASSETS.lotusClosed}
                alt="Closed pink lotus bud on dewy lily pads"
                draggable={false}
                className="pointer-events-none absolute inset-0 z-[2] h-full w-full select-none object-contain opacity-[0.85]"
                style={{
                  transformOrigin: '50% 86.5%',
                  filter: 'sepia(0.09) saturate(0.86) brightness(1.03) contrast(0.95)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, #000 0%, #000 81.5%, rgba(0, 0, 0, 0.58) 86%, transparent 90.5%)',
                  maskImage:
                    'linear-gradient(to bottom, #000 0%, #000 81.5%, rgba(0, 0, 0, 0.58) 86%, transparent 90.5%)',
                }}
              />

              {/* Open lotus centerpiece framing the central cream petal (aligned at 50% 86.5%) */}
              <img
                ref={lotusOpenRef}
                src={SAVE_DATE_ASSETS.lotusOpen}
                alt="Bloomed lotus centerpiece framing the wedding date"
                draggable={false}
                className="save-date-lotus-open-mask pointer-events-none absolute inset-0 z-[2] h-full w-full select-none object-contain opacity-0"
                style={{
                  transformOrigin: '50% 86.5%',
                  filter: 'sepia(0.06) saturate(0.9) brightness(1.02) contrast(0.97)',
                }}
              />

              {/* Final serene glowing open lotus settling harmoniously with sunset lake reflection */}
              <img
                ref={lotusFinalRef}
                src={SAVE_DATE_ASSETS.lotusFinalOpen}
                alt="Open glowing pink lotus floating on lily pads"
                draggable={false}
                className="pointer-events-none absolute inset-0 z-[2] h-full w-full select-none object-contain opacity-0"
                style={{
                  transformOrigin: '50% 86.5%',
                  filter: 'sepia(0.09) saturate(0.86) brightness(1.03) contrast(0.95)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, #000 0%, #000 81.5%, rgba(0, 0, 0, 0.58) 86%, transparent 90.5%)',
                  maskImage:
                    'linear-gradient(to bottom, #000 0%, #000 81.5%, rgba(0, 0, 0, 0.58) 86%, transparent 90.5%)',
                }}
              />

              {/* 3-line Wedding Date centered strictly via static flexbox bounds inside the cream lotus plaque */}
              <div className="pointer-events-none absolute inset-x-[27%] top-[22%] bottom-[31.5%] z-10 flex items-center justify-center select-none">
                <div
                  ref={dateLockupRef}
                  aria-hidden={!isBloomed}
                  className="flex w-full flex-col items-center justify-center text-center text-[#781B2E] opacity-0"
                >
                  <span
                    className="font-[family-name:var(--font-rosemartin)] text-[clamp(30px,13cqw,40px)] font-normal leading-[0.88] tracking-[-0.015em] text-[#781B2E] tabular-nums"
                    style={{ textShadow: '0 1px 0 rgba(255, 248, 240, 0.72)' }}
                  >
                    {dateParts.day}
                  </span>

                  <div className="mt-[clamp(3px,1.2cqw,5px)] flex items-center justify-center gap-[clamp(4px,1.6cqw,6px)]">
                    <PlaqueSparkStar />
                    <span
                      className="font-[family-name:var(--font-rosemartin)] text-[clamp(10px,4cqw,12.5px)] font-normal uppercase tracking-[0.22em] leading-none text-[#781B2E]"
                      style={{ textShadow: '0 1px 0 rgba(255, 248, 240, 0.72)' }}
                    >
                      {dateParts.month}
                    </span>
                    <PlaqueSparkStar />
                  </div>

                  <span
                    className="mt-[clamp(3px,1.2cqw,5px)] font-[family-name:var(--font-rosemartin)] text-[clamp(10.5px,4.2cqw,13px)] font-normal tracking-[0.20em] leading-none text-[#781B2E] tabular-nums"
                    style={{ textShadow: '0 1px 0 rgba(255, 248, 240, 0.72)' }}
                  >
                    {dateParts.year}
                  </span>
                </div>
              </div>
            </div>
          </button>
        </div>

        {/* Bottom Interaction Slot: "Tap to Bloom / The Date" -> Live 4-Card Countdown above Blush Bridge */}
        <div
          ref={countdownSlotRef}
          className="relative mt-2 flex min-h-[clamp(112px,31cqw,132px)] w-full max-w-[388px] items-center justify-center"
        >
          <AnimatePresence mode="wait">
            {!showCountdown ? (
              <motion.button
                key="bloom-hint"
                type="button"
                onClick={handleBloomTrigger}
                disabled={isBlooming || isBloomed}
                aria-label="Tap to bloom the lotus and reveal the wedding date"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={
                  prefersReducedMotion || !isInView
                    ? { opacity: 0.92, y: 0, transition: { duration: 0.25 } }
                    : {
                        opacity: [0.8, 1, 0.8],
                        y: 0,
                        transition: {
                          opacity: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
                          y: { duration: 0.45, ease: 'easeOut' },
                        },
                      }
                }
                exit={
                  prefersReducedMotion
                    ? { opacity: 0, transition: { duration: 0.01 } }
                    : { opacity: 0, y: -6, transition: { duration: 0.32, ease: 'easeOut' } }
                }
                className="flex cursor-pointer flex-col items-center border-0 bg-transparent p-1.5 text-center select-none focus:outline-none focus-visible:rounded-xl focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-[#BD8542]"
              >
                <TapHandRippleIcon />
                <div className="flex items-center justify-center gap-3.5">
                  <GoldenLeafSprig />
                  <span
                    className="save-date-serif block text-[clamp(11px,3.3cqw,13.5px)] font-semibold uppercase leading-[1.42] tracking-[0.24em] text-[#763747]"
                    style={{ textShadow: '0 1px 8px rgba(255, 246, 236, 0.72)' }}
                  >
                    Tap to Bloom
                    <br />
                    The Date
                  </span>
                  <GoldenLeafSprig mirrored />
                </div>
              </motion.button>
            ) : (
              <motion.div
                key="live-countdown"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0.01 : 0.75,
                  ease: [0.22, 1, 0.36, 1],
                }}
                aria-label="Live countdown to wedding day"
                className="flex w-full flex-col items-center select-none [container-type:inline-size]"
              >
                <div
                  aria-hidden="true"
                  className="mb-2 flex w-[84%] items-center justify-center gap-2.5"
                >
                  <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#BD8542]/80" />
                  <span
                    className="save-date-serif whitespace-nowrap pl-[0.26em] text-[clamp(9px,2.55cqw,11px)] font-semibold uppercase tracking-[0.26em] leading-none text-[#763747]"
                    style={{ textShadow: '0 1px 6px rgba(255, 246, 236, 0.72)' }}
                  >
                    Countdown Begins
                  </span>
                  <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#BD8542]/80" />
                </div>

                {/* 4 ornate scalloped antique-gold countdown cards */}
                <div className="grid w-full grid-cols-4 items-center gap-[clamp(6px,2cqw,10px)] px-1">
                  {countdownItems.map((unit) => (
                    <div
                      key={unit.label}
                      className="relative aspect-[100/88] w-full"
                    >
                      <CountdownCardFrame />
                      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-[6%]">
                        <span className="save-date-lining-nums text-[clamp(22px,8.2cqw,32px)] font-semibold leading-[0.92] text-[#781B2E]">
                          {unit.value}
                        </span>
                        <span className="save-date-serif mt-[8.5%] whitespace-nowrap text-[clamp(8px,2.55cqw,10.5px)] font-semibold uppercase tracking-[0.12em] leading-none text-[#763747]">
                          {unit.label}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <CountdownBottomDivider />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default SaveTheDate;
