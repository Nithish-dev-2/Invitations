/**
 * ScrollParchment.tsx
 * Physical royal stationery sheet width-matched to `calc(100% - 2 * var(--cap-w) - 4px)`
 * so the left and right edges merge squarely into the cream-ivory cylinders between
 * the gold end collars without ever poking past the collars.
 */
import React, { useId } from 'react';

interface ScrollParchmentProps {
  clipRef: React.RefObject<HTMLDivElement | null>;
  bodyRef: React.RefObject<HTMLDivElement | null>;
  edgeGlintRef?: React.RefObject<HTMLDivElement | null>;
  children: React.ReactNode;
}

/** Delicate antique-gold corner lotus blossom matching the reference parchment corners */
const CornerLotus: React.FC<{ pos: 'tl' | 'tr' | 'bl' | 'br' }> = ({ pos }) => {
  const sx = pos === 'tr' || pos === 'br' ? -1 : 1;
  const sy = pos === 'bl' || pos === 'br' ? -1 : 1;
  const posClass =
    pos === 'tl'
      ? 'top-[9px] left-[9px]'
      : pos === 'tr'
        ? 'top-[9px] right-[9px]'
        : pos === 'bl'
          ? 'bottom-[9px] left-[9px]'
          : 'bottom-[9px] right-[9px]';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 28"
      className={`pointer-events-none absolute h-[22px] w-[22px] text-[#B8822A] sm:h-[24px] sm:w-[24px] ${posClass}`}
      style={{ transform: `scale(${sx}, ${sy})` }}
      fill="none"
    >
      {/* Subtle delicate floral corner fan */}
      <g transform="translate(5, 5)" fill="#C89136" fillOpacity="0.58" stroke="#9B6318" strokeWidth="0.65">
        <path d="M2,2 C6,1 10,3 12,7 C8,7 4,5 2,2 Z" />
        <path d="M2,2 C1,6 3,10 7,12 C7,8 5,4 2,2 Z" />
        <path d="M2,2 C8,3 12,7 14,14 C7,12 3,8 2,2 Z" fillOpacity="0.72" />
      </g>
      <circle cx="4.5" cy="4.5" r="1.3" fill="#9B6318" fillOpacity="0.7" />
    </svg>
  );
};

export const ScrollParchment: React.FC<ScrollParchmentProps> = ({
  clipRef,
  bodyRef,
  edgeGlintRef,
  children,
}) => {
  const uid = useId().replace(/:/g, '');

  return (
    <div
      id="royal-scroll-parchment"
      ref={clipRef}
      className="parchment-clip mx-auto overflow-hidden"
      style={{
        width: 'calc(100% - (2 * var(--cap-w)) - 4px)',
        height: 0,
      }}
    >
      {/* Fixed-proportion inner stationery sheet — zero vertical transform scaling */}
      <div
        ref={bodyRef}
        className="parchment-texture-layer parchment-vignette relative w-full overflow-hidden"
        style={{
          backgroundColor: '#FBE5B9',
          backgroundImage:
            'linear-gradient(180deg, #F3D69D 0%, #FFF0CE 12%, #FBE5B9 50%, #FBE5B9 88%, #EECC90 100%)',
          boxShadow:
            'inset 10px 0 22px -12px rgba(120, 68, 18, 0.22), inset -10px 0 22px -12px rgba(120, 68, 18, 0.22)',
        }}
      >
        {/* Subtle embossed background floral lattice watermark */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
          preserveAspectRatio="xMidYMid slice"
          viewBox="0 0 360 320"
        >
          <defs>
            <pattern id={`${uid}-floral`} x="0" y="0" width="90" height="90" patternUnits="userSpaceOnUse">
              <circle cx="45" cy="45" r="22" fill="none" stroke="#A96B20" strokeWidth="0.8" />
              <path
                d="M45,23 Q52,34 45,45 Q38,34 45,23 M45,67 Q52,56 45,45 Q38,56 45,67 M23,45 Q34,52 45,45 Q34,38 23,45 M67,45 Q56,52 45,45 Q56,38 67,45"
                fill="none"
                stroke="#A96B20"
                strokeWidth="0.7"
              />
            </pattern>
          </defs>
          <rect width="360" height="320" fill={`url(#${uid}-floral)`} />
        </svg>

        {/* Crisp gold vertical edge seams merging smoothly into top/bottom cylinders */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[1.5px] bg-[#A96B20]/45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-[1.5px] bg-[#A96B20]/45"
        />

        {/* Delicate interior antique-gold stationery border lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[8px] border border-[#C89136]/45"
        />

        {/* Golden border settle sheen revealed in Stage 4 */}
        <div
          ref={edgeGlintRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-[8px] border border-[#FFF5C8] opacity-0"
          style={{ boxShadow: 'inset 0 0 12px rgba(245,209,138,0.45)' }}
        />

        {/* Four subtle delicate corner lotuses */}
        <CornerLotus pos="tl" />
        <CornerLotus pos="tr" />
        <CornerLotus pos="bl" />
        <CornerLotus pos="br" />

        {/* Upper contact curl shadow where parchment leaves top roller */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[16px]"
          style={{
            background: 'linear-gradient(180deg, rgba(72,37,20,0.24) 0%, rgba(169,107,32,0.06) 60%, transparent 100%)',
          }}
        />

        {/* Lower contact curl shadow where parchment meets descending bottom roller */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[14px]"
          style={{
            background: 'linear-gradient(0deg, rgba(72,37,20,0.24) 0%, rgba(169,107,32,0.06) 60%, transparent 100%)',
          }}
        />

        {/* Compact invitation copy with clean top clearance below settled tassels */}
        <div className="relative z-10 px-3.5 pb-6 pt-[44px] sm:px-6 sm:pb-7 sm:pt-[48px]">
          {children}
        </div>
      </div>
    </div>
  );
};
