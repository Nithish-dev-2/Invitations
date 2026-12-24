import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import romanticBoatImg from '../assets/romantic-wedding-boat-at-sunset.png';
import cleanBgImg from '../assets/opening/clean-background.png';
import boatFgImg from '../assets/opening/boat-foreground.png';
import waterMaskImg from '../assets/opening/water-mask.png';
import treeMaskImg from '../assets/opening/tree-mask.png';
import lowerMaskImg from '../assets/opening/lower-mask.png';
import { WEDDING_DETAILS } from '../weddingDetails';
import { preloadAllSiteAssets } from '../utils/preloadSiteAssets';
import { WaterShimmerLayer } from './WaterShimmerLayer';
import { FallingPetalsLayer } from './FallingPetalsLayer';
import { PullTasselCord } from './PullTasselCord';

interface OpeningBoatHeroProps {
  /** Triggers the smooth dissolve transition into the main wedding invitation. */
  onInvitationOpen?: () => void;
  /** Unlocks audio playback synchronously when the guest pulls or taps the opening cord. */
  onUnlockAudio?: () => void;
  isOpened: boolean;
}

type AssetStatus = 'loading' | 'ready' | 'error';

function preloadImage(
  src: string,
  onReady: () => void,
  onError: () => void,
): () => void {
  let cancelled = false;
  const img = new Image();
  img.src = src;

  const resolveReady = () => {
    if (!cancelled) onReady();
  };
  const resolveError = () => {
    if (!cancelled) onError();
  };

  img.onload = () => {
    if (typeof img.decode === 'function') {
      img.decode().then(resolveReady, resolveReady);
    } else {
      resolveReady();
    }
  };
  img.onerror = resolveError;

  return () => {
    cancelled = true;
  };
}

/**
 * Living Watercolor Opening Section for Invitation 23.
 * Preserves 100% horizontal painting visibility across tall mobile screens
 * (showing the entire pink canopy, bridal veil, boat, church & water lily)
 * and pairs a calligraphic left-to-right brush-stroke reveal with the falling silk rope.
 */
