import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

interface WaterShimmerLayerProps {
  /** Alpha mask PNG matching the full canvas; keeps motion strictly inside the water region. */
  waterMaskSrc: string;
  /** Painted clean background used for subtle feathered reflection wave motion inside the water mask. */
  cleanBgSrc?: string;
  /** Only render and animate once the mask image is loaded & decoded. */
  isMaskReady: boolean;
  reducedMotion: boolean;
}

interface SpecularGlintSpec {
  left: string;
  top: string;
  width: string;
  height: string;
  rotateDeg?: number;
  driftX: number;
  driftY: number;
  scaleXFrom: number;
  scaleXTo: number;
  minOpacity: number;
  maxOpacity: number;
  duration: number;
  seed: number;
  background: string;
}

// Sunlit reflection glints & wake ripples strictly inside the masked water region
const WATER_GLINTS: SpecularGlintSpec[] = [
  {
    left: '70%',
    top: '59.1%',
    width: '15%',
    height: '2.5px',
    driftX: 14,
    driftY: 0.8,
    scaleXFrom: 0.75,
    scaleXTo: 1.2,
    minOpacity: 0.16,
    maxOpacity: 0.76,
    duration: 3.3,
    seed: 0.15,
    background:
      'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(255,244,210,0.84) 50%, rgba(0,0,0,0) 100%)',
  },
  {
    left: '66%',
    top: '62.0%',
    width: '20%',
    height: '3px',
    driftX: -16,
    driftY: -0.7,
    scaleXFrom: 0.78,
    scaleXTo: 1.18,
    minOpacity: 0.14,
    maxOpacity: 0.72,
    duration: 3.9,
    seed: 0.48,
    background:
      'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(255,232,198,0.8) 50%, rgba(0,0,0,0) 100%)',
  },
  {
    left: '63%',
    top: '65.5%',
    width: '24%',
    height: '3.5px',
    driftX: 18,
    driftY: 0.9,
    scaleXFrom: 0.74,
    scaleXTo: 1.2,
    minOpacity: 0.16,
    maxOpacity: 0.74,
    duration: 4.3,
    seed: 0.78,
    background:
      'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(255,222,194,0.78) 50%, rgba(0,0,0,0) 100%)',
  },
  {
    left: '58%',
    top: '70.0%',
    width: '28%',
    height: '4px',
    driftX: -20,
    driftY: 1.0,
    scaleXFrom: 0.78,
    scaleXTo: 1.16,
    minOpacity: 0.14,
    maxOpacity: 0.7,
    duration: 4.6,
    seed: 0.32,
    background:
      'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(255,216,196,0.74) 50%, rgba(0,0,0,0) 100%)',
  },
  {
    left: '55%',
    top: '75.8%',
    width: '30%',
    height: '4.5px',
    driftX: 22,
    driftY: -1.0,
    scaleXFrom: 0.8,
    scaleXTo: 1.2,
    minOpacity: 0.14,
    maxOpacity: 0.68,
    duration: 4.9,
    seed: 0.64,
    background:
      'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(255,222,198,0.72) 50%, rgba(0,0,0,0) 100%)',
  },
  {
    left: '46%',
    top: '82.6%',
    width: '33%',
    height: '5px',
    driftX: -24,
    driftY: 1.2,
    scaleXFrom: 0.76,
    scaleXTo: 1.18,
    minOpacity: 0.15,
    maxOpacity: 0.68,
    duration: 4.7,
    seed: 0.12,
    background:
      'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(255,214,196,0.7) 50%, rgba(0,0,0,0) 100%)',
  },
  {
    left: '33%',
    top: '89.6%',
    width: '34%',
    height: '5.5px',
    driftX: 24,
    driftY: -1.1,
    scaleXFrom: 0.8,
    scaleXTo: 1.18,
    minOpacity: 0.14,
    maxOpacity: 0.66,
    duration: 5.2,
    seed: 0.52,
    background:
      'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(255,220,200,0.68) 50%, rgba(0,0,0,0) 100%)',
  },
  {
    left: '21%',
    top: '95.4%',
    width: '32%',
    height: '5px',
    driftX: -20,
    driftY: 1.0,
    scaleXFrom: 0.78,
    scaleXTo: 1.16,
    minOpacity: 0.14,
    maxOpacity: 0.62,
    duration: 5.0,
    seed: 0.84,
    background:
      'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(255,218,196,0.66) 50%, rgba(0,0,0,0) 100%)',
  },
  {
    left: '53%',
    top: '63.6%',
    width: '19%',
    height: '3px',
    driftX: 18,
    driftY: 0.8,
    scaleXFrom: 0.74,
    scaleXTo: 1.18,
    minOpacity: 0.12,
    maxOpacity: 0.64,
    duration: 4.1,
    seed: 0.4,
    background:
      'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(168,248,242,0.76) 50%, rgba(0,0,0,0) 100%)',
  },
  {
    left: '48%',
    top: '77.8%',
    width: '17%',
    height: '3.5px',
    rotateDeg: -10,
    driftX: 18,
    driftY: 1.2,
    scaleXFrom: 0.78,
    scaleXTo: 1.2,
    minOpacity: 0.14,
    maxOpacity: 0.66,
    duration: 4.4,
    seed: 0.71,
    background:
      'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(255,234,216,0.74) 50%, rgba(0,0,0,0) 100%)',
  },
  {
    left: '74%',
    top: '72.4%',
    width: '20%',
    height: '3.5px',
    driftX: -18,
    driftY: -0.9,
    scaleXFrom: 0.76,
    scaleXTo: 1.18,
    minOpacity: 0.12,
    maxOpacity: 0.6,
    duration: 4.6,
    seed: 0.22,
    background:
      'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(182,250,244,0.7) 50%, rgba(0,0,0,0) 100%)',
  },
];

