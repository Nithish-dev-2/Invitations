import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import '../temple-hero.css';
import { areHeroAssetsDecoded, warmHeroAssets } from './heroConfig';
import { ParallaxScene } from './ParallaxScene';
import { HeroTypography } from './HeroTypography';
import { useDeviceParallax } from './useDeviceParallax';
import { useHeroScroll } from './useHeroScroll';

export interface TempleHeroProps {
  groomName?: string;
  brideName?: string;
}

/**
 * Scroll-controlled 5-stage cinematic temple approach hero for Karthik & Ananya.
 * Typography reveals immediately upon landing (before scroll starts), and all falling petals are removed.
 */
export const TempleHero: React.FC<TempleHeroProps> = ({
  groomName = 'Karthik',
  brideName = 'Ananya',
}) => {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [assetsReady, setAssetsReady] = useState(areHeroAssetsDecoded);

  const pinTargetRef = useRef<HTMLDivElement>(null);

  // Scroll-scrubbed depth wrappers
  const skyScrollRef = useRef<HTMLDivElement>(null);
  const cloudsScrollRef = useRef<HTMLDivElement>(null);
  const templeScrollRef = useRef<HTMLDivElement>(null);
  const entranceOverlayRef = useRef<HTMLDivElement>(null);
  const corridorGlowRef = useRef<HTMLDivElement>(null);
  const branchesScrollRef = useRef<HTMLDivElement>(null);
  const uiScrollRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const transitionVeilRef = useRef<HTMLDivElement>(null);

  // Isolated mobile gyroscope / desktop cursor tilt wrappers
  const skyTiltRef = useRef<HTMLDivElement>(null);
  const cloudsTiltRef = useRef<HTMLDivElement>(null);
  const templeTiltRef = useRef<HTMLDivElement>(null);
  const branchesTiltRef = useRef<HTMLDivElement>(null);
  const uiTiltRef = useRef<HTMLDivElement>(null);

  // Continuous environmental animation wrappers
  const skyDriftRef = useRef<HTMLDivElement>(null);
  const cloudsDriftRef = useRef<HTMLDivElement>(null);
  const branchesSwayRef = useRef<HTMLDivElement>(null);
  const birdRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (areHeroAssetsDecoded()) {
      setAssetsReady(true);
      return;
    }
    let active = true;
    const safetyTimer = window.setTimeout(() => {
      if (active) setAssetsReady(true);
    }, 1800);

    warmHeroAssets().then(() => {
      if (!active) return;
      window.clearTimeout(safetyTimer);
      setAssetsReady(true);
    });

    return () => {
      active = false;
      window.clearTimeout(safetyTimer);
    };
  }, []);

  useEffect(() => {
    if (assetsReady) {
      ScrollTrigger.refresh();
    }
  }, [assetsReady]);

  const tiltRefs = useMemo(
    () => ({
      skyTiltRef,
      cloudsTiltRef,
      templeTiltRef,
      branchesTiltRef,
      uiTiltRef,
    }),
    [],
  );

  const scrollRefs = useMemo(
    () => ({
      pinTargetRef,
      skyScrollRef,
      skyDriftRef,
      cloudsScrollRef,
      cloudsDriftRef,
      templeScrollRef,
      entranceOverlayRef,
      corridorGlowRef,
      branchesScrollRef,
      branchesSwayRef,
      uiScrollRef,
      birdRefs,
      scrollHintRef,
      transitionVeilRef,
    }),
    [],
  );

  useDeviceParallax(pinTargetRef, tiltRefs, prefersReducedMotion);
  useHeroScroll(scrollRefs, prefersReducedMotion);

  return (
    <section
      aria-label={`Scenic scroll-driven temple approach for ${groomName} and ${brideName}`}
      className="relative w-full"
    >
      {/* 100dvh Pinned Viewport Canvas (~380dvh continuous scroll journey via ScrollTrigger) */}
      <div
        ref={pinTargetRef}
        className="relative h-[100dvh] w-full overflow-hidden bg-[#1e8ae6] select-none [container-type:size]"
      >
        <ParallaxScene
          assetsReady={assetsReady}
          prefersReducedMotion={prefersReducedMotion}
          skyScrollRef={skyScrollRef}
          skyTiltRef={skyTiltRef}
          skyDriftRef={skyDriftRef}
          cloudsScrollRef={cloudsScrollRef}
          cloudsTiltRef={cloudsTiltRef}
          cloudsDriftRef={cloudsDriftRef}
          templeScrollRef={templeScrollRef}
          templeTiltRef={templeTiltRef}
          entranceOverlayRef={entranceOverlayRef}
          corridorGlowRef={corridorGlowRef}
          branchesScrollRef={branchesScrollRef}
          branchesTiltRef={branchesTiltRef}
          branchesSwayRef={branchesSwayRef}
          birdRefs={birdRefs}
        />

        {/* HTML Editorial Typography & Calligraphy (z-[18]: in front of clouds, occluded behind rising z-20 temple) */}
        <HeroTypography
          groomName={groomName}
          brideName={brideName}
          assetsReady={assetsReady}
          uiScrollRef={uiScrollRef}
          uiTiltRef={uiTiltRef}
          prefersReducedMotion={prefersReducedMotion}
        />

        {/* Initial Stage 1 Scroll Cue (fades softly as soon as visitor scrolls) */}
        <div
          ref={scrollHintRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[max(1.75rem,env(safe-area-inset-bottom))] z-[60] flex flex-col items-center justify-center"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={assetsReady ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.75, delay: 0.25 }}
            className="flex flex-col items-center gap-1.5"
          >
            <span className="font-[family-name:var(--font-serif-editorial)] text-[11px] font-semibold uppercase tracking-[0.26em] text-[#294B27]/85 drop-shadow-[0_1px_6px_rgba(255,255,255,0.75)]">
              Scroll to Enter
            </span>
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="h-4 w-4 stroke-[#294B27]/80" />
            </motion.div>
          </motion.div>
        </div>

        {/* Seamless Sunlit Sandstone-Ivory Bridge Handover matching CourtyardWelcomeSection top tone (#fbf4e4) */}
        <div
          ref={transitionVeilRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[70] opacity-0 will-change-[opacity]"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, #fffef7 0%, #fcf6e8 56%, #fbf4e4 100%)',
          }}
        />
      </div>
    </section>
  );
};

export default TempleHero;
