import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import petal01 from '../assets/opening/petal-01.png';
import petal02 from '../assets/opening/petal-02.png';
import petal03 from '../assets/opening/petal-03.png';
import petal04 from '../assets/opening/petal-04.png';
import petal05 from '../assets/opening/petal-05.png';
import petal06 from '../assets/opening/petal-06.png';

interface FallingPetalsLayerProps {
  /** Stage element used to measure responsive pixel fall bounds without per-frame layout reads. */
  stageRef: React.RefObject<HTMLDivElement | null>;
  reducedMotion: boolean;
}

interface PetalSpec {
  src: string;
  startLeftPct: number;
  startTopPct: number;
  sizePx: number;
  fallFraction: number;
  driftXPct: number;
  swayPx: number;
  startRot: number;
  rotDelta: number;
  flutterMin: number;
  peakOpacity: number;
  duration: number;
  seedProgress: number;
}

const PETAL_SPRITES = [petal01, petal02, petal03, petal04, petal05, petal06] as const;

// 11 delicate petals spawned from the top-left painted bougainvillea clusters (8–19 CSS px)
const PETAL_SPECS: PetalSpec[] = [
  {
    src: PETAL_SPRITES[0],
    startLeftPct: 7,
    startTopPct: 12,
    sizePx: 14,
    fallFraction: 0.72,
    driftXPct: 14,
    swayPx: 18,
    startRot: -18,
    rotDelta: 195,
    flutterMin: 0.62,
    peakOpacity: 0.9,
    duration: 12.6,
    seedProgress: 0.14,
  },
  {
    src: PETAL_SPRITES[1],
    startLeftPct: 19,
    startTopPct: 8,
    sizePx: 11,
    fallFraction: 0.68,
    driftXPct: 18,
    swayPx: 22,
    startRot: 24,
    rotDelta: -220,
    flutterMin: 0.58,
    peakOpacity: 0.85,
    duration: 14.2,
    seedProgress: 0.42,
  },
  {
    src: PETAL_SPRITES[2],
    startLeftPct: 33,
    startTopPct: 5,
    sizePx: 17,
    fallFraction: 0.78,
    driftXPct: 11,
    swayPx: 16,
    startRot: -42,
    rotDelta: 170,
    flutterMin: 0.68,
    peakOpacity: 0.92,
    duration: 11.4,
    seedProgress: 0.68,
  },
  {
    src: PETAL_SPRITES[3],
    startLeftPct: 48,
    startTopPct: 6,
    sizePx: 10,
    fallFraction: 0.64,
    driftXPct: 16,
    swayPx: 20,
    startRot: 12,
    rotDelta: -185,
    flutterMin: 0.64,
    peakOpacity: 0.82,
    duration: 13.8,
    seedProgress: 0.27,
  },
  {
    src: PETAL_SPRITES[4],
    startLeftPct: 12,
    startTopPct: 19,
    sizePx: 16,
    fallFraction: 0.68,
    driftXPct: 21,
    swayPx: 24,
    startRot: 35,
    rotDelta: 245,
    flutterMin: 0.6,
    peakOpacity: 0.88,
    duration: 15.1,
    seedProgress: 0.81,
  },
  {
    src: PETAL_SPRITES[5],
    startLeftPct: 26,
    startTopPct: 8.5,
    sizePx: 12,
    fallFraction: 0.74,
    driftXPct: 13,
    swayPx: 15,
    startRot: -28,
    rotDelta: -210,
    flutterMin: 0.66,
    peakOpacity: 0.86,
    duration: 12.1,
    seedProgress: 0.55,
  },
  {
    src: PETAL_SPRITES[0],
    startLeftPct: 41,
    startTopPct: 4,
    sizePx: 9,
    fallFraction: 0.6,
    driftXPct: 15,
    swayPx: 19,
    startRot: 48,
    rotDelta: 165,
    flutterMin: 0.62,
    peakOpacity: 0.78,
    duration: 14.9,
    seedProgress: 0.05,
  },
  {
    src: PETAL_SPRITES[2],
    startLeftPct: 5,
    startTopPct: 22,
    sizePx: 15,
    fallFraction: 0.66,
    driftXPct: 22,
    swayPx: 21,
    startRot: -15,
    rotDelta: -230,
    flutterMin: 0.58,
    peakOpacity: 0.9,
    duration: 13.3,
    seedProgress: 0.63,
  },
  {
    src: PETAL_SPRITES[3],
    startLeftPct: 54,
    startTopPct: 7,
    sizePx: 13,
    fallFraction: 0.7,
    driftXPct: 10,
    swayPx: 17,
    startRot: 20,
    rotDelta: 190,
    flutterMin: 0.65,
    peakOpacity: 0.84,
    duration: 11.8,
    seedProgress: 0.34,
  },
  {
    src: PETAL_SPRITES[4],
    startLeftPct: 16,
    startTopPct: 14,
    sizePx: 18,
    fallFraction: 0.75,
    driftXPct: 17,
    swayPx: 23,
    startRot: -34,
    rotDelta: 215,
    flutterMin: 0.6,
    peakOpacity: 0.9,
    duration: 15.8,
    seedProgress: 0.9,
  },
  {
    src: PETAL_SPRITES[5],
    startLeftPct: 37,
    startTopPct: 9,
    sizePx: 11,
    fallFraction: 0.65,
    driftXPct: 14,
    swayPx: 16,
    startRot: 14,
    rotDelta: -175,
    flutterMin: 0.67,
    peakOpacity: 0.83,
    duration: 13.0,
    seedProgress: 0.74,
  },
];

