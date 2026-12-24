/**
 * WeddingMessageSection.tsx
 * Preserves the approved Ornate Indian Wedding Arch with Couple artwork intact
 * at natural 9:16 proportions (top anchor keeps arch, garlands, pillars & couple
 * crystal clear and static; bottom anchor preserves brass diyas & maroon edge).
 * Expanding parchment smoothly lengthens the section in flow inside the sunlit
 * champagne sanctuary glow without stretching the artwork or covering subsequent sections.
 */
import React, { useCallback, useState } from 'react';
import { ASSETS } from '../../weddingDetails';
import { RoyalWeddingScroll } from './RoyalWeddingScroll';
import { FlowerShower } from './FlowerShower';

export const WeddingMessageSection: React.FC = () => {
  const [showerActive, setShowerActive] = useState(false);

  const handleScrollOpened = useCallback(() => {
    setShowerActive(true);
  }, []);

  return (
    <section
      id="message"
      aria-label="Wedding Invitation Message Scroll"
      className="relative isolate flex w-full justify-center overflow-hidden bg-[#46020a]"
    >
      {/* Desktop/Tablet wide ambient backdrop */}
      <img
        src={ASSETS.messageCouple}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 -z-10 h-full w-full scale-110 object-cover blur-2xl brightness-75"
      />

      {/* Centered mobile 9:16 column matching all sections */}
      <div
        className="relative flex w-full max-w-[30rem] shrink-0 flex-col items-center overflow-hidden"
        style={{
          minHeight: 'min(177.68vw, 853px)',
          background:
            'linear-gradient(180deg, #46020a 0%, #F7C785 45%, #F8CF92 75%, #D98B4B 93%, #4e010b 100%)',
        }}
      >
        {/* Top Fixed-Aspect Artwork Anchor — Couple, Temple Arch, Garlands & Pillars */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 w-full overflow-hidden"
          style={{
            aspectRatio: '941 / 1672',
            WebkitMaskImage:
              'linear-gradient(to bottom, #000 0%, #000 72%, rgba(0,0,0,0.5) 83%, transparent 92%)',
            maskImage:
              'linear-gradient(to bottom, #000 0%, #000 72%, rgba(0,0,0,0.5) 83%, transparent 92%)',
          }}
        >
          <img
            src={ASSETS.messageCouple}
            alt="Traditional South Indian couple seated in love beneath a golden temple arch adorned with jasmine"
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
        </div>

        {/* Bottom Fixed-Aspect Artwork Anchor — Brass Oil Lamps & Deep Maroon Base Fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 w-full overflow-hidden"
          style={{
            aspectRatio: '941 / 1672',
            WebkitMaskImage:
              'linear-gradient(to top, #000 0%, #000 14%, rgba(0,0,0,0.45) 22%, transparent 32%)',
            maskImage:
              'linear-gradient(to top, #000 0%, #000 14%, rgba(0,0,0,0.45) 22%, transparent 32%)',
          }}
        >
          <img
            src={ASSETS.messageCouple}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover object-bottom"
          />
        </div>

        {/* Transparent upper spacing keeping the temple couple completely unobstructed (~52% down 9:16 image) */}
        <div
          aria-hidden="true"
          className="w-full shrink-0"
          style={{ height: 'min(92.5vw, 444px)' }}
        />

        {/* Interactive Royal Wedding Scroll mounted directly below the couple */}
        <div className="relative z-20 flex w-full flex-col items-center pb-[clamp(64px,16vw,92px)]">
          <RoyalWeddingScroll onOpened={handleScrollOpened} />
        </div>

        {/* Seamless top & bottom velvet vignettes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-12 bg-gradient-to-b from-[#46020a] via-[#46020a]/45 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-14 bg-gradient-to-t from-[#4e010b] via-[#4e010b]/45 to-transparent"
        />

        {/* Ceremonial Wedding Flower Shower (activates only after scroll completes opening) */}
        <FlowerShower active={showerActive} />
      </div>
    </section>
  );
};
