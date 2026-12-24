import React from 'react';

// Corner Filigree Ornament matching Screenshot 2 and 3
export const CornerOrnament: React.FC<{ position: 'tl' | 'tr' | 'bl' | 'br'; className?: string }> = ({
  position,
  className = '',
}) => {
  const rotationClass = {
    tl: 'top-2.5 left-2.5',
    tr: 'top-2.5 right-2.5 -scale-x-100',
    bl: 'bottom-2.5 left-2.5 -scale-y-100',
    br: 'bottom-2.5 right-2.5 -scale-x-100 -scale-y-100',
  }[position];

  return (
    <svg
      viewBox="0 0 40 40"
      className={`absolute w-6 h-6 sm:w-8 sm:h-8 text-[#D4AF37] opacity-80 pointer-events-none select-none ${rotationClass} ${className}`}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M 2 2 L 2 24 L 3.5 24 L 3.5 3.5 L 24 3.5 L 24 2 Z" opacity="0.6" />
      <path
        d="M 6 6 C 10 6, 14 10, 14 14 C 14 18, 10 20, 7 18 C 5 16, 6 13, 8 13 C 10 13, 11 15, 10 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <circle cx="5" cy="5" r="1.4" />
    </svg>
  );
};

// Traditional South Indian Brass Deepam (Auspicious Diya)
export const BrassDeepam: React.FC<{ size?: number; className?: string }> = ({ size = 38, className = '' }) => {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 60 70"
        width={size}
        height={(size * 70) / 60}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="filter drop-shadow-[0_2px_8px_rgba(212,175,55,0.6)]"
      >
        <defs>
          <linearGradient id="deepamGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF4D4" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#7E5D18" />
          </linearGradient>
          <radialGradient id="flameGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF2A3" />
            <stop offset="45%" stopColor="#FF9F1C" />
            <stop offset="90%" stopColor="#E71D36" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#E71D36" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Diya Base / Stand */}
        <ellipse cx="30" cy="62" rx="18" ry="4" fill="url(#deepamGold)" />
        <path d="M 28 62 L 28 50 L 32 50 L 32 62 Z" fill="url(#deepamGold)" />
        
        {/* Lamp Bowl (Pithalai Vilakku bowl) */}
        <path
          d="M 12 44 C 12 54, 48 54, 48 44 C 52 44, 52 42, 48 42 L 12 42 C 8 42, 8 44, 12 44 Z"
          fill="url(#deepamGold)"
        />

        {/* Flickering Sacred Flame (Jyothi) */}
        <g className="animate-pulse">
          <ellipse cx="30" cy="28" rx="10" ry="14" fill="url(#flameGlow)" opacity="0.4" />
          <path
            d="M 30 14 C 24 24, 25 34, 30 38 C 35 34, 36 24, 30 14 Z"
            fill="url(#flameGlow)"
          />
          {/* Inner Golden Core */}
          <ellipse cx="30" cy="30" rx="2.5" ry="5" fill="#FFFBE6" />
        </g>
      </svg>
    </div>
  );
};

// Flourish Divider with auspicious floral / diamond centerpiece
export const FlourishDivider: React.FC<{ className?: string }> = ({ className = 'my-4' }) => {
  return (
    <div className={`flex items-center justify-center gap-3 w-full max-w-[260px] mx-auto select-none ${className}`}>
      <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-[#D4AF37]" />
      <div className="flex items-center gap-1.5 text-[#D4AF37]">
        <span className="text-[9px]">✦</span>
        <span className="text-[13px]">✧</span>
        <span className="text-[9px]">✦</span>
      </div>
      <div className="flex-1 h-[1px] bg-gradient-to-l from-transparent via-[#D4AF37]/40 to-[#D4AF37]" />
    </div>
  );
};
