import React from 'react';
import { generateLaceGeometry } from './laceGeometry';

interface TopFlapLaceProps {
  className?: string;
}

export const TopFlapLace: React.FC<TopFlapLaceProps> = ({ className = '' }) => {
  // Coordinate space: 360 width, 140 height (where apex tip is at 180, 140)
  const leftEdge = generateLaceGeometry(0, 0, 180, 140, 12, 1);
  const rightEdge = generateLaceGeometry(360, 0, 180, 140, 12, -1);

  return (
    <svg
      viewBox="0 0 360 155"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-full pointer-events-none overflow-visible ${className}`}
    >
      <defs>
        {/* Soft, realistic drop shadow beneath the lace onto the envelope paper */}
        <filter id="lace-subtle-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="1.5" stdDeviation="1.8" floodColor="#423422" floodOpacity="0.18" />
        </filter>

        {/* Crochet lace translucent fill gradient - Warm Ivory / Antique Cream */}
        <linearGradient id="lace-crochet-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#FAF5ED" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#EFE3D0" stopOpacity="0.78" />
        </linearGradient>
      </defs>

      <g filter="url(#lace-subtle-shadow)">
        {/* ================= LEFT DIAGONAL LACE ================= */}
        {/* Mesh Base Band */}
        <path
          d={leftEdge.bandPath}
          fill="url(#lace-crochet-fill)"
          stroke="#F6EFE5"
          strokeWidth="0.5"
          opacity="0.85"
        />

        {leftEdge.scallops.map((scallop, idx) => (
          <g key={`left-scallop-${idx}`}>
            {/* Outer Scallop Arch */}
            <path
              d={scallop.outerD}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            {/* Inner Concentric Arch */}
            <path
              d={scallop.innerD}
              fill="none"
              stroke="#F5ECE0"
              strokeWidth="0.75"
              strokeLinecap="round"
              opacity="0.85"
            />
            {/* Eyelet dot */}
            <circle
              cx={scallop.eyeletX}
              cy={scallop.eyeletY}
              r={1.5}
              fill="#FFFFFF"
              stroke="#DFCDB5"
              strokeWidth="0.5"
            />
            {/* Picot Pearl at Peak */}
            <circle
              cx={scallop.picotX}
              cy={scallop.picotY}
              r={0.9}
              fill="#FFFFFF"
            />
          </g>
        ))}

        {/* ================= RIGHT DIAGONAL LACE ================= */}
        {/* Mesh Base Band */}
        <path
          d={rightEdge.bandPath}
          fill="url(#lace-crochet-fill)"
          stroke="#F6EFE5"
          strokeWidth="0.5"
          opacity="0.85"
        />

        {rightEdge.scallops.map((scallop, idx) => (
          <g key={`right-scallop-${idx}`}>
            {/* Outer Scallop Arch */}
            <path
              d={scallop.outerD}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            {/* Inner Concentric Arch */}
            <path
              d={scallop.innerD}
              fill="none"
              stroke="#F5ECE0"
              strokeWidth="0.75"
              strokeLinecap="round"
              opacity="0.85"
            />
            {/* Eyelet dot */}
            <circle
              cx={scallop.eyeletX}
              cy={scallop.eyeletY}
              r={1.5}
              fill="#FFFFFF"
              stroke="#DFCDB5"
              strokeWidth="0.5"
            />
            {/* Picot Pearl at Peak */}
            <circle
              cx={scallop.picotX}
              cy={scallop.picotY}
              r={0.9}
              fill="#FFFFFF"
            />
          </g>
        ))}

        {/* ================= CENTER TIP ROSETTE / CAP ================= */}
        <g transform="translate(180, 140)">
          <path
            d="M -10 -2 Q -13 9 0 12 Q 13 9 10 -2 Z"
            fill="url(#lace-crochet-fill)"
            stroke="#F6EFE5"
            strokeWidth="0.9"
          />
          <circle cx="0" cy="5.5" r="1.8" fill="#FFFFFF" />
          <circle cx="-4" cy="3.5" r="1.1" fill="#FFFFFF" />
          <circle cx="4" cy="3.5" r="1.1" fill="#FFFFFF" />
          <circle cx="0" cy="13" r="1" fill="#FFFFFF" />
        </g>
      </g>
    </svg>
  );
};
