import React from 'react';

export const GoldCross: React.FC<{ className?: string }> = ({ className = "w-8 h-12" }) => (
  <svg
    viewBox="0 0 100 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block ${className}`}
  >
    <defs>
      <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#C9A86A" />
        <stop offset="35%" stopColor="#F7E6B8" />
        <stop offset="65%" stopColor="#D8BA7B" />
        <stop offset="100%" stopColor="#8F6E36" />
      </linearGradient>
      <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="2" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    {/* Vertical beam */}
    <rect x="44" y="10" width="12" height="135" rx="3" fill="url(#goldGradient)" filter="url(#goldGlow)" />
    {/* Horizontal beam */}
    <rect x="18" y="42" width="64" height="12" rx="3" fill="url(#goldGradient)" filter="url(#goldGlow)" />
    {/* Center Radiance Diamond */}
    <polygon points="50,36 62,48 50,60 38,48" fill="#FFF2D6" />
    <circle cx="50" cy="48" r="3" fill="#8F6E36" />
    {/* Cross finials */}
    <circle cx="50" cy="10" r="4" fill="url(#goldGradient)" />
    <circle cx="50" cy="145" r="4" fill="url(#goldGradient)" />
    <circle cx="18" cy="48" r="4" fill="url(#goldGradient)" />
    <circle cx="82" cy="48" r="4" fill="url(#goldGradient)" />
    {/* Subtle rayburst */}
    <line x1="50" y1="28" x2="50" y2="20" stroke="url(#goldGradient)" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="50" y1="68" x2="50" y2="76" stroke="url(#goldGradient)" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="30" y1="48" x2="22" y2="48" stroke="url(#goldGradient)" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="70" y1="48" x2="78" y2="48" stroke="url(#goldGradient)" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const GoldDivider: React.FC<{ className?: string; withCross?: boolean }> = ({
  className = "w-full max-w-xs my-4",
  withCross = false
}) => (
  <div className={`flex items-center justify-center gap-3 ${className}`}>
    <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-[#C69F54] to-[#8A6834]" />
    {withCross ? (
      <div className="flex items-center gap-1.5 text-[#B8924B]">
        <span className="text-[10px]">❖</span>
        <span className="text-sm">✝</span>
        <span className="text-[10px]">❖</span>
      </div>
    ) : (
      <div className="flex items-center gap-1 text-[#B8924B]">
        <span className="w-1.5 h-1.5 rotate-45 border border-[#B8924B] bg-[#FFF8EC]" />
        <span className="w-2.5 h-2.5 rotate-45 bg-[#B8924B]" />
        <span className="w-1.5 h-1.5 rotate-45 border border-[#B8924B] bg-[#FFF8EC]" />
      </div>
    )}
    <div className="flex-1 h-[1px] bg-gradient-to-l from-transparent via-[#C69F54] to-[#8A6834]" />
  </div>
);

export const OrnateCorner: React.FC<{ position: 'tl' | 'tr' | 'bl' | 'br'; className?: string }> = ({
  position,
  className = "w-8 h-8 text-[#C69F54]"
}) => {
  const transform = {
    tl: '',
    tr: 'scale-x-[-1]',
    bl: 'scale-y-[-1]',
    br: 'scale-[-1]',
  }[position];

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`absolute ${className} ${transform}`}
    >
      <path
        d="M2 38V12C2 6.47715 6.47715 2 12 2H38"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M6 38V14C6 9.58172 9.58172 6 14 6H38"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeDasharray="2 2"
      />
      <circle cx="12" cy="12" r="2.5" fill="currentColor" />
    </svg>
  );
};

export const CathedralArchHeader: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = ""
}) => {
  return (
    <div className={`relative px-6 py-8 rounded-t-[120px] border-t border-x border-[#C69F54]/40 bg-gradient-to-b from-[#F9F5EC] via-[#FAF9F6] to-transparent ${className}`}>
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#FAF9F6] px-4">
        <GoldCross className="w-6 h-9" />
      </div>
      {children}
    </div>
  );
};