export const OpeningBoatHero: React.FC<OpeningBoatHeroProps> = ({
  onInvitationOpen,
  onUnlockAudio,
  isOpened,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const boatRef = useRef<HTMLImageElement>(null);
  const treeLayerRef = useRef<HTMLDivElement>(null);
  const reduced = Boolean(useReducedMotion());

  const [cleanBgStatus, setCleanBgStatus] = useState<AssetStatus>('loading');
  const [boatFgStatus, setBoatFgStatus] = useState<AssetStatus>('loading');
  const [waterMaskStatus, setWaterMaskStatus] = useState<AssetStatus>('loading');
  const [treeMaskStatus, setTreeMaskStatus] = useState<AssetStatus>('loading');
  const [lowerMaskStatus, setLowerMaskStatus] = useState<AssetStatus>('loading');
  const [loadProgress, setLoadProgress] = useState(1);
  const [allSiteAssetsReady, setAllSiteAssetsReady] = useState(false);

  // Preload every asset across the entire site (images, audio, fonts) & smoothly count 1 -> 100
  useEffect(() => {
    let active = true;
    let targetPct = 1;
    let currentPct = 1;
    let assetsSettled = false;
    let rafId = 0;
    const startedAt = typeof performance !== 'undefined' ? performance.now() : 0;

    const loader = preloadAllSiteAssets((pct) => {
      targetPct = Math.max(targetPct, pct);
    });

    loader.promise.then(() => {
      assetsSettled = true;
      targetPct = 100;
    });

    if (reduced) {
      loader.promise.then(() => {
        if (!active) return;
        setLoadProgress(100);
        setAllSiteAssetsReady(true);
      });
      return () => {
        active = false;
        loader.cancel();
      };
    }

    const tick = () => {
      if (!active) return;
      const elapsed = (typeof performance !== 'undefined' ? performance.now() : 0) - startedAt;
      // Ensure graceful 1->100 readability (~650ms minimum sweep even from warm cache)
      const timeCap = assetsSettled ? Math.min(100, Math.round((elapsed / 650) * 100)) : targetPct;
      const desired = Math.min(targetPct, Math.max(1, timeCap));

      if (currentPct < desired) {
        currentPct = Math.min(desired, currentPct + Math.max(1, Math.ceil((desired - currentPct) * 0.22)));
        setLoadProgress(currentPct);
      }

      if (assetsSettled && currentPct >= 100) {
        setLoadProgress(100);
        setAllSiteAssetsReady(true);
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      loader.cancel();
    };
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;

    const cleanups = [
      preloadImage(
        cleanBgImg,
        () => setCleanBgStatus('ready'),
        () => setCleanBgStatus('error'),
      ),
      preloadImage(
        boatFgImg,
        () => setBoatFgStatus('ready'),
        () => setBoatFgStatus('error'),
      ),
      preloadImage(
        waterMaskImg,
        () => setWaterMaskStatus('ready'),
        () => setWaterMaskStatus('error'),
      ),
      preloadImage(
        treeMaskImg,
        () => setTreeMaskStatus('ready'),
        () => setTreeMaskStatus('error'),
      ),
      preloadImage(
        lowerMaskImg,
        () => setLowerMaskStatus('ready'),
        () => setLowerMaskStatus('error'),
      ),
    ];

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [reduced]);

  const canAnimateBoat =
    !reduced && cleanBgStatus === 'ready' && boatFgStatus === 'ready';
  const canAnimateWater = !reduced && waterMaskStatus === 'ready';
  const canAnimateTree =
    canAnimateBoat && treeMaskStatus === 'ready' && lowerMaskStatus === 'ready';

  // Signature Opening reveal: runs once loading finishes (1 -> 100) to brush-reveal "You're invited."
  useLayoutEffect(() => {
    if (!allSiteAssetsReady) return;
    const stage = stageRef.current;
    if (!stage) return;

    const ctx = gsap.context(() => {
      const scriptEl = stage.querySelector<HTMLElement>('[data-opening-reveal="script"]');
      const subEl = stage.querySelector<HTMLElement>('[data-opening-reveal="subtitle"]');

      if (reduced) {
        gsap.set([scriptEl, subEl], {
          clearProps: 'all',
          opacity: 1,
          x: 0,
          y: 0,
          clipPath: 'none',
        });
        return;
      }

      const tl = gsap.timeline();

      if (scriptEl) {
        tl.fromTo(
          scriptEl,
          {
            opacity: 0.12,
            x: -8,
            clipPath: 'inset(-28% 100% -28% -12%)',
          },
          {
            opacity: 1,
            x: 0,
            clipPath: 'inset(-28% -12% -28% -12%)',
            duration: 1.32,
            ease: 'power2.inOut',
          },
          0.18,
        );

        // Soft sunlit pearl sheen along the freshly painted burgundy script
        tl.to(
          scriptEl,
          {
            keyframes: [
              {
                textShadow:
                  '0 0 22px rgba(255, 240, 214, 0.92), 0 1px 16px rgba(255, 238, 240, 0.78)',
                duration: 0.35,
              },
              {
                textShadow: '0 1px 16px rgba(255, 238, 240, 0.72)',
                duration: 0.55,
              },
            ],
          },
          1.28,
        );
      }

      if (subEl) {
        tl.fromTo(
          subEl,
          { opacity: 0, letterSpacing: '0.44em', y: 4 },
          {
            opacity: 1,
            letterSpacing: '0.25em',
            y: 0,
            duration: 0.92,
            ease: 'power2.out',
          },
          0.84,
        );
      }
    }, stage);

    return () => ctx.revert();
  }, [allSiteAssetsReady, reduced]);

  // Living buoyancy motion for the unified boat, couple, flowers & canopy foreground
  useLayoutEffect(() => {
    const boatEl = boatRef.current;
    if (!boatEl || !canAnimateBoat) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        boatEl,
        { y: -2.0 },
        {
          y: 2.0,
          duration: 2.9,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        },
      );

      gsap.fromTo(
        boatEl,
        { x: -0.6 },
        {
          x: 0.6,
          duration: 4.1,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        },
      );

      gsap.fromTo(
        boatEl,
        { rotation: -0.42 },
        {
          rotation: 0.45,
          duration: 3.7,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        },
      );
    }, boatEl);

    return () => ctx.revert();
  }, [canAnimateBoat]);

  // Natural evening wind sway & sunlit dapple on the top-left bougainvillea tree
  useLayoutEffect(() => {
    const treeEl = treeLayerRef.current;
    if (!treeEl || !canAnimateTree) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        treeEl,
        { rotation: -0.6 },
        {
          rotation: 0.68,
          duration: 4.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        },
      );

      gsap.fromTo(
        treeEl,
        { skewX: -0.55, x: -1.2, y: -0.8 },
        {
          skewX: 0.6,
          x: 1.8,
          y: 1.6,
          duration: 5.7,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        },
      );

      const treeSun = treeEl.querySelector<HTMLElement>('[data-tree-sun]');
      if (treeSun) {
        gsap.fromTo(
          treeSun,
          { xPercent: -4, yPercent: -2, opacity: 0.16 },
          {
            xPercent: 5,
            yPercent: 3,
            opacity: 0.36,
            duration: 5.2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          },
        );
      }
    }, treeEl);

    return () => ctx.revert();
  }, [canAnimateTree]);

  const handleOpenFlow = () => {
    onInvitationOpen?.();
  };

  return (
    <section
      id="opening"
      aria-label="Pull the tassel rope to open the wedding invitation"
      className="relative isolate grid min-h-screen supports-[height:100svh]:min-h-[100svh] w-full place-items-center overflow-hidden bg-transparent"
    >
      <div
        ref={stageRef}
        className="relative aspect-9/16 w-[min(100%,56.25vh)] supports-[height:100dvh]:w-[min(100%,56.25dvh)] overflow-hidden [container-type:size] shadow-[26px_0_58px_-18px_rgba(128,44,68,0.18),-26px_0_58px_-18px_rgba(128,44,68,0.18)] portrait-tall:h-dvh portrait-tall:w-full portrait-tall:aspect-auto portrait-tall:shadow-none"
      >
        {/* Exact 941:1672 scene canvas clipped slightly (1.02 scale) so sway shows zero edge seams */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-[1] h-[max(100cqh,177.6833cqw)] w-[max(100cqw,56.2799cqh)] -translate-x-1/2 -translate-y-1/2">
          <div className="relative h-full w-full scale-[1.02] origin-center">
            {canAnimateBoat ? (
              <>
                {canAnimateTree ? (
                  <>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(160deg, rgb(252,201,200) 0%, rgb(250,193,204) 48%, rgb(244,191,204) 100%)',
                      }}
                    />

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        maskImage: `url(${lowerMaskImg})`,
                        WebkitMaskImage: `url(${lowerMaskImg})`,
                        maskSize: '100% 100%',
                        WebkitMaskSize: '100% 100%',
                        maskRepeat: 'no-repeat',
                        WebkitMaskRepeat: 'no-repeat',
                        maskMode: 'alpha',
                      }}
                    >
                      <img
                        src={cleanBgImg}
                        alt="Sunset lagoon landscape with coastal church, palm trees, and pastel pink sky"
                        draggable={false}
                        decoding="async"
                        className="pointer-events-none block h-full w-full select-none object-fill"
                      />
                    </div>

                    <div
                      ref={treeLayerRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-[1] will-change-transform"
                      style={{ transformOrigin: '0% 0%' }}
                    >
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          maskImage: `url(${treeMaskImg})`,
                          WebkitMaskImage: `url(${treeMaskImg})`,
                          maskSize: '100% 100%',
                          WebkitMaskSize: '100% 100%',
                          maskRepeat: 'no-repeat',
                          WebkitMaskRepeat: 'no-repeat',
                          maskMode: 'alpha',
                        }}
                      >
                        <img
                          src={cleanBgImg}
                          alt=""
                          draggable={false}
                          decoding="async"
                          className="pointer-events-none block h-full w-full select-none object-fill"
                        />
                        <div
                          data-tree-sun
                          className="pointer-events-none absolute left-[-6%] top-[-4%] h-[28%] w-[68%] rounded-full bg-[radial-gradient(ellipse_at_45%_45%,rgba(255,244,218,0.68)_0%,rgba(255,212,218,0.22)_52%,rgba(255,212,218,0)_80%)] mix-blend-screen will-change-[transform,opacity]"
                        />
                      </div>
                    </div>
                  </>
                ) : (
                  <img
                    src={cleanBgImg}
                    alt="Sunset lagoon landscape with coastal church, palm trees, and pastel pink sky"
                    draggable={false}
                    decoding="async"
                    className="pointer-events-none absolute inset-0 block h-full w-full select-none object-fill"
                  />
                )}

                <WaterShimmerLayer
                  waterMaskSrc={waterMaskImg}
                  cleanBgSrc={cleanBgImg}
                  isMaskReady={canAnimateWater}
                  reducedMotion={reduced}
                />

                <img
                  ref={boatRef}
                  src={boatFgImg}
                  alt="Bride and groom standing together in a floral pink wooden boat beneath a sunlit pink canopy"
                  draggable={false}
                  decoding="async"
                  className="pointer-events-none absolute inset-0 z-[3] block h-full w-full select-none object-fill will-change-transform"
                  style={{ transformOrigin: '24% 76%' }}
                />
              </>
            ) : (
              <>
                <img
                  src={romanticBoatImg}
                  alt="Bride and groom in a flower-adorned boat gazing across sunset waters toward a coastal church framed by pink bougainvillea"
                  draggable={false}
                  decoding="async"
                  className="pointer-events-none absolute inset-0 block h-full w-full select-none object-fill"
                />

                <WaterShimmerLayer
                  waterMaskSrc={waterMaskImg}
                  isMaskReady={canAnimateWater}
                  reducedMotion={reduced}
                />
              </>
            )}
          </div>
        </div>

        {/* Continuous falling painted bougainvillea petals from the top-left corner */}
        <FallingPetalsLayer stageRef={stageRef} reducedMotion={reduced} />

        {/* Preloader in the hero text slot (no card): same-row uppercase serif LOADING ... 1-100, swapped for "You're invited." & rope drop at 100 */}
        <div className="pointer-events-none absolute left-[44.5%] top-[19.8%] z-[10] grid w-[72cqw] -translate-x-1/2 grid-cols-1 grid-rows-1 justify-items-center text-center text-[#98163E]">
          <AnimatePresence>
            {!allSiteAssetsReady ? (
              <motion.div
                key="opening-preloader"
                role="status"
                aria-live="polite"
                aria-label={`Loading wedding invitation ${loadProgress}%`}
                initial={reduced ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: reduced ? 0.01 : 0.24, ease: 'easeOut' }}
                className="col-start-1 row-start-1 flex translate-x-[4.5cqw] flex-row items-baseline justify-center gap-[3.2cqw] pt-[5.6cqw] whitespace-nowrap text-center"
              >
                <span className="font-['Cormorant_Garamond',Georgia,serif] text-[clamp(1.32rem,5.9cqw,2.1rem)] font-semibold uppercase leading-none tracking-[0.2em] text-[#98163E] [text-shadow:0_1px_14px_rgba(255,238,240,0.9)]">
                  LOADING ...
                </span>
                <span className="inline-flex min-w-[14.5cqw] items-baseline justify-start font-['Cormorant_Garamond',Georgia,serif] font-semibold tabular-nums text-[#98163E] [text-shadow:0_1px_16px_rgba(255,238,240,0.9)]">
                  <span className="text-[clamp(1.95rem,8.6cqw,3.1rem)] leading-none tracking-[0.02em]">
                    {loadProgress}
                  </span>
                  <span className="ml-[0.1em] text-[clamp(1.1rem,4.7cqw,1.65rem)] leading-none opacity-85">
                    %
                  </span>
                </span>
              </motion.div>
            ) : (
              <header key="opening-header" className="col-start-1 row-start-1 w-[72cqw]">
                <h1 className="m-0 flex flex-col items-center font-normal">
                  <span
                    data-opening-reveal="script"
                    className="block font-corinthia text-[17cqw] font-normal leading-[0.94] tracking-[0.005em] whitespace-nowrap [text-shadow:0_1px_16px_rgba(255,238,240,0.72)] will-change-[transform,opacity,clip-path]"
                  >
                    {WEDDING_DETAILS.opening.titleScript}
                  </span>
                  <span
                    data-opening-reveal="subtitle"
                    className="mt-[1.6cqw] block font-['Cormorant_Garamond',Georgia,serif] text-[3.7cqw] font-semibold uppercase leading-[1.2] tracking-[0.25em] whitespace-nowrap [text-shadow:0_1px_12px_rgba(255,238,240,0.75)] will-change-[transform,opacity]"
                  >
                    {WEDDING_DETAILS.opening.subtitle}
                  </span>
                </h1>
              </header>
            )}
          </AnimatePresence>
        </div>

        {/* Framer Motion interactive drop-in, swaying & draggable pull rope (armed once 100% loaded) */}
        <PullTasselCord
          onOpenTrigger={handleOpenFlow}
          onUnlockAudio={onUnlockAudio}
          isOpened={isOpened}
          canDrop={allSiteAssetsReady}
          reducedMotion={reduced}
          dropDelayMs={reduced ? 0 : 180}
        />
      </div>
    </section>
  );
};
