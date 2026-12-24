import React, { useMemo, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import type { GalleryPhoto } from '../../weddingDetails';

interface ShelfPortraitFrameProps {
  photos: GalleryPhoto[];
  activeIndex: number;
  onNext: () => void;
  onPrev: () => void;
  onOpenFullscreen?: () => void;
}

/** Deterministic subtle handmade deckle-edge SVG path for vintage matte print borders. */
function buildDeckleEdgePath(w = 200, h = 224): string {
  const step = 5.5;
  const pts: string[] = [];
  const wobble = (i: number, seed: number) =>
    (Math.sin(i * 2.7 + seed) * 0.55 + Math.cos(i * 4.1 + seed) * 0.45) * 0.9;

  for (let x = 2; x <= w - 2; x += step) {
    const y = 1.6 + wobble(x, 1.3);
    pts.push(`${pts.length === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(2)}`);
  }
  for (let y = 2; y <= h - 2; y += step) {
    const x = w - 1.6 + wobble(y, 3.7);
    pts.push(`L ${x.toFixed(2)} ${y.toFixed(1)}`);
  }
  for (let x = w - 2; x >= 2; x -= step) {
    const y = h - 1.6 + wobble(x, 6.1);
    pts.push(`L ${x.toFixed(1)} ${y.toFixed(2)}`);
  }
  for (let y = h - 2; y >= 2; y -= step) {
    const x = 1.6 + wobble(y, 8.9);
    pts.push(`L ${x.toFixed(2)} ${y.toFixed(1)}`);
  }
  pts.push('Z');
  return pts.join(' ');
}

const CornerMount: React.FC<{ className: string; rotation: number }> = ({
  className,
  rotation,
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 36 36"
    className={`pointer-events-none absolute z-30 h-[8.2cqw] w-[8.2cqw] drop-shadow-[1.5px_2.5px_3px_rgba(24,8,3,0.58)] ${className}`}
    style={{ transform: `rotate(${rotation}deg)` }}
  >
    <defs>
      <linearGradient id="cornerOxblood" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#941b13" />
        <stop offset="55%" stopColor="#72110b" />
        <stop offset="100%" stopColor="#4f0905" />
      </linearGradient>
    </defs>
    {/* Deep shadow rim where red pocket wraps the cardstock corner */}
    <path d="M0 0 L34 0 L0 34 Z" fill="url(#cornerOxblood)" />
    {/* Folded leather-paper inner highlight bevel */}
    <path d="M1.5 1.5 L27 1.5 L1.5 27 Z" fill="none" stroke="#d89748" strokeWidth="0.65" opacity="0.38" />
    <path d="M31 0.5 L0.5 31" stroke="#360503" strokeWidth="1.4" opacity="0.65" />
  </svg>
);

/**
 * Framed vintage print resting directly on the painted wooden shelf (width 82%, top 22.4%, bottom 71.5%).
 * Features a thick handmade deckle-edge paper matte with organic cotton fiber grain,
 * beveled 3D thickness & recessed photo well shadow, four raised oxblood corner mounts,
 * touch swipe, simultaneous crossfade & fullscreen expand trigger.
 */
export const ShelfPortraitFrame: React.FC<ShelfPortraitFrameProps> = ({
  photos,
  activeIndex,
  onNext,
  onPrev,
  onOpenFullscreen,
}) => {
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const decklePath = useMemo(() => buildDeckleEdgePath(200, 224), []);
  const current = photos[activeIndex] ?? photos[0];

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current;
    dragStartRef.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      if (dx < 0) onNext();
      else onPrev();
      return;
    }
    if (Math.abs(dx) < 10 && Math.abs(dy) < 10) {
      const target = e.target as HTMLElement | null;
      if (!target?.closest('[data-gallery-expand]')) {
        onOpenFullscreen?.();
      }
    }
  };

  return (
    <div
      data-gallery-portrait
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => {
        dragStartRef.current = null;
      }}
      className="group absolute z-20 cursor-zoom-in touch-pan-y select-none active:cursor-grabbing"
      style={{
        left: '9%',
        width: '82%',
        top: '22.4%',
        bottom: '28.5%',
      }}
    >
      {/* Heavy ground contact shadow anchoring print edge onto the wooden shelf (y=71.5%) */}
      <div
        data-gallery-shadow
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[1.7cqw] left-[1.5%] right-[1.5%] h-[3.6cqw] rounded-full blur-[5px]"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(32, 12, 2, 0.72) 0%, rgba(46, 20, 6, 0.36) 56%, transparent 84%)',
        }}
      />

      {/* 3D Layered Deckle Paper Frame with Physical Cardstock Depth & Rag Fiber Texture */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 224"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible drop-shadow-[5px_12px_18px_rgba(38,16,4,0.48)]"
      >
        <defs>
          <radialGradient id="vintageRagGrad" cx="42%" cy="34%" r="76%">
            <stop offset="0%" stopColor="#ecd8aa" />
            <stop offset="48%" stopColor="#dcbe86" />
            <stop offset="82%" stopColor="#c9a063" />
            <stop offset="100%" stopColor="#b28447" />
          </radialGradient>

          {/* True fine cotton-fiber noise overlay clipped cleanly to the aged cardstock matte */}
          <filter id="cottonPaperFiber" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.62"
              numOctaves="3"
              seed="7"
              result="noise"
            />
            <feColorMatrix
              in="noise"
              type="matrix"
              values="0.38 0 0 0 0.36  0.28 0 0 0 0.25  0.14 0 0 0 0.12  0 0 0 0.18 0"
            />
          </filter>

          <clipPath id="deckleClip">
            <path d={decklePath} />
          </clipPath>
        </defs>

        {/* Physical thick paper slab extruded shadow rim on bottom & right edge */}
        <path
          d={decklePath}
          transform="translate(1.4, 2.0)"
          fill="#68411b"
          opacity="0.72"
        />

        {/* Main aged sepia cardstock matte base */}
        <path d={decklePath} fill="url(#vintageRagGrad)" stroke="#8b5e2c" strokeWidth="0.9" />

        {/* Sunlit upper-left beveled edge highlight matching courtyard window lighting */}
        <path
          d={decklePath}
          transform="translate(-0.35, -0.35)"
          fill="none"
          stroke="#fff2d2"
          strokeWidth="0.7"
          opacity="0.55"
        />

        {/* Rich organic cotton fiber paper grain clipped cleanly inside matte */}
        <g clipPath="url(#deckleClip)">
          <rect width="200" height="224" filter="url(#cottonPaperFiber)" />
        </g>
      </svg>

      {/* Wider 5.1cqw Vintage Matte Border + Recessed 3D Photo Well */}
      <div className="relative h-full w-full p-[5.1cqw]">
        {/* Four 3D oxblood photo corner mounts flush over outer frame corners */}
        <div data-gallery-corner className="pointer-events-none absolute inset-0 z-30">
          <CornerMount className="top-[0.15cqw] left-[0.15cqw]" rotation={0} />
        </div>
        <div data-gallery-corner className="pointer-events-none absolute inset-0 z-30">
          <CornerMount className="top-[0.15cqw] right-[0.15cqw]" rotation={90} />
        </div>
        <div data-gallery-corner className="pointer-events-none absolute inset-0 z-30">
          <CornerMount className="bottom-[0.15cqw] right-[0.15cqw]" rotation={180} />
        </div>
        <div data-gallery-corner className="pointer-events-none absolute inset-0 z-30">
          <CornerMount className="bottom-[0.15cqw] left-[0.15cqw]" rotation={270} />
        </div>

        {/* Recessed 3D inner matte cutout bevel + subtle bottom-right lip */}
        <div
          data-gallery-photo-well
          className="relative z-10 h-full w-full overflow-hidden bg-[#3b1c12]"
          style={{
            boxShadow:
              'inset 0 4px 10px rgba(24, 10, 2, 0.58), inset 3px 3px 6px rgba(28, 12, 3, 0.42), 0 0 0 1px rgba(108, 70, 32, 0.52), 1.5px 1.5px 0 rgba(255, 240, 202, 0.42)',
          }}
        >
          <AnimatePresence initial={false} mode="sync">
            <motion.img
              key={current.src}
              src={current.src}
              alt={current.alt}
              draggable={false}
              initial={{ opacity: 0, scale: 1.05, filter: 'sepia(0.24) brightness(0.9)' }}
              animate={{ opacity: 1, scale: 1, filter: 'sepia(0) brightness(1)' }}
              exit={{ opacity: 0, scale: 0.985 }}
              transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              style={{ objectPosition: current.cropPosition }}
            />
          </AnimatePresence>

          {/* Warm sunlight glaze sweep across matte portrait on reveal */}
          <div
            data-gallery-sunbeam
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-[44%] -skew-x-12 opacity-0 mix-blend-screen"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255, 245, 206, 0.48) 50%, transparent 100%)',
            }}
          />

          {/* Subtle recessed shadow vignette along top/left edges inside photo well */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              boxShadow: 'inset 3px 4px 10px rgba(22, 8, 2, 0.44)',
            }}
          />

          {/* Subtle vintage View Fullscreen trigger button */}
          {onOpenFullscreen && (
            <button
              type="button"
              data-gallery-expand
              onClick={(e) => {
                e.stopPropagation();
                onOpenFullscreen();
              }}
              aria-label="View photo in fullscreen"
              className="absolute right-[2.2cqw] bottom-[3.2cqw] z-20 flex h-[6.2cqw] w-[6.2cqw] min-h-[26px] min-w-[26px] cursor-pointer items-center justify-center rounded-full border border-[#f4cb89]/75 bg-[#24120a]/72 text-[#fdf3d7] shadow-[0_2px_8px_rgba(0,0,0,0.45)] backdrop-blur-[2px] transition-all duration-200 hover:scale-105 hover:bg-[#3d1f12]/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f4cb89]"
            >
              <Maximize2 className="h-[3cqw] w-[3cqw] min-h-[12px] min-w-[12px]" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
