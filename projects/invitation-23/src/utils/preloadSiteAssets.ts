import romanticBoatImg from '../assets/romantic-wedding-boat-at-sunset.png';
import cleanBgImg from '../assets/opening/clean-background.png';
import boatFgImg from '../assets/opening/boat-foreground.png';
import waterMaskImg from '../assets/opening/water-mask.png';
import treeMaskImg from '../assets/opening/tree-mask.png';
import lowerMaskImg from '../assets/opening/lower-mask.png';
import pullRopeImg from '../assets/opening/pull-rope.png';
import openPetal01 from '../assets/opening/petal-01.png';
import openPetal02 from '../assets/opening/petal-02.png';
import openPetal03 from '../assets/opening/petal-03.png';
import openPetal04 from '../assets/opening/petal-04.png';
import openPetal05 from '../assets/opening/petal-05.png';
import openPetal06 from '../assets/opening/petal-06.png';
import sunsetTerraceBg from '../assets/sunset-terrace-bg.webp';
import lotusWeddingPlaqueImg from '../assets/lotus-wedding-plaque.png';

const ALL_SITE_IMAGE_URLS: readonly string[] = [
  // Opening living boat screen
  romanticBoatImg,
  cleanBgImg,
  boatFgImg,
  waterMaskImg,
  treeMaskImg,
  lowerMaskImg,
  pullRopeImg,
  openPetal01,
  openPetal02,
  openPetal03,
  openPetal04,
  openPetal05,
  openPetal06,
  // Hero section & wind particles
  '/invitation-23/assets/hero/bougainvillea-wedding-by-the-sunset-lake.png',
  '/invitation-23/assets/hero/flower-03.png',
  '/invitation-23/assets/hero/flower-06.png',
  '/invitation-23/assets/hero/petal-01.png',
  '/invitation-23/assets/hero/petal-02.png',
  '/invitation-23/assets/hero/petal-04.png',
  '/invitation-23/assets/hero/petal-05.png',
  '/invitation-23/assets/hero/petal-07.png',
  '/invitation-23/assets/hero/petal-08.png',
  '/invitation-23/assets/hero/petal-09.png',
  '/invitation-23/assets/hero/petal-10.png',
  '/invitation-23/assets/hero/petal-foreground.png',
  // Welcome Lantern & Family sections
  '/invitation-23/assets/welcome/garden-gate.webp',
  '/invitation-23/assets/welcome/pastel-floral-golden-oval-frame.webp',
  '/invitation-23/assets/welcome/ornate-antique-bronze-lantern-off.webp',
  '/invitation-23/assets/welcome/ornate-antique-brass-lantern-on.webp',
  '/invitation-23/images/family/ornate-floral-plaque.webp',
  lotusWeddingPlaqueImg,
  // Footer backdrop
  sunsetTerraceBg,
];

const SITE_AUDIO_URL = '/invitation-23/assets/music/extraordinary-moment.mp3';

function preloadImageWithTimeout(src: string, timeoutMs = 12000): Promise<void> {
  return new Promise((resolve) => {
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      resolve();
    };

    const timer = window.setTimeout(done, timeoutMs);
    const img = new Image();
    img.src = src;

    if (img.complete && img.naturalWidth > 0) {
      if (typeof img.decode === 'function') {
        img.decode().then(done, done);
      } else {
        done();
      }
      return;
    }

    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(done, done);
      } else {
        done();
      }
    };
    img.onerror = done;
  });
}

function preloadAudioWithTimeout(src: string, timeoutMs = 12000): Promise<void> {
  return new Promise((resolve) => {
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      resolve();
    };
    const timer = window.setTimeout(done, timeoutMs);

    fetch(src, { cache: 'force-cache' })
      .then((res) => (res.ok ? res.arrayBuffer() : undefined))
      .then(done)
      .catch(done);
  });
}

function preloadFontsWithTimeout(timeoutMs = 5000): Promise<void> {
  if (typeof document === 'undefined' || !document.fonts?.ready) {
    return Promise.resolve();
  }
  return Promise.race([
    document.fonts.ready.then(() => undefined),
    new Promise<void>((resolve) => window.setTimeout(resolve, timeoutMs)),
  ]);
}

/**
 * Preloads every active image, font, and audio file across the entire wedding website,
 * reporting exact 1–100% progress as each asset finishes.
 */
export function preloadAllSiteAssets(
  onProgress: (percent: number) => void,
): { promise: Promise<void>; cancel: () => void } {
  let cancelled = false;
  const tasks: Array<() => Promise<void>> = [
    ...ALL_SITE_IMAGE_URLS.map((url) => () => preloadImageWithTimeout(url)),
    () => preloadAudioWithTimeout(SITE_AUDIO_URL),
    () => preloadFontsWithTimeout(),
  ];

  const total = tasks.length;
  let completed = 0;

  if (!cancelled) {
    onProgress(1);
  }

  const promise = Promise.all(
    tasks.map((run) =>
      run().then(() => {
        if (cancelled) return;
        completed += 1;
        const pct = Math.max(1, Math.min(100, Math.round((completed / total) * 100)));
        onProgress(pct);
      }),
    ),
  ).then(() => undefined);

  return {
    promise,
    cancel: () => {
      cancelled = true;
    },
  };
}
