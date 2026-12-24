/**
 * ScrollEndCap.tsx
 * Fixed-width lathe-turned antique-gold finial & stepped engraved collar assembly.
 * Uses CSS width `var(--cap-w, 46px)` so `ScrollParchment` inset math guarantees
 * flush cylindrical alignment between roller ends and parchment borders on every width.
 */
import React, { useId } from 'react';

interface ScrollEndCapProps {
  side: 'left' | 'right';
  className?: string;
}

export const ScrollEndCap: React.FC<ScrollEndCapProps> = ({
  side,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const isLeft = side === 'left';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 56"
      preserveAspectRatio="none"
      className={`h-full shrink-0 select-none ${className}`}
      style={{
        width: 'var(--cap-w)',
        transform: isLeft ? undefined : 'scaleX(-1)',
      }}
    >
      <defs>
        <radialGradient id={`${uid}-sphere`} cx="36%" cy="30%" r="68%" fx="32%" fy="26%">
          <stop offset="0%" stopColor="#FFF8D2" />
          <stop offset="22%" stopColor="#F5D18A" />
          <stop offset="50%" stopColor="#D4A044" />
          <stop offset="76%" stopColor="#A96B20" />
          <stop offset="93%" stopColor="#6E4110" />
          <stop offset="100%" stopColor="#3B2005" />
        </radialGradient>

        <linearGradient id={`${uid}-collar`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#8E5615" />
          <stop offset="16%" stopColor="#FFF0CE" />
          <stop offset="38%" stopColor="#F5D18A" />
          <stop offset="65%" stopColor="#D4A044" />
          <stop offset="88%" stopColor="#9A5F1A" />
          <stop offset="100%" stopColor="#482514" />
        </linearGradient>

        <linearGradient id={`${uid}-groove`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#482514" />
          <stop offset="35%" stopColor="#8B5616" />
          <stop offset="70%" stopColor="#5C3409" />
          <stop offset="100%" stopColor="#351904" />
        </linearGradient>

        <filter id={`${uid}-shadow`} x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="2.5" stdDeviation="2.2" floodColor="#2A1205" floodOpacity="0.48" />
        </filter>
      </defs>

      <g filter={`url(#${uid}-shadow)`}>
        {/* Outermost parchment lip band flush at x=48 connecting seamlessly into cylinder */}
        <rect x="42" y="1" width="6" height="54" rx="1.5" fill={`url(#${uid}-collar)`} />
        <rect x="40.2" y="3" width="2" height="50" fill={`url(#${uid}-groove)`} />

        {/* Innerwide stepped gold collar */}
        <rect x="35" y="7.5" width="5.5" height="41" rx="2" fill={`url(#${uid}-collar)`} />
        <rect x="33.5" y="10" width="1.8" height="36" fill={`url(#${uid}-groove)`} />

        {/* Second stepped antique brass ring */}
        <rect x="28.5" y="12" width="5.2" height="32" rx="2" fill={`url(#${uid}-collar)`} />
        <rect x="27" y="15" width="1.6" height="26" fill={`url(#${uid}-groove)`} />

        {/* Flared ferrule shaft connecting collar to finial knob */}
        <path
          d="M20.5,20.5 L27.2,17 L27.2,39 L20.5,35.5 Z"
          fill={`url(#${uid}-collar)`}
        />

        {/* Polished antique-gold spherical knob */}
        <circle cx="13.8" cy="28" r="9.6" fill={`url(#${uid}-sphere)`} />
        <ellipse
          cx="11.2"
          cy="24.2"
          rx="3.2"
          ry="2.0"
          transform="rotate(-25 11.2 24.2)"
          fill="#FFFDF0"
          opacity="0.72"
        />

        {/* Delicate outer finial tip bead */}
        <circle cx="3.6" cy="28" r="2.4" fill={`url(#${uid}-sphere)`} />
      </g>
    </svg>
  );
};
