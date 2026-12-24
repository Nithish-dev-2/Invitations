import React, { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, MapPin } from 'lucide-react';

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

interface ExperienceItem {
  category: string;
  title: string;
  image: string;
  description: string;
  places: string[];
}

const experiences: ExperienceItem[] = [
  {
    category: 'DIVINE ARCHITECTURE & HERITAGE',
    title: 'Sacred Temples',
    image: '/invitation-13/explore-temple.webp',
    description: 'Explore the divine energy and architectural grandeur of Madurai’s most revered ancient temples.',
    places: ['Madurai Meenakshi Amman Temple', 'Koodal Azhagar Temple', 'Alagar Kovil'],
  },
  {
    category: 'ROYAL HERITAGE & CULTURE',
    title: 'Historic Landmarks',
    image: '/invitation-13/explore-coast.webp',
    description: 'Discover centuries of royal heritage, majestic palaces and unhurried culture in the temple city.',
    places: ['Thirumalai Nayakkar Mahal', 'Gandhi Memorial Museum', 'Pillayarpatti'],
  },
  {
    category: 'NATURE & HILL GETAWAYS',
    title: 'Hill Getaways',
    image: '/invitation-13/explore-falls.webp',
    description: 'Step into cool mountain air and discover scenic hill viewpoints within easy reach from Madurai.',
    places: ["Kodaikanal Lake & Coaker's Walk", 'Sirumalai Hills'],
  },
];

const GopuramIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M10.5 1.5h3v2h-3zm-2 3h7v2h-7zm-1.5 3h10v2h-10zm-1.5 3h13v2.5h-13zm-1.5 3.5h16v3h-16zm-1.5 4h19v4h-19zm7 1v3h5v-3z" />
  </svg>
);

