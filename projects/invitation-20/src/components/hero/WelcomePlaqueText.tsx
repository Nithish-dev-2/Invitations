import React from 'react';

interface WelcomePlaqueTextProps {
  label: string;
}

/**
 * Renders "Welcome Everyone" in Eczar centered cleanly inside the cream
 * hanging welcome banner with floral tassels (y=15.5%..20.2%, midpoint 17.85%),
 * clearing both red corner filigree ornaments.
 */
export const WelcomePlaqueText: React.FC<WelcomePlaqueTextProps> = ({ label }) => {
  const words = label.trim().split(/\s+/);

  return (
    <div
      data-hero-plaque
      className="pointer-events-none absolute z-20 flex items-center justify-center overflow-hidden select-none"
      style={{
        left: '26%',
        width: '48%',
        top: '15.5%',
        height: '4.7%',
      }}
    >
      {/* Golden shimmer sweep across banner on first arrival */}
      <span
        data-plaque-glint
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-[#fff8de]/55 to-transparent opacity-0"
      />

      <span className="relative inline-flex items-center gap-[1.3cqw] whitespace-nowrap pt-[0.2cqw] font-['Eczar',Georgia,serif] text-[4.35cqw] font-semibold leading-none tracking-[0.015em] text-[#173f0f] [text-shadow:0_1px_0_rgba(255,248,224,0.75)]">
        {words.length >= 2 ? (
          <>
            <span data-plaque-left className="inline-block">
              {words[0]}
            </span>
            <span data-plaque-right className="inline-block">
              {words.slice(1).join(' ')}
            </span>
          </>
        ) : (
          <span data-plaque-left className="inline-block">
            {label}
          </span>
        )}
      </span>
    </div>
  );
};
