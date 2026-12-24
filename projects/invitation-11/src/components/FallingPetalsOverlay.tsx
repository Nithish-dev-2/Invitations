import React from 'react';

interface PetalConfig {
  left: string;
  delay: string;
  duration: string;
  size: number;
  variant: 1 | 2;
  gradientId: string;
  keyframe: 'petal-sway-1' | 'petal-sway-2' | 'petal-tumble';
  blur?: string;
  opacity?: number;
}

interface GlitterConfig {
  left: string;
  delay: string;
  duration: string;
  size: number;
  type: 'star' | 'bokeh';
}

const FALLING_PETALS: PetalConfig[] = [
  // Depth plane 1: Distant subtle background petals (slightly blurred, smaller, slow float)
  { left: '8%', delay: '-3.5s', duration: '24.0s', size: 13, variant: 1, gradientId: 'overlayPetalRose', keyframe: 'petal-sway-1', blur: '0.8px', opacity: 0.65 },
  { left: '36%', delay: '-11.2s', duration: '25.5s', size: 12, variant: 2, gradientId: 'overlayPetalMarigold', keyframe: 'petal-sway-2', blur: '1.0px', opacity: 0.60 },
  { left: '66%', delay: '-18.0s', duration: '23.0s', size: 14, variant: 1, gradientId: 'overlayPetalGold', keyframe: 'petal-tumble', blur: '0.8px', opacity: 0.70 },
  { left: '88%', delay: '-7.0s', duration: '26.0s', size: 13, variant: 2, gradientId: 'overlayPetalRose', keyframe: 'petal-sway-1', blur: '0.9px', opacity: 0.65 },

  // Depth plane 2: Main crisp midground petals (focal plane, realistic aerodynamic flutter)
  { left: '16%', delay: '-1.0s', duration: '19.5s', size: 18, variant: 1, gradientId: 'overlayPetalRose', keyframe: 'petal-sway-1' },
  { left: '27%', delay: '-8.5s', duration: '21.0s', size: 16, variant: 2, gradientId: 'overlayPetalMarigold', keyframe: 'petal-sway-2' },
  { left: '46%', delay: '-15.0s', duration: '18.5s', size: 19, variant: 1, gradientId: 'overlayPetalGold', keyframe: 'petal-tumble' },
  { left: '57%', delay: '-4.2s', duration: '22.0s', size: 17, variant: 2, gradientId: 'overlayPetalRose', keyframe: 'petal-sway-1' },
  { left: '77%', delay: '-12.8s', duration: '20.0s', size: 18, variant: 1, gradientId: 'overlayPetalMarigold', keyframe: 'petal-sway-2' },
  { left: '93%', delay: '-17.5s', duration: '19.0s', size: 16, variant: 2, gradientId: 'overlayPetalGold', keyframe: 'petal-tumble' },

  // Depth plane 3: Closer foreground petals (larger, rich colors, soft atmospheric presence)
  { left: '12%', delay: '-6.0s', duration: '17.5s', size: 24, variant: 1, gradientId: 'overlayPetalRose', keyframe: 'petal-tumble', blur: '0.4px', opacity: 0.92 },
  { left: '82%', delay: '-14.0s', duration: '18.0s', size: 25, variant: 1, gradientId: 'overlayPetalMarigold', keyframe: 'petal-sway-2', blur: '0.4px', opacity: 0.90 },
];

const TWINKLING_GLITTERS: GlitterConfig[] = [
  { left: '7%', delay: '-2.0s', duration: '15.0s', size: 6, type: 'star' },
  { left: '16%', delay: '-8.5s', duration: '18.0s', size: 5, type: 'bokeh' },
  { left: '26%', delay: '-4.2s', duration: '16.5s', size: 7, type: 'star' },
  { left: '36%', delay: '-12.0s', duration: '19.0s', size: 4, type: 'bokeh' },
  { left: '46%', delay: '-6.5s', duration: '16.0s', size: 8, type: 'star' },
  { left: '56%', delay: '-14.5s', duration: '17.5s', size: 5, type: 'bokeh' },
  { left: '66%', delay: '-3.0s', duration: '15.5s', size: 7, type: 'star' },
  { left: '76%', delay: '-10.5s', duration: '18.5s', size: 5, type: 'bokeh' },
  { left: '86%', delay: '-1.5s', duration: '16.0s', size: 6, type: 'star' },
  { left: '94%', delay: '-7.8s', duration: '17.0s', size: 4, type: 'bokeh' },
  { left: '22%', delay: '-13.2s', duration: '19.5s', size: 7, type: 'star' },
  { left: '60%', delay: '-5.0s', duration: '18.0s', size: 5, type: 'bokeh' },
];

