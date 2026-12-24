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


export const WeddingScheduleSection: React.FC = () => {
  const [revealed, setRevealed] = useState(false);
  const [showFlowers, setShowFlowers] = useState(false);
  const flowerTimer = useRef<number | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const [flowerSet] = useState(() => flowers.slice(0,
    typeof window !== 'undefined' && window.matchMedia('(max-width: 899px)').matches ? 18 : 40,
  ));

  const stopFlowers = useCallback(() => {
    if (flowerTimer.current !== null) window.clearTimeout(flowerTimer.current);
    flowerTimer.current = null;
    setShowFlowers(false);
  }, []);

  const handleReveal = useCallback(() => {
    setRevealed(true);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (flowerTimer.current !== null) window.clearTimeout(flowerTimer.current);
    // Let the message reveal begin before mounting the decorative particles.
    flowerTimer.current = window.setTimeout(() => {
      setShowFlowers(true);
      const lifetime = Math.max(...flowerSet.map(flower => flower.delay + flower.duration));
      flowerTimer.current = window.setTimeout(stopFlowers, lifetime * 1000 + 100);
    }, 180);
  }, [flowerSet, stopFlowers]);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) stopFlowers();
    });
    if (sectionRef.current) observer.observe(sectionRef.current);
    const onVisibilityChange = () => { if (document.hidden) stopFlowers(); };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (flowerTimer.current !== null) window.clearTimeout(flowerTimer.current);
    };
  }, [stopFlowers]);

  return (
    <section
      ref={sectionRef}
      id="invitation-note"
      className={`hidden-invite relative w-full overflow-hidden !p-0 ${revealed ? 'is-open' : ''}`}
      style={{
        padding: 0,
        backgroundImage: `linear-gradient(180deg, #1a0307 0%, #1a0307 40px, rgba(26, 3, 7, 0.96) 80px, rgba(28, 4, 8, 0.72) 140px, rgba(28, 4, 8, 0.28) 200px, transparent 280px, rgba(26, 3, 7, 0.50) calc(100% - 150px), rgba(26, 3, 7, 0.85) calc(100% - 70px), rgba(254, 233, 206, 0.7) calc(100% - 25px), #FEE9CE 100%), url('/golden-corridor-embrace.webp')`,
        backgroundPosition: 'center top',
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Seamless top blend overlay from Hero section bottom (behind content at z-0) */}
      <div className="absolute top-0 inset-x-0 h-40 sm:h-44 bg-gradient-to-b from-[#1a0307] via-[#1a0307]/75 to-transparent pointer-events-none z-0" />

      {/* Fine gold seam ornament linking the hero to this chapter */}
      <div className="section-seam reveal-fade-down" aria-hidden="true">
        <span />
        <i />
        <span />
      </div>

      {/* Seamless bottom blend overlay — handled by backgroundImage gradient */}

      <div
        className="hidden-invite__content w-full max-w-md mx-auto min-h-[940px] sm:min-h-[1020px] h-full flex flex-col pt-16 sm:pt-20 pb-14 px-4 sm:px-6 relative box-border"
        style={{ zIndex: 30 }}
      >
        {/* Desktop/tablet-only framed portrait (hidden on phones via CSS) */}
        <figure className="gratitude-portrait spread-frame" aria-hidden="true">
          <img src="/golden-corridor-embrace.webp" alt="" loading="lazy" decoding="async" />
        </figure>

        {/* Top Header positioned with balanced headroom and high contrast */}
        <header
          className="text-center px-2 max-w-[340px] mx-auto select-none relative z-10 py-1"
        >
          {/* Subtle soft backdrop vignette directly behind text for maximum legibility */}
          <div className="absolute inset-x-[-20px] inset-y-[-12px] bg-[radial-gradient(ellipse_at_center,rgba(26,3,7,0.72)_0%,rgba(26,3,7,0.38)_55%,transparent_78%)] pointer-events-none -z-10" />
          <p className="reveal-fade-down whitespace-nowrap font-['Cinzel',serif] text-[11px] sm:text-[12px] uppercase tracking-[0.18em] font-bold text-[#FFE2A4] drop-shadow-[0_2px_8px_rgba(0,0,0,1)] !m-0 leading-normal">
            A moment made complete by you
          </p>
          <h2 className="reveal-calligraphy reveal-delay-2 font-['Cormorant_Garamond',serif] text-[42px] sm:text-[48px] font-semibold text-[#FFFFFF] leading-[1.05] tracking-tight drop-shadow-[0_4px_18px_rgba(0,0,0,1)] !m-0">
            With Grateful Hearts
          </h2>
        </header>

        {/* Bottom Interactive Message Card — pushed down into dark embrace area, layered strictly above all background overlays */}
        <div
          className="reveal-card-3d reveal-delay-3 w-full flex flex-col items-center pb-2 relative mt-auto"
          style={{ transform: 'translateY(48px)', zIndex: 35 }}
        >
          <div
            className={`gratitude-message-card relative w-full max-w-[336px] h-[218px] sm:h-[226px] mx-auto rounded-[28px] overflow-hidden shadow-[0_20px_45px_rgba(0,0,0,0.65),0_4px_12px_rgba(0,0,0,0.3)] border border-[#EADBCA]/80 select-none${revealed ? ' is-open' : ''}`}
            style={{
              zIndex: 40,

            }}
          >
            {/* Unopened View: Simple Ivory "Open" Card */}
            <button
              type="button"
              onClick={handleReveal}
              className={`gratitude-closed absolute inset-0 w-full h-full p-5 flex flex-col items-center justify-center text-center cursor-pointer group focus:outline-none ${
                revealed ? 'pointer-events-none' : ''
              }`}
              aria-label="Open message"
            >
              <span className="gratitude-closed__eyebrow">A message for you</span>
              <span className="gratitude-closed__rule" aria-hidden="true"><i /><b /><i /></span>
              <span className="gratitude-closed__open">Open</span>
              <span className="gratitude-closed__hint">
                <i aria-hidden="true" />
                <span>Tap to unveil</span>
              </span>
            </button>

            {/* Opened View: Heartfelt Revealed Message */}
            <div
              className={`gratitude-opened absolute inset-0 w-full h-full px-5 py-3.5 sm:py-4 flex flex-col items-center justify-center text-center ${
                revealed ? '' : 'pointer-events-none'
              }`}
              aria-hidden={!revealed}
            >
              {/* Close toggle button */}
              <button
                type="button"
                onClick={() => { setRevealed(false); stopFlowers(); }}
                className="absolute top-2.5 right-3.5 text-[#8C6541]/70 hover:text-[#5A121C] text-[13px] font-['Cinzel',serif] transition-colors cursor-pointer p-1"
                title="Close message"
                aria-label="Close message"
              >
                ✕
              </button>

              <span className="gratitude-opened__eyebrow font-['Cinzel',serif] text-[9.5px] uppercase tracking-[0.22em] font-bold text-[#8C6541]">
                To our dearest family &amp; friends
              </span>

              <div className="gratitude-opened__rule" aria-hidden="true"><i /><b /><i /></div>

              <p className="font-['Cormorant_Garamond',serif] text-[14px] sm:text-[15px] leading-[1.42] text-[#2E070D] italic max-w-[290px] mx-auto m-0">
                <span className="gratitude-opened__line">
                  Some moments become memories because of the people who share them.
                </span>
                <span className="gratitude-opened__line">
                  As we begin this new chapter, your presence would make our celebration complete.
                </span>
              </p>
            </div>
          </div>

          <p
            className={`gratitude-blessed mt-4 font-['Cinzel',serif] text-[9.5px] uppercase tracking-[0.26em] font-semibold text-[#ECCB8E] text-center${
              revealed ? ' is-open' : ''
            }`}
            aria-hidden={!revealed}
          >
            <i aria-hidden="true" />Blessed by your presence<i aria-hidden="true" />
          </p>
        </div>
      </div>

      {/* ── Bottom dark spacer — sits BELOW card (z-10), gives dark bg room ── */}
      <div
        className="relative z-10 w-full"
        style={{ height: '110px', background: 'transparent' }}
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
                '--fall-distance': `${flower.fallDistance}svh`,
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



