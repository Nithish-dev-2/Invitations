import React from 'react';

interface GaneshaLogoProps {
  className?: string;
  size?: number;
}

export const GaneshaLogo: React.FC<GaneshaLogoProps> = ({ className = 'w-16 h-16 sm:w-20 sm:h-20', size = 80 }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 100 100"
        width={size}
        height={size}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="filter drop-shadow-[0_2px_12px_rgba(212,175,55,0.45)]"
      >
        <defs>
          <linearGradient id="ganeshaGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF7E0" />
            <stop offset="40%" stopColor="#E5C158" />
            <stop offset="75%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#8C6A1E" />
          </linearGradient>
          <radialGradient id="haloGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Divine halo aura */}
        <circle cx="50" cy="50" r="46" fill="url(#haloGlow)" />
        <circle cx="50" cy="50" r="43" stroke="url(#ganeshaGold)" strokeWidth="0.75" strokeDasharray="3 3" opacity="0.6" />

        {/* Lord Ganesha Crown (Mukut) */}
        <path
          d="M 43 20 L 50 11 L 57 20 L 54 26 L 46 26 Z"
          fill="url(#ganeshaGold)"
        />
        <circle cx="50" cy="11" r="2.5" fill="#FFEAA7" />

        {/* Tilak / Chandan Trishul */}
        <path
          d="M 47 28 C 47 33, 53 33, 53 28 M 50 25 L 50 34"
          stroke="#C0392B"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="50" cy="27" r="1.2" fill="#E74C3C" />

        {/* Ganesha Ears */}
        {/* Left Ear */}
        <path
          d="M 42 32 C 30 32, 27 42, 33 50 C 37 54, 42 53, 44 49"
          fill="none"
          stroke="url(#ganeshaGold)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Right Ear */}
        <path
          d="M 58 32 C 70 32, 73 42, 67 50 C 63 54, 58 53, 56 49"
          fill="none"
          stroke="url(#ganeshaGold)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Ganesha Head, Trunk (Vakratunda) */}
        <path
          d="M 45 35 C 45 42, 47 50, 48 57 C 49 64, 51 72, 57 74 C 63 76, 68 71, 67 65 C 66 61, 62 61, 60 63"
          fill="none"
          stroke="url(#ganeshaGold)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Modak (Sweet) in Trunk */}
        <circle cx="61" cy="62" r="2.5" fill="url(#ganeshaGold)" />

        {/* Eyes */}
        <ellipse cx="45.5" cy="38" rx="1.8" ry="1" fill="url(#ganeshaGold)" />
        <ellipse cx="54.5" cy="38" rx="1.8" ry="1" fill="url(#ganeshaGold)" />

        {/* Single Tusk (Ekadanta) */}
        <path
          d="M 44 48 L 40 50"
          stroke="url(#ganeshaGold)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};
