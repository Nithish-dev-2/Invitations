import { useState, useEffect, useRef } from 'react';

export interface TimelineEvent {
  time: string;
  title: string;
  location: string;
  icon: string;
  alt: string;
  side: 'left' | 'right';
}

const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    time: '3:00 PM',
    title: 'CEREMONY',
    location: "St. Mary's Chapel",
    icon: '/invitation-6/assets/timeline/ceremony.webp',
    alt: 'Chapel Ceremony Illustration with Blush Florals',
    side: 'left',
  },
  {
    time: '4:30 PM',
    title: 'FAMILY PHOTOS',
    location: 'Garden Courtyard',
    icon: '/invitation-6/assets/timeline/photos.webp',
    alt: 'Vintage Camera Illustration with Blush Florals',
    side: 'right',
  },
  {
    time: '5:30 PM',
    title: 'WELCOME DRINKS',
    location: 'Sunset Terrace',
    icon: '/invitation-6/assets/timeline/drinks.webp',
    alt: 'Champagne Flutes with Sparkling Stars and Florals',
    side: 'left',
  },
  {
    time: '7:00 PM',
    title: 'DINNER RECEPTION',
    location: 'Grand Hall',
    icon: '/invitation-6/assets/timeline/dinner.webp',
    alt: 'Banquet Setting with Place Mat, Cutlery and Florals',
    side: 'right',
  },
  {
    time: '8:30 PM',
    title: 'FIRST DANCE',
    location: 'Ballroom',
    icon: '/invitation-6/assets/timeline/dance.webp',
    alt: 'Dancing Couple with Twinkling Stars and Florals',
    side: 'left',
  },
  {
    time: '9:00 PM',
    title: 'CAKE CUTTING',
    location: 'Reception Hall',
    icon: '/invitation-6/assets/timeline/cake.webp',
    alt: 'Tiered Wedding Cake on Pedestal with Florals',
    side: 'right',
  },
  {
    time: '9:30 PM',
    title: 'DANCE & CELEBRATION',
    location: 'Main Floor',
    icon: '/invitation-6/assets/timeline/celebration.webp',
    alt: 'Disco Ball with Radiant Sparkles and Florals',
    side: 'left',
  },
  {
    time: '11:00 PM',
    title: 'FAREWELL',
    location: 'Moonlit Exit',
    icon: '/invitation-6/assets/timeline/farewell.webp',
    alt: 'Vintage Getaway Car with Just Married Plaque and Florals',
    side: 'right',
  },
];

/* Top Ornate Filigree Symmetrical Flourish - Enhanced with Ambient Glow */
function HeaderFlourish() {
  return (
    <div className="relative flex items-center justify-center mb-2.5 sm:mb-3">
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(213,176,88,0.25)_0%,transparent_70%)] blur-xl pointer-events-none" />
      <img
        src="/invitation-6/assets/timeline/header-flourish.webp"
        alt=""
        aria-hidden="true"
        className="w-48 sm:w-56 md:w-60 h-auto mx-auto filter drop-shadow-[0_4px_16px_rgba(0,0,0,0.65)] select-none pointer-events-none relative z-1"
      />
    </div>
  );
}

/* Spine Top Finial (Slender Arrowhead / Fleur) */
function SpineTopFinial() {
  return (
    <svg
      className="w-4 h-6 text-[#d5b058] mx-auto filter drop-shadow-[0_0_6px_rgba(213,176,88,0.5)] -mb-1 relative z-10"
      viewBox="0 0 16 24"
      fill="none"
      aria-hidden="true"
    >
      <path d="M8 0 L11 10 L8 8 L5 10 Z" fill="currentColor" />
      <path
        d="M8 8 C5 12 3 15 5 19 C6 18 7 16 8 15 C9 16 10 18 11 19 C13 15 11 12 8 8 Z"
        fill="currentColor"
      />
      <circle cx="8" cy="22" r="1.3" fill="currentColor" />
    </svg>
  );
}

