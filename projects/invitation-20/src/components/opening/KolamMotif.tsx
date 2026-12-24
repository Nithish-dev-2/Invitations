import React from 'react';

interface KolamMotifProps {
  className?: string;
}

/**
 * Authentic Tamil Kambi Kolam ornament (matches the reference 4-loop diamond knot
 * with 4 cardinal dots and 4 outer corner pulli dots), ready for GSAP stroke-draw animation.
 * Rendered cleanly without an outer page border.
 */
export const KolamMotif: React.FC<KolamMotifProps> = ({ className = '' }) => {
  return (
    <div className={`flex items-center justify-center gap-[2.8cqw] ${className}`}>
      {/* Subtle left fading maroon hairline accent (not a page border) */}
      <span
        aria-hidden="true"
        className="h-[1.5px] w-[7.5cqw] rounded-full bg-gradient-to-l from-[#8d1b12]/65 via-[#8d1b12]/25 to-transparent"
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 100 80"
        className="h-full w-auto text-[#8d1b12] drop-shadow-[0_1px_0_rgba(255,232,190,0.45)]"
        fill="none"
      >
        {/* Continuous 4-loop diamond Kambi Kolam weave */}
        <path
          data-kolam-path
          d="M 45.8 19.8 C 40.5 11.5, 44.2 5, 50 5 C 55.8 5, 59.5 11.5, 54.2 19.8 L 30.8 43.2 C 22.5 48.5, 16 44.8, 16 40 C 16 35.2, 22.5 31.5, 30.8 36.8 L 54.2 60.2 C 59.5 68.5, 55.8 75, 50 75 C 44.2 75, 40.5 68.5, 45.8 60.2 L 69.2 36.8 C 77.5 31.5, 84 35.2, 84 40 C 84 44.8, 77.5 48.5, 69.2 43.2 Z"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Inner diagonal lattice forming the 2x2 central diamond */}
        <path
          data-kolam-path
          d="M 40 30 L 60 50"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          data-kolam-path
          d="M 60 30 L 40 50"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* 4 Outer Pulli Dots (NW, NE, SW, SE) */}
        <circle data-kolam-dot cx="35" cy="24" r="2.5" fill="currentColor" />
        <circle data-kolam-dot cx="65" cy="24" r="2.5" fill="currentColor" />
        <circle data-kolam-dot cx="35" cy="56" r="2.5" fill="currentColor" />
        <circle data-kolam-dot cx="65" cy="56" r="2.5" fill="currentColor" />

        {/* Subtle Inner Cardinal Loop Dots */}
        <circle data-kolam-dot cx="50" cy="13" r="1.35" fill="currentColor" opacity="0.65" />
        <circle data-kolam-dot cx="50" cy="67" r="1.35" fill="currentColor" opacity="0.65" />
        <circle data-kolam-dot cx="24" cy="40" r="1.35" fill="currentColor" opacity="0.65" />
        <circle data-kolam-dot cx="76" cy="40" r="1.35" fill="currentColor" opacity="0.65" />
      </svg>

      {/* Subtle right fading maroon hairline accent */}
      <span
        aria-hidden="true"
        className="h-[1.5px] w-[7.5cqw] rounded-full bg-gradient-to-r from-[#8d1b12]/65 via-[#8d1b12]/25 to-transparent"
      />
    </div>
  );
};