/**
 * Masked water animation layer positioned strictly below the boat foreground.
 * Combines:
 * 1) Three feathered horizontal wave strips of the painted water brushstrokes swaying gently
 *    (carefully clipped clear of the distant church and bottom-right water lily)
 * 2) Intersecting caustic wavelets and sunlit specular reflection glints via GPU transforms.
 */
export const WaterShimmerLayer: React.FC<WaterShimmerLayerProps> = ({
  waterMaskSrc,
  cleanBgSrc,
  isMaskReady,
  reducedMotion,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container || !isMaskReady || reducedMotion) return;

    const ctx = gsap.context(() => {
      // Animate real painted water reflection bands in opposing gentle swells
      const strip1 = container.querySelector<HTMLElement>('[data-water-strip="1"]');
      const strip2 = container.querySelector<HTMLElement>('[data-water-strip="2"]');
      const strip3 = container.querySelector<HTMLElement>('[data-water-strip="3"]');

      if (strip1) {
        gsap.fromTo(
          strip1,
          { x: -3, scaleX: 0.994, opacity: 0.48 },
          {
            x: 3,
            scaleX: 1.01,
            opacity: 0.76,
            duration: 3.1,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          },
        );
      }

      if (strip2) {
        gsap.fromTo(
          strip2,
          { x: 3.8, y: -0.7, scaleX: 1.01, opacity: 0.5 },
          {
            x: -3.8,
            y: 0.7,
            scaleX: 0.992,
            opacity: 0.78,
            duration: 3.8,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          },
        );
      }

      if (strip3) {
        gsap.fromTo(
          strip3,
          { x: -4.2, y: 0.8, scaleX: 0.992, opacity: 0.52 },
          {
            x: 4.2,
            y: -0.8,
            scaleX: 1.012,
            opacity: 0.82,
            duration: 4.3,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          },
        );
      }

      const waveA = container.querySelector<HTMLElement>('[data-water-wave="a"]');
      const waveB = container.querySelector<HTMLElement>('[data-water-wave="b"]');

      if (waveA) {
        gsap.fromTo(
          waveA,
          { x: -30, y: -2.5, opacity: 0.42 },
          {
            x: 30,
            y: 2.5,
            opacity: 0.76,
            duration: 4.6,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          },
        );
      }

      if (waveB) {
        gsap.fromTo(
          waveB,
          { x: 34, y: 2.5, opacity: 0.36 },
          {
            x: -34,
            y: -2.5,
            opacity: 0.68,
            duration: 5.8,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          },
        );
      }

      const glints = container.querySelectorAll<HTMLElement>('[data-water-glint]');
      glints.forEach((el, index) => {
        const spec = WATER_GLINTS[index];
        if (!spec) return;

        gsap.set(el, {
          x: -spec.driftX * 0.5,
          y: -spec.driftY * 0.5,
          scaleX: spec.scaleXFrom,
          rotation: spec.rotateDeg ?? 0,
          opacity: spec.minOpacity,
        });

        const tl = gsap.timeline({
          repeat: -1,
          yoyo: true,
          defaults: { ease: 'sine.inOut' },
        });

        tl.to(el, {
          x: spec.driftX * 0.5,
          y: spec.driftY * 0.5,
          scaleX: spec.scaleXTo,
          opacity: spec.maxOpacity,
          duration: spec.duration,
        });

        tl.progress(spec.seed);
      });
    }, container);

    return () => ctx.revert();
  }, [isMaskReady, reducedMotion]);

  if (!isMaskReady || reducedMotion) {
    return null;
  }

  const waterMaskStyle: React.CSSProperties = {
    maskImage: `url(${waterMaskSrc})`,
    WebkitMaskImage: `url(${waterMaskSrc})`,
    maskSize: '100% 100%',
    WebkitMaskSize: '100% 100%',
    maskRepeat: 'no-repeat',
    WebkitMaskRepeat: 'no-repeat',
    maskMode: 'alpha',
  };

  return (
    <div ref={containerRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2]">
      {/* Real painted water wave strips clipped cleanly inside water-mask.png */}
      {cleanBgSrc && (
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={waterMaskStyle}
        >
          {/* Far horizon ripples just below church shoreline */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              maskImage:
                'linear-gradient(180deg, rgba(0,0,0,0) 58.6%, rgba(0,0,0,1) 61.5%, rgba(0,0,0,1) 67.5%, rgba(0,0,0,0) 71%)',
              WebkitMaskImage:
                'linear-gradient(180deg, rgba(0,0,0,0) 58.6%, rgba(0,0,0,1) 61.5%, rgba(0,0,0,1) 67.5%, rgba(0,0,0,0) 71%)',
            }}
          >
            <img
              data-water-strip="1"
              src={cleanBgSrc}
              alt=""
              draggable={false}
              className="pointer-events-none block h-full w-full select-none object-fill will-change-[transform,opacity]"
              style={{ transformOrigin: '75% 64%' }}
            />
          </div>

          {/* Mid-lagoon flowing reflections */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              maskImage:
                'linear-gradient(180deg, rgba(0,0,0,0) 67.5%, rgba(0,0,0,1) 72%, rgba(0,0,0,1) 80.5%, rgba(0,0,0,0) 84.5%)',
              WebkitMaskImage:
                'linear-gradient(180deg, rgba(0,0,0,0) 67.5%, rgba(0,0,0,1) 72%, rgba(0,0,0,1) 80.5%, rgba(0,0,0,0) 84.5%)',
            }}
          >
            <img
              data-water-strip="2"
              src={cleanBgSrc}
              alt=""
              draggable={false}
              className="pointer-events-none block h-full w-full select-none object-fill will-change-[transform,opacity]"
              style={{ transformOrigin: '66% 76%' }}
            />
          </div>

          {/* Lower sun-path wake waves — polygon stays clear of the bottom-right lotus lily */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              clipPath: 'polygon(0% 81%, 70% 81%, 70% 94%, 100% 94%, 100% 100%, 0% 100%)',
              maskImage:
                'linear-gradient(180deg, rgba(0,0,0,0) 81%, rgba(0,0,0,1) 85.5%, rgba(0,0,0,1) 98%, rgba(0,0,0,0) 100%)',
              WebkitMaskImage:
                'linear-gradient(180deg, rgba(0,0,0,0) 81%, rgba(0,0,0,1) 85.5%, rgba(0,0,0,1) 98%, rgba(0,0,0,0) 100%)',
            }}
          >
            <img
              data-water-strip="3"
              src={cleanBgSrc}
              alt=""
              draggable={false}
              className="pointer-events-none block h-full w-full select-none object-fill will-change-[transform,opacity]"
              style={{ transformOrigin: '52% 90%' }}
            />
          </div>
        </div>
      )}

      {/* Sunlit caustics & specular glints screened cleanly over the water surface */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          ...waterMaskStyle,
          mixBlendMode: 'screen',
        }}
      >
        <div
          data-water-wave="a"
          className="pointer-events-none absolute -inset-x-[14%] top-[57%] bottom-0 will-change-[transform,opacity]"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 68% 36% at 50% 50%, rgba(168, 248, 240, 0.3) 0%, rgba(255, 224, 198, 0.2) 48%, rgba(0, 0, 0, 0) 76%)',
            backgroundSize: '112px 22px',
          }}
        />
        <div
          data-water-wave="b"
          className="pointer-events-none absolute -inset-x-[14%] top-[58%] bottom-0 will-change-[transform,opacity]"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 62% 38% at 35% 60%, rgba(255, 228, 204, 0.28) 0%, rgba(146, 238, 234, 0.2) 50%, rgba(0, 0, 0, 0) 78%)',
            backgroundSize: '148px 30px',
          }}
        />

        {WATER_GLINTS.map((spec, idx) => (
          <span
            key={idx}
            data-water-glint={idx}
            className="absolute block rounded-full will-change-[transform,opacity]"
            style={{
              left: spec.left,
              top: spec.top,
              width: spec.width,
              height: spec.height,
              background: spec.background,
            }}
          />
        ))}
      </div>
    </div>
  );
};
