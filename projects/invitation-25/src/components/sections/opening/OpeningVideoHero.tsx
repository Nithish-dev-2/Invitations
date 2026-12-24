import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import compositingMeta from '../../../assets/hero/couple-compositing.json';
import greatVibesFontUrl from '../../../assets/fonts/great-vibes-latin-400-normal.woff2';
import { names } from '../../../config/content';
import { WEDDING_DETAILS } from '../../../config/details';
import { AmbientPetalsLayer } from '../../common/AmbientPetalsLayer';

interface OpeningVideoHeroProps {
  /** Skips directly to the completed final banner composition (e.g. ?open=true). */
  skipToEnd?: boolean;
  /** Called immediately on Tap to Open inside user gesture so audio unlocks on iOS/Android. */
  onUnlockAudio: () => void;
  /** Fired once the opening sequence completes or is skipped so main scroll sections unlock. */
  onHeroReady: () => void;
  /** Scrolls smoothly down into the Sacred Blessing & Announcement section. */
  onScrollNext: () => void;
}

type StageState = 'closed' | 'playing' | 'ended';

interface CompositingMeta {
  fps: number;
  width: number;
  height: number;
  startFrame: number;
  fadeStartFrame: number;
  endFrame: number;
  plateRect: { x: number; y: number; w: number; h: number };
  coupleRect: { x: number; y: number; w: number; h: number };
  doorPoly121: number[][];
  frames: Record<string, { m96: number[]; m121: number[] }>;
}

const META = compositingMeta as CompositingMeta;

