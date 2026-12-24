/**
 * ScrollRibbon.tsx
 * Rich royal-maroon velvet fabric strap wrapping around the closed scroll,
 * sitting flush at the top/bottom roller silhouette without protruding upward.
 */
import React, { forwardRef } from 'react';

interface ScrollRibbonProps {
  lowerWrapRef?: React.RefObject<HTMLDivElement | null>;
  className?: string;
}

export const ScrollRibbon = forwardRef<HTMLDivElement, ScrollRibbonProps>(
  ({ lowerWrapRef, className = '' }, ref) => {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={`pointer-events-none relative flex flex-col items-center select-none ${className}`}
        style={{ width: 'clamp(42px, 11vw, 50px)' }}
      >
        {/* Cylindrical velvet strap wrapping flush across the upper roller */}
        <div
          className="relative w-full"
          style={{
            height: 'var(--roller-h)',
            background:
              'linear-gradient(180deg, #50070C 0%, #780D16 26%, #6B0B13 55%, #50070C 82%, #350508 100%)',
            boxShadow:
              '4px 0 10px rgba(32, 6, 8, 0.32), -4px 0 10px rgba(32, 6, 8, 0.32)',
          }}
        >
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, rgba(255,215,170,0.08) 0px, rgba(0,0,0,0.12) 2px, transparent 4px)',
            }}
          />

          <span
            className="absolute inset-y-0 left-0 w-[2.5px]"
            style={{
              background:
                'linear-gradient(180deg, #A96B20 0%, #F5D18A 32%, #D4A044 68%, #6E4110 100%)',
            }}
          />
          <span
            className="absolute inset-y-0 right-0 w-[2.5px]"
            style={{
              background:
                'linear-gradient(180deg, #A96B20 0%, #F5D18A 32%, #D4A044 68%, #6E4110 100%)',
            }}
          />
        </div>

        {/* Lower wrap clasp underneath closed scroll — releases smoothly in Stage 2 */}
        <div
          ref={lowerWrapRef}
          className="relative -mt-[2px] h-[11px] w-[96%] overflow-hidden rounded-b-lg"
          style={{
            background:
              'linear-gradient(180deg, #42060A 0%, #640A12 50%, #350508 100%)',
            boxShadow: '0 4px 10px rgba(28, 4, 6, 0.4)',
            transformOrigin: '50% 0%',
          }}
        >
          <span className="absolute inset-y-0 left-0 w-[2px] bg-[#D4A044]" />
          <span className="absolute inset-y-0 right-0 w-[2px] bg-[#D4A044]" />
          <span className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#F5D18A]/70" />
        </div>
      </div>
    );
  }
);
ScrollRibbon.displayName = 'ScrollRibbon';