/**
 * Continuous falling pink bougainvillea petals drifting gently from the
 * top-left floral canopy using GSAP timelines and GPU transforms.
 */
export const FallingPetalsLayer: React.FC<FallingPetalsLayerProps> = ({
  stageRef,
  reducedMotion,
}) => {
  const layerRef = useRef<HTMLDivElement>(null);
  const [stageBounds, setStageBounds] = useState({ width: 390, height: 693 });

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || reducedMotion) return;

    const updateSize = () => {
      const w = stage.clientWidth || 390;
      const h = stage.clientHeight || 693;
      setStageBounds((prev) =>
        Math.abs(prev.width - w) > 8 || Math.abs(prev.height - h) > 8
          ? { width: w, height: h }
          : prev,
      );
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [stageRef, reducedMotion]);

  useLayoutEffect(() => {
    const layer = layerRef.current;
    if (!layer || reducedMotion) return;

    const { width, height } = stageBounds;

    const ctx = gsap.context(() => {
      const nodes = layer.querySelectorAll<HTMLElement>('[data-petal-item]');

      nodes.forEach((node, index) => {
        const spec = PETAL_SPECS[index];
        if (!spec) return;

        const fallY = spec.fallFraction * height;
        const driftX = (spec.driftXPct / 100) * width;
        const sway = spec.swayPx;

        gsap.set(node, {
          x: 0,
          y: 0,
          rotation: spec.startRot,
          scaleX: 1,
          scaleY: 1,
          opacity: 0,
        });

        const tl = gsap.timeline({ repeat: -1 });

        // Continuous downward float
        tl.to(
          node,
          {
            y: fallY,
            rotation: spec.startRot + spec.rotDelta,
            duration: spec.duration,
            ease: 'none',
          },
          0,
        );

        // Gentle horizontal wind S-curve drift
        tl.to(
          node,
          {
            keyframes: [
              { x: driftX * 0.22 + sway, duration: spec.duration * 0.25, ease: 'sine.inOut' },
              { x: driftX * 0.48 - sway * 0.55, duration: spec.duration * 0.25, ease: 'sine.inOut' },
              { x: driftX * 0.78 + sway * 0.75, duration: spec.duration * 0.25, ease: 'sine.inOut' },
              { x: driftX, duration: spec.duration * 0.25, ease: 'sine.inOut' },
            ],
          },
          0,
        );

        // Paper-thin petal air flutter
        tl.to(
          node,
          {
            keyframes: [
              { scaleY: spec.flutterMin, scaleX: 1.06, duration: spec.duration * 0.22, ease: 'sine.inOut' },
              { scaleY: 0.98, scaleX: 0.94, duration: spec.duration * 0.24, ease: 'sine.inOut' },
              { scaleY: spec.flutterMin + 0.08, scaleX: 1.04, duration: spec.duration * 0.27, ease: 'sine.inOut' },
              { scaleY: 1, scaleX: 1, duration: spec.duration * 0.27, ease: 'sine.inOut' },
            ],
          },
          0,
        );

        // Smooth detach from foliage & gentle fade near water/hull
        tl.to(
          node,
          {
            keyframes: [
              { opacity: spec.peakOpacity, duration: spec.duration * 0.14, ease: 'sine.out' },
              { opacity: spec.peakOpacity * 0.92, duration: spec.duration * 0.62, ease: 'none' },
              { opacity: 0, duration: spec.duration * 0.24, ease: 'sine.in' },
            ],
          },
          0,
        );

        tl.progress(spec.seedProgress);
      });
    }, layer);

    return () => ctx.revert();
  }, [stageBounds, reducedMotion]);

  if (reducedMotion) {
    return null;
  }

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[7] overflow-hidden"
    >
      {PETAL_SPECS.map((spec, idx) => (
        <img
          key={idx}
          data-petal-item={idx}
          src={spec.src}
          alt=""
          draggable={false}
          decoding="async"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
          className="pointer-events-none absolute select-none will-change-[transform,opacity]"
          style={{
            left: `${spec.startLeftPct}%`,
            top: `${spec.startTopPct}%`,
            width: `${spec.sizePx}px`,
            height: 'auto',
          }}
        />
      ))}
    </div>
  );
};
