/**
 * ScrollRoller.tsx
 * Pure cylindrical champagne-ivory parchment roller spanning flush between the
 * left and right `ScrollEndCap` collars (so parchment sides below align 100%
 * seamlessly inside the ivory cylinder roll without overhanging brass collars).
 */
import React, { useId } from 'react';

interface ScrollRollerProps {
  position: 'top' | 'bottom';
  highlightRef?: React.RefObject<HTMLDivElement | null>;
  textureShiftRef?: React.RefObject<SVGPatternElement | null>;
  className?: string;
}

export const ScrollRoller: React.FC<ScrollRollerProps> = ({
  position,
  highlightRef,
  textureShiftRef,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const isTop = position === 'top';

  return (
    <div
      className={`roller-shimmer scroll-roller-animated relative h-full min-w-0 flex-1 overflow-hidden ${className}`}
      style={{
        boxShadow: isTop
          ? '0 5px 12px -2px rgba(48, 22, 8, 0.34), inset 0 1px 0 rgba(255,250,232,0.75)'
          : '0 7px 16px -2px rgba(42, 18, 6, 0.44), 0 -2px 6px rgba(100, 62, 18, 0.2)',
      }}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 360 56"
        preserveAspectRatio="none"
        className="block h-full w-full"
      >
        <defs>
          <linearGradient id={`${uid}-cyl`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D8AD5C" />
            <stop offset="10%" stopColor="#F5DBA0" />
            <stop offset="26%" stopColor="#FFF0CE" />
            <stop offset="44%" stopColor="#FBE5B9" />
            <stop offset="68%" stopColor="#ECC577" />
            <stop offset="86%" stopColor="#C89138" />
            <stop offset="96%" stopColor="#945D18" />
            <stop offset="100%" stopColor="#5D350A" />
          </linearGradient>

          <pattern
            ref={textureShiftRef}
            id={`${uid}-weave`}
            x="0"
            y="0"
            width="28"
            height="14"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M14 0 L28 7 L14 14 L0 7 Z"
              fill="none"
              stroke="#A96B20"
              strokeWidth="0.45"
              strokeOpacity="0.14"
            />
            <circle cx="14" cy="7" r="1.0" fill="#A96B20" fillOpacity="0.12" />
          </pattern>

          <linearGradient id={`${uid}-filigree`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DFAD4C" />
            <stop offset="50%" stopColor="#A96B20" />
            <stop offset="100%" stopColor="#7A480D" />
          </linearGradient>
        </defs>

        {/* Cylindrical parchment body filling 100% between ScrollEndCap collars */}
        <rect x="0" y="0" width="360" height="56" fill={`url(#${uid}-cyl)`} />
        <rect x="0" y="0" width="360" height="56" fill={`url(#${uid}-weave)`} />
        <rect x="0" y="7" width="360" height="10" fill="#FFF8E2" fillOpacity="0.32" />

        {/* Subtle end-seam ring transition next to outer collars (only 3px inside edges) */}
        <line x1="2" y1="0" x2="2" y2="56" stroke="#8E5615" strokeWidth="1.5" strokeOpacity="0.45" />
        <line x1="358" y1="0" x2="358" y2="56" stroke="#8E5615" strokeWidth="1.5" strokeOpacity="0.45" />

        {/* Left & Right Embossed Antique Gold Floral Scrollwork (on top roller) */}
        {isTop && (
          <g fill="none" stroke={`url(#${uid}-filigree)`} strokeLinecap="round" opacity="0.82">
            <g transform="translate(142, 28) scale(-1, 1)">
              <path d="M0,0 C12,-6 24,-10 38,-6 C46,-4 52,2 44,6 C37,9 30,3 35,-1" strokeWidth="1.35" />
              <path d="M6,-2 C18,6 30,10 44,6 C54,3 58,-5 48,-8" strokeWidth="1.15" />
              <path d="M18,-5 C24,-14 34,-15 41,-10" strokeWidth="1.0" />
              <path d="M18,5 C25,14 35,14 42,9" strokeWidth="1.0" />
              <path d="M52,0 C60,-4 68,-2 72,0 C68,2 60,4 52,0 Z" fill="#C98E34" fillOpacity="0.65" strokeWidth="0.9" />
              <circle cx="58" cy="-7" r="1.4" fill="#B87D24" stroke="none" />
              <circle cx="58" cy="7" r="1.4" fill="#B87D24" stroke="none" />
            </g>

            <g transform="translate(218, 28)">
              <path d="M0,0 C12,-6 24,-10 38,-6 C46,-4 52,2 44,6 C37,9 30,3 35,-1" strokeWidth="1.35" />
              <path d="M6,-2 C18,6 30,10 44,6 C54,3 58,-5 48,-8" strokeWidth="1.15" />
              <path d="M18,-5 C24,-14 34,-15 41,-10" strokeWidth="1.0" />
              <path d="M18,5 C25,14 35,14 42,9" strokeWidth="1.0" />
              <path d="M52,0 C60,-4 68,-2 72,0 C68,2 60,4 52,0 Z" fill="#C98E34" fillOpacity="0.65" strokeWidth="0.9" />
              <circle cx="58" cy="-7" r="1.4" fill="#B87D24" stroke="none" />
              <circle cx="58" cy="7" r="1.4" fill="#B87D24" stroke="none" />
            </g>
          </g>
        )}

        {/* Bottom roller subtle embossed line */}
        {!isTop && (
          <g stroke="#A96B20" strokeOpacity="0.34" fill="none">
            <line x1="16" y1="18" x2="344" y2="18" strokeWidth="0.7" />
            <line x1="16" y1="38" x2="344" y2="38" strokeWidth="0.7" />
            <path d="M164,28 Q180,22 196,28 Q180,34 164,28 Z" fill="#C89136" fillOpacity="0.22" strokeWidth="0.8" />
          </g>
        )}

        {/* Crisp rolled parchment lip line */}
        <line
          x1="0"
          y1={isTop ? 53 : 3}
          x2="360"
          y2={isTop ? 53 : 3}
          stroke="#6A3C0D"
          strokeWidth="0.9"
          strokeOpacity="0.45"
        />
      </svg>

      {/* Movable cylindrical highlight reflection animated by GSAP */}
      <div
        ref={highlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[-15%] w-[36%] opacity-70"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(255,252,232,0.36) 50%, transparent 100%)',
        }}
      />
    </div>
  );
};
