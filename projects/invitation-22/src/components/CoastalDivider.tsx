import React from 'react';

interface CoastalDividerProps {
  className?: string;
}

/**
 * Fine antique-gold and sea-teal divider echoing sunrise rays and ocean horizon lines.
 */
export const CoastalDivider: React.FC<CoastalDividerProps> = ({ className = '' }) => {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 ${className}`}
    >
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#d3a359]/80" />
      <svg
        viewBox="0 0 36 20"
        className="h-4 w-7 text-[#b8863b]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Sunrise arc & horizon */}
        <path d="M4 14h28" strokeOpacity="0.65" />
        <path d="M12 14a6 6 0 0 1 12 0" fill="#ffe7a6" fillOpacity="0.55" />
        <path d="M18 3.5v2.2M11.2 6.2l1.5 1.5M24.8 6.2l-1.5 1.5" />
        {/* Gentle tide curl underneath */}
        <path d="M9 17.2c3-1.4 6 1.4 9 0s6-1.4 9 0" stroke="#1d6b73" strokeOpacity="0.7" />
      </svg>
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#d3a359]/80" />
    </div>
  );
};
