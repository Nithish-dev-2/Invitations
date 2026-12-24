import React, { useId } from 'react';

interface OrnamentProps {
  className?: string;
  color?: string;
}

interface DiamondDividerProps extends OrnamentProps {
  flip?: boolean;
}

/**
 * Pure SVG vector for the diamond divider line flanking 'And'
 * Features a needle-thin tapered vector path that gradually thins and fades to 0 opacity at the ends.
 * Uses userSpaceOnUse gradients for 100% reliable rendering in all browsers without collapsing.
 */
export const DiamondDividerSvg: React.FC<DiamondDividerProps> = ({
  className = 'w-18 sm:w-22 h-2.5 sm:h-3',
  color = '#705C30',
  flip = false,
}) => {
  const uniqueId = useId().replace(/:/g, '');
  const gradL = `taperL-${uniqueId}`;
  const gradR = `taperR-${uniqueId}`;

  return (
    <svg
      viewBox="0 0 100 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${flip ? 'scale-x-[-1]' : ''}`}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        {/* Outer tapered fade: 0 opacity at needle tip (x=0), smooth fade to solid at dot (x=43) */}
        <linearGradient id={gradL} gradientUnits="userSpaceOnUse" x1="0" y1="6" x2="43" y2="6">
          <stop offset="0%" stopColor={color} stopOpacity="0" />
          <stop offset="25%" stopColor={color} stopOpacity="0.25" />
          <stop offset="60%" stopColor={color} stopOpacity="0.75" />
          <stop offset="100%" stopColor={color} stopOpacity="1" />
        </linearGradient>

        {/* Inner tapered fade: solid at dot (x=57), smooth fade towards needle tip (x=100) */}
        <linearGradient id={gradR} gradientUnits="userSpaceOnUse" x1="57" y1="6" x2="100" y2="6">
          <stop offset="0%" stopColor={color} stopOpacity="1" />
          <stop offset="40%" stopColor={color} stopOpacity="0.75" />
          <stop offset="75%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Outer line: sharp needle point at x=0 gradually thickening to 1.2px at x=43 */}
      <path
        d="M 0,6 Q 20,5.65 43,5.4 L 43,6.6 Q 20,6.35 0,6 Z"
        fill={`url(#${gradL})`}
      />

      {/* Outer accent dot */}
      <circle cx="44.5" cy="6" r="1.1" fill={color} />

      {/* Sharp 45° Gold Diamond */}
      <polygon
        points="50,1.8 54.2,6 50,10.2 45.8,6"
        fill={color}
      />

      {/* Inner accent dot */}
      <circle cx="55.5" cy="6" r="1.1" fill={color} />

      {/* Inner line: from 1.2px at x=57 gradually thinning down to needle point at x=100 */}
      <path
        d="M 57,5.4 Q 80,5.65 100,6 Q 80,6.35 57,6.6 Z"
        fill={`url(#${gradR})`}
      />
    </svg>
  );
};

/**
 * Pure SVG vector for the top and bottom Fleur-de-lis / Lotus Blossom Flourish
 * Features needle-thin tapered vector paths on both sides that gradually thin and fade towards the ends.
 */
export const FleurFlourishSvg: React.FC<OrnamentProps> = ({
  className = 'w-44 sm:w-52 h-4 sm:h-5',
  color = '#705C30',
}) => {
  const uniqueId = useId().replace(/:/g, '');
  const gradL = `flourishL-${uniqueId}`;
  const gradR = `flourishR-${uniqueId}`;

  return (
    <svg
      viewBox="0 0 200 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        {/* Left outer line fade: needle tip at x=0 fading out, thickening to 1.2px at x=85 */}
        <linearGradient id={gradL} gradientUnits="userSpaceOnUse" x1="0" y1="12" x2="85" y2="12">
          <stop offset="0%" stopColor={color} stopOpacity="0" />
          <stop offset="25%" stopColor={color} stopOpacity="0.25" />
          <stop offset="65%" stopColor={color} stopOpacity="0.75" />
          <stop offset="100%" stopColor={color} stopOpacity="1" />
        </linearGradient>

        {/* Right outer line fade: 1.2px at x=115 fading to needle tip at x=200 */}
        <linearGradient id={gradR} gradientUnits="userSpaceOnUse" x1="115" y1="12" x2="200" y2="12">
          <stop offset="0%" stopColor={color} stopOpacity="1" />
          <stop offset="35%" stopColor={color} stopOpacity="0.75" />
          <stop offset="75%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Left tapered needle line */}
      <path
        d="M 0,12 Q 40,11.65 85,11.4 L 85,12.6 Q 40,12.35 0,12 Z"
        fill={`url(#${gradL})`}
      />

      {/* Left accent dot */}
      <circle cx="87" cy="12" r="1.3" fill={color} />

      {/* Center Fleur-de-lis Blossom (centered at x=100, y=12) */}
      <g transform="translate(100, 12)">
        {/* Central tall petal */}
        <path
          d="M0,-11 C2,-6 2,-1 0,3 C-2,-1 -2,-6 0,-11 Z"
          fill={color}
        />
        {/* Subtle center vein */}
        <line
          x1="0"
          y1="-8"
          x2="0"
          y2="2"
          stroke="#FAF7F2"
          strokeWidth="0.6"
          strokeLinecap="round"
          opacity="0.45"
        />

        {/* Left curving leaf */}
        <path
          d="M-0.8,0 C-3.5,-3.5 -8.5,-4.5 -9.5,-0.5 C-10,2.5 -5,3.2 -0.8,1.2 Z"
          fill={color}
        />

        {/* Right curving leaf */}
        <path
          d="M0.8,0 C3.5,-3.5 8.5,-4.5 9.5,-0.5 C10,2.5 5,3.2 0.8,1.2 Z"
          fill={color}
        />

        {/* Left lower small leaf */}
        <ellipse
          cx="-4.5"
          cy="4.2"
          rx="2.5"
          ry="1.2"
          transform="rotate(-15, -4.5, 4.2)"
          fill={color}
        />

        {/* Right lower small leaf */}
        <ellipse
          cx="4.5"
          cy="4.2"
          rx="2.5"
          ry="1.2"
          transform="rotate(15, 4.5, 4.2)"
          fill={color}
        />

        {/* Bottom pendant drop */}
        <path
          d="M0,3.5 C1.5,5 1.8,7.5 0,9.5 C-1.8,7.5 -1.5,5 0,3.5 Z"
          fill={color}
        />
      </g>

      {/* Right accent dot */}
      <circle cx="113" cy="12" r="1.3" fill={color} />

      {/* Right tapered needle line */}
      <path
        d="M 115,11.4 Q 160,11.65 200,12 Q 160,12.35 115,12.6 Z"
        fill={`url(#${gradR})`}
      />
    </svg>
  );
};
