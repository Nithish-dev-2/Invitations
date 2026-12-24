import React, { useEffect, useId, useRef } from 'react';
import gsap from 'gsap';

export interface SilkCurtainFallbackProps {
  /** Transparent silk curtain PNG URL. */
  curtainUrl: string;
  /** Mutable GSAP-driven curtain lift progress: 0 = closed, 1 = gathered at top. */
  progressRef: React.MutableRefObject<number>;
  /** Decaying settling impulse (0..1) applied after release/open. */
  settleImpulseRef: React.MutableRefObject<number>;
  /** Subtle idle fabric breeze when not reduced-motion. */
  idleEnabled: boolean;
  /** Optional className for wrapper sizing. */
  className?: string;
}

/**
 * Lightweight GSAP + SVG-clipped vertical compression fallback for lower-powered devices,
 * non-WebGL browsers, or reduced-motion preferences. Preserves GPU scaleY gathering toward
 * the top edge so the curtain stays naturally draped at ~22% height when open.
 */
export const SilkCurtainFallback: React.FC<SilkCurtainFallbackProps> = ({
  curtainUrl,
  progressRef,
  settleImpulseRef,
  idleEnabled,
  className = '',
}) => {
  const clipId = useId().replace(/:/g, '');
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const wrap = imgWrapRef.current;
    if (!wrap) return;

    const tickerFn = (time: number) => {
      const p = Math.max(0, Math.min(1, progressRef.current));
      const impulse = settleImpulseRef.current;

      // Compress cleanly to ~12% gathered valance at top when open
      const scaleY = 1 - p * 0.88;
      const idleSkew = idleEnabled ? Math.sin(time * 1.3) * 0.9 * (1 - p * 0.5) : 0;
      const settleBounce = impulse * Math.sin(time * 8.5) * 0.035;

      gsap.set(wrap, {
        scaleY: Math.max(0.18, scaleY + settleBounce),
        scaleX: 1 - p * 0.04,
        skewX: idleSkew,
        transformOrigin: '50% 6.2%',
        force3D: true,
      });

      // Gentle dynamic hem wave in SVG clipPath to simulate unequal fold weight
      if (pathRef.current) {
        const sag = Math.sin(p * Math.PI) * 0.07;
        const breeze = idleEnabled ? Math.sin(time * 1.45) * 0.012 : 0;
        const leftY = 0.96 - sag * 0.6 + breeze;
        const midY = 0.98 + sag - breeze * 0.5;
        const rightY = 0.96 - sag * 0.35 - breeze;
        pathRef.current.setAttribute(
          'd',
          `M 0 0 L 1 0 L 1 ${rightY.toFixed(4)} Q 0.75 ${(midY + 0.02).toFixed(4)} 0.5 ${midY.toFixed(4)} Q 0.25 ${(leftY + 0.015).toFixed(4)} 0 ${leftY.toFixed(4)} Z`,
        );
      }
    };

    gsap.ticker.add(tickerFn);
    return () => {
      gsap.ticker.remove(tickerFn);
    };
  }, [idleEnabled, progressRef, settleImpulseRef]);

  return (
    <div aria-hidden="true" className={`pointer-events-none select-none overflow-visible ${className}`}>
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path ref={pathRef} d="M 0 0 L 1 0 L 1 0.98 Q 0.5 1 0 0.98 Z" />
          </clipPath>
        </defs>
      </svg>

      <div
        ref={imgWrapRef}
        style={{ clipPath: `url(#${clipId})` }}
        className="h-full w-full will-change-transform"
      >
        <img
          src={curtainUrl}
          alt=""
          draggable={false}
          className="h-full w-full select-none object-fill"
        />
      </div>
    </div>
  );
};
