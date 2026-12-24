import React from 'react';

interface CrestProps {
  className?: string;
}

/**
 * Christian Cross & Symmetrical Olive/Wheat Leaf Sprigs for the Terrace Hero sky header.
 */
export const CrossOliveCrest: React.FC<CrestProps> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 180 74"
    fill="none"
    className={className}
  >
    {/* Subtle luminous halo behind the cross */}
    <defs>
      <radialGradient id="crossHalo" cx="50%" cy="40%" r="50%">
        <stop offset="0%" stopColor="rgba(255, 252, 245, 0.42)" />
        <stop offset="100%" stopColor="rgba(255, 252, 245, 0)" />
      </radialGradient>
    </defs>
    <circle cx="90" cy="30" r="28" fill="url(#crossHalo)" />

    {/* Left curved olive/laurel leaf branch */}
    <g className="crest-sprig crest-sprig--left">
      <path
        d="M 81 58 C 66 56, 54 48, 43 34"
        stroke="rgba(255, 250, 244, 0.9)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {[
        'M 72 55 C 67 51, 66 47, 70 46 C 74 47, 75 51, 72 55 Z',
        'M 64 51 C 59 46, 58 41, 63 40 C 67 42, 67 47, 64 51 Z',
        'M 56 46 C 50 40, 50 35, 55 34 C 59 36, 59 41, 56 46 Z',
        'M 48 39 C 41 34, 41 29, 46 28 C 50 30, 50 35, 48 39 Z',
        'M 69 57 C 71 62, 75 63, 78 60 C 77 56, 73 55, 69 57 Z',
        'M 60 52 C 60 58, 65 59, 68 56 C 67 52, 63 50, 60 52 Z',
        'M 51 45 C 49 51, 53 54, 57 51 C 56 47, 54 44, 51 45 Z',
      ].map((d, i) => (
        <path key={i} d={d} fill="rgba(255, 246, 236, 0.92)" />
      ))}
    </g>

    {/* Right symmetrical olive/laurel leaf branch */}
    <g className="crest-sprig crest-sprig--right">
      <path
        d="M 99 58 C 114 56, 126 48, 137 34"
        stroke="rgba(255, 250, 244, 0.9)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {[
        'M 108 55 C 113 51, 114 47, 110 46 C 106 47, 105 51, 108 55 Z',
        'M 116 51 C 121 46, 122 41, 117 40 C 113 42, 113 47, 116 51 Z',
        'M 124 46 C 130 40, 130 35, 125 34 C 121 36, 121 41, 124 46 Z',
        'M 132 39 C 139 34, 139 29, 134 28 C 130 30, 130 35, 132 39 Z',
        'M 111 57 C 109 62, 105 63, 102 60 C 103 56, 107 55, 111 57 Z',
        'M 120 52 C 120 58, 115 59, 112 56 C 113 52, 117 50, 120 52 Z',
        'M 129 45 C 131 51, 127 54, 123 51 C 124 47, 126 44, 129 45 Z',
      ].map((d, i) => (
        <path key={i} d={d} fill="rgba(255, 246, 236, 0.92)" />
      ))}
    </g>

    {/* Crisp Flared Latin Cross */}
    <g className="crest-cross">
      <path
        d="M 88 9 L 92 9 L 91.5 23 L 103 22.5 L 103 26.5 L 91.5 26 L 92.2 52 L 87.8 52 L 88.5 26 L 77 26.5 L 77 22.5 L 88.5 23 Z"
        fill="#fffefe"
      />
    </g>
  </svg>
);

interface DividerProps {
  variant?: 'hero' | 'gold' | 'indigo';
  className?: string;
}

/**
 * Blooming White Lily & Brushed Gold Foliage Divider matching the Hero centerpiece artwork.
 */
