import React, { useEffect, useRef, useState, useCallback } from 'react';

const seededRandom = (seed: number) => {
  const value = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return value - Math.floor(value);
};

const flowers = Array.from({ length: 104 }, (_, index) => {
  const shapeRoll = seededRandom(index * 17 + 1);
  const kind = shapeRoll < 0.57 ? 'petal' : shapeRoll < 0.88 ? 'blossom' : 'bud';
  const depth = seededRandom(index * 17 + 2);
  const direction = seededRandom(index * 17 + 3) > 0.5 ? 1 : -1;
  const sway = (kind === 'petal' ? 24 : kind === 'blossom' ? 17 : 11)
    + seededRandom(index * 17 + 4) * (kind === 'petal' ? 28 : 17);
  const startRotation = -24 + seededRandom(index * 17 + 5) * 48;
  const spin = direction * (150 + seededRandom(index * 17 + 6) * 390);
  const tilt = -30 + seededRandom(index * 17 + 7) * 60;

  return {
    kind,
    left: -3 + seededRandom(index * 17 + 8) * 106,
    delay: Math.floor(seededRandom(index * 17 + 9) * 5) * 0.14
      + seededRandom(index * 17 + 10) * 0.24,
    duration: 2.45 + (1 - depth) * 0.35 + seededRandom(index * 17 + 11) * 0.42,
    size: (kind === 'petal' ? 11 : kind === 'blossom' ? 10 : 8)
      + depth * (kind === 'petal' ? 13 : kind === 'blossom' ? 12 : 8),
    flutter: 0.48 + seededRandom(index * 17 + 12) * 0.58,
    tilt,
    tiltMid: tilt + direction * (8 + seededRandom(index * 17 + 13) * 11),
    tiltEnd: tilt - direction * (6 + seededRandom(index * 17 + 14) * 9),
    driftOne: direction * sway * 0.52,
    driftTwo: -direction * sway * 0.72,
    driftThree: direction * sway,
    driftFour: -direction * sway * 0.58,
    driftEnd: direction * sway * 0.22,
    rotationStart: startRotation,
    rotationOne: startRotation + spin * 0.16,
    rotationTwo: startRotation + spin * 0.39,
    rotationThree: startRotation + spin * 0.68,
    rotationFour: startRotation + spin * 0.86,
    rotationEnd: startRotation + spin,
    fallDistance: 108 + seededRandom(index * 17 + 15) * 17,
    fallScale: 0.74 + depth * 0.38,
    opacity: 0.7 + depth * 0.28,
    blur: depth < 0.2 ? (0.2 - depth) * 2.4 : depth > 0.92 ? 0.3 : 0,
  };
});

const LotusDivider: React.FC<{ className?: string }> = ({ className = 'w-36 sm:w-44' }) => (
  <div className={`flex items-center justify-center ${className} mx-auto text-[#FFE2A4]/80`} aria-hidden="true">
    <div className="h-[0.75px] flex-1 bg-gradient-to-r from-transparent to-[#FFE2A4]/75" />
    <svg className="w-5 h-4 mx-2 fill-none stroke-current stroke-[1.3]" viewBox="0 0 32 24">
      <path d="M16 2 C14.5 7, 14.5 14, 16 18 C17.5 14, 17.5 7, 16 2 Z" />
      <path d="M16 18 C12.5 16, 9.5 11, 8.5 7.5 C11.5 8, 14 12, 16 18 Z" />
      <path d="M16 18 C19.5 16, 22.5 11, 23.5 7.5 C20.5 8, 18 12, 16 18 Z" />
      <path d="M16 18 C11 18, 6 15.5, 4.5 13.5 C8 13.5, 12.5 15, 16 18 Z" />
      <path d="M16 18 C21 18, 26 15.5, 27.5 13.5 C24 13.5, 19.5 15, 16 18 Z" />
      <circle cx="16" cy="19.5" r="1.1" fill="currentColor" stroke="none" />
    </svg>
    <div className="h-[0.75px] flex-1 bg-gradient-to-l from-transparent to-[#FFE2A4]/75" />
  </div>
);