export const FallingPetalsOverlay: React.FC = () => {
  return (
    <div
      className="fixed inset-0 max-w-[500px] mx-auto pointer-events-none z-[30] overflow-hidden"
      aria-hidden="true"
    >
      {/* ── Keyframe Animations for Non-Stopping Realistic Slow Flutter ── */}
      <style>{`
        @keyframes petal-sway-1 {
          0% {
            transform: translate3d(0, -40px, 0) rotateZ(10deg) rotateX(15deg) rotateY(10deg);
            opacity: 0;
          }
          5% {
            opacity: 0.9;
          }
          20% {
            transform: translate3d(28px, 20vh, 0) rotateZ(-22deg) rotateX(48deg) rotateY(25deg);
          }
          38% {
            transform: translate3d(-24px, 40vh, 0) rotateZ(28deg) rotateX(25deg) rotateY(-35deg);
          }
          56% {
            transform: translate3d(32px, 60vh, 0) rotateZ(-18deg) rotateX(55deg) rotateY(40deg);
          }
          74% {
            transform: translate3d(-18px, 80vh, 0) rotateZ(24deg) rotateX(30deg) rotateY(-20deg);
          }
          92% {
            opacity: 0.85;
          }
          100% {
            transform: translate3d(25px, 105vh, 0) rotateZ(-15deg) rotateX(50deg) rotateY(30deg);
            opacity: 0;
          }
        }

        @keyframes petal-sway-2 {
          0% {
            transform: translate3d(0, -40px, 0) rotateZ(-15deg) rotateX(20deg) rotateY(-15deg);
            opacity: 0;
          }
          6% {
            opacity: 0.88;
          }
          24% {
            transform: translate3d(-32px, 24vh, 0) rotateZ(30deg) rotateX(42deg) rotateY(-30deg);
          }
          44% {
            transform: translate3d(26px, 48vh, 0) rotateZ(-24deg) rotateX(60deg) rotateY(35deg);
          }
          65% {
            transform: translate3d(-28px, 70vh, 0) rotateZ(26deg) rotateX(35deg) rotateY(-25deg);
          }
          82% {
            transform: translate3d(20px, 88vh, 0) rotateZ(-18deg) rotateX(50deg) rotateY(20deg);
          }
          92% {
            opacity: 0.82;
          }
          100% {
            transform: translate3d(-15px, 105vh, 0) rotateZ(20deg) rotateX(25deg) rotateY(-15deg);
            opacity: 0;
          }
        }

        @keyframes petal-tumble {
          0% {
            transform: translate3d(0, -40px, 0) rotateZ(0deg) rotateX(0deg);
            opacity: 0;
          }
          6% {
            opacity: 0.92;
          }
          28% {
            transform: translate3d(22px, 30vh, 0) rotateZ(75deg) rotateX(110deg);
          }
          55% {
            transform: translate3d(-18px, 58vh, 0) rotateZ(160deg) rotateX(200deg);
          }
          78% {
            transform: translate3d(25px, 82vh, 0) rotateZ(240deg) rotateX(290deg);
          }
          92% {
            opacity: 0.85;
          }
          100% {
            transform: translate3d(5px, 105vh, 0) rotateZ(320deg) rotateX(360deg);
            opacity: 0;
          }
        }

        @keyframes glitter-float {
          0% {
            transform: translate3d(0, -25px, 0) scale(0.6);
            opacity: 0;
          }
          10% {
            opacity: 0.95;
            transform: translate3d(6px, 15vh, 0) scale(1.1);
          }
          30% {
            opacity: 0.35;
            transform: translate3d(-10px, 32vh, 0) scale(0.8);
          }
          50% {
            opacity: 0.9;
            transform: translate3d(4px, 52vh, 0) scale(1.2);
          }
          70% {
            opacity: 0.4;
            transform: translate3d(-8px, 72vh, 0) scale(0.85);
          }
          88% {
            opacity: 0.95;
            transform: translate3d(10px, 90vh, 0) scale(1.15);
          }
          100% {
            transform: translate3d(0, 105vh, 0) scale(0.5);
            opacity: 0;
          }
        }
      `}</style>

      {/* Petal Gradients SVG Defs */}
      <svg className="hidden">
        <defs>
          {/* Velvet Rose Deep Crimson */}
          <linearGradient id="overlayPetalRose" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#C62828" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#8E0000" stopOpacity="0.92" />
            <stop offset="85%" stopColor="#5B0000" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#F5C869" stopOpacity="0.75" />
          </linearGradient>

          {/* Royal Saffron Marigold */}
          <linearGradient id="overlayPetalMarigold" x1="10%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" stopColor="#FFA000" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#E65100" stopOpacity="0.90" />
            <stop offset="85%" stopColor="#BF360C" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#FFE082" stopOpacity="0.78" />
          </linearGradient>

          {/* Royal Champagne Blush & Warm Gold */}
          <linearGradient id="overlayPetalGold" x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#FFF8E1" stopOpacity="0.95" />
            <stop offset="40%" stopColor="#F8BBD0" stopOpacity="0.88" />
            <stop offset="75%" stopColor="#E8CB75" stopOpacity="0.90" />
            <stop offset="100%" stopColor="#C9A84C" stopOpacity="0.75" />
          </linearGradient>
        </defs>
      </svg>

      {/* 12 Continuously Falling & Swaying Petals */}
      {FALLING_PETALS.map((petal, i) => (
        <div
          key={`cont-petal-${i}`}
          className="absolute pointer-events-none"
          style={{
            left: petal.left,
            top: '-40px',
            width: `${petal.size}px`,
            height: `${Math.round(petal.size * 1.35)}px`,
            animation: `${petal.keyframe} ${petal.duration} ease-in-out infinite`,
            animationDelay: petal.delay,
            filter: petal.blur ? `blur(${petal.blur})` : undefined,
            opacity: petal.opacity,
          }}
        >
          <svg
            viewBox="0 0 24 32"
            className="w-full h-full drop-shadow-[0_4px_12px_rgba(0,0,0,0.55)]"
          >
            {petal.variant === 1 ? (
              <path
                d="M12 2 C7 6 3 11 4.5 17 C5.8 21.5 10 23 13.5 23 C18 23 21 18.5 19.5 13 C18 6.5 14 3 12 2 Z"
                fill={`url(#${petal.gradientId})`}
              />
            ) : (
              <path
                d="M12 2 C8.5 7 6.5 13.5 9 18 C11 21.5 14 22 15.5 18.5 C17.5 14 15.5 7 12 2 Z"
                fill={`url(#${petal.gradientId})`}
              />
            )}
          </svg>
        </div>
      ))}

      {/* 12 Continuously Drifting Golden Sparkles & Embers */}
      {TWINKLING_GLITTERS.map((glitter, i) => (
        <div
          key={`cont-glitter-${i}`}
          className="absolute pointer-events-none"
          style={{
            left: glitter.left,
            top: '-25px',
            width: `${glitter.size}px`,
            height: `${glitter.size}px`,
            animation: `glitter-float ${glitter.duration} ease-in-out infinite`,
            animationDelay: glitter.delay,
          }}
        >
          {glitter.type === 'star' ? (
            <svg
              viewBox="0 0 24 24"
              className="w-full h-full drop-shadow-[0_0_8px_rgba(255,235,176,0.95)]"
            >
              <path
                d="M12 0 C12 6.5 17.5 12 24 12 C17.5 12 12 17.5 12 24 C12 17.5 6.5 12 0 12 C6.5 12 12 6.5 12 0 Z"
                fill="#FFFBE6"
              />
              <circle cx="12" cy="12" r="2.8" fill="#FFEAA7" />
            </svg>
          ) : (
            <div
              className="w-full h-full rounded-full"
              style={{
                background:
                  'radial-gradient(circle, #FFFBE6 0%, #F5C869 45%, rgba(245,200,105,0) 80%)',
                boxShadow: '0 0 10px rgba(252,229,159,0.85)',
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default FallingPetalsOverlay;