export const GuestGuideSection: React.FC = () => {
  const [activeExplore, setActiveExplore] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Swipe handlers for Explore carousel
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const prevExplore = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setActiveExplore((prev) => (prev - 1 + experiences.length) % experiences.length);
    setTimeout(() => setIsTransitioning(false), 300);
  };

  const nextExplore = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setActiveExplore((prev) => (prev + 1) % experiences.length);
    setTimeout(() => setIsTransitioning(false), 300);
  };

  const goToExplore = (index: number) => {
    if (index === activeExplore || isTransitioning) return;
    setIsTransitioning(true);
    setActiveExplore(index);
    setTimeout(() => setIsTransitioning(false), 300);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 45) {
      nextExplore();
    } else if (distance < -45) {
      prevExplore();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const currentExperience = experiences[activeExplore];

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
        <div className="relative z-10 w-full max-w-lg mx-auto flex flex-col items-center">
          {/* Top Header */}
          <header className="text-center mb-6">
            <div className="reveal-fade-down flex items-center justify-center gap-2 mb-2">
              <span className="text-[#C59B4B] text-[10px]">✤</span>
              <p className="font-['Cinzel',serif] text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.26em] font-bold text-[#8C6239]">
                Thoughtfully Prepared for You
              </p>
              <span className="text-[#C59B4B] text-[10px]">✤</span>
            </div>

            <h2 className="reveal-fade-up reveal-delay-1 font-['Cormorant_Garamond',serif] italic text-[44px] sm:text-[50px] font-normal text-[#4A1016] leading-none">
              Your Guest Guide
            </h2>

            <p className="reveal-fade-up reveal-delay-2 mt-2 font-['Cormorant_Garamond',serif] italic text-[15px] sm:text-[16px] text-[#6E4E3A] max-w-sm mx-auto leading-snug">
              Everything you need to arrive with ease and explore the beauty of southern Tamil Nadu.
            </p>

            <div className="reveal-fade-up reveal-delay-3 flex items-center justify-center gap-3 w-32 mx-auto mt-4 text-[#C59B4B]">
              <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C59B4B]/60" />
              <span className="text-[9px]">✦</span>
              <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C59B4B]/60" />
            </div>
          </header>

          {/* Hero Travel Artwork (Not in card - Seamless Section Integration) */}
          <div className="reveal-fade-up relative w-full mb-6 pt-2 pb-1">
            <div className="flex items-center justify-between px-1 sm:px-2">
              {/* Left Column: Typography */}
              <div className="flex flex-col items-start z-10">
                <span className="font-['Cinzel',serif] text-[9.5px] uppercase tracking-[0.24em] font-bold text-[#9C753B]">
                  Getting Here
                </span>
                <h3 className="font-['Cormorant_Garamond',serif] text-[34px] sm:text-[38px] font-light text-[#38151A] leading-[0.95] mt-1">
                  Travel to
                </h3>
                <span className="font-['Cinzel',serif] text-[30px] sm:text-[34px] font-bold text-[#38151A] tracking-wider leading-[0.95] mt-0.5">
                  MADURAI
                </span>
                <span className="font-['Cinzel',serif] text-[9px] uppercase tracking-[0.22em] font-bold text-[#8C6239] mt-3">
                  Wedding Special
                </span>
              </div>

              {/* Right Column: Golden Temple Train Cutout */}
              <div className="reveal-train-journey reveal-delay-1 relative w-[198px] sm:w-[230px] select-none mt-2 sm:mt-3">
                <img
                  src="/invitation-13/golden-temple-train-cutout.webp"
                  alt="Golden Temple and Train to Madurai"
                  className="w-full h-auto object-contain drop-shadow-[0_4px_16px_rgba(50,25,12,0.12)] pointer-events-none"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Destination Divider */}
            <div className="reveal-fade-up reveal-delay-2 flex items-center justify-center gap-3 mt-4 pt-3 border-t border-[#E8DEC8]/80">
              <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C59B4B]/50" />
              <span className="font-['Cinzel',serif] text-[10px] tracking-[0.22em] font-bold text-[#8C6239] uppercase">
                Destination · Madurai
              </span>
              <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C59B4B]/50" />
            </div>
          </div>

          {/* Nearby Arrival Points Section */}
          <div className="w-full mb-6">
            <div className="reveal-fade-up flex items-center gap-2 mb-3 px-1">
              <MapPin className="w-4 h-4 text-[#8C6239]" />
              <span className="font-['Cinzel',serif] text-[10.5px] uppercase tracking-[0.22em] font-bold text-[#4A1016]">
                Nearby Arrival Points
              </span>
              <span className="h-[1px] flex-1 bg-gradient-to-r from-[#C59B4B]/50 to-transparent ml-2" />
            </div>

            {/* Travel Path Graphic */}
            <div className="reveal-fade-up reveal-delay-1 relative w-full aspect-[2400/340] my-2 select-none">
              <img
                src="/invitation-13/travel-path.webp"
                alt="Travel Path: Train, Plane, Bus"
                className="w-full h-full object-contain pointer-events-none drop-shadow-xs"
                loading="lazy"
              />
            </div>

            {/* 3 Arrival Station Info Columns */}
            <div className="grid grid-cols-3 text-center mt-1">
              {/* Train */}
              <div className="reveal-stagger-pop reveal-delay-1 flex min-w-0 flex-col items-center px-1">
                <span className="flex h-9 items-center justify-center font-['Cinzel',serif] text-[10px] font-bold text-[#4A1016] tracking-wider leading-tight text-center">
                  MADURAI<br />JN
                </span>
                <span className="font-['Cinzel',serif] text-[9.5px] font-semibold text-[#8C6239] mt-0.5">
                  MDU
                </span>
                <span className="font-['Cormorant_Garamond',serif] italic text-[13px] text-[#6E4E3A]">
                  ~ 5 km
                </span>
              </div>

              {/* Airport */}
              <div className="reveal-stagger-pop reveal-delay-2 flex min-w-0 flex-col items-center px-1">
                <span className="flex h-9 items-center justify-center font-['Cinzel',serif] text-[10px] font-bold text-[#4A1016] tracking-wider leading-tight text-center">
                  MADURAI<br />AIRPORT
                </span>
                <span className="font-['Cinzel',serif] text-[9.5px] font-semibold text-[#8C6239] mt-0.5">
                  IXM
                </span>
                <span className="font-['Cormorant_Garamond',serif] italic text-[13px] text-[#6E4E3A]">
                  ~ 15 km
                </span>
              </div>

              {/* Bus Stand */}
              <div className="reveal-stagger-pop reveal-delay-3 flex min-w-0 flex-col items-center px-1">
                <span className="flex h-9 items-center justify-center font-['Cinzel',serif] text-[10px] font-bold text-[#4A1016] tracking-tight leading-tight text-center">
                  MATTUTHAVANI<br />BUS STAND
                </span>
                <span className="font-['Cinzel',serif] text-[9.5px] font-semibold text-[#8C6239] mt-0.5">
                  MIBT
                </span>
                <span className="font-['Cormorant_Garamond',serif] italic text-[13px] text-[#6E4E3A]">
                  ~ 2 km
                </span>
              </div>
            </div>
          </div>

          {/* Train Options Ticket Panel */}
          <div
            className="reveal-ticket-unfold reveal-delay-2 relative self-start aspect-[1122/1402] max-w-[420px] select-none drop-shadow-[0_12px_28px_rgba(50,25,12,0.12)]"
            style={{
              width: 'min(100vw, 420px)',
              left: '50%',
              translate: '-50% 0',
            }}
          >
            <img
              src="/invitation-13/train-options-frame.png"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-contain pointer-events-none"
              loading="lazy"
            />

            <div className="absolute left-1/2 top-[9.5%] z-10 -translate-x-1/2 whitespace-nowrap font-['Cinzel',serif] text-[15px] font-semibold tracking-[0.08em] text-[#FFF2D7]">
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
                    <span className="font-['Cinzel',serif] text-[13px] font-bold tracking-[0.06em] text-[#4A1016]">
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
                        <span className="font-['Cormorant_Garamond',serif] text-[13.5px] font-semibold text-[#2C1014] leading-tight shrink-0 mr-1">
                          {train.name}
                        </span>
                        <span className="flex-1 border-b border-dotted border-[#C59B4B]/40 translate-y-[-3px] min-w-[6px]" />
                        <span className="font-['Cinzel',serif] text-[11px] font-semibold text-[#8C6239] tracking-[0.03em] leading-tight shrink-0 ml-1">
                          {train.number}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Need Help Planning? Link */}
          <a
            href="https://wa.me/919003596245?text=Hi%2C%20I%20have%20some%20queries%20regarding%20the%20wedding%20and%20travel%20arrangements."
            target="_blank"
            rel="noopener noreferrer"
            className="reveal-fade-up reveal-delay-3 mt-6 flex items-center justify-center gap-2.5 px-4 py-2 text-center group cursor-pointer hover:opacity-90 active:scale-95 transition-all"
            aria-label="Ask questions regarding travel planning on WhatsApp"
          >
            <MessageCircle className="w-4 h-4 text-[#8C6239] group-hover:text-[#4A1016] transition-colors" />
            <div className="text-left">
              <p className="font-['Cinzel',serif] text-[10px] font-bold text-[#8C6239] tracking-[0.16em] uppercase">
                Need Help Planning?
              </p>
              <p className="font-['Cormorant_Garamond',serif] italic text-[13.5px] text-[#6E4E3A]">
                We are here to make your journey smooth and comfortable.
              </p>
            </div>
          </a>
        </div>
      </section>

      {/* Decorative Transition Flourish between Section 1 and Section 2 */}
      <div className="reveal-fade-up w-full flex items-center justify-center py-2" aria-hidden="true">
        <div className="flex items-center gap-3 w-48 text-[#C59B4B]">
          <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C59B4B]/50" />
          <span className="text-[11px]">✦  ✤  ✦</span>
          <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C59B4B]/50" />
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════
          SECTION 2: PLACES TO EXPLORE
      ══════════════════════════════════════════════════════ */}
      <section className="relative w-full pt-10 pb-16 px-4 sm:px-6 flex flex-col items-center">
        <div className="relative z-10 w-full max-w-md mx-auto flex flex-col items-center">
          {/* Header */}
          <header className="text-center mb-6">
            <p className="reveal-fade-down font-['Cinzel',serif] text-[10px] sm:text-[11px] uppercase tracking-[0.28em] font-bold text-[#8C6239]">
              While You Are Here
            </p>

            <h2 className="reveal-fade-up reveal-delay-1 mt-1.5 font-['Cormorant_Garamond',serif] text-[42px] sm:text-[48px] font-normal text-[#4A1016] leading-none">
              Places to <span className="italic font-normal">Explore</span>
            </h2>

            <p className="reveal-fade-up reveal-delay-2 mt-2 font-['Cormorant_Garamond',serif] italic text-[15px] sm:text-[16px] text-[#6E4E3A] max-w-sm mx-auto leading-snug">
              Discover handpicked places that capture the soul of southern Tamil Nadu.
            </p>

            {/* Compass Rose Ornament */}
            <div className="reveal-spin-bloom reveal-delay-3 flex items-center justify-center gap-3 w-44 mx-auto mt-4 text-[#8C6239]">
              <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C59B4B]/60" />
              <div className="flex items-center gap-1.5 font-['Cinzel',serif] text-[9px] font-bold tracking-[0.2em] text-[#8C6239]">
                <span>W</span>
                <span className="text-[#C59B4B] text-[12px]">✥</span>
                <span>E</span>
              </div>
              <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C59B4B]/60" />
            </div>
          </header>

          {/* ── Exploration Arch Frame Showcase ── */}
          <div
            className="reveal-temple-arch reveal-delay-2 relative w-full max-w-[410px] sm:max-w-[430px] aspect-[1122/1402] mx-auto select-none cursor-pointer"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {/* Active Place Image inside Arch Window */}
            <div
              className="absolute overflow-hidden"
              style={{
                top: '2%',
                left: '5.5%',
                width: '89%',
                height: '82%',
                borderRadius: '50% 50% 0 0 / 52% 52% 0 0',
              }}
            >
              <img
                key={currentExperience.image}
                src={currentExperience.image}
                alt={currentExperience.title}
                className={`w-full h-full object-cover transition-all duration-350 ease-out ${isTransitioning ? 'opacity-70 scale-98' : 'opacity-100 scale-100'
                  }`}
                style={{ objectPosition: 'center 25%' }}
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-60" />
            </div>

            {/* Ornate Gold Arch Frame + Ribbon + Plaque Overlay */}
            <img
              src="/invitation-13/explore-arch-frame-full.png"
              alt="Ornate Arch Frame"
              className="absolute inset-0 w-full h-full object-contain pointer-events-none drop-shadow-[0_14px_36px_rgba(50,25,12,0.18)] z-10"
              loading="eager"
            />

            {/* Ribbon Slide Counter: 01 */}
            <div className="absolute top-[7.5%] right-[14.5%] z-20 pointer-events-none flex items-center justify-center">
              <span className="font-['Cinzel',serif] text-[11px] sm:text-[12px] font-bold tracking-[0.12em] text-[#FFE8B8] drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                {String(activeExplore + 1).padStart(2, '0')}
              </span>
            </div>

            {/* Title only inside the Scalloped Ivory Cartouche Plaque */}
            <div className="absolute top-[91%] -translate-y-1/2 inset-x-[12%] z-20 flex flex-col items-center justify-center text-center pointer-events-none">
              <h3 className="font-['Cormorant_Garamond',serif] text-[24px] sm:text-[28px] font-bold text-[#4A1016] leading-none drop-shadow-xs">
                {currentExperience.title}
              </h3>
            </div>
          </div>

          {/* Description Below Plaque */}
          <p className="reveal-fade-up reveal-delay-3 mt-3 font-['Cormorant_Garamond',serif] italic text-[13.5px] sm:text-[14.5px] text-[#6E4E3A] w-full max-w-[300px] mx-auto text-center leading-tight whitespace-nowrap overflow-hidden text-ellipsis px-2 block">
            {currentExperience.description}
          </p>

          {/* Itinerary Highlights List with Temple Gopuram Icons */}
          <div className="reveal-fade-up reveal-delay-4 relative mt-6 w-fit max-w-[330px] mx-auto flex flex-col gap-3 px-4">
            {currentExperience.places.map((place) => (
              <div key={place} className="relative flex items-center gap-3">
                <span className="w-7 h-7 flex items-center justify-center shrink-0 z-10">
                  <img
                    src="/invitation-13/temple-gopuram-bullet.png"
                    alt=""
                    aria-hidden="true"
                    className="h-[26px] w-[18px] object-contain"
                  />
                </span>
                <span className="font-['Cormorant_Garamond',serif] text-[17.5px] sm:text-[18.5px] font-semibold text-[#38151A] leading-tight">
                  {place}
                </span>
              </div>
            ))}
          </div>

          {/* Navigation Controls: <  ▬ ▬ ▬  > */}
          <div className="reveal-fade-up reveal-delay-5 mt-8 flex flex-col items-center gap-3 w-full max-w-[300px]">
            <div className="flex items-center justify-between w-full px-4">
              {/* Prev Button */}
              <button
                type="button"
                onClick={prevExplore}
                aria-label="Previous destination"
                className="w-9 h-9 rounded-full border border-[#C59B4B] bg-[#FFFDF9] hover:bg-[#F2E5D0] active:scale-95 flex items-center justify-center shadow-xs text-[#8C6239] transition-all cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 text-[#8C6239]" />
              </button>

              {/* 3 Pagination Indicator Bars */}
              <div className="flex items-center gap-2" role="tablist" aria-label="Explore places pagination">
                {experiences.map((_, index) => {
                  const isActive = index === activeExplore;
                  return (
                    <button
                      type="button"
                      key={index}
                      onClick={() => goToExplore(index)}
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Jump to ${experiences[index].title}`}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${isActive
                        ? 'w-8 bg-[#4A1016]'
                        : 'w-6 bg-[#E2D2B0] hover:bg-[#C59B4B] opacity-75'
                        }`}
                    />
                  );
                })}
              </div>

              {/* Next Button */}
              <button
                type="button"
                onClick={nextExplore}
                aria-label="Next destination"
                className="w-9 h-9 rounded-full border border-[#C59B4B] bg-[#FFFDF9] hover:bg-[#F2E5D0] active:scale-95 flex items-center justify-center shadow-xs text-[#8C6239] transition-all cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 text-[#8C6239]" />
              </button>
            </div>

            <span className="font-['Cinzel',serif] text-[9.5px] uppercase tracking-[0.24em] font-bold text-[#8C6239]">
              Swipe to Explore
            </span>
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
