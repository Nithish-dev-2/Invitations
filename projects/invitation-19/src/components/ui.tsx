import React from 'react';
import { ASSETS } from '../weddingDetails';

/** Luxury maroon and gold HM monogram seal logo */
export const MonogramCrest: React.FC<{ size?: 'sm' | 'md' | 'lg'; className?: string }> = ({
  size = 'md',
  className = '',
}) => {
  const dims =
    size === 'lg'
      ? 'h-[9.5svh] w-[9.5svh]'
      : size === 'sm'
      ? 'h-[5.8svh] w-[5.8svh]'
      : 'h-[7.6svh] w-[7.6svh]';

  return (
    <div className={`relative shrink-0 ${dims} ${className}`}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[1.2svh] rounded-full bg-[radial-gradient(circle,rgba(250,244,230,0.72)_0%,rgba(250,244,230,0.28)_50%,transparent_75%)]"
      />
      <img
        src={ASSETS.logo}
        alt="Harikumar and Dr. Muvileswari gold HM monogram crest"
        className="relative h-full w-full object-contain drop-shadow-[0_6px_16px_rgba(30,15,10,0.42)]"
      />
    </div>
  );
};

/** Light champagne-gold embossed HM monogram silhouette using CSS alpha masking */
export const GoldMaskedLogo: React.FC<{
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  shadow?: string;
}> = ({
  alt,
  className = 'h-full w-full',
  style,
  shadow = 'drop-shadow(0 1px 1.5px rgba(24, 3, 5, 0.78))',
}) => (
  <span className={`block ${className}`} style={{ filter: shadow, ...style }}>
    <span
      role="img"
      aria-label={alt}
      className="block h-full w-full"
      style={{
        background: 'linear-gradient(155deg, #fffdf4 0%, #faebbf 45%, #ecd189 80%, #fff6d9 100%)',
        WebkitMaskImage: `url(${ASSETS.logo})`,
        maskImage: `url(${ASSETS.logo})`,
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
      }}
    />
  </span>
);

/** Tapered antique-gold divider with kolam diamond centerpiece */
export const Divider: React.FC<{
  diamond?: boolean;
  tone?: 'gold' | 'emerald' | 'maroon';
  className?: string;
}> = ({ diamond = true, tone = 'gold', className = '' }) => {
  const line =
    tone === 'emerald'
      ? 'from-transparent to-emerald/60'
      : tone === 'maroon'
      ? 'from-transparent to-maroon/60'
      : 'from-transparent to-gold';
  const gem =
    tone === 'emerald' ? 'bg-emerald' : tone === 'maroon' ? 'bg-maroon' : 'bg-gold';

  return (
    <span aria-hidden="true" className={`flex items-center gap-[0.65svh] ${className}`}>
      <span className={`h-px flex-1 bg-gradient-to-r ${line}`} />
      {diamond && (
        <span className="flex items-center gap-[0.35svh]">
          <span className={`h-[0.4svh] w-[0.4svh] rotate-45 ${gem} opacity-60`} />
          <span className={`h-[0.65svh] w-[0.65svh] rotate-45 ${gem}`} />
          <span className={`h-[0.4svh] w-[0.4svh] rotate-45 ${gem} opacity-60`} />
        </span>
      )}
      <span className={`h-px flex-1 bg-gradient-to-l ${line}`} />
    </span>
  );
};