/* Spine Bottom Finial (Matching Inverted Finial) */
function SpineBottomFinial() {
  return (
    <svg
      className="w-4 h-6 text-[#d5b058] mx-auto filter drop-shadow-[0_0_6px_rgba(213,176,88,0.5)] -mt-1 relative z-10"
      viewBox="0 0 16 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="8" cy="2" r="1.3" fill="currentColor" />
      <path
        d="M8 16 C11 12 13 9 11 5 C10 6 9 8 8 9 C7 8 6 6 5 5 C3 9 5 12 8 16 Z"
        fill="currentColor"
      />
      <path d="M8 24 L5 14 L8 16 L11 14 Z" fill="currentColor" />
    </svg>
  );
}

/* Golden Heart Node - Dynamically illuminated as scroll line fills */
function HeartNode({ isHovered = false, isReached = false }: { isHovered?: boolean; isReached?: boolean }) {
  return (
    <div
      className={`relative flex items-center justify-center w-5 h-5 z-20 transition-all duration-300 ${
        isHovered || isReached ? 'scale-125' : 'scale-100'
      }`}
    >
      {/* Halo */}
      <div
        className={`absolute inset-0 rounded-full transition-all duration-300 pointer-events-none ${
          isReached
            ? 'bg-[#ffe599]/60 blur-[6px]'
            : 'bg-[#d5b058]/25 blur-[3px]'
        }`}
      />
      {/* Heart */}
      <svg
        className={`w-3.5 h-3.5 transition-colors duration-300 ${
          isReached
            ? 'text-[#ffe599] filter drop-shadow-[0_0_8px_rgba(255,229,153,1)]'
            : 'text-[#d5b058] filter drop-shadow-[0_0_4px_rgba(213,176,88,0.8)]'
        }`}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    </div>
  );
}

