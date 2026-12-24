/**
 * ScrollTassel.tsx
 * Compact, refined golden silk tassel with beaded neck, fluted dome cap,
 * and organic silk strands — proportioned cleanly so tassels clear both the
 * closed "TAP TO OPEN" prompt and opened heading without touching text.
 */
import { forwardRef, useId } from 'react';

interface ScrollTasselProps {
  side: 'left' | 'right';
  className?: string;
}

interface StrandSpec {
  d: string;
  color: string;
  width: number;
  opacity: number;
}

const STRANDS: StrandSpec[] = [
  { d: 'M14,22 Q11.5,33 8.2,44', color: '#8F5914', width: 1.0, opacity: 0.9 },
  { d: 'M14.6,22 Q12.6,34 9.8,46', color: '#D4A044', width: 1.05, opacity: 0.95 },
  { d: 'M15.2,22 Q13.5,35 11.4,44.5', color: '#F5D18A', width: 0.95, opacity: 0.92 },
  { d: 'M15.9,22 Q14.4,35 12.9,47', color: '#B47922', width: 1.05, opacity: 0.95 },
  { d: 'M16.5,22 Q15.4,35 14.3,45.5', color: '#FFF0CE', width: 0.9, opacity: 0.88 },
  { d: 'M17.2,22 Q16.4,36 15.8,48', color: '#D4A044', width: 1.1, opacity: 0.96 },
  { d: 'M17.9,22 Q17.8,35 17.4,46', color: '#9D6217', width: 1.0, opacity: 0.92 },
  { d: 'M18.6,22 Q18.8,36 18.9,48.5', color: '#F5D18A', width: 1.1, opacity: 0.98 },
  { d: 'M19.3,22 Q19.7,35 20.3,46.5', color: '#FFF0CE', width: 0.9, opacity: 0.86 },
  { d: 'M19.9,22 Q20.7,36 21.8,47.5', color: '#C68D2E', width: 1.05, opacity: 0.96 },
  { d: 'M20.5,22 Q21.6,35 23.1,45.5', color: '#F5D18A', width: 1.0, opacity: 0.94 },
  { d: 'M21.1,22 Q22.5,35 24.5,46.5', color: '#A96B20', width: 1.05, opacity: 0.95 },
  { d: 'M21.6,22 Q23.4,34 26.0,44', color: '#EAD08B', width: 0.95, opacity: 0.92 },
  { d: 'M22.1,22 Q24.2,33 27.6,45', color: '#7D4B10', width: 0.95, opacity: 0.9 },
];

export const ScrollTassel = forwardRef<HTMLDivElement, ScrollTasselProps>(
  ({ side, className = '' }, ref) => {
    const uid = useId().replace(/:/g, '');
    const isLeft = side === 'left';

    return (
      <div
        ref={ref}
        className={`tassel-root select-none ${
          isLeft ? 'tassel-left-idle' : 'tassel-right-idle'
        } ${className}`}
        style={{
          width: '24px',
          height: '38px',
          transformOrigin: '50% 0%',
        }}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 36 52"
          className="h-full w-full overflow-visible"
        >
          <defs>
            <radialGradient id={`${uid}-bead`} cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#FFF7D6" />
              <stop offset="40%" stopColor="#E6BC63" />
              <stop offset="80%" stopColor="#A96B20" />
              <stop offset="100%" stopColor="#5C3508" />
            </radialGradient>

            <linearGradient id={`${uid}-cap`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFEFA8" />
              <stop offset="35%" stopColor="#D4A044" />
              <stop offset="72%" stopColor="#A96B20" />
              <stop offset="100%" stopColor="#5A3308" />
            </linearGradient>

            <filter id={`${uid}-drop`} x="-25%" y="-10%" width="150%" height="135%">
              <feDropShadow dx="0" dy="2.5" stdDeviation="1.8" floodColor="#2C1306" floodOpacity="0.4" />
            </filter>
          </defs>

          <g filter={`url(#${uid}-drop)`}>
            <circle cx="18" cy="3.2" r="2.2" fill="none" stroke="#E5B75B" strokeWidth="1.3" />
            <line x1="18" y1="5" x2="18" y2="8.2" stroke="#D4A044" strokeWidth="1.5" />

            <circle cx="18" cy="9.4" r="2.5" fill={`url(#${uid}-bead)`} />
            <circle cx="18" cy="13.5" r="2.0" fill={`url(#${uid}-bead)`} />

            <path
              d="M15.2,15.2 C12.8,17 11.4,19.8 11.2,22.5 C14,23.6 22,23.6 24.8,22.5 C24.6,19.8 23.2,17 20.8,15.2 Z"
              fill={`url(#${uid}-cap)`}
              stroke="#7A4910"
              strokeWidth="0.6"
            />
            <path
              d="M11.1,22 Q18,23.6 24.9,22"
              fill="none"
              stroke="#FFF0CE"
              strokeWidth="0.85"
              strokeOpacity="0.85"
            />

            {STRANDS.map((s, idx) => (
              <path
                key={idx}
                d={s.d}
                fill="none"
                stroke={s.color}
                strokeWidth={s.width}
                strokeLinecap="round"
                opacity={s.opacity}
              />
            ))}
          </g>
        </svg>
      </div>
    );
  }
);
ScrollTassel.displayName = 'ScrollTassel';
