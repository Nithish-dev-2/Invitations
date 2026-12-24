import type { CSSProperties } from 'react';

/** Normalized 903 × 2025 mobile-portrait coordinate system shared by all hero layers. */
export const HERO_CANVAS = {
  width: 903,
  height: 2025,
  aspectRatio: 903 / 2025,
  /** Uniform ~4.8% overscan margin protecting mobile tilt (±8–25px) and sway against empty edges. */
  overscanScale: 1.048,
} as const;

export const HERO_STAGE_STYLE: CSSProperties = {
  width: `calc(max(100cqw, ${(HERO_CANVAS.aspectRatio * 100).toFixed(4)}cqh) * ${HERO_CANVAS.overscanScale})`,
  height: `calc(max(100cqh, ${((1 / HERO_CANVAS.aspectRatio) * 100).toFixed(4)}cqw) * ${HERO_CANVAS.overscanScale})`,
};

export const HERO_ASSETS = {
  sky: '/invitation-24/assets/hero/01-sky.webp',
  clouds: '/invitation-24/assets/hero/01b-clouds.webp',
  temple: '/invitation-24/assets/hero/02-temple.webp',
  branches: '/invitation-24/assets/hero/03-branches.webp',
  entrance: '/invitation-24/assets/hero/05-entrance-detail.webp',
} as const;

/**
 * Pixel-calibrated geometry locking `05-entrance-detail.webp` onto `02-temple.webp`:
 * `05-entrance-detail` corresponds to crop `(283, 1134, 337, 756)` scaled 2.680× around `50.0% 89.3%`.
 */
export const DOORWAY_PIVOT = {
  matchOrigin: '50.0% 89.3%',
  matchScale: 2.68,
  /** Vanishing point at the distant recessed sanctuary arch inside the corridor. */
  vanishingFocusY: 0.762,
} as const;

/** Secondary mobile gyroscope / desktop pointer maximum tilt displacements (in px). */
export const TILT_DISPLACEMENTS = {
  sky: { x: 4, y: 2.5 },
  clouds: { x: 10, y: 5 },
  temple: { x: 8, y: 5 },
  branches: { x: 20, y: 12 },
  typography: { x: 4, y: 2.5 },
} as const;

export interface TempleCameraMetrics {
  viewW: number;
  viewH: number;
  stageW: number;
  stageH: number;
  /** Vertical pixel offset to align y=0 of the shared stage flush near viewport top (with 12px overscan safety). */
  topFlushY: number;
  /** Initial temple downward push keeping the kalasam finial cleanly below the bottom viewport edge. */
  templeHiddenY: number;
}

/** Computes responsive normalized pixel camera metrics for any viewport (320×568 through desktop portrait column). */
export function measureHeroCameraMetrics(viewW: number, viewH: number): TempleCameraMetrics {
  const safeW = Math.max(viewW, 280);
  const safeH = Math.max(viewH, 480);
  const baseW = Math.max(safeW, safeH * HERO_CANVAS.aspectRatio);
  const stageW = baseW * HERO_CANVAS.overscanScale;
  const stageH = stageW / HERO_CANVAS.aspectRatio;
  // Centered stage box top sits at (safeH - stageH) / 2; shifting by +((stageH - safeH)/2 - bleed) aligns branches cleanly at top
  const topBleedPx = Math.min(12, Math.max(4, (stageH - safeH) * 0.28));
  const topFlushY = Math.max(0, (stageH - safeH) / 2 - topBleedPx);
  // Temple finial starts at y = 638 / 2025 (~0.315) of stageH; park it just below visible viewport bottom
  const templeHiddenY = Math.max(
    stageH * 0.62,
    0.5 * stageH + 0.5 * safeH - 0.305 * stageH + 16,
  );
  return { viewW: safeW, viewH: safeH, stageW, stageH, topFlushY, templeHiddenY };
}

/**
 * Converts normalized camera focal target `focusY` [0..1], zoom `scale`, and temple vertical offset ratio
 * into exact CSS `y` (px) relative to `transformOrigin: '50% 50%'` inside the centered `stageW × stageH` frame.
 */
export function cameraFocusToY(
  stageH: number,
  scale: number,
  focusY: number,
  layerOffsetRatio = 0,
): number {
  return -(focusY - 0.5) * stageH * scale + layerOffsetRatio * stageH * scale;
}

function preloadAndDecode(src: string): Promise<void> {
  return new Promise((resolve) => {
    if (typeof Image === 'undefined') {
      resolve();
      return;
    }
    const img = new Image();
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      resolve();
    };
    const timer = window.setTimeout(finish, 4000);
    img.src = src;
    const handleReady = () => {
      window.clearTimeout(timer);
      if (typeof img.decode === 'function') {
        img.decode().then(finish, finish);
      } else {
        finish();
      }
    };
    if (img.complete && img.naturalWidth > 0) {
      handleReady();
      return;
    }
    img.onload = handleReady;
    img.onerror = () => {
      window.clearTimeout(timer);
      finish();
    };
  });
}

let heroWarmPromise: Promise<void> | null = null;
let heroAssetsDecoded = false;

/** Pre-warms and decodes every hero artwork sprite in the background without blocking mount. */
export function warmHeroAssets(): Promise<void> {
  if (heroAssetsDecoded) return Promise.resolve();
  if (!heroWarmPromise) {
    const urls = Object.values(HERO_ASSETS);
    heroWarmPromise = Promise.all(urls.map(preloadAndDecode)).then(() => {
      heroAssetsDecoded = true;
    });
  }
  return heroWarmPromise;
}

export function areHeroAssetsDecoded(): boolean {
  return heroAssetsDecoded;
}