/** Traditional Pulli Kolam corner filigree */
export const KolamCorner: React.FC<{ className?: string; flip?: boolean }> = ({
  className = '',
  flip = false,
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 44 44"
    className={`h-[3.2svh] w-[3.2svh] text-gold ${flip ? '-scale-x-100' : ''} ${className}`}
    fill="none"
  >
    <circle cx="6" cy="6" r="1.6" fill="currentColor" opacity="0.9" />
    <circle cx="15" cy="6" r="1.1" fill="currentColor" opacity="0.65" />
    <circle cx="6" cy="15" r="1.1" fill="currentColor" opacity="0.65" />
    <circle cx="15" cy="15" r="1.1" fill="currentColor" opacity="0.5" />
    <path d="M6 6 C14 6, 20 12, 20 20 C12 20, 6 14, 6 6 Z" stroke="currentColor" strokeWidth="1" opacity="0.6" />
    <path d="M6 25 Q6 6 25 6" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
    <circle cx="26" cy="6" r="1.2" fill="currentColor" opacity="0.55" />
    <circle cx="6" cy="26" r="1.2" fill="currentColor" opacity="0.55" />
  </svg>
);

/** Sacred lotus motif */
export const Lotus: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg aria-hidden="true" viewBox="0 0 80 34" className={`text-gold ${className}`} fill="currentColor">
    <ellipse cx="40" cy="28" rx="9" ry="4" opacity="0.9" />
    <ellipse cx="40" cy="18" rx="4.8" ry="10" opacity="0.82" />
    <ellipse cx="28" cy="22" rx="4" ry="8.5" transform="rotate(-24 28 22)" opacity="0.65" />
    <ellipse cx="52" cy="22" rx="4" ry="8.5" transform="rotate(24 52 22)" opacity="0.65" />
    <ellipse cx="18" cy="25" rx="3" ry="6.5" transform="rotate(-44 18 25)" opacity="0.42" />
    <ellipse cx="62" cy="25" rx="3" ry="6.5" transform="rotate(44 62 25)" opacity="0.42" />
    <line x1="8" y1="32" x2="72" y2="32" stroke="currentColor" strokeWidth="0.7" opacity="0.45" />
  </svg>
);

/** Sacred Footprint pair icon for Saptapadi (matching PDF Page 1 motif) */
export const FootprintIcon: React.FC<{ color?: string; className?: string }> = ({
  color = 'currentColor',
  className = '',
}) => (
  <svg aria-hidden="true" viewBox="0 0 40 36" className={className} fill={color}>
    {/* Left foot */}
    <ellipse cx="11" cy="18" rx="4.2" ry="7.8" transform="rotate(-10 11 18)" />
    <ellipse cx="12" cy="29" rx="3" ry="3.4" />
    <circle cx="7.5" cy="8.5" r="1.1" />
    <circle cx="10.2" cy="7.5" r="1.2" />
    <circle cx="13" cy="8" r="1.1" />
    <circle cx="15.3" cy="9.2" r="0.95" />
    {/* Right foot */}
    <ellipse cx="28.5" cy="16" rx="4.2" ry="7.8" transform="rotate(10 28.5 16)" />
    <ellipse cx="27.5" cy="27" rx="3" ry="3.4" />
    <circle cx="24" cy="7.2" r="0.95" />
    <circle cx="26.5" cy="6" r="1.1" />
    <circle cx="29.3" cy="5.5" r="1.2" />
    <circle cx="32" cy="6.6" r="1.1" />
  </svg>
);

/** Unified bilingual section heading for light or dark surfaces */
export const SectionHeading: React.FC<{
  kickerEn: string;
  kickerTa?: string;
  titleEn: string;
  titleTa: string;
  tone?: 'light' | 'dark';
  className?: string;
}> = ({ kickerEn, kickerTa, titleEn, titleTa, tone = 'light', className = '' }) => {
  const isDark = tone === 'dark';
  return (
    <div className={`flex flex-col items-center text-center ${className}`}>
      <p
        className={`kicker text-[min(1.05svh,2.3vw)] font-semibold ${
          isDark ? 'text-gold-light/90' : 'text-emerald'
        }`}
      >
        {kickerEn}
        {kickerTa && (
          <span
            className={`tamil ml-2 font-medium tracking-normal normal-case ${
              isDark ? 'text-gold-light/75' : 'text-gold-deep'
            }`}
          >
            &middot; {kickerTa}
          </span>
        )}
      </p>
      <h2
        className={`mt-[0.6svh] font-heading text-[min(3.9svh,8.2vw)] leading-tight ${
          isDark ? 'text-ivory [text-shadow:0_2px_10px_rgba(10,22,14,0.65)]' : 'text-maroon'
        }`}
      >
        {titleEn}
      </h2>
      <p
        className={`tamil mt-[0.35svh] text-[min(1.9svh,4vw)] font-medium leading-snug ${
          isDark ? 'text-gold-light' : 'text-emerald'
        }`}
      >
        {titleTa}
      </p>
      <Divider className="mt-[1.1svh] w-[min(28svh,62vw)]" tone={isDark ? 'gold' : 'gold'} />
    </div>
  );
};