export const WeddingScheduleSection: React.FC = () => {
  const [revealed, setRevealed] = useState(false);
  const [showFlowers, setShowFlowers] = useState(false);
  const flowerTimer = useRef<number | null>(null);

  const flowerSet = typeof window !== 'undefined' && window.matchMedia('(max-width: 899px)').matches
    ? flowers.slice(0, 56)
    : flowers;

  const handleReveal = useCallback(() => {
    setRevealed(true);
    setShowFlowers(true);
    if (flowerTimer.current !== null) window.clearTimeout(flowerTimer.current);
    flowerTimer.current = window.setTimeout(() => {
      setShowFlowers(false);
      flowerTimer.current = null;
    }, 6000);
  }, []);

  // Clean up flower shower timer
  useEffect(() => () => {
    if (flowerTimer.current !== null) window.clearTimeout(flowerTimer.current);
  }, []);

  return (
    <section
      id="invitation-note"
      className={`hidden-invite relative w-full overflow-hidden !p-0 ${revealed ? 'is-open' : ''}`}
      style={{
        padding: 0,
        backgroundImage: `linear-gradient(180deg, #1a0307 0%, #1a0307 40px, rgba(26, 3, 7, 0.96) 80px, rgba(28, 4, 8, 0.72) 140px, rgba(28, 4, 8, 0.28) 200px, transparent 280px, rgba(26, 3, 7, 0.50) calc(100% - 150px), rgba(26, 3, 7, 0.85) calc(100% - 70px), rgba(254, 233, 206, 0.7) calc(100% - 25px), #FEE9CE 100%), url('/invitation-13/golden-corridor-embrace.webp')`,
        backgroundPosition: 'center top',
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Seamless top blend overlay from Hero section bottom (behind content at z-0) */}
      <div className="absolute top-0 inset-x-0 h-40 sm:h-44 bg-gradient-to-b from-[#1a0307] via-[#1a0307]/75 to-transparent pointer-events-none z-0" />

      {/* Seamless bottom blend overlay — handled by backgroundImage gradient */}

      <div
        className="hidden-invite__content w-full max-w-md mx-auto min-h-[940px] sm:min-h-[1020px] h-full flex flex-col pt-16 sm:pt-20 pb-14 px-4 sm:px-6 relative box-border"
        style={{ zIndex: 30 }}
      >
        {/* Top Header positioned with balanced headroom and high contrast */}
        <header
          className="text-center px-2 max-w-[340px] mx-auto select-none relative z-10 py-1"
        >
          {/* Subtle soft backdrop vignette directly behind text for maximum legibility */}
          <div className="absolute inset-x-[-20px] inset-y-[-12px] bg-[radial-gradient(ellipse_at_center,rgba(26,3,7,0.72)_0%,rgba(26,3,7,0.38)_55%,transparent_78%)] pointer-events-none -z-10" />
          <p className="reveal-fade-down whitespace-nowrap font-['Cinzel',serif] text-[11px] sm:text-[12px] uppercase tracking-[0.18em] font-bold text-[#FFE2A4] drop-shadow-[0_2px_8px_rgba(0,0,0,1)] !m-0 leading-normal">
            A moment made complete by you
          </p>
          <div className="reveal-spin-bloom reveal-delay-1 flex items-center justify-center">
            <LotusDivider className="w-36 sm:w-44 my-2" />
          </div>
          <h2 className="reveal-calligraphy reveal-delay-2 font-['Cormorant_Garamond',serif] text-[42px] sm:text-[48px] font-semibold text-[#FFFFFF] leading-[1.05] tracking-tight drop-shadow-[0_4px_18px_rgba(0,0,0,1)] !m-0">
            With Grateful<br />Hearts
          </h2>
        </header>

        {/* Bottom Interactive Message Card — pushed down into dark embrace area, layered strictly above all background overlays */}
        <div
          className="reveal-card-3d reveal-delay-3 w-full flex flex-col items-center pb-2 relative mt-auto"
          style={{ transform: 'translateY(112px)', zIndex: 35 }}
        >
          <div
            className="relative w-full max-w-[336px] h-[218px] sm:h-[226px] mx-auto rounded-[28px] overflow-hidden shadow-[0_20px_45px_rgba(0,0,0,0.65),0_4px_12px_rgba(0,0,0,0.3)] border border-[#EADBCA]/80 select-none"
            style={{
              zIndex: 40,
              background: 'linear-gradient(180deg, #FBF6EC 0%, #F5EBD8 55%, #EFE1C8 100%)',
            }}
          >
            {/* Unopened View: Simple Ivory "Open" Card */}
            <button
              type="button"
              onClick={handleReveal}
              className={`absolute inset-0 w-full h-full p-5 flex flex-col items-center justify-center text-center cursor-pointer group focus:outline-none transition-all duration-500 ${
                revealed ? 'opacity-0 pointer-events-none scale-95' : 'opacity-100 scale-100'
              }`}
              aria-label="Open message"
            >
              <span className="font-['Cormorant_Garamond',serif] italic text-[56px] sm:text-[62px] font-normal leading-none text-[#5A121C] group-hover:scale-105 transition-transform duration-300 drop-shadow-[0_1px_1px_rgba(255,255,255,0.6)]">
                Open
              </span>
              <span className="mt-2 font-['Cinzel',serif] text-[10px] sm:text-[11px] uppercase tracking-[0.24em] font-semibold text-[#8C6541]">
                A MESSAGE FOR YOU
              </span>
            </button>

            {/* Opened View: Heartfelt Revealed Message */}
            <div
              className={`absolute inset-0 w-full h-full px-5 py-3.5 sm:py-4 flex flex-col items-center justify-center text-center transition-all duration-500 ${
                revealed ? 'opacity-100 scale-100' : 'opacity-0 pointer-events-none scale-95'
              }`}
            >
              {/* Close toggle button */}
              <button
                type="button"
                onClick={() => setRevealed(false)}
                className="absolute top-2.5 right-3.5 text-[#8C6541]/70 hover:text-[#5A121C] text-[13px] font-['Cinzel',serif] transition-colors cursor-pointer p-1"
                title="Close message"
                aria-label="Close message"
              >
                ✕
              </button>

              <span className="font-['Cinzel',serif] text-[9.5px] uppercase tracking-[0.22em] font-bold text-[#8C6541] mb-1.5">
                To our dearest family &amp; friends
              </span>

              <p className="font-['Cormorant_Garamond',serif] text-[14px] sm:text-[15px] leading-[1.42] text-[#2E070D] italic max-w-[290px] mx-auto m-0">
                Some moments become memories because of the people who share them.
                As we step into this beautiful new chapter, it would mean the world
                to have you beside us—blessing our beginning, sharing our joy, and
                making our celebration complete.
              </p>

              <strong className="mt-2 font-['Courgette',cursive] text-[13px] sm:text-[14px] text-[#5A121C] font-normal tracking-wide">
                With love, Aathi Rakesh &amp; Lalitha Sruthi
              </strong>
            </div>
          </div>

          <p
            className={`mt-3 font-['Cinzel',serif] text-[9.5px] uppercase tracking-[0.22em] font-semibold text-[#ECCB8E] text-center drop-shadow-sm transition-opacity duration-500 ${
              revealed ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            ✦ BLESSED BY YOUR PRESENCE ✦
          </p>
        </div>
      </div>

      {/* ── Bottom dark spacer — sits BELOW card (z-10), gives dark bg room ── */}
      <div
        className="relative z-10 w-full"
        style={{ height: '170px', background: 'transparent' }}
        aria-hidden="true"
      />

      {/* ── Bottom blend overlay: smooth transition from maroon below card into #D5B9A0 before next section ── */}
      <div
        className="absolute bottom-0 inset-x-0 pointer-events-none"
        style={{
          height: '180px',
          zIndex: 0,
          background: 'linear-gradient(to bottom, transparent 0%, rgba(26,3,7,0.4) 15%, rgba(26,3,7,0.85) 35%, rgba(70,16,24,0.8) 55%, rgba(135,75,55,0.8) 75%, rgba(190,150,125,0.92) 90%, #D5B9A0 100%)',
        }}
        aria-hidden="true"
      />

      {/* Celebration Flower Shower on Reveal */}
      {showFlowers && (
        <div className="celebration-flower-shower pointer-events-none" aria-hidden="true">
          {flowerSet.map((flower, index) => (
            <i
              key={index}
              className={`flower-drop flower-drop--${flower.kind}`}
              style={{
                left: `${flower.left}%`,
                animationDelay: `${flower.delay}s`,
                animationDuration: `${flower.duration}s`,
                fontSize: `${flower.size}px`,
                '--drift-one': `${flower.driftOne}px`,
                '--drift-two': `${flower.driftTwo}px`,
                '--drift-three': `${flower.driftThree}px`,
                '--drift-four': `${flower.driftFour}px`,
                '--drift-end': `${flower.driftEnd}px`,
                '--rotation-start': `${flower.rotationStart}deg`,
                '--rotation-one': `${flower.rotationOne}deg`,
                '--rotation-two': `${flower.rotationTwo}deg`,
                '--rotation-three': `${flower.rotationThree}deg`,
                '--rotation-four': `${flower.rotationFour}deg`,
                '--rotation-end': `${flower.rotationEnd}deg`,
                '--fall-distance': `${flower.fallDistance}dvh`,
                '--fall-scale': flower.fallScale,
                '--flower-opacity': flower.opacity,
                '--flower-blur': `${flower.blur}px`,
                '--flutter-duration': `${flower.flutter}s`,
                '--flower-tilt': `${flower.tilt}deg`,
                '--flower-tilt-mid': `${flower.tiltMid}deg`,
                '--flower-tilt-end': `${flower.tiltEnd}deg`,
              } as React.CSSProperties}
            >
              <span />
            </i>
          ))}
        </div>
      )}
    </section>
  );
};