export function Timeline() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [visibleItems, setVisibleItems] = useState<boolean[]>(
    new Array(TIMELINE_EVENTS.length).fill(false)
  );
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const trackRef = useRef<HTMLDivElement>(null);
  const [fillHeight, setFillHeight] = useState(0);

  // Dynamic scroll-driven center line fill
  useEffect(() => {
    const handleScroll = () => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const viewportMid = window.innerHeight * 0.55;
      const scrolled = viewportMid - rect.top;
      const total = rect.height;
      const pct = Math.min(Math.max((scrolled / total) * 100, 0), 100);
      setFillHeight(pct);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Subtle scroll-driven entrance animation for each timeline item
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute('data-index'));
            if (!isNaN(index)) {
              setVisibleItems((prev) => {
                const next = [...prev];
                next[index] = true;
                return next;
              });
            }
          }
        });
      },
      { threshold: 0.15 }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="itinerary"
      className="relative w-full min-h-[100svh] overflow-hidden bg-[#07182d] text-white py-14 sm:py-20 px-3 sm:px-6 select-none flex flex-col justify-center items-center"
    >
      {/* 1. High-Res Midnight Navy Watercolor & Gold Corner Leaves Background */}
      <img
        src="/invitation-6/assets/timeline/timeline-bg.webp"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none select-none"
      />

      {/* 2. Seamless Top and Bottom Color Transitions */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0a1c33] via-[#07182d]/75 to-transparent pointer-events-none z-1" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#031326] via-[#07182d]/75 to-transparent pointer-events-none z-1" />

      {/* 3. Main Content Container */}
      <div className="relative z-10 max-w-[520px] mx-auto">
        {/* Section Header: High-End Royal Wedding Stationery Design */}
        <header className="relative text-center mb-10 sm:mb-14 flex flex-col items-center px-4">
          {/* Soft ambient golden light behind header */}
          <div className="absolute -top-4 inset-x-4 h-[280px] bg-[radial-gradient(ellipse_at_center,rgba(213,176,88,0.18)_0%,transparent_70%)] blur-2xl pointer-events-none -z-10" />

          {/* Ornate Top Filigree */}
          <HeaderFlourish />

          {/* Eyebrow flanked by regal gold hairline rules */}
          <div className="flex items-center justify-center gap-2.5 sm:gap-3 my-1">
            <span className="w-7 sm:w-10 h-px bg-gradient-to-r from-transparent via-[#d5b058]/80 to-transparent" />
            <p className="font-['Cinzel',serif] text-[11px] sm:text-[12px] font-semibold tracking-[0.32em] text-[#e5c378] uppercase m-0 whitespace-nowrap drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              ORDER OF EVENTS
            </p>
            <span className="w-7 sm:w-10 h-px bg-gradient-to-l from-transparent via-[#d5b058]/80 to-transparent" />
          </div>

          {/* Main Title: Signature Calligraphic Script in 'Ananda' Font */}
          <h2 className="font-['Ananda'] text-[42px] sm:text-[50px] md:text-[54px] leading-[1.22] tracking-wide text-transparent bg-clip-text bg-gradient-to-b from-[#ffffff] via-[#f7e4be] to-[#cca45a] drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)] my-2 sm:my-3 select-none filter drop-shadow-[0_0_24px_rgba(213,176,88,0.25)]">
            Wedding Timeline
          </h2>

          {/* Delicate Ornamental Sparkle Accent */}
          <div className="flex items-center justify-center gap-2.5 mb-2 opacity-90" aria-hidden="true">
            <span className="w-8 sm:w-12 h-px bg-gradient-to-r from-transparent via-[#d5b058]/60 to-transparent" />
            <span className="text-[#ffd88a] text-[11px] opacity-90 drop-shadow-[0_0_8px_rgba(255,216,138,0.9)]">✦</span>
            <span className="w-8 sm:w-12 h-px bg-gradient-to-l from-transparent via-[#d5b058]/60 to-transparent" />
          </div>

          {/* Subtitle in Cormorant */}
          <p className="font-['Ivory_Cormorant',serif] italic text-[14px] sm:text-[16px] text-[#f2e7d7] tracking-wide max-w-[310px] mx-auto leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] m-0">
            “A celebration of our day and the moments we will cherish forever”
          </p>
        </header>

        {/* 4. Timeline Spine & Alternating Event Nodes */}
        <div ref={trackRef} className="relative pt-1 pb-4">
          {/* Central Vertical Base Guide Line (Muted) */}
          <div
            className="absolute left-1/2 top-4 bottom-4 w-[1px] -translate-x-1/2 bg-[#d5b058]/25 pointer-events-none"
            aria-hidden="true"
          />

          {/* Central Scroll-Driven Filling Line (Luminous Golden Flow) */}
          <div
            className="absolute left-1/2 top-4 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#fff1c4] via-[#e8cb75] to-[#cca45a] shadow-[0_0_12px_rgba(235,200,120,0.95)] pointer-events-none transition-[height] duration-75 ease-out z-10"
            style={{
              height: `${Math.max(fillHeight, 0)}%`,
              maxHeight: 'calc(100% - 16px)',
            }}
            aria-hidden="true"
          />

          {/* Top Spine Finial */}
          <div className="flex justify-center -mb-2">
            <SpineTopFinial />
          </div>

          {/* 8 Milestone Rows - Stacked Image on Top & Text Stacked Below with Harmonious Gaps */}
          <div className="space-y-7 sm:space-y-10 relative">
            {TIMELINE_EVENTS.map((event, index) => {
              const isLeft = event.side === 'left';
              const isHovered = hoveredIdx === index;
              const isVisible = visibleItems[index];
              const isReached = fillHeight >= (index / (TIMELINE_EVENTS.length - 1)) * 94;

              return (
                <div
                  key={event.title}
                  data-index={index}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  onMouseEnter={() => setHoveredIdx(index)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className={`group relative grid grid-cols-2 items-center min-h-[160px] sm:min-h-[180px] transition-all duration-700 ease-out ${
                    isVisible
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-6'
                  }`}
                >
                  {/* Milestone Center Heart Node on Spine */}
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20">
                    <HeartNode isHovered={isHovered} isReached={isReached} />
                  </div>

                  {/* LEFT COLUMN (Odd Milestones: Ceremony, Drinks, Dance, Celebration) */}
                  {isLeft ? (
                    <div className="col-start-1 pr-3.5 sm:pr-6 pl-1 flex flex-col items-center text-center">
                      {/* Icon Stacked on Top - Proportioned Elegantly */}
                      <div className="w-[86px] h-[86px] sm:w-[98px] sm:h-[98px] md:w-[108px] md:h-[108px] flex items-center justify-center transition-all duration-500 group-hover:scale-108 mb-2.5">
                        <img
                          src={event.icon}
                          alt={event.alt}
                          loading="lazy"
                          className="max-w-full max-h-full object-contain filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.55)] drop-shadow-[0_0_14px_rgba(213,176,88,0.25)]"
                        />
                      </div>

                      {/* Content Stacked Below Icon */}
                      <div className="w-full flex flex-col items-center text-center">
                        {/* Time with Symmetrical Gold Dashes */}
                        <div className="flex items-center justify-center gap-1.5 text-[11px] sm:text-[12px] font-['Cinzel',serif] tracking-[0.2em] text-[#e5c378] font-semibold uppercase whitespace-nowrap leading-none drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)] mb-1.5">
                          <span className="w-2.5 sm:w-3.5 h-[1px] bg-[#d5b058]/70 inline-block" />
                          <span>{event.time}</span>
                          <span className="w-2.5 sm:w-3.5 h-[1px] bg-[#d5b058]/70 inline-block" />
                        </div>

                        {/* Title in Uppercase Roman Serif */}
                        <h3 className="text-[13px] sm:text-[14.5px] md:text-[15px] font-['Cinzel',serif] tracking-[0.16em] font-medium text-[#fbf6ed] uppercase leading-tight mb-1 m-0 drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)]">
                          {event.title}
                        </h3>

                        {/* Location in Italic Cormorant */}
                        <p className="text-[12px] sm:text-[13px] font-['Ivory_Cormorant',serif] italic text-[#d8c7a2] tracking-wide mb-2.5 m-0 leading-tight">
                          {event.location}
                        </p>

                        {/* Decorative Centered Gold Taper Line */}
                        <div className="w-10 sm:w-14 h-[1px] bg-gradient-to-r from-transparent via-[#d5b058]/60 to-transparent" />
                      </div>
                    </div>
                  ) : (
                    <div className="col-start-1" aria-hidden="true" />
                  )}

                  {/* RIGHT COLUMN (Even Milestones: Photos, Dinner, Cake, Farewell) */}
                  {!isLeft ? (
                    <div className="col-start-2 pl-3.5 sm:pl-6 pr-1 flex flex-col items-center text-center">
                      {/* Icon Stacked on Top - Proportioned Elegantly */}
                      <div className="w-[86px] h-[86px] sm:w-[98px] sm:h-[98px] md:w-[108px] md:h-[108px] flex items-center justify-center transition-all duration-500 group-hover:scale-108 mb-2.5">
                        <img
                          src={event.icon}
                          alt={event.alt}
                          loading="lazy"
                          className="max-w-full max-h-full object-contain filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.55)] drop-shadow-[0_0_14px_rgba(213,176,88,0.25)]"
                        />
                      </div>

                      {/* Content Stacked Below Icon */}
                      <div className="w-full flex flex-col items-center text-center">
                        {/* Time with Symmetrical Gold Dashes */}
                        <div className="flex items-center justify-center gap-1.5 text-[11px] sm:text-[12px] font-['Cinzel',serif] tracking-[0.2em] text-[#e5c378] font-semibold uppercase whitespace-nowrap leading-none drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)] mb-1.5">
                          <span className="w-2.5 sm:w-3.5 h-[1px] bg-[#d5b058]/70 inline-block" />
                          <span>{event.time}</span>
                          <span className="w-2.5 sm:w-3.5 h-[1px] bg-[#d5b058]/70 inline-block" />
                        </div>

                        {/* Title in Uppercase Roman Serif */}
                        <h3 className="text-[13px] sm:text-[14.5px] md:text-[15px] font-['Cinzel',serif] tracking-[0.16em] font-medium text-[#fbf6ed] uppercase leading-tight mb-1 m-0 drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)]">
                          {event.title}
                        </h3>

                        {/* Location in Italic Cormorant */}
                        <p className="text-[12px] sm:text-[13px] font-['Ivory_Cormorant',serif] italic text-[#d8c7a2] tracking-wide mb-2.5 m-0 leading-tight">
                          {event.location}
                        </p>

                        {/* Decorative Centered Gold Taper Line */}
                        <div className="w-10 sm:w-14 h-[1px] bg-gradient-to-r from-transparent via-[#d5b058]/60 to-transparent" />
                      </div>
                    </div>
                  ) : (
                    <div className="col-start-2" aria-hidden="true" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom Spine Finial */}
          <div className="flex justify-center -mt-2">
            <SpineBottomFinial />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Timeline;
