import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface ArchitecturalLuxuryMapProps {
  onDirectionsClick?: () => void;
  className?: string;
}

// Tree foliage helper component
const MapTree: React.FC<{ cx: number; cy: number; r?: number }> = ({ cx, cy, r = 11 }) => {
  return (
    <g className="pointer-events-none">
      {/* Soft shadow */}
      <circle cx={cx + 1.8} cy={cy + 2.2} r={r} fill="#2A3D27" opacity="0.22" />
      {/* Base foliage layer */}
      <circle cx={cx} cy={cy} r={r} fill="#6E8E66" />
      {/* Texture clusters */}
      <circle cx={cx - r * 0.3} cy={cy - r * 0.25} r={r * 0.65} fill="#82A679" opacity="0.9" />
      <circle cx={cx + r * 0.28} cy={cy - r * 0.15} r={r * 0.55} fill="#94BA8B" opacity="0.85" />
      <circle cx={cx + r * 0.1} cy={cy + r * 0.3} r={r * 0.58} fill="#5C7A54" opacity="0.75" />
      {/* Core highlight dot */}
      <circle cx={cx - r * 0.15} cy={cy - r * 0.2} r={r * 0.3} fill="#A9CCA0" opacity="0.85" />
    </g>
  );
};

// 3D Architectural Building Footprint with Top and Extrusion Shading
const BuildingBlock: React.FC<{
  points: string;
  shadowPoints?: string;
}> = ({ points, shadowPoints }) => {
  return (
    <g className="pointer-events-none">
      {shadowPoints && (
        <polygon points={shadowPoints} fill="#D8C5A5" opacity="0.95" />
      )}
      <polygon
        points={points}
        fill="#F6EFE3"
        stroke="#E6D7BD"
        strokeWidth="0.8"
      />
    </g>
  );
};

