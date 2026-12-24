import { useEffect, useRef, useState } from 'react';

export interface WeddingDateConfig {
  day?: string;
  month?: string;
  year?: string;
  weekday?: string;
  subtitle?: string;
  location?: string;
}

export interface SaveTheDateSectionProps {
  carImage?: string;
  roadImage?: string;
  flowersImage?: string;
  plantsImage?: string;
  weddingDate?: WeddingDateConfig;
  carStartTopPercent?: number;
  carEndTopPercent?: number;
  carWidthPercent?: number;
  scrollDistanceVh?: number;
  brideName?: string;
  groomName?: string;
}

export function SaveTheDateSection({
  carImage = '/invitation-6/assets/save-the-date/car.png',
  roadImage = '/invitation-6/assets/save-the-date/road.png',
  flowersImage = '/invitation-6/assets/save-the-date/flowers.png',
  plantsImage = '/invitation-6/assets/save-the-date/plants.png',
  weddingDate = {
    day: '20th',
    month: 'June',
    year: '2027',
    subtitle: 'For the wedding celebration of',
  },
  carStartTopPercent = 3.5,
  carEndTopPercent = 58.0,
  carWidthPercent = 31.0,
  scrollDistanceVh = 360,
  brideName = 'Jasmine',
  groomName = 'Peter',
}: SaveTheDateSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let rafId: number;

    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const scrollDistance = rect.height - window.innerHeight;

      if (scrollDistance > 0) {
        const scrolled = -rect.top;
        const progress = Math.min(Math.max(scrolled / scrollDistance, 0), 1);
        setScrollProgress(progress);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Smooth, controlled car progression with gentle quadratic easing and arrival settle zone
  // Car drives smoothly between progress 0.04 and 0.72, leaving 0.72 - 1.00 as a calm reading buffer
  // so scroll momentum is absorbed naturally and does not fling past following sections
  const carRaw = Math.min(Math.max((scrollProgress - 0.04) / 0.68, 0), 1);
  const carEase =
    carRaw < 0.5 ? 2 * carRaw * carRaw : 1 - Math.pow(-2 * carRaw + 2, 2) / 2;
  const carCurrentTop = carStartTopPercent + (carEndTopPercent - carStartTopPercent) * carEase;

  // 1. "Save the date" wipe boundary:
  // Fades and disappears ONLY after touching and passing the car image.
  // carPassY starts at ~22% (above text), tracks directly under the car, reaching 100% at the end.
  const carPassY = 22 + carEase * 78;

  // 2. Wedding details reveal boundary:
  // Reveals ONLY after the car touches and passes each vertical position.
  // carRevealY tracks the rear bumper/luggage rack of the car (~carCurrentTop + 2%).
  const carRevealY = Math.max(carCurrentTop + 2.0, 4.0);

  return (
    <section
      ref={containerRef}
      style={{ height: `${scrollDistanceVh}vh` }}
      className="relative w-full bg-[#0a121c]"
      aria-label="Save The Date Animated Journey"
    >
      <style>{`
        @keyframes std-sway-lt {
          0% { transform: rotate(0deg) translate3d(0, 0, 0); }
          50% { transform: rotate(0.85deg) translate3d(-1px, 0.8px, 0) scale(1.004, 0.998); }
          100% { transform: rotate(-0.55deg) translate3d(0.8px, -0.4px, 0) scale(0.998, 1.002); }
        }
        @keyframes std-sway-lb {
          0% { transform: rotate(0deg) translate3d(0, 0, 0); }
          50% { transform: rotate(-0.75deg) translate3d(-1.2px, -0.5px, 0) scale(1.003, 0.997); }
          100% { transform: rotate(0.65deg) translate3d(0.8px, 0.8px, 0) scale(0.997, 1.003); }
        }
        @keyframes std-sway-rt {
          0% { transform: rotate(0deg) translate3d(0, 0, 0); }
          50% { transform: rotate(-0.9deg) translate3d(1px, 0.8px, 0) scale(1.004, 0.998); }
          100% { transform: rotate(0.6deg) translate3d(-0.8px, -0.4px, 0) scale(0.998, 1.002); }
        }
        @keyframes std-sway-rb {
          0% { transform: rotate(0deg) translate3d(0, 0, 0); }
          50% { transform: rotate(0.7deg) translate3d(1.2px, -0.5px, 0) scale(1.003, 0.997); }
          100% { transform: rotate(-0.6deg) translate3d(-0.8px, 0.8px, 0) scale(0.997, 1.003); }
        }
        @keyframes std-flower-lt {
          0% { transform: rotate(0deg) translate3d(0, 0, 0) scale(1); }
          50% { transform: rotate(1.2deg) translate3d(-1.2px, 1.2px, 0) scale(1.01, 0.995); }
          100% { transform: rotate(-0.75deg) translate3d(0.8px, -0.8px, 0) scale(0.995, 1.008); }
        }
        @keyframes std-flower-lb {
          0% { transform: rotate(0deg) translate3d(0, 0, 0) scale(1); }
          50% { transform: rotate(-1.1deg) translate3d(-1.6px, -0.8px, 0) scale(1.008, 0.995); }
          100% { transform: rotate(0.85deg) translate3d(1.2px, 0.8px, 0) scale(0.995, 1.007); }
        }
        @keyframes std-flower-rt {
          0% { transform: rotate(0deg) translate3d(0, 0, 0) scale(1); }
          50% { transform: rotate(-1.3deg) translate3d(1.2px, 1.2px, 0) scale(1.01, 0.995); }
          100% { transform: rotate(0.8deg) translate3d(-0.8px, -0.8px, 0) scale(0.995, 1.008); }
        }
        @keyframes std-flower-rb {
          0% { transform: rotate(0deg) translate3d(0, 0, 0) scale(1); }
          50% { transform: rotate(1.05deg) translate3d(1.6px, -0.8px, 0) scale(1.008, 0.995); }
          100% { transform: rotate(-0.9deg) translate3d(-1.2px, 0.8px, 0) scale(0.995, 1.007); }
        }
        @keyframes std-car-idle {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(0, -1.5px, 0) scale(1.003); }
        }
      `}</style>
      {/* Sticky Viewport Container */}
      <div className="sticky top-0 h-[100svh] w-full flex items-center justify-center overflow-hidden bg-[#09111b]">
        {/* Aspect Ratio 9:16 Canvas matching the original 941x1672 composition */}
        <div className="relative aspect-[9/16] h-full max-h-[100svh] w-auto max-w-full overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.8)] select-none">
          {/* Layer 1: Road Background (z-10) */}
          <img
            src={roadImage}
            alt=""
            className="absolute inset-0 w-full h-full object-cover pointer-events-none z-10"
            loading="eager"
          />

          {/* Layer 2: Green Plants & Shrubs with Multi-Region Breeze (z-20) */}
          <div className="absolute inset-0 w-full h-full pointer-events-none z-20">
            {/* Left Top Quadrant */}
            <img
              src={plantsImage}
              alt=""
              className="absolute inset-0 w-full h-full object-cover pointer-events-none origin-[0%_25%] [clip-path:polygon(0_0,48%_0,48%_52%,0_52%)] animate-[std-sway-lt_6.4s_ease-in-out_infinite_alternate]"
            />
            {/* Left Bottom Quadrant */}
            <img
              src={plantsImage}
              alt=""
              className="absolute inset-0 w-full h-full object-cover pointer-events-none origin-[0%_75%] [clip-path:polygon(0_48%,48%_48%,48%_100%,0_100%)] animate-[std-sway-lb_7.8s_ease-in-out_infinite_alternate_-2.5s]"
            />
            {/* Right Top Quadrant */}
            <img
              src={plantsImage}
              alt=""
              className="absolute inset-0 w-full h-full object-cover pointer-events-none origin-[100%_25%] [clip-path:polygon(52%_0,100%_0,100%_52%,52%_52%)] animate-[std-sway-rt_5.9s_ease-in-out_infinite_alternate_-1.6s]"
            />
            {/* Right Bottom Quadrant */}
            <img
              src={plantsImage}
              alt=""
              className="absolute inset-0 w-full h-full object-cover pointer-events-none origin-[100%_75%] [clip-path:polygon(52%_48%,100%_48%,100%_100%,52%_100%)] animate-[std-sway-rb_8.2s_ease-in-out_infinite_alternate_-3.8s]"
            />
          </div>

          {/* Layer 3: Pink Flowers & Blossoms Flutter (z-30) */}
          <div className="absolute inset-0 w-full h-full pointer-events-none z-30">
            {/* Left Top Flowers */}
            <img
              src={flowersImage}
              alt=""
              className="absolute inset-0 w-full h-full object-cover pointer-events-none origin-[10%_20%] [clip-path:polygon(0_0,48%_0,48%_52%,0_52%)] animate-[std-flower-lt_4.6s_ease-in-out_infinite_alternate_-0.7s]"
            />
            {/* Left Bottom Flowers */}
            <img
              src={flowersImage}
              alt=""
              className="absolute inset-0 w-full h-full object-cover pointer-events-none origin-[10%_75%] [clip-path:polygon(0_48%,48%_48%,48%_100%,0_100%)] animate-[std-flower-lb_5.4s_ease-in-out_infinite_alternate_-3.1s]"
            />
            {/* Right Top Flowers */}
            <img
              src={flowersImage}
              alt=""
              className="absolute inset-0 w-full h-full object-cover pointer-events-none origin-[90%_20%] [clip-path:polygon(52%_0,100%_0,100%_52%,52%_52%)] animate-[std-flower-rt_4.2s_ease-in-out_infinite_alternate_-1.5s]"
            />
            {/* Right Bottom Flowers */}
            <img
              src={flowersImage}
              alt=""
              className="absolute inset-0 w-full h-full object-cover pointer-events-none origin-[90%_75%] [clip-path:polygon(52%_48%,100%_48%,100%_100%,52%_100%)] animate-[std-flower-rb_6.0s_ease-in-out_infinite_alternate_-2.4s]"
            />
          </div>

          {/* Layer 4: Typography Overlays (z-40) with touch-and-pass dynamic reveal */}
          <div className="absolute inset-0 w-full h-full pointer-events-none z-40">
            {/* 1. "Save the date" Vertical Calligraphy down the center of the road */}
            {/* Only fades/wipes away as the car touches and drives over it */}
            {carPassY < 99 && (
              <div
                className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
                style={{
                  WebkitMaskImage: `linear-gradient(to bottom, transparent ${carPassY - 3}%, black ${carPassY + 2}%)`,
                  maskImage: `linear-gradient(to bottom, transparent ${carPassY - 3}%, black ${carPassY + 2}%)`,
                }}
              >
                <div
                  className="font-['Ananda'] text-white tracking-wider whitespace-nowrap drop-shadow-[0_4px_18px_rgba(0,0,0,0.95)]"
                  style={{
                    fontSize: 'clamp(2.4rem, 5.6vh, 4.4rem)',
                    transform: 'translate3d(0, 6vh, 0) rotate(90deg)',
                    transformOrigin: 'center center',
                  }}
                >
                  Save the date
                </div>
              </div>
            )}

            {/* 2. Wedding Details Revealed Behind The Moving Car */}
            {/* Only reveals as the car passes each vertical line */}
            <div
              className="absolute inset-x-0 top-0 bottom-0 w-full pointer-events-none select-none flex flex-col items-center text-center px-4"
              style={{
                WebkitMaskImage: `linear-gradient(to bottom, black ${carRevealY - 2.5}%, transparent ${carRevealY + 1}%)`,
                maskImage: `linear-gradient(to bottom, black ${carRevealY - 2.5}%, transparent ${carRevealY + 1}%)`,
              }}
            >
              {/* Stack positioned in the upper road lane above final car position */}
              <div className="w-full flex flex-col items-center justify-center pt-[8.5%]">
                {/* Date Breakdown */}
                <div className="font-['Ivory_Cormorant'] text-white text-5xl sm:text-6xl font-normal leading-none drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
                  {weddingDate.day || '20th'}
                </div>
                <div className="font-['Ivory_Cormorant'] text-white text-3xl sm:text-4xl font-normal leading-tight mt-1.5 drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
                  {weddingDate.month || 'June'}
                </div>
                <div className="font-['Ivory_Cormorant'] text-white text-3xl sm:text-4xl font-normal leading-tight mt-1 drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
                  {weddingDate.year || '2027'}
                </div>

                {/* Subtitle */}
                <div className="font-['Ivory_Cormorant'] italic text-white/90 text-sm sm:text-base leading-relaxed max-w-[210px] mx-auto mt-5 mb-3 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                  {weddingDate.subtitle || 'For the wedding celebration of'}
                </div>

                {/* Couple Names */}
                <div className="font-['Ivory_Cormorant'] text-white text-4xl sm:text-5xl font-normal leading-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
                  {brideName}
                </div>
                <div className="font-['Ivory_Cormorant'] italic text-white/85 text-2xl sm:text-3xl my-0.5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                  &amp;
                </div>
                <div className="font-['Ivory_Cormorant'] text-white text-4xl sm:text-5xl font-normal leading-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
                  {groomName}
                </div>
              </div>
            </div>
          </div>

          {/* Layer 5: Pink Vintage Convertible Car (z-50) */}
          <div
            className="absolute z-50 pointer-events-none will-change-transform"
            style={{
              width: `${carWidthPercent}%`,
              top: `${carCurrentTop}%`,
              left: '50%',
              transform: 'translate3d(-50%, 0, 0)',
            }}
          >
            <img
              src={carImage}
              alt="Vintage Pink Wedding Car"
              className="w-full h-auto drop-shadow-[0_16px_28px_rgba(0,0,0,0.65)] animate-[std-car-idle_3.8s_ease-in-out_infinite]"
              loading="eager"
            />
          </div>

          {/* Subtle vignette top and bottom transitions */}
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#09111b]/80 to-transparent pointer-events-none z-45" />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#09111b] to-transparent pointer-events-none z-45" />
        </div>
      </div>
    </section>
  );
}

export default SaveTheDateSection;
