import React from 'react';
import { MapPin } from 'lucide-react';

interface TrainOption {
  name: string;
  number: string;
}

interface RouteOption {
  from: string;
  trains: TrainOption[];
}

const routes: RouteOption[] = [
  {
    from: 'CHENNAI',
    trains: [
      { name: 'Vande Bharat Express', number: '20635' },
      { name: 'Pandian SF Express', number: '12637' },
      { name: 'Tejas Express', number: '22671' },
    ],
  },
  {
    from: 'BANGALORE',
    trains: [
      { name: 'Mysuru–Tuticorin Exp', number: '16236' },
      { name: 'Bangalore–Kanyakumari Exp', number: '16526' },
    ],
  },
  {
    from: 'COIMBATORE',
    trains: [
      { name: 'Coimbatore–Nagercoil Exp', number: '16610' },
      { name: 'Intercity SF Express', number: '22668' },
    ],
  },
];

export const GuestGuideSection: React.FC = () => {
  return (
    <div
      id="guest-guide"
      className="relative -mt-px w-full text-[#2A1208] overflow-hidden select-none"
      style={{
        background: `
          radial-gradient(ellipse 85% 40% at 50% 14%, rgba(255,218,175,0.35) 0%, transparent 65%),
          radial-gradient(ellipse 60% 35% at 50% 100%, rgba(240,190,120,0.30) 0%, transparent 55%),
          #FFEBD2
        `,
      }}
    >
      {/* ── Top blend: seamless dissolve from Photo Gallery (#FFEBD2) ── */}
      <div
        className="absolute top-0 inset-x-0 h-24 pointer-events-none z-20"
        style={{
          background: 'linear-gradient(to bottom, #FFEBD2 0%, rgba(255,235,210,0.7) 45%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* ══════════════════════════════════════════════════════
          SECTION 1: YOUR GUEST GUIDE (TRAVEL TO MADURAI)
      ══════════════════════════════════════════════════════ */}
      <section className="relative w-full pt-12 pb-12 px-4 sm:px-6 flex flex-col items-center">
        <div className="guide-layout relative z-10 w-full max-w-lg mx-auto flex flex-col items-center">
          {/* ── 1. Header ── */}
          <header className="guide-layout__header text-center mb-8">
            <p className="reveal-fade-down font-['Cinzel',serif] text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.28em] font-bold text-[#8C6239]">
              Thoughtfully Prepared for You
            </p>

            <h2 className="reveal-fade-up reveal-delay-1 mt-2 font-['Cormorant_Garamond',serif] italic text-[44px] sm:text-[50px] font-normal text-[#4A1016] leading-none">
              Your Guest Guide
            </h2>

            <div className="reveal-fade-up reveal-delay-2 flex items-center justify-center gap-3 w-28 mx-auto my-3.5" aria-hidden="true">
              <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C59B4B]/70" />
              <span className="w-1.5 h-1.5 rotate-45 border border-[#C59B4B]" />
              <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C59B4B]/70" />
            </div>

            <p className="reveal-fade-up reveal-delay-2 font-['Cormorant_Garamond',serif] italic text-[15.5px] sm:text-[16.5px] text-[#6E4E3A] max-w-[300px] mx-auto leading-snug">
              Everything you need to arrive in Madurai with ease and comfort.
            </p>
          </header>

          {/* ── 2. Getting here: title beside the temple-train artwork ── */}
          <div className="guide-layout__getting reveal-fade-up relative w-full mb-8 flex items-center justify-between gap-2 px-1 sm:px-2">
            <div className="flex flex-col items-start z-10 shrink-0">
              <span className="font-['Cinzel',serif] text-[9.5px] uppercase tracking-[0.26em] font-bold text-[#9C753B]">
                Getting Here
              </span>
              <h3 className="mt-1.5 font-['Cormorant_Garamond',serif] text-[30px] sm:text-[34px] font-normal italic text-[#38151A] leading-none">
                Travel to
              </h3>
              <span className="mt-1 font-['Cinzel',serif] text-[30px] sm:text-[34px] font-bold text-[#38151A] tracking-[0.06em] leading-none">
                MADURAI
              </span>
              <span className="mt-3 h-[1px] w-14 bg-gradient-to-r from-[#C59B4B] to-transparent" aria-hidden="true" />
            </div>

            <div className="reveal-train-journey reveal-delay-1 relative w-[190px] sm:w-[226px] select-none">
              <img
                src="/golden-temple-train-cutout.webp"
                alt="Golden Temple and Train to Madurai"
                className="w-full h-auto object-contain drop-shadow-[0_4px_16px_rgba(50,25,12,0.12)] pointer-events-none"
                loading="lazy"
              />
            </div>
          </div>

          {/* ── 3. Nearby arrival points ── */}
          <div className="guide-layout__arrival w-full mb-8">
            <div className="reveal-fade-up flex items-center justify-center gap-3 mb-1">
              <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C59B4B]/60" />
              <span className="flex items-center gap-1.5 font-['Cinzel',serif] text-[10.5px] uppercase tracking-[0.22em] font-bold text-[#4A1016]">
                <MapPin className="w-3.5 h-3.5 text-[#8C6239]" aria-hidden="true" />
                Nearby Arrival Points
              </span>
              <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C59B4B]/60" />
            </div>
            <p className="reveal-fade-up text-center font-['Cormorant_Garamond',serif] italic text-[13.5px] text-[#6E4E3A] mb-3">
              Approximate distance to the venue
            </p>

            {/* Travel path graphic — its three icons line up with the columns below */}
            <div className="reveal-fade-up reveal-delay-1 relative w-full aspect-[2400/340] select-none">
              <img
                src="/travel-path.webp"
                alt="Travel Path: Train, Plane, Bus"
                className="w-full h-full object-contain pointer-events-none drop-shadow-xs"
                loading="lazy"
              />
            </div>

            <div className="grid grid-cols-3 text-center mt-3">
              {[
                { name: ['Madurai', 'Junction'], code: 'MDU', km: '5' },
                { name: ['Madurai', 'Airport'], code: 'IXM', km: '15' },
                { name: ['Mattuthavani', 'Bus Stand'], code: 'MIBT', km: '2' },
              ].map(({ name, code, km }, index) => (
                <div
                  key={code}
                  className={`reveal-stagger-pop reveal-delay-${index + 1} flex min-w-0 flex-col items-center px-1 ${
                    index > 0 ? 'border-l border-[#C59B4B]/25' : ''
                  }`}
                >
                  <span className="flex h-9 items-center justify-center font-['Cinzel',serif] text-[10px] font-bold text-[#4A1016] tracking-[0.06em] leading-tight uppercase">
                    {name[0]}<br />{name[1]}
                  </span>
                  <span className="mt-1.5 px-2 py-[1px] rounded-full border border-[#C59B4B]/50 font-['Cinzel',serif] text-[8.5px] font-bold tracking-[0.16em] text-[#8C6239]">
                    {code}
                  </span>
                  <span className="mt-1.5 font-['Playfair_Display',serif] lining-nums text-[17px] font-medium text-[#4A1016] leading-none">
                    {km}
                    <span className="ml-0.5 font-['Cormorant_Garamond',serif] italic text-[13px] font-semibold text-[#6E4E3A]">km</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Train Options Ticket Panel */}
          <div
            className="guide-layout__ticket reveal-ticket-unfold reveal-delay-2 relative self-start aspect-[1122/1402] max-w-[360px] select-none drop-shadow-[0_12px_28px_rgba(50,25,12,0.12)]"
            style={{
              width: 'min(88vw, 360px)',
              left: '50%',
              translate: '-50% 0',
            }}
          >
            <img
              src="/train-options-frame.webp"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-contain pointer-events-none"
              loading="lazy"
            />

            <div className="absolute left-1/2 top-[9.5%] z-10 -translate-x-1/2 whitespace-nowrap font-['Cinzel',serif] text-[13.5px] font-semibold tracking-[0.08em] text-[#FFF2D7]">
              TRAIN OPTIONS
            </div>

            <div className="absolute inset-x-[10%] top-[19%] bottom-[7%] z-10 grid grid-rows-3">
              {routes.map(({ from, trains }, index) => (
                <div
                  key={from}
                  className={`flex flex-col justify-center min-h-0 ${index < routes.length - 1 ? 'border-b border-[#C59B4B]/35' : ''
                    }`}
                >
                  {/* Origin Header */}
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <span className="font-['Cinzel',serif] text-[8.5px] uppercase tracking-[0.18em] font-bold text-[#8C6239] shrink-0">
                      FROM
                    </span>
                    <span className="font-['Cinzel',serif] text-[12px] font-bold tracking-[0.06em] text-[#4A1016]">
                      {from}
                    </span>
                    <span className="flex-1 h-[1px] bg-gradient-to-r from-[#C59B4B]/50 via-[#C59B4B]/20 to-transparent ml-0.5" />
                  </div>

                  {/* Train rows */}
                  <div className="flex flex-col gap-1">
                    {trains.map((train) => (
                      <div
                        key={train.name}
                        className="flex items-baseline w-full min-w-0"
                      >
                        <span className="font-['Cormorant_Garamond',serif] text-[12.5px] font-semibold text-[#2C1014] leading-tight shrink-0 mr-1">
                          {train.name}
                        </span>
                        <span className="flex-1 border-b border-dotted border-[#C59B4B]/40 translate-y-[-3px] min-w-[6px]" />
                        <span className="font-['Playfair_Display',serif] lining-nums tabular-nums text-[12px] font-medium text-[#6E4520] tracking-[0.04em] leading-tight shrink-0 ml-1">
                          {train.number}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Transition into Thank You Footer */}
      <div
        className="w-full flex items-center justify-center pt-3 pb-7"
        style={{ background: 'linear-gradient(to bottom, transparent 0%, #FDE6CE 100%)' }}
        aria-hidden="true"
      >
        <div className="flex items-center gap-3 w-40 text-[#C59B4B]/60">
          <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C59B4B]/50" />
          <span className="text-[10px]">✤ ✦ ✤</span>
          <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C59B4B]/50" />
        </div>
      </div>
    </div>
  );
};