export const ArchitecturalLuxuryMap: React.FC<ArchitecturalLuxuryMapProps> = ({
  onDirectionsClick,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Pan motion values with spring smoothing
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 30 });
  const springY = useSpring(y, { stiffness: 300, damping: 30 });

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-[220px] xs:h-[240px] sm:h-[260px] overflow-hidden bg-[#FAF5EB] select-none cursor-grab active:cursor-grabbing ${className}`}
    >
      {/* Draggable Vector Map Container */}
      <motion.div
        drag
        dragConstraints={{ left: -160, right: 160, top: -110, bottom: 110 }}
        dragElastic={0.08}
        style={{
          x: springX,
          y: springY,
        }}
        className="absolute inset-0 w-full h-full origin-center"
      >
        <svg
          viewBox="0 0 1000 650"
          className="w-[140%] h-[140%] -ml-[20%] -mt-[20%] block pointer-events-auto"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            {/* Architectural Paper Background Texture Filter */}
            <linearGradient id="mapBgGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FBF6EC" />
              <stop offset="50%" stopColor="#F7F1E4" />
              <stop offset="100%" stopColor="#F5ECE0" />
            </linearGradient>

            {/* Gold Pin Gradient */}
            <linearGradient id="goldPin3D" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF4D4" />
              <stop offset="28%" stopColor="#F6D689" />
              <stop offset="70%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#8C6518" />
            </linearGradient>

            {/* Emerald Core Medallion */}
            <radialGradient id="emeraldMedallion" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#124836" />
              <stop offset="65%" stopColor="#082B1E" />
              <stop offset="100%" stopColor="#031810" />
            </radialGradient>

            {/* Gold Star Light Gradient */}
            <linearGradient id="starFaceted" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFCE8" />
              <stop offset="50%" stopColor="#F7DC8E" />
              <stop offset="100%" stopColor="#C99832" />
            </linearGradient>

            {/* Soft Drop Shadow for Buildings & Pin */}
            <filter id="softPinShadow" x="-25%" y="-25%" width="160%" height="160%">
              <feDropShadow dx="0" dy="7" stdDeviation="6" floodColor="#000000" floodOpacity="0.32" />
            </filter>
            <filter id="badgeShadow" x="-20%" y="-20%" width="140%" height="150%">
              <feDropShadow dx="0" dy="4" stdDeviation="4.5" floodColor="#08261C" floodOpacity="0.22" />
            </filter>
          </defs>

          {/* 1. Base Terrain Surface */}
          <rect width="1000" height="650" fill="url(#mapBgGrad)" />

          {/* 2. Green Parks & Gardens */}
          {/* Top-Left Botanic Garden */}
          <g className="parks">
            <path
              d="M 175,25 Q 260,20 295,75 Q 330,135 290,195 Q 240,225 185,180 Q 140,140 175,25 Z"
              fill="#D7E4D3"
              stroke="#CFDDD0"
              strokeWidth="1.5"
            />
            {/* Meandering walking path */}
            <path
              d="M 185,45 Q 245,75 225,135 Q 265,165 285,175"
              fill="none"
              stroke="#EDE4D3"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M 230,85 Q 280,105 270,145"
              fill="none"
              stroke="#EDE4D3"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* Clustered Trees */}
            <MapTree cx={205} cy={55} r={12} />
            <MapTree cx={228} cy={70} r={10} />
            <MapTree cx={275} cy={95} r={13} />
            <MapTree cx={295} cy={135} r={12} />
            <MapTree cx={265} cy={155} r={11} />
            <MapTree cx={215} cy={165} r={13} />
            <MapTree cx={180} cy={125} r={10} />
          </g>

          {/* Bottom-Left Boulevard Park */}
          <g className="parks">
            <path
              d="M 50,450 Q 185,440 175,560 Q 155,640 45,640 Z"
              fill="#D7E4D3"
              stroke="#CFDDD0"
              strokeWidth="1.5"
            />
            {/* Walking path */}
            <path
              d="M 65,475 Q 145,490 135,565 Q 115,620 65,630"
              fill="none"
              stroke="#EDE4D3"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <MapTree cx={75} cy={480} r={12} />
            <MapTree cx={110} cy={505} r={13} />
            <MapTree cx={145} cy={535} r={11} />
            <MapTree cx={135} cy={585} r={13} />
            <MapTree cx={95} cy={605} r={11} />
            <MapTree cx={65} cy={550} r={10} />
          </g>

          {/* Bottom-Right Luxury Square Garden with Circular Path */}
          <g className="parks">
            <rect
              x="640"
              y="520"
              width="135"
              height="115"
              rx="12"
              fill="#D7E4D3"
              stroke="#CFDDD0"
              strokeWidth="1.5"
            />
            {/* Concentric paths */}
            <circle cx="707" cy="577" r="34" fill="none" stroke="#EDE4D3" strokeWidth="4" />
            <circle cx="707" cy="577" r="16" fill="none" stroke="#EDE4D3" strokeWidth="3" />
            <circle cx="707" cy="577" r="7" fill="#F4ECE0" />
            <MapTree cx={665} cy={542} r={11} />
            <MapTree cx={750} cy={542} r={11} />
            <MapTree cx={665} cy={612} r={11} />
            <MapTree cx={750} cy={612} r={11} />
          </g>

          {/* Center-South Pocket Lawn */}
          <g className="parks">
            <rect x="445" y="475" width="55" height="52" rx="7" fill="#D7E4D3" stroke="#CFDDD0" strokeWidth="1" />
            <MapTree cx={472} cy={500} r={11} />
          </g>

          {/* Top-Right Triangle Park */}
          <g className="parks">
            <polygon
              points="715,135 815,120 775,215 725,185"
              fill="#D7E4D3"
              stroke="#CFDDD0"
              strokeWidth="1.5"
            />
            <MapTree cx={745} cy={155} r={11} />
            <MapTree cx={785} cy={150} r={12} />
            <MapTree cx={760} cy={185} r={10} />
          </g>

          {/* 3. Building Blocks & Architectural Parcels (Extruded 3D Footprints) */}
          {/* Top-Left Quadrant Parcels */}
          <g className="buildings">
            <BuildingBlock
              points="20,20 120,20 110,95 20,95"
              shadowPoints="20,95 110,95 114,101 20,101"
            />
            <BuildingBlock
              points="130,20 160,20 150,90 125,90"
              shadowPoints="125,90 150,90 153,96 125,96"
            />
            <BuildingBlock
              points="20,110 85,110 75,175 20,175"
              shadowPoints="20,175 75,175 79,181 20,181"
            />
            <BuildingBlock
              points="95,110 145,110 135,175 90,175"
              shadowPoints="90,175 135,175 138,181 90,181"
            />
            <BuildingBlock
              points="20,195 90,195 75,250 20,250"
              shadowPoints="20,250 75,250 78,256 20,256"
            />
            <BuildingBlock
              points="100,195 155,195 145,260 90,260"
              shadowPoints="90,260 145,260 148,266 90,266"
            />
            <BuildingBlock
              points="30,270 125,270 115,335 25,335"
              shadowPoints="25,335 115,335 119,341 25,341"
            />
            <BuildingBlock
              points="135,270 180,270 170,345 125,345"
              shadowPoints="125,345 170,345 174,351 125,351"
            />
            <BuildingBlock
              points="30,355 95,355 85,420 25,420"
              shadowPoints="25,420 85,420 89,426 25,426"
            />
            <BuildingBlock
              points="105,355 175,355 160,420 95,420"
              shadowPoints="95,420 160,420 164,426 95,426"
            />
          </g>

          {/* North-Central Parcels (Above Main Boulevard) */}
          <g className="buildings">
            <BuildingBlock
              points="340,30 420,30 410,95 330,95"
              shadowPoints="330,95 410,95 414,101 330,101"
            />
            <BuildingBlock
              points="435,30 515,30 500,95 425,95"
              shadowPoints="425,95 500,95 504,101 425,101"
            />
            <BuildingBlock
              points="335,110 405,110 390,185 320,185"
              shadowPoints="320,185 390,185 394,191 320,191"
            />
            <BuildingBlock
              points="415,110 495,110 480,185 400,185"
              shadowPoints="400,185 480,185 484,191 400,191"
            />
            <BuildingBlock
              points="510,110 590,110 575,185 495,185"
              shadowPoints="495,185 575,185 579,191 495,191"
            />
            <BuildingBlock
              points="360,200 450,200 435,260 345,260"
              shadowPoints="345,260 435,260 439,266 345,266"
            />
            <BuildingBlock
              points="460,200 550,200 535,260 445,260"
              shadowPoints="445,260 535,260 539,266 445,266"
            />
            <BuildingBlock
              points="560,200 630,200 615,260 545,260"
              shadowPoints="545,260 615,260 619,266 545,266"
            />
          </g>

          {/* East & Roundabout Quadrant Parcels */}
          <g className="buildings">
            <BuildingBlock
              points="640,30 735,30 720,105 625,105"
              shadowPoints="625,105 720,105 724,111 625,111"
            />
            <BuildingBlock
              points="750,30 835,30 820,105 735,105"
              shadowPoints="735,105 820,105 824,111 735,111"
            />
            <BuildingBlock
              points="845,30 960,30 945,105 835,105"
              shadowPoints="835,105 945,105 949,111 835,111"
            />
            <BuildingBlock
              points="855,120 955,120 940,185 845,185"
              shadowPoints="845,185 940,185 944,191 845,191"
            />
            <BuildingBlock
              points="895,280 975,280 960,355 880,355"
              shadowPoints="880,355 960,355 964,361 880,361"
            />
            <BuildingBlock
              points="875,375 965,375 945,460 855,460"
              shadowPoints="855,460 945,460 949,466 855,466"
            />
            <BuildingBlock
              points="865,480 970,480 950,565 845,565"
              shadowPoints="845,565 950,565 954,571 845,571"
            />
          </g>

          {/* South-Central & Bottom Parcels */}
          <g className="buildings">
            <BuildingBlock
              points="270,390 350,390 335,460 255,460"
              shadowPoints="255,460 335,460 339,466 255,466"
            />
            <BuildingBlock
              points="365,390 455,390 440,460 350,460"
              shadowPoints="350,460 440,460 444,466 350,466"
            />
            <BuildingBlock
              points="470,390 565,390 545,460 455,460"
              shadowPoints="455,460 545,460 549,466 455,466"
            />
            <BuildingBlock
              points="285,480 365,480 345,555 265,555"
              shadowPoints="265,555 345,555 349,561 265,561"
            />
            <BuildingBlock
              points="380,480 435,480 420,555 360,555"
              shadowPoints="360,555 420,555 424,561 360,561"
            />
            <BuildingBlock
              points="260,575 350,575 330,645 245,645"
              shadowPoints="245,645 330,645 334,651 245,651"
            />
            <BuildingBlock
              points="365,575 455,575 440,645 350,645"
              shadowPoints="350,645 440,645 444,651 350,651"
            />
            <BuildingBlock
              points="470,575 565,575 545,645 455,645"
              shadowPoints="455,645 545,645 549,651 455,651"
            />
            {/* Near bottom-right park */}
            <BuildingBlock
              points="580,480 635,480 625,555 570,555"
              shadowPoints="570,555 625,555 629,561 570,561"
            />
            <BuildingBlock
              points="580,575 635,575 625,645 570,645"
              shadowPoints="570,645 625,645 629,651 570,651"
            />
            <BuildingBlock
              points="650,440 735,440 725,505 640,505"
              shadowPoints="640,505 725,505 729,511 640,511"
            />
            <BuildingBlock
              points="750,440 835,440 825,505 740,505"
              shadowPoints="740,505 825,505 829,511 740,511"
            />
          </g>

          {/* 4. Luxury Road Network (Casing + Surface) */}
          {/* Casing (Gold-Tan Border) */}
          <g className="street-casing" stroke="#E3D5B9" strokeLinecap="round" strokeLinejoin="round" fill="none">
            {/* Main Diagonal Boulevard (Across canvas) */}
            <path d="M -30,230 Q 220,360 480,290 T 780,230 L 1030,150" strokeWidth="36" />
            {/* North-South Crossing Boulevard */}
            <path d="M 160,-30 Q 200,180 230,370 Q 260,520 280,680" strokeWidth="32" />
            {/* East-West Southern Boulevard */}
            <path d="M -30,440 L 230,370 Q 480,290 730,470 L 1030,530" strokeWidth="32" />
            {/* North-East Avenue */}
            <path d="M 480,290 L 760,-30" strokeWidth="26" />
            {/* Avenue into Roundabout */}
            <path d="M 780,230 L 860,230" strokeWidth="28" />
            {/* Roundabout Outer Ring */}
            <circle cx="860" cy="230" r="32" strokeWidth="26" />
            {/* Roundabout Spoke Roads */}
            <path d="M 860,200 L 860,-30" strokeWidth="24" />
            <path d="M 885,245 L 1030,340" strokeWidth="24" />
            <path d="M 890,215 L 1030,170" strokeWidth="24" />
            {/* Secondary Avenue */}
            <path d="M 520,680 L 730,470 L 870,360 L 1030,430" strokeWidth="24" />
            {/* Minor streets */}
            <path d="M -20,105 L 175,105" strokeWidth="18" />
            <path d="M 85,-20 L 85,190" strokeWidth="18" />
            <path d="M -20,345 L 175,345" strokeWidth="18" />
            <path d="M 230,565 L 560,565" strokeWidth="18" />
            <path d="M 635,430 L 635,660" strokeWidth="18" />
          </g>

          {/* Road Surfaces (Cream / Ivory) */}
          <g className="street-surface" stroke="#FFFEFA" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d="M -30,230 Q 220,360 480,290 T 780,230 L 1030,150" strokeWidth="30" />
            <path d="M 160,-30 Q 200,180 230,370 Q 260,520 280,680" strokeWidth="26" />
            <path d="M -30,440 L 230,370 Q 480,290 730,470 L 1030,530" strokeWidth="26" />
            <path d="M 480,290 L 760,-30" strokeWidth="20" />
            <path d="M 780,230 L 860,230" strokeWidth="22" />
            <circle cx="860" cy="230" r="32" strokeWidth="20" />
            <path d="M 860,200 L 860,-30" strokeWidth="18" />
            <path d="M 885,245 L 1030,340" strokeWidth="18" />
            <path d="M 890,215 L 1030,170" strokeWidth="18" />
            <path d="M 520,680 L 730,470 L 870,360 L 1030,430" strokeWidth="18" />
            <path d="M -20,105 L 175,105" strokeWidth="13" />
            <path d="M 85,-20 L 85,190" strokeWidth="13" />
            <path d="M -20,345 L 175,345" strokeWidth="13" />
            <path d="M 230,565 L 560,565" strokeWidth="13" />
            <path d="M 635,430 L 635,660" strokeWidth="13" />
          </g>

          {/* Roundabout Center Green Island */}
          <circle cx="860" cy="230" r="18" fill="#D7E4D3" stroke="#D0DEC9" strokeWidth="1.5" />
          <MapTree cx={860} cy={230} r={11} />

          {/* 5. Delicate Gold Hairline Accents on Main Boulevards */}
          <g stroke="#EADBBD" strokeWidth="1" strokeDasharray="6 8" fill="none" opacity="0.75">
            <path d="M -30,230 Q 220,360 480,290 T 780,230 L 1030,150" />
            <path d="M 160,-30 Q 200,180 230,370 Q 260,520 280,680" />
          </g>

          {/* 6. Iconic 3D Gold & Emerald Pin Icon (Clean, Centered, No Badges) */}
          <g
            transform="translate(498, 290)"
            filter="url(#softPinShadow)"
            className="cursor-pointer"
            onClick={onDirectionsClick}
          >
            {/* Ground anchor pulse ripple */}
            <circle cx="0" cy="14" r="12" fill="#D4AF37" opacity="0.32">
              <animate attributeName="r" values="8;18;8" dur="2.8s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.45;0.08;0.45" dur="2.8s" repeatCount="indefinite" />
            </circle>
            <circle cx="0" cy="14" r="4.5" fill="#8C6518" opacity="0.6" />

            {/* 3D Gold Teardrop Pin Marker */}
            <path
              d="M 0,-64 C -19,-64 -34,-49 -34,-30 C -34,-14 -7,8 -1.2,14.6 C -0.6,15.3 0.6,15.3 1.2,14.6 C 7,8 34,-14 34,-30 C 34,-49 19,-64 0,-64 Z"
              fill="url(#goldPin3D)"
              stroke="#8C6518"
              strokeWidth="1.2"
            />
            {/* Metallic rim bevel highlight */}
            <path
              d="M 0,-62 C -17,-62 -31,-48 -31,-30 C -31,-16 -7,4 0,11 C 7,4 31,-16 31,-30 C 31,-48 17,-62 0,-62 Z"
              fill="none"
              stroke="#FFF8E0"
              strokeWidth="0.8"
              opacity="0.75"
            />
            {/* Recessed Emerald Green Medallion */}
            <circle cx="0" cy="-30" r="20" fill="url(#emeraldMedallion)" stroke="#FFE8A3" strokeWidth="1.3" />
            {/* 4-Point Faceted Gold Star */}
            <path
              d="M 0,-44 L 3.5,-33.5 L 14,-30 L 3.5,-26.5 L 0,-16 L -3.5,-26.5 L -14,-30 L -3.5,-33.5 Z"
              fill="url(#starFaceted)"
              stroke="#8C6823"
              strokeWidth="0.5"
            />
          </g>
        </svg>
      </motion.div>
    </div>
  );
};

export default ArchitecturalLuxuryMap;