export const WhiteLilyDivider: React.FC<DividerProps> = ({
  variant = 'gold',
  className = '',
}) => {
  const isHero = variant === 'hero';
  const isIndigo = variant === 'indigo';

  const ruleGradient = isHero
    ? 'via-white/85 to-white/10'
    : isIndigo
      ? 'via-[#f2d085]/85 to-[#f2d085]/10'
      : 'via-[#c58e33]/75 to-[#c58e33]/10';

  const petalFill = isHero || isIndigo ? '#fffdf9' : '#fffaf3';
  const petalStroke = isHero ? '#e6c5a8' : isIndigo ? '#d4a34c' : '#b8822e';
  const leafFill = isHero ? '#f3d8a0' : isIndigo ? '#e6b85c' : '#c6933a';

  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-2.5 ${className}`}
    >
      <span className={`h-[1px] w-12 bg-gradient-to-l ${ruleGradient} sm:w-16`} />
      <svg width="56" height="34" viewBox="0 0 56 34" fill="none" className="shrink-0">
        {/* Flank brushed-gold olive leaves */}
        <path
          d="M 18 19 C 11 16, 6 12, 3 14 C 5 18, 11 22, 18 20 Z"
          fill={leafFill}
          opacity="0.9"
        />
        <path
          d="M 16 21 C 10 24, 7 29, 4 27 C 7 23, 12 20, 16 21 Z"
          fill={leafFill}
          opacity="0.78"
        />
        <path
          d="M 38 19 C 45 16, 50 12, 53 14 C 51 18, 45 22, 38 20 Z"
          fill={leafFill}
          opacity="0.9"
        />
        <path
          d="M 40 21 C 46 24, 49 29, 52 27 C 49 23, 44 20, 40 21 Z"
          fill={leafFill}
          opacity="0.78"
        />

        {/* Back upper lily petals */}
        <path
          d="M 28 3 C 23 10, 23 16, 28 20 C 33 16, 33 10, 28 3 Z"
          fill={petalFill}
          stroke={petalStroke}
          strokeWidth="0.7"
        />
        <path
          d="M 15 10 C 18 15, 22 19, 27 20 C 26 14, 21 10, 15 10 Z"
          fill={petalFill}
          stroke={petalStroke}
          strokeWidth="0.7"
        />
        <path
          d="M 41 10 C 38 15, 34 19, 29 20 C 30 14, 35 10, 41 10 Z"
          fill={petalFill}
          stroke={petalStroke}
          strokeWidth="0.7"
        />
        {/* Lower open lily petals */}
        <path
          d="M 14 23 C 19 25, 24 23, 27 20 C 21 18, 17 20, 14 23 Z"
          fill={petalFill}
          stroke={petalStroke}
          strokeWidth="0.7"
        />
        <path
          d="M 42 23 C 37 25, 32 23, 29 20 C 35 18, 39 20, 42 23 Z"
          fill={petalFill}
          stroke={petalStroke}
          strokeWidth="0.7"
        />
        <path
          d="M 28 31 C 24 26, 25 22, 28 19 C 31 22, 32 26, 28 31 Z"
          fill={petalFill}
          stroke={petalStroke}
          strokeWidth="0.7"
        />
        {/* Warm golden stamens at center */}
        <circle cx="28" cy="19.5" r="2.2" fill="#e5ab48" />
        <circle cx="26" cy="17.2" r="0.9" fill="#c97a2c" />
        <circle cx="30" cy="17.2" r="0.9" fill="#c97a2c" />
        <circle cx="28" cy="16.2" r="0.9" fill="#f7cf72" />
      </svg>
      <span className={`h-[1px] w-12 bg-gradient-to-r ${ruleGradient} sm:w-16`} />
    </div>
  );
};

/**
 * Wide Sculpted Golden Olive Laurel & Luminous White Lily Branch for SunsetTerraceHero.
 */
export const HeroLilySprig: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 260 54"
    fill="none"
    className={className}
  >
    <defs>
      <linearGradient id="heroGoldStem" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#cf9834" stopOpacity="0.1" />
        <stop offset="30%" stopColor="#f0ca6c" stopOpacity="0.95" />
        <stop offset="70%" stopColor="#fff2b8" stopOpacity="1" />
        <stop offset="100%" stopColor="#c58c28" stopOpacity="0.9" />
      </linearGradient>
      <linearGradient id="heroGoldLeafLight" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#fff3bd" />
        <stop offset="52%" stopColor="#ebb94d" />
        <stop offset="100%" stopColor="#b0791c" />
      </linearGradient>
      <linearGradient id="heroGoldLeafWarm" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0%" stopColor="#a66f18" />
        <stop offset="50%" stopColor="#e3af42" />
        <stop offset="100%" stopColor="#ffe798" />
      </linearGradient>
      <radialGradient id="heroLilyPetal" cx="50%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="72%" stopColor="#fffbf2" />
        <stop offset="100%" stopColor="#f3dcc1" />
      </radialGradient>
    </defs>

    {/* Left sculpted golden olive spray */}
    <g data-lily-sprig="left">
      <path
        d="M 110 27 C 78 27, 44 26, 8 24"
        stroke="url(#heroGoldStem)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Upper leaves left */}
      <path d="M 103 26 C 95 16, 84 13, 76 16 C 83 22, 92 26, 103 26 Z" fill="url(#heroGoldLeafLight)" />
      <path d="M 85 26 C 76 16, 65 13, 56 17 C 64 23, 75 26, 85 26 Z" fill="url(#heroGoldLeafWarm)" />
      <path d="M 66 25 C 58 17, 46 15, 37 18 C 46 23, 56 25, 66 25 Z" fill="url(#heroGoldLeafLight)" />
      <path d="M 46 25 C 38 18, 28 16, 20 19 C 28 24, 37 25, 46 25 Z" fill="url(#heroGoldLeafWarm)" />
      {/* Lower leaves left */}
      <path d="M 96 28 C 86 35, 76 38, 67 34 C 76 29, 86 27, 96 28 Z" fill="url(#heroGoldLeafWarm)" />
      <path d="M 76 27 C 66 34, 55 36, 47 33 C 56 28, 66 26, 76 27 Z" fill="url(#heroGoldLeafLight)" />
      <path d="M 55 26 C 46 33, 35 34, 27 31 C 36 27, 45 25, 55 26 Z" fill="url(#heroGoldLeafWarm)" />
      <path d="M 33 25 C 23 28, 13 28, 6 24 C 14 21, 24 22, 33 25 Z" fill="url(#heroGoldLeafLight)" />
    </g>

    {/* Right symmetrical sculpted golden olive spray */}
    <g data-lily-sprig="right">
      <path
        d="M 150 27 C 182 27, 216 26, 252 24"
        stroke="url(#heroGoldStem)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Upper leaves right */}
      <path d="M 157 26 C 165 16, 176 13, 184 16 C 177 22, 168 26, 157 26 Z" fill="url(#heroGoldLeafLight)" />
      <path d="M 175 26 C 184 16, 195 13, 204 17 C 196 23, 185 26, 175 26 Z" fill="url(#heroGoldLeafWarm)" />
      <path d="M 194 25 C 202 17, 214 15, 223 18 C 214 23, 204 25, 194 25 Z" fill="url(#heroGoldLeafLight)" />
      <path d="M 214 25 C 222 18, 232 16, 240 19 C 232 24, 223 25, 214 25 Z" fill="url(#heroGoldLeafWarm)" />
      {/* Lower leaves right */}
      <path d="M 164 28 C 174 35, 184 38, 193 34 C 184 29, 174 27, 164 28 Z" fill="url(#heroGoldLeafWarm)" />
      <path d="M 184 27 C 194 34, 205 36, 213 33 C 204 28, 194 26, 184 27 Z" fill="url(#heroGoldLeafLight)" />
      <path d="M 205 26 C 214 33, 225 34, 233 31 C 224 27, 215 25, 205 26 Z" fill="url(#heroGoldLeafWarm)" />
      <path d="M 227 25 C 237 28, 247 28, 254 24 C 246 21, 236 22, 227 25 Z" fill="url(#heroGoldLeafLight)" />
    </g>

    {/* Sculpted 6-Petal White Lily Blossom */}
    <g>
      {/* Back upper & lower petals */}
      <path
        d="M 130 4 C 122 14, 123 22, 130 27 C 137 22, 138 14, 130 4 Z"
        fill="url(#heroLilyPetal)"
        stroke="#e6c69e"
        strokeWidth="0.7"
      />
      <path
        d="M 111 13 C 115 21, 121 26, 129 27 C 127 19, 120 13, 111 13 Z"
        fill="url(#heroLilyPetal)"
        stroke="#e6c69e"
        strokeWidth="0.7"
      />
      <path
        d="M 149 13 C 145 21, 139 26, 131 27 C 133 19, 140 13, 149 13 Z"
        fill="url(#heroLilyPetal)"
        stroke="#e6c69e"
        strokeWidth="0.7"
      />
      {/* Front open star petals */}
      <path
        d="M 108 32 C 116 34, 124 31, 129 27 C 120 24, 113 27, 108 32 Z"
        fill="url(#heroLilyPetal)"
        stroke="#e6c69e"
        strokeWidth="0.7"
      />
      <path
        d="M 152 32 C 144 34, 136 31, 131 27 C 140 24, 147 27, 152 32 Z"
        fill="url(#heroLilyPetal)"
        stroke="#e6c69e"
        strokeWidth="0.7"
      />
      <path
        d="M 130 48 C 123 39, 124 31, 130 26 C 136 31, 137 39, 130 48 Z"
        fill="url(#heroLilyPetal)"
        stroke="#e6c69e"
        strokeWidth="0.7"
      />
      {/* Warm golden glow + amber stamens */}
      <circle cx="130" cy="26.5" r="5" fill="#ffe188" opacity="0.65" />
      <path d="M 130 26.5 L 126.5 21 M 130 26.5 L 130 19.5 M 130 26.5 L 133.5 21 M 130 26.5 L 125.5 26 M 130 26.5 L 134.5 26" stroke="#c88322" strokeWidth="0.85" strokeLinecap="round" />
      <circle cx="126.3" cy="20.8" r="1.25" fill="#d97b1e" />
      <circle cx="130" cy="19.3" r="1.35" fill="#f0a832" />
      <circle cx="133.7" cy="20.8" r="1.25" fill="#d97b1e" />
      <circle cx="125.4" cy="26" r="1.15" fill="#c96f18" />
      <circle cx="134.6" cy="26" r="1.15" fill="#c96f18" />
    </g>
  </svg>
);

/**
 * Fine Brushed-Gold Open Lotus Crest flanked by tapering hairlines for SunsetPalaceHero top rule.
 */
export const OpeningLotusCrest: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div aria-hidden="true" className={`flex items-center justify-center gap-[2.2cqw] ${className}`}>
    <span
      data-reveal="top-line-l"
      className="h-px flex-1 bg-[linear-gradient(90deg,rgba(255,232,168,0)_0%,rgba(255,232,168,0.92)_100%)]"
    />
    <svg
      data-reveal="top-lotus"
      viewBox="0 0 40 24"
      fill="none"
      className="h-auto w-[6.8cqw] shrink-0"
    >
      <defs>
        <linearGradient id="lotusGoldStroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff3c2" />
          <stop offset="50%" stopColor="#f3cf73" />
          <stop offset="100%" stopColor="#d8a23c" />
        </linearGradient>
      </defs>
      {/* Center petal */}
      <path
        d="M 20 3 C 16.5 8.5, 16.5 14.5, 20 18.5 C 23.5 14.5, 23.5 8.5, 20 3 Z"
        stroke="url(#lotusGoldStroke)"
        strokeWidth="1.35"
        strokeLinejoin="round"
        fill="rgba(255, 240, 190, 0.14)"
      />
      {/* Mid inner petals */}
      <path
        d="M 12.5 7.5 C 12 12.5, 14.5 16.5, 19.2 18.5 C 17.6 13.5, 15.5 9.5, 12.5 7.5 Z"
        stroke="url(#lotusGoldStroke)"
        strokeWidth="1.25"
        strokeLinejoin="round"
        fill="rgba(255, 240, 190, 0.1)"
      />
      <path
        d="M 27.5 7.5 C 28 12.5, 25.5 16.5, 20.8 18.5 C 22.4 13.5, 24.5 9.5, 27.5 7.5 Z"
        stroke="url(#lotusGoldStroke)"
        strokeWidth="1.25"
        strokeLinejoin="round"
        fill="rgba(255, 240, 190, 0.1)"
      />
      {/* Outer flaring petals */}
      <path
        d="M 6 13.5 C 9.2 17.2, 13.8 19, 18.5 18.8 C 14.5 15.5, 10.5 13.5, 6 13.5 Z"
        stroke="url(#lotusGoldStroke)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M 34 13.5 C 30.8 17.2, 26.2 19, 21.5 18.8 C 25.5 15.5, 29.5 13.5, 34 13.5 Z"
        stroke="url(#lotusGoldStroke)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M 14 20.6 C 17.5 21.6, 22.5 21.6, 26 20.6"
        stroke="url(#lotusGoldStroke)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
    <span
      data-reveal="top-line-r"
      className="h-px flex-1 bg-[linear-gradient(90deg,rgba(255,232,168,0.92)_0%,rgba(255,232,168,0)_100%)]"
    />
  </div>
);

/**
 * Delicate Calligraphic Champagne-Gold Heart Flourish for SunsetPalaceHero bottom ornament.
 */
export const OpeningHeartFlourish: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 240 42"
    fill="none"
    className={className}
  >
    <defs>
      <linearGradient id="heartGoldFlourish" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#f5d57d" stopOpacity="0" />
        <stop offset="22%" stopColor="#fbe299" stopOpacity="0.88" />
        <stop offset="50%" stopColor="#fff4c8" stopOpacity="1" />
        <stop offset="78%" stopColor="#fbe299" stopOpacity="0.88" />
        <stop offset="100%" stopColor="#f5d57d" stopOpacity="0" />
      </linearGradient>
    </defs>
    {/* Continuous single-stroke calligraphy heart looping smoothly into opposing swells */}
    <path
      d="M 6 24 C 46 21, 78 24, 98 31 C 112 35.5, 136 22, 135 12 C 134 5.5, 125 5, 120 11.5 C 115 5, 106 5.5, 105 12 C 104 22, 128 35.5, 142 31 C 162 24, 194 21, 234 24"
      stroke="url(#heartGoldFlourish)"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

interface ButterflyProps {
  className?: string;
  cadence?: 'gentle' | 'lively' | 'dreamy';
}

const BUTTERFLY_WING_CADENCES = {
  gentle: {
    left: 'animate-butterfly-wing-l',
    right: 'animate-butterfly-wing-r',
  },
  lively: {
    left: 'animate-[butterflyWingLeft_0.44s_ease-in-out_-0.18s_infinite]',
    right: 'animate-[butterflyWingRight_0.44s_ease-in-out_-0.18s_infinite]',
  },
  dreamy: {
    left: 'animate-[butterflyWingLeft_0.66s_ease-in-out_-0.32s_infinite]',
    right: 'animate-[butterflyWingRight_0.66s_ease-in-out_-0.32s_infinite]',
  },
} as const;

/**
 * Softly Painted Luminous Cream-Peach Butterfly matching the artwork's warm sunlit butterflies.
 */
export const PaintedButterfly: React.FC<ButterflyProps> = ({
  className = '',
  cadence = 'gentle',
}) => {
  const wings = BUTTERFLY_WING_CADENCES[cadence];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 56"
      fill="none"
      className={`[filter:drop-shadow(0_0_6px_rgba(255,244,218,0.82))] ${className}`}
    >
      <defs>
        <radialGradient id="bfWingLeft" cx="72%" cy="48%" r="72%">
          <stop offset="0%" stopColor="#fffef8" stopOpacity="0.96" />
          <stop offset="56%" stopColor="#ffe5cf" stopOpacity="0.92" />
          <stop offset="86%" stopColor="#f5b4a2" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#dc8372" stopOpacity="0.85" />
        </radialGradient>
        <radialGradient id="bfWingRight" cx="28%" cy="48%" r="72%">
          <stop offset="0%" stopColor="#fffef8" stopOpacity="0.96" />
          <stop offset="56%" stopColor="#ffe5cf" stopOpacity="0.92" />
          <stop offset="86%" stopColor="#f5b4a2" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#dc8372" stopOpacity="0.85" />
        </radialGradient>
      </defs>

      {/* Soft backlit wing aura */}
      <circle cx="32" cy="28" r="18" fill="rgba(255, 248, 224, 0.32)" />

      {/* Left forewing + hindwing fluttering around central thorax hinge */}
      <g className={`origin-[31.5px_27px] ${wings.left} motion-reduce:animate-none`}>
        <path
          d="M 31 24 C 24 10, 8 4, 4 12 C 1 19, 13 28, 30 27 Z"
          fill="url(#bfWingLeft)"
        />
        <path
          d="M 30.5 27.5 C 18 28, 8 34, 11 43 C 14 50, 26 44, 31 32 Z"
          fill="url(#bfWingLeft)"
          opacity="0.94"
        />
        <path
          d="M 6.5 10.5 C 5.2 12.2, 5.4 15.2, 7.6 17.5"
          stroke="#c97160"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.65"
        />
      </g>

      {/* Right forewing + hindwing fluttering symmetrically */}
      <g className={`origin-[32.5px_27px] ${wings.right} motion-reduce:animate-none`}>
        <path
          d="M 33 24 C 40 10, 56 4, 60 12 C 63 19, 51 28, 34 27 Z"
          fill="url(#bfWingRight)"
        />
        <path
          d="M 33.5 27.5 C 46 28, 56 34, 53 43 C 50 50, 38 44, 33 32 Z"
          fill="url(#bfWingRight)"
          opacity="0.94"
        />
        <path
          d="M 57.5 10.5 C 58.8 12.2, 58.6 15.2, 56.4 17.5"
          stroke="#c97160"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.65"
        />
      </g>

      {/* Warm amber thorax & slender antennae */}
      <ellipse cx="32" cy="28.5" rx="1.6" ry="6.2" fill="#8b4d40" opacity="0.88" />
      <path
        d="M 31.2 22.5 C 29.5 17, 27.5 14.5, 25.5 13.5 M 32.8 22.5 C 34.5 17, 36.5 14.5, 38.5 13.5"
        stroke="#8b4d40"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="0.72"
      />
    </svg>
  );
};