function lerpMatrix(a: number[], b: number[], t: number): [number, number, number, number, number, number] {
  // Affine 2x3 row-major: [m00, m01, tx, m10, m11, ty]
  // Canvas setTransform expects (a=m00, b=m10, c=m01, d=m11, e=tx, f=ty)
  const m00 = a[0] + (b[0] - a[0]) * t;
  const m01 = a[1] + (b[1] - a[1]) * t;
  const tx = a[2] + (b[2] - a[2]) * t;
  const m10 = a[3] + (b[3] - a[3]) * t;
  const m11 = a[4] + (b[4] - a[4]) * t;
  const ty = a[5] + (b[5] - a[5]) * t;
  return [m00, m10, m01, m11, tx, ty];
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Stage 1 — Opening Pink Kankotri Book & Corrected Video Hero:
 * - Initial state: Full-screen paused frame 0 (closed pink book with gold Ganesha) + "Tap to Open".
 * - On tap: Plays the supplied opening video inline without controls or looping.
 * - Localized couple reveal fix (F96..F121 / 4.00s..5.04s): Masks the rising couple inside the
 *   temple doorway with the clean pre-entrance F96 background plate and fades the stationary
 *   extracted couple from 0% -> 100% opacity in lockstep with the camera pull-back.
 * - Final hold: Freezes cleanly on the final frame, unfurls "Karrthik & Kirbantnie" inside the
 *   dove-held parchment banner, and reveals the Scroll prompt.
 */
export const OpeningVideoHero: React.FC<OpeningVideoHeroProps> = ({
  skipToEnd = false,
  onUnlockAudio,
  onHeroReady,
  onScrollNext,
}) => {
  const reduced = Boolean(useReducedMotion());
  const [stage, setStage] = useState<StageState>(skipToEnd ? 'ended' : 'closed');
  const [bannerVisible, setBannerVisible] = useState(skipToEnd);
  const [bannerFontReady, setBannerFontReady] = useState(() =>
    typeof document !== 'undefined' && 'fonts' in document
      ? document.fonts.check('400 47px "Great Vibes"', names)
      : true,
  );
  const [scrollCueVisible, setScrollCueVisible] = useState(skipToEnd);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scratchCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const doorMaskCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const bgPlateImgRef = useRef<HTMLImageElement | null>(null);
  const coupleFgImgRef = useRef<HTMLImageElement | null>(null);

  const rvfcHandleRef = useRef<number | null>(null);
  const rafHandleRef = useRef<number | null>(null);
  const bannerShownRef = useRef(skipToEnd);
  const heroCompletedRef = useRef(skipToEnd);

  // Preload clean plate, transparent couple PNG, and feathered doorway mask offscreen once
  useEffect(() => {
    const plateImg = new Image();
    plateImg.decoding = 'async';
    const onPlateLoad = () => {
      bgPlateImgRef.current = plateImg;
    };
    plateImg.onload = onPlateLoad;
    plateImg.src = WEDDING_DETAILS.assets.coupleBgPlate;
    if (plateImg.complete && plateImg.naturalWidth > 0) onPlateLoad();

    const coupleImg = new Image();
    coupleImg.decoding = 'async';
    const onCoupleLoad = () => {
      coupleFgImgRef.current = coupleImg;
    };
    coupleImg.onload = onCoupleLoad;
    coupleImg.src = WEDDING_DETAILS.assets.coupleFg;
    if (coupleImg.complete && coupleImg.naturalWidth > 0) onCoupleLoad();

    // Build feathered doorway mask canvas once in 720x1280 space (cropped to [220..510, 515..915])
    const maskCanvas = document.createElement('canvas');
    maskCanvas.width = 720;
    maskCanvas.height = 1280;
    const mctx = maskCanvas.getContext('2d');
    if (mctx) {
      mctx.clearRect(0, 0, 720, 1280);
      mctx.save();
      mctx.shadowColor = '#ffffff';
      mctx.shadowBlur = 10;
      mctx.fillStyle = '#ffffff';
      mctx.beginPath();
      META.doorPoly121.forEach(([px, py], idx) => {
        if (idx === 0) mctx.moveTo(px, py);
        else mctx.lineTo(px, py);
      });
      mctx.closePath();
      mctx.fill();
      // Second inner fill guarantees solid opaque center inside feathered border
      mctx.shadowBlur = 0;
      mctx.fill();
      mctx.restore();
      doorMaskCanvasRef.current = maskCanvas;
    }

    const scratch = document.createElement('canvas');
    scratch.width = 720;
    scratch.height = 1280;
    scratchCanvasRef.current = scratch;
  }, []);

  // Eagerly fetch & decode hero display fonts on mount so banner names never flash serif on reveal
  useEffect(() => {
    if (typeof document === 'undefined' || !('fonts' in document)) {
      setBannerFontReady(true);
      return;
    }
    let alive = true;
    const markReady = () => {
      if (alive) setBannerFontReady(true);
    };
    const safetyTimer = window.setTimeout(markReady, 1500);

    const loadBannerFonts = async () => {
      try {
        await document.fonts.ready;
        const loaded = await document.fonts.load('400 47px "Great Vibes"', names);
        if (loaded.length === 0 && !document.fonts.check('400 47px "Great Vibes"', names)) {
          const face = new FontFace('Great Vibes', `url(${greatVibesFontUrl})`, {
            weight: '400',
            style: 'normal',
            display: 'block',
          });
          await face.load();
          document.fonts.add(face);
        }
        await Promise.allSettled([
          document.fonts.load('400 47px "Candlescript"', names),
          document.fonts.load('600 12px "CinzelLocal"'),
        ]);
      } catch {
        // Safety fallback allows reveal even if font loading errors
      } finally {
        window.clearTimeout(safetyTimer);
        markReady();
      }
    };

    void loadBannerFonts();
    return () => {
      alive = false;
      window.clearTimeout(safetyTimer);
    };
  }, []);

  useEffect(() => {
    if (skipToEnd) {
      onHeroReady();
    }
  }, [skipToEnd, onHeroReady]);

  const stopSyncLoop = useCallback(() => {
    const video = videoRef.current as (HTMLVideoElement & {
      cancelVideoFrameCallback?: (handle: number) => void;
    }) | null;
    if (video && rvfcHandleRef.current !== null && video.cancelVideoFrameCallback) {
      video.cancelVideoFrameCallback(rvfcHandleRef.current);
    }
    rvfcHandleRef.current = null;
    if (rafHandleRef.current !== null) {
      cancelAnimationFrame(rafHandleRef.current);
      rafHandleRef.current = null;
    }
  }, []);

  /** Composites current video frame + localized stationary couple fade-in during F96..F121 */
  const renderCompositedFrame = useCallback((mediaTimeSec: number) => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || video.readyState < 2) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 1. Draw untouched original video frame
    ctx.globalAlpha = 1;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(video, 0, 0, META.width, META.height);

    // 2. Apply localized couple correction ONLY during [F96..F121] (4.00s..5.04s)
    const f = mediaTimeSec * META.fps;
    if (f >= META.startFrame - 0.5 && f <= META.endFrame + 0.35) {
      const fClamped = Math.max(META.startFrame, Math.min(META.endFrame, f));
      const f0 = Math.floor(fClamped);
      const f1 = Math.min(META.endFrame, f0 + 1);
      const frac = fClamped - f0;

      const entry0 = META.frames[String(f0)];
      const entry1 = META.frames[String(f1)];
      const plateImg = bgPlateImgRef.current;
      const coupleImg = coupleFgImgRef.current;
      const doorMask = doorMaskCanvasRef.current;
      const scratch = scratchCanvasRef.current;

      if (entry0 && entry1 && plateImg && doorMask && scratch) {
        const t96 = lerpMatrix(entry0.m96, entry1.m96, frac);
        const t121 = lerpMatrix(entry0.m121, entry1.m121, frac);

        // Hide rising couple silhouette inside feathered doorway region
        const hideWeight = f <= 119 ? 1 : Math.max(0, (META.endFrame - f) / 2);
        if (hideWeight > 0.005) {
          const sctx = scratch.getContext('2d');
          if (sctx) {
            sctx.globalCompositeOperation = 'source-over';
            sctx.globalAlpha = 1;
            sctx.setTransform(1, 0, 0, 1, 0, 0);
            sctx.clearRect(200, 500, 320, 440);

            sctx.setTransform(...t96);
            sctx.drawImage(
              plateImg,
              META.plateRect.x,
              META.plateRect.y,
              META.plateRect.w,
              META.plateRect.h,
            );

            sctx.globalCompositeOperation = 'destination-in';
            sctx.setTransform(...t121);
            sctx.drawImage(doorMask, 0, 0);

            ctx.save();
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.globalAlpha = hideWeight;
            ctx.drawImage(scratch, 200, 500, 320, 440, 200, 500, 320, 440);
            ctx.restore();
          }
        }

        // Smoothly fade stationary extracted bride & groom 0% -> 100% locked to temple steps
        const coupleAlpha = smoothstep(META.fadeStartFrame, META.endFrame, f);
        if (coupleAlpha > 0.004 && coupleImg) {
          ctx.save();
          ctx.setTransform(...t121);
          ctx.globalAlpha = coupleAlpha;
          ctx.drawImage(
            coupleImg,
            META.coupleRect.x,
            META.coupleRect.y,
            META.coupleRect.w,
            META.coupleRect.h,
          );
          ctx.restore();
        }
      }
    }

    // 3. Trigger dove-banner calligraphy reveal once banner finishes settling (~8.15s)
    if (mediaTimeSec >= 8.15 && !bannerShownRef.current) {
      bannerShownRef.current = true;
      setBannerVisible(true);
    }
  }, []);

  const startSyncLoop = useCallback(() => {
    stopSyncLoop();
    const video = videoRef.current as (HTMLVideoElement & {
      requestVideoFrameCallback?: (cb: (now: number, meta: { mediaTime: number }) => void) => number;
    }) | null;
    if (!video) return;

    if (video.requestVideoFrameCallback) {
      const onFrame = (_now: number, meta: { mediaTime: number }) => {
        renderCompositedFrame(meta.mediaTime);
        if (!video.ended && !video.paused) {
          rvfcHandleRef.current = video.requestVideoFrameCallback!(onFrame);
        }
      };
      rvfcHandleRef.current = video.requestVideoFrameCallback(onFrame);
    } else {
      const onRaf = () => {
        renderCompositedFrame(video.currentTime);
        if (!video.ended && !video.paused) {
          rafHandleRef.current = requestAnimationFrame(onRaf);
        }
      };
      rafHandleRef.current = requestAnimationFrame(onRaf);
    }
  }, [renderCompositedFrame, stopSyncLoop]);

  const finishHeroSequence = useCallback(() => {
    stopSyncLoop();
    bannerShownRef.current = true;
    setBannerVisible(true);
    setStage('ended');
    if (!heroCompletedRef.current) {
      heroCompletedRef.current = true;
      onHeroReady();
      window.setTimeout(() => setScrollCueVisible(true), 320);
    }
  }, [onHeroReady, stopSyncLoop]);

  const handleOpenTap = useCallback(() => {
    if (stage !== 'closed') return;
    onUnlockAudio();

    if (reduced) {
      finishHeroSequence();
      return;
    }

    const video = videoRef.current;
    if (!video) {
      finishHeroSequence();
      return;
    }

    setStage('playing');
    video.currentTime = 0;
    const playPromise = video.play();
    startSyncLoop();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Fallback smoothly if autoplay policy ever blocks inline playback
        finishHeroSequence();
      });
    }
  }, [finishHeroSequence, onUnlockAudio, reduced, stage, startSyncLoop]);

  useEffect(() => {
    return () => stopSyncLoop();
  }, [stopSyncLoop]);

  return (
    <section
      aria-label={`Opening Wedding Invitation of ${names}`}
      className="relative h-[100dvh] w-full overflow-hidden bg-[#2b0912] select-none"
    >
      {/* Pixel-locked 9:16 stage so banner calligraphy stays aligned across all phone ratios */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ width: 'max(100%, 56.25dvh)', aspectRatio: '9 / 16' }}
      >
        {/* Inline preloaded video source (kept visually synced into the compositor canvas) */}
        <video
          ref={videoRef}
          src={WEDDING_DETAILS.assets.introVideo}
          poster={WEDDING_DETAILS.assets.introPoster}
          preload="auto"
          muted
          playsInline
          disablePictureInPicture
          controls={false}
          onEnded={finishHeroSequence}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0"
        />

        {/* Base initial frame (F0 closed pink book with Ganesha) */}
        {stage === 'closed' && (
          <img
            src={WEDDING_DETAILS.assets.introPoster}
            alt="Closed pink South Indian wedding invitation book embossed with golden Lord Ganesha"
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        )}

        {/* Frame-locked composited canvas during active video playback */}
        <canvas
          ref={canvasRef}
          width={META.width}
          height={META.height}
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover object-center ${stage === 'playing' ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
        />

        {/* Final preserved end-frame artwork (no black screen, no restart) */}
        <img
          src={WEDDING_DETAILS.assets.introEnd}
          alt={`Pop-up South Indian temple wedding book scene with ${names} beneath floral mandap and white doves`}
          draggable={false}
          className={`absolute inset-0 h-full w-full object-cover object-center ${stage === 'ended' ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
        />

        {/* Dove-Held Banner Calligraphy Overlay aligned strictly to the curved parchment ribbon */}
        <AnimatePresence>
          {bannerVisible && bannerFontReady && (
            <motion.div
              initial={reduced ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: reduced ? 0.01 : 1.05, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: '50% 30.8%' }}
              className="pointer-events-none absolute inset-0 z-20"
            >
              <svg
                viewBox="0 0 720 1280"
                preserveAspectRatio="xMidYMid slice"
                className="h-full w-full overflow-visible"
              >
                <defs>
                  <path id="hero-banner-arc" d="M 132,375.3 Q 352,441.7 572,379.7" />
                  <filter id="banner-ink-glow" x="-15%" y="-25%" width="130%" height="150%">
                    <feDropShadow dx="0" dy="0.9" stdDeviation="0.8" floodColor="#fff8e6" floodOpacity="0.82" />
                  </filter>
                </defs>
                <text
                  fill="#56061a"
                  stroke="#56061a"
                  strokeWidth="0.7"
                  paintOrder="stroke fill"
                  fontFamily="'Great Vibes', 'Candlescript', cursive"
                  fontSize="47"
                  letterSpacing="0.15"
                  textAnchor="middle"
                  filter="url(#banner-ink-glow)"
                >
                  <textPath href="#hero-banner-arc" startOffset="50%">
                    {names}
                  </textPath>
                </text>
              </svg>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Subtle ambient rose & jasmine petals over the held final scene */}
      {stage === 'ended' && <AmbientPetalsLayer count={14} />}

      {/* Initial Tap-to-Open Invitation Overlay */}
      <AnimatePresence>
        {stage === 'closed' && (
          <motion.div
            key="tap-overlay"
            initial={false}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.45, ease: 'easeOut' } }}
            className="absolute inset-0 z-30 flex flex-col items-center justify-end pb-[max(8.5dvh,env(safe-area-inset-bottom)+34px)]"
          >
            {/* Invisible full-card tap area so tapping anywhere on the pink book opens smoothly */}
            <button
              type="button"
              onClick={handleOpenTap}
              aria-label={`Tap to open ${names} wedding invitation`}
              className="absolute inset-0 cursor-pointer bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#f0c869]"
            />

            <div className="pointer-events-none relative z-10 flex w-full justify-center px-5">
              <div
                className="animate-tap-pulse relative flex w-[min(72%,276px)] items-center justify-center"
                style={{ aspectRatio: '960 / 206' }}
              >
                <img
                  src={WEDDING_DETAILS.assets.tapPlaque}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  className="h-full w-full object-contain drop-shadow-[0_6px_14px_rgba(38,6,12,0.34)]"
                />
                <span className="absolute inset-x-[18%] top-1/2 -translate-y-1/2 text-center font-[family-name:var(--font-cinzel)] text-[10.5px] font-semibold tracking-[0.24em] text-[#fae8c6]/90 uppercase drop-shadow-[0_1px_2px_rgba(38,4,10,0.72)] sm:text-[11px]">
                  Tap to Open
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Scroll Prompt once Hero Finishes — inline text + down arrow with no card */}
      <AnimatePresence>
        {scrollCueVisible && stage === 'ended' && (
          <motion.button
            type="button"
            onClick={onScrollNext}
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Scroll down to view wedding invitation details"
            className="absolute bottom-[max(1.05rem,env(safe-area-inset-bottom)+0.55rem)] left-1/2 z-30 inline-flex min-h-[44px] -translate-x-1/2 cursor-pointer flex-row items-center gap-1.5 bg-transparent px-4 py-2 text-[#fff6e2] drop-shadow-[0_1px_4px_rgba(32,6,12,0.85)] transition-opacity hover:opacity-85 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f0c869]"
          >
            <span className="font-[family-name:var(--font-cinzel)] text-[10.5px] font-semibold tracking-[0.28em] uppercase">
              Scroll
            </span>
            <ChevronDown className="animate-float-chevron h-3.5 w-3.5 shrink-0 stroke-[#f7dca1] stroke-[1.9]" />
          </motion.button>
        )}
      </AnimatePresence>
    </section>
  );
};
