export interface OrnamentalDividerProps {
  className?: string;
  bgColor?: string;
}

/**
 * Slim Royal Navy & Gold Geometric Rosette Ornamental Ribbon Divider
 * Compact, flush ribbon strip with zero gaps before and after.
 */
export function OrnamentalDivider({
  className = '',
  bgColor = '#061426',
}: OrnamentalDividerProps) {
  return (
    <div
      className={`relative w-full h-[16px] sm:h-[18px] overflow-hidden select-none z-30 pointer-events-none m-0 p-0 block border-y border-[#cca658]/35 ${className}`}
      style={{ backgroundColor: bgColor }}
      aria-hidden="true"
    >
      {/* Double Gold Hairline Top */}
      <div className="absolute top-0 inset-x-0 flex flex-col gap-[1px]">
        <div className="w-full h-[1px] bg-gradient-to-r from-[#cca658]/30 via-[#f0cf85] to-[#cca658]/30" />
        <div className="w-full h-[0.75px] bg-gradient-to-r from-[#cca658]/20 via-[#dfb76c]/70 to-[#cca658]/20" />
      </div>

      {/* Double Gold Hairline Bottom */}
      <div className="absolute bottom-0 inset-x-0 flex flex-col gap-[1px]">
        <div className="w-full h-[0.75px] bg-gradient-to-r from-[#cca658]/20 via-[#dfb76c]/70 to-[#cca658]/20" />
        <div className="w-full h-[1px] bg-gradient-to-r from-[#cca658]/30 via-[#f0cf85] to-[#cca658]/30" />
      </div>

      {/* Repeating SVG Pattern of 8-point Rosettes and Celestial Diamonds */}
      <svg
        className="w-full h-full block"
        preserveAspectRatio="repeat-x"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="royal-rosette-ribbon-pattern"
            width="28"
            height="18"
            patternUnits="userSpaceOnUse"
          >
            {/* Center 8-point Rosette at x=14, y=9 */}
            <g transform="translate(14, 9)" stroke="#dfb76c" fill="none">
              {/* Outermost 8-point Star tips */}
              <path
                d="M0 -5.2 L1.4 -3 L4 -4 L3 -1.4 L5.2 0 L3 1.4 L4 4 L1.4 3 L0 5.2 L-1.4 3 L-4 4 L-3 1.4 L-5.2 0 L-3 -1.4 L-4 -4 L-1.4 -3 Z"
                strokeWidth="0.65"
                fill="#061426"
              />

              {/* Overlapping Square 1 (axial) */}
              <rect
                x="-3"
                y="-3"
                width="6"
                height="6"
                strokeWidth="0.65"
                stroke="#e8c57b"
              />

              {/* Overlapping Square 2 (rotated 45 deg) */}
              <rect
                x="-3"
                y="-3"
                width="6"
                height="6"
                transform="rotate(45)"
                strokeWidth="0.65"
                stroke="#e8c57b"
              />

              {/* Inner Ring */}
              <circle cx="0" cy="0" r="1.8" strokeWidth="0.65" stroke="#f2d592" />

              {/* Central Gold Dot */}
              <circle cx="0" cy="0" r="0.75" fill="#f5dc9f" stroke="none" />
            </g>

            {/* Intermediate Celestial Diamond at x=0 and x=28, y=9 */}
            <g transform="translate(0, 9)" fill="#e8c57b" stroke="none">
              <polygon points="0,-1.5 1.5,0 0,1.5 -1.5,0" />
            </g>
            <g transform="translate(28, 9)" fill="#e8c57b" stroke="none">
              <polygon points="0,-1.5 1.5,0 0,1.5 -1.5,0" />
            </g>
          </pattern>
        </defs>

        {/* Full-width strip filled with the repeating motif */}
        <rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          fill="url(#royal-rosette-ribbon-pattern)"
        />
      </svg>
    </div>
  );
}

export default OrnamentalDivider;
