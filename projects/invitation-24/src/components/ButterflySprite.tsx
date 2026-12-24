import React, { useId } from 'react';

export interface ButterflySpriteProps {
  size?: number;
  variant?: 'cream-gold' | 'blush-coral';
  cadence?: 'gentle' | 'lively' | 'dreamy';
  className?: string;
}

const WING_PALETTES = {
  'cream-gold': {
    inner: '#fffef8',
    mid: '#ffe9be',
    outer: '#eab55e',
    edge: '#b87f2c',
    vein: '#9f6a20',
  },
  'blush-coral': {
    inner: '#fffefa',
    mid: '#ffe2d8',
    outer: '#f19ba8',
    edge: '#cf6879',
    vein: '#b85466',
  },
} as const;

const WING_ANIMATIONS = {
  gentle: {
    left: 'animate-[butterflyWingLeft_0.54s_ease-in-out_infinite]',
    right: 'animate-[butterflyWingRight_0.54s_ease-in-out_infinite]',
  },
  lively: {
    left: 'animate-[butterflyWingLeft_0.42s_ease-in-out_-0.18s_infinite]',
    right: 'animate-[butterflyWingRight_0.42s_ease-in-out_-0.18s_infinite]',
  },
  dreamy: {
    left: 'animate-[butterflyWingLeft_0.66s_ease-in-out_-0.3s_infinite]',
    right: 'animate-[butterflyWingRight_0.66s_ease-in-out_-0.3s_infinite]',
  },
} as const;

/**
 * Painted watercolor butterfly SVG with hinged 3D flapping left/right wings.
 * Uses scoped useId() gradient IDs so multiple airborne butterflies render safely side by side.
 */
export const ButterflySprite: React.FC<ButterflySpriteProps> = ({
  size = 28,
  variant = 'cream-gold',
  cadence = 'gentle',
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const leftGradId = `bf-wing-l-${uid}`;
  const rightGradId = `bf-wing-r-${uid}`;
  const palette = WING_PALETTES[variant];
  const wings = WING_ANIMATIONS[cadence];

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={Math.round(size * 0.875)}
      viewBox="0 0 64 56"
      fill="none"
      className={`[filter:drop-shadow(0_2px_4px_rgba(24,52,78,0.22))] ${className}`}
    >
      <defs>
        <radialGradient id={leftGradId} cx="72%" cy="48%" r="72%">
          <stop offset="0%" stopColor={palette.inner} stopOpacity="0.98" />
          <stop offset="56%" stopColor={palette.mid} stopOpacity="0.94" />
          <stop offset="86%" stopColor={palette.outer} stopOpacity="0.9" />
          <stop offset="100%" stopColor={palette.edge} stopOpacity="0.88" />
        </radialGradient>
        <radialGradient id={rightGradId} cx="28%" cy="48%" r="72%">
          <stop offset="0%" stopColor={palette.inner} stopOpacity="0.98" />
          <stop offset="56%" stopColor={palette.mid} stopOpacity="0.94" />
          <stop offset="86%" stopColor={palette.outer} stopOpacity="0.9" />
          <stop offset="100%" stopColor={palette.edge} stopOpacity="0.88" />
        </radialGradient>
      </defs>

      {/* Left forewing + hindwing fluttering on thorax hinge */}
      <g className={`butterfly-wing-flap-left origin-[31.5px_27px] ${wings.left}`}>
        <path
          d="M 31 24 C 24 10, 8 4, 4 12 C 1 19, 13 28, 30 27 Z"
          fill={`url(#${leftGradId})`}
        />
        <path
          d="M 30.5 27.5 C 18 28, 8 34, 11 43 C 14 50, 26 44, 31 32 Z"
          fill={`url(#${leftGradId})`}
          opacity="0.94"
        />
        <path
          d="M 6.5 10.5 C 5.2 12.2, 5.4 15.2, 7.6 17.5"
          stroke={palette.vein}
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.6"
        />
      </g>

      {/* Right forewing + hindwing fluttering on thorax hinge */}
      <g className={`butterfly-wing-flap-right origin-[32.5px_27px] ${wings.right}`}>
        <path
          d="M 33 24 C 40 10, 56 4, 60 12 C 63 19, 51 28, 34 27 Z"
          fill={`url(#${rightGradId})`}
        />
        <path
          d="M 33.5 27.5 C 46 28, 56 34, 53 43 C 50 50, 38 44, 33 32 Z"
          fill={`url(#${rightGradId})`}
          opacity="0.94"
        />
        <path
          d="M 57.5 10.5 C 58.8 12.2, 58.6 15.2, 56.4 17.5"
          stroke={palette.vein}
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.6"
        />
      </g>

      {/* Body & slender antennae */}
      <ellipse cx="32" cy="28.5" rx="1.6" ry="6.2" fill="#5e3a28" opacity="0.9" />
      <path
        d="M 31.2 22.5 C 29.5 17, 27.5 14.5, 25.5 13.5 M 32.8 22.5 C 34.5 17, 36.5 14.5, 38.5 13.5"
        stroke="#5e3a28"
        strokeWidth="0.75"
        strokeLinecap="round"
        opacity="0.78"
      />
    </svg>
  );
};
