import React, { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

interface WaterShimmerProps {
  /** Container used to pause animations cleanly when scrolled offscreen. */
  stageRef: React.RefObject<HTMLDivElement | null>;
  isActive: boolean;
  reducedMotion: boolean;
}

interface WaterGlintSpec {
  left: string;
  top: string;
  width: string;
  height: string;
  driftX: number;
  scaleXTo: number;
  minOpacity: number;
  maxOpacity: number;
  duration: number;
  seed: number;
  background: string;
}

// Four strictly bounded open-water regions verified clear of couple, veil, hands, boat, pillars & shore
const OPEN_WATER_ZONES = [
  {
    id: 'left-upper',
    left: '12%',
    top: '53.8%',
    width: '18%',
    height: '3.2%',
    mask: 'radial-gradient(ellipse 88% 80% at 52% 50%, black 35%, transparent 98%)',
  },
  {
    id: 'left-mid',
    left: '16%',
    top: '59.4%',
    width: '10.5%',
    height: '6.4%',
    mask: 'radial-gradient(ellipse 84% 80% at 50% 50%, black 35%, transparent 98%)',
  },
  {
    id: 'right-upper',
    left: '75.5%',
    top: '56.2%',
    width: '13.5%',
    height: '8.6%',
    mask: 'radial-gradient(ellipse 90% 88% at 50% 50%, black 42%, transparent 98%)',
  },
  {
    id: 'right-lower',
    left: '68.5%',
    top: '67.0%',
    width: '18.5%',
    height: '8.2%',
    mask: 'radial-gradient(ellipse 90% 88% at 52% 50%, black 42%, transparent 98%)',
  },
] as const;

const WATER_GLINTS: { zoneIdx: number; spec: WaterGlintSpec }[] = [
  {
    zoneIdx: 0,
    spec: {
      left: '16%',
      top: '36%',
      width: '68%',
      height: '3px',
      driftX: 12,
      scaleXTo: 1.16,
      minOpacity: 0.14,
      maxOpacity: 0.56,
      duration: 4.2,
      seed: 0.2,
      background:
        'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(255,244,212,0.88) 50%, rgba(0,0,0,0) 100%)',
    },
  },
  {
    zoneIdx: 1,
    spec: {
      left: '12%',
      top: '44%',
      width: '74%',
      height: '3px',
      driftX: -10,
      scaleXTo: 1.14,
      minOpacity: 0.12,
      maxOpacity: 0.5,
      duration: 4.8,
      seed: 0.65,
      background:
        'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(255,232,202,0.84) 50%, rgba(0,0,0,0) 100%)',
    },
  },
  {
    zoneIdx: 2,
    spec: {
      left: '14%',
      top: '28%',
      width: '72%',
      height: '2.8px',
      driftX: 14,
      scaleXTo: 1.18,
      minOpacity: 0.14,
      maxOpacity: 0.54,
      duration: 4.4,
      seed: 0.1,
      background:
        'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(255,240,210,0.82) 50%, rgba(0,0,0,0) 100%)',
    },
  },
  {
    zoneIdx: 2,
    spec: {
      left: '10%',
      top: '64%',
      width: '76%',
      height: '3px',
      driftX: -12,
      scaleXTo: 1.15,
      minOpacity: 0.12,
      maxOpacity: 0.48,
      duration: 5.1,
      seed: 0.55,
      background:
        'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(176,248,242,0.78) 50%, rgba(0,0,0,0) 100%)',
    },
  },
  {
    zoneIdx: 3,
    spec: {
      left: '14%',
      top: '32%',
      width: '70%',
      height: '3.2px',
      driftX: 15,
      scaleXTo: 1.16,
      minOpacity: 0.12,
      maxOpacity: 0.46,
      duration: 4.9,
      seed: 0.35,
      background:
        'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(186,250,244,0.78) 50%, rgba(0,0,0,0) 100%)',
    },
  },
  {
    zoneIdx: 3,
    spec: {
      left: '22%',
      top: '68%',
      width: '66%',
      height: '3.2px',
      driftX: -14,
      scaleXTo: 1.15,
      minOpacity: 0.14,
      maxOpacity: 0.5,
      duration: 5.4,
      seed: 0.8,
      background:
        'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(255,232,206,0.8) 50%, rgba(0,0,0,0) 100%)',
    },
  },
];

/**
 * Extremely subtle sunlit reflection shimmer strictly restricted to exposed open water zones.
 * Pauses automatically when offscreen or tab-hidden, leaving the couple, boat, and architecture untouched.
 */
export const WaterShimmer: React.FC<WaterShimmerProps> = ({
  stageRef,
  isActive,
  reducedMotion,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const timelinesRef = useRef<gsap.core.Timeline[]>([]);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;

    const ctx = gsap.context(() => {
      const nodes = container.querySelectorAll<HTMLElement>('[data-hero-water-glint]');
      const created: gsap.core.Timeline[] = [];

      nodes.forEach((el, index) => {
        const entry = WATER_GLINTS[index];
        if (!entry) return;
        const { spec } = entry;

        gsap.set(el, {
          x: -spec.driftX * 0.5,
          scaleX: 0.86,
          opacity: spec.minOpacity,
        });

        const tl = gsap.timeline({
          repeat: -1,
          yoyo: true,
          paused: !isActive,
          defaults: { ease: 'sine.inOut' },
        });

        tl.to(el, {
          x: spec.driftX * 0.5,
          scaleX: spec.scaleXTo,
          opacity: spec.maxOpacity,
          duration: spec.duration,
        });

        tl.progress(spec.seed);
        created.push(tl);
      });

      timelinesRef.current = created;
    }, container);

    return () => {
      timelinesRef.current = [];
      ctx.revert();
    };
  }, [isActive, reducedMotion]);

  // Pause timelines cleanly when scrolled offscreen or tab hidden
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || reducedMotion) return;

    let isInView = true;
    let isTabVisible = !document.hidden;

    const syncPlayState = () => {
      const shouldPlay = isActive && isInView && isTabVisible;
      for (const tl of timelinesRef.current) {
        if (shouldPlay) tl.play();
        else tl.pause();
      }
    };

    syncPlayState();

    const io = new IntersectionObserver(
      (entries) => {
        isInView = Boolean(entries[0]?.isIntersecting);
        syncPlayState();
      },
      { threshold: 0.04 },
    );
    io.observe(stage);

    const onVisChange = () => {
      isTabVisible = !document.hidden;
      syncPlayState();
    };
    document.addEventListener('visibilitychange', onVisChange);

    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisChange);
    };
  }, [isActive, reducedMotion, stageRef]);

  if (reducedMotion) {
    return null;
  }

  return (
    <div ref={containerRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2]">
      {OPEN_WATER_ZONES.map((zone, zoneIdx) => (
        <div
          key={zone.id}
          className="pointer-events-none absolute overflow-hidden"
          style={{
            left: zone.left,
            top: zone.top,
            width: zone.width,
            height: zone.height,
            mixBlendMode: 'screen',
            maskImage: zone.mask,
            WebkitMaskImage: zone.mask,
          }}
        >
          {WATER_GLINTS.map((item, idx) =>
            item.zoneIdx === zoneIdx ? (
              <span
                key={idx}
                data-hero-water-glint={idx}
                className="absolute block rounded-full will-change-[transform,opacity]"
                style={{
                  left: item.spec.left,
                  top: item.spec.top,
                  width: item.spec.width,
                  height: item.spec.height,
                  background: item.spec.background,
                }}
              />
            ) : null,
          )}
        </div>
      ))}
    </div>
  );
};
