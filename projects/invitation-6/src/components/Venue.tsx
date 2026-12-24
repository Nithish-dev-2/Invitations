import React, { useRef, useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export interface LayerTransformConfig {
  x: number;
  y: number;
  scale: number;
  opacity?: number;
}

export interface VenueSceneConfig {
  background: LayerTransformConfig;
  water: LayerTransformConfig;
  stageGround: LayerTransformConfig;
  foam: LayerTransformConfig;
}

export const DEFAULT_VENUE_SCENE_CONFIG: VenueSceneConfig = {
  background: {
    x: 0,
    y: 0,
    scale: 1.0,
    opacity: 1.0,
  },
  water: {
    x: -2,
    y: 0,
    scale: 1.03, // slightly expanded so ripple displacement never reveals gaps
    opacity: 1.0,
  },
  stageGround: {
    x: 0,
    y: 0,
    scale: 1.0,
    opacity: 1.0,
  },
  foam: {
    x: 0,
    y: 0,
    scale: 1.0,
    opacity: 0.82, // restrained watercolor density
  },
};

export interface VenueProps {
  className?: string;
  venueHeading?: string;
  venueName?: string;
  locationLabel?: string;
  address?: string;
  timeLabel?: string;
  mapsUrl?: string;
  embedMapUrl?: string;
  bgImage?: string;
  waterImage?: string;
  stageGroundImage?: string;
  foamImage?: string;
  shellDecorationImage?: string;
  sceneConfig?: Partial<VenueSceneConfig>;
}

export const Venue: React.FC<VenueProps> = ({
  className = '',
  venueHeading = 'Venue',
  venueName = 'Beach Wedding Stage',
  locationLabel = 'SANTA BARBARA',
  address = 'Butterfly Beach, Santa Barbara, CA',
  timeLabel = '11:00 AM onwards',
  mapsUrl = 'https://maps.google.com/?q=Butterfly+Beach+1260+Channel+Dr+Santa+Barbara+CA+93108',
  embedMapUrl = 'https://www.google.com/maps?q=34.4172,-119.6433&hl=en&z=14&output=embed',
  bgImage = '/invitation-6/assets/venue/venue-background.png',
  waterImage = '/invitation-6/assets/venue/venue-water.png',
  stageGroundImage = '/invitation-6/assets/venue/venue-stage-ground.png',
  foamImage = '/invitation-6/assets/venue/venue-foam.png',
  shellDecorationImage = '/invitation-6/assets/venue/venue-shell-decoration.png',
  sceneConfig = {},
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isInView, setIsInView] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);

  // Merge custom config with defaults
  const config: VenueSceneConfig = {
    background: { ...DEFAULT_VENUE_SCENE_CONFIG.background, ...(sceneConfig.background || {}) },
    water: { ...DEFAULT_VENUE_SCENE_CONFIG.water, ...(sceneConfig.water || {}) },
    stageGround: { ...DEFAULT_VENUE_SCENE_CONFIG.stageGround, ...(sceneConfig.stageGround || {}) },
    foam: { ...DEFAULT_VENUE_SCENE_CONFIG.foam, ...(sceneConfig.foam || {}) },
  };

  // Performance: Intersection Observer to pause animations when offscreen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Performance: Visibility Change Listener to pause animations when tab is hidden
  useEffect(() => {
    const handleVisibility = () => {
      setIsTabVisible(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  const isAnimated = isInView && isTabVisible && !shouldReduceMotion;

  return (
    <section
      ref={sectionRef}
      id="venue"
      aria-label="Wedding Venue & Location Details"
      className={`relative w-full overflow-hidden select-none pt-2 pb-20 sm:pt-4 sm:pb-24 ${className}`}
    >
      {/* =====================================================================
          1. CONTINUOUS WATERCOLOR BACKGROUND TEXTURE
          Full-bleed powder blue watercolor backdrop with cross-fade mask
          ===================================================================== */}
      <img
        src="/invitation-6/assets/venue/venue-background.png"
        alt=""
        aria-hidden="true"
        className="absolute top-0 left-0 w-full h-full object-fill pointer-events-none -z-10"
        style={{
          WebkitMaskImage:
            'linear-gradient(to bottom, black 0%, black calc(100% - 60px), transparent 100%)',
          maskImage:
            'linear-gradient(to bottom, black 0%, black calc(100% - 60px), transparent 100%)',
        }}
        loading="eager"
      />

      {/* =====================================================================
          UNIQUE SVG DEFINITIONS: Water Ripple Filter
          ===================================================================== */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter
            id="venue-water-displacement-filter"
            x="-10%"
            y="-10%"
            width="120%"
            height="120%"
            filterUnits="objectBoundingBox"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.014 0.038"
              numOctaves="2"
              result="rippleNoise"
              seed="7"
            >
              {isAnimated && (
                <animate
                  attributeName="baseFrequency"
                  values="0.012 0.032; 0.016 0.044; 0.020 0.036; 0.015 0.042; 0.012 0.032"
                  dur="10s"
                  repeatCount="indefinite"
                />
              )}
            </feTurbulence>
            <feDisplacementMap
              in="SourceGraphic"
              in2="rippleNoise"
              scale={isAnimated ? 3 : 0}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* =====================================================================
          2. HEADER BLOCK (Centered, comfortable horizontal padding)
          ===================================================================== */}
      <div className="relative w-full max-w-[430px] mx-auto px-4">
        <div className="relative flex flex-col items-center text-center mb-4 sm:mb-6 pt-1">
          {/* Gold sunburst ornament matching Hero & Timeline */}
          <div className="mb-2" aria-hidden="true">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              className="text-[#c59e4e]"
            >
              <circle cx="12" cy="12" r="2.2" fill="#c59e4e" />
              <path
                d="M12 1.5V5.5M12 18.5V22.5M1.5 12H5.5M18.5 12H22.5M4.57 4.57L7.4 7.4M16.6 16.6L19.43 19.43M4.57 19.43L7.4 16.6M16.6 7.4L19.43 4.57"
                stroke="#c59e4e"
                strokeWidth="1.25"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Eyebrow flanked by fine gold hairlines */}
          <div className="flex items-center justify-center gap-2.5 sm:gap-3 px-2">
            <div className="h-[1px] w-7 sm:w-10 bg-[#c59e4e]/70" />
            <h2 className="font-['Montserrat',sans-serif] text-[12px] sm:text-[13px] font-semibold tracking-[0.24em] uppercase text-[#14345e]">
              {venueHeading}
            </h2>
            <div className="h-[1px] w-7 sm:w-10 bg-[#c59e4e]/70" />
          </div>

          {/* Main Title: Cormorant Garamond italic serif */}
          <h3 className="font-['Cormorant_Garamond',Georgia,serif] italic font-normal text-[38px] sm:text-[46px] text-[#0d2240] leading-[1.08] mt-1 select-none">
            {venueName}
          </h3>

          {/* Couple Connection from above sections */}
          <p className="font-['Cormorant_Garamond',serif] font-semibold text-[20px] sm:text-[22px] text-[#0d2240] mt-1 mb-0.5 select-none">
            Daniel & Grace’s Celebration
          </p>

          {/* Location & Date details matching Save The Date & Timeline */}
          <p className="font-['Montserrat',sans-serif] text-[11px] sm:text-[12px] font-semibold tracking-[0.24em] uppercase text-[#c59e4e] mt-1">
            {locationLabel}
          </p>
          <p className="font-['Cormorant_Garamond',serif] text-[16px] sm:text-[17.5px] text-[#1a385c] font-medium leading-snug mt-0.5">
            {address} &bull; Saturday, 24th October 2026
          </p>
          <div className="inline-flex items-center gap-1.5 mt-2 px-3.5 py-1 rounded-full bg-[#14345e]/5 border border-[#c59e4e]/35">
            <span className="font-['Montserrat',sans-serif] text-[11px] sm:text-[12px] font-semibold tracking-[0.14em] uppercase text-[#14345e]">
              {timeLabel}
            </span>
          </div>
        </div>
      </div>

      {/* ===================================================================
          3. FULL-WIDTH BEACH SCENE CONTAINER (aspect-ratio: 3 / 2 landscape canvas)
          Both left and right sides touch the very ends of the screen!
          =================================================================== */}
      <div
        className="relative w-full aspect-[3/2] overflow-hidden my-3 sm:my-5 pointer-events-none select-none"
        style={{
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 14px, black calc(100% - 16px), transparent 100%)',
          maskImage:
            'linear-gradient(to bottom, transparent 0%, black 14px, black calc(100% - 16px), transparent 100%)',
        }}
      >
        {/* LAYER 1: Background Sky, Clouds & Distant Mountains (Stationary) */}
        <img
          src={bgImage}
          alt="Powder blue watercolor sky and mountains backdrop"
          className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none"
          style={{
            zIndex: 1,
            transform: `translate3d(${config.background.x}px, ${config.background.y}px, 0) scale(${config.background.scale})`,
            opacity: config.background.opacity,
          }}
          loading="eager"
        />

        {/* LAYER 2: Ocean Water with Subtle Watercolor Ripple Displacement */}
        <div
          className="absolute inset-0 pointer-events-none select-none overflow-hidden"
          style={{
            zIndex: 2,
            transform: `translate3d(${config.water.x}px, ${config.water.y}px, 0) scale(${config.water.scale})`,
            opacity: config.water.opacity,
          }}
        >
          <img
            src={waterImage}
            alt="Watercolor turquoise ocean waves"
            className="w-full h-full object-fill"
            style={{
              filter: 'url(#venue-water-displacement-filter)',
            }}
            loading="eager"
          />
        </div>

        {/* LAYER 3: Wedding Stage, Bamboo Arch, Steps, Palm Trees & Beach Ground (Stationary) */}
        <img
          src={stageGroundImage}
          alt="Christian Beach Wedding Altar with bamboo arch, flowers, cross and lantern"
          className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none"
          style={{
            zIndex: 3,
            transform: `translate3d(${config.stageGround.x}px, ${config.stageGround.y}px, 0) scale(${config.stageGround.scale})`,
            opacity: config.stageGround.opacity,
          }}
          loading="eager"
        />

        {/* LAYER 4: Sea Foam Overlay Animated Toward Sandy Shore */}
        <motion.div
          className="absolute inset-0 pointer-events-none select-none"
          style={{
            zIndex: 4,
            WebkitMaskImage:
              'radial-gradient(ellipse 70% 65% at 22% 70%, black 48%, rgba(0,0,0,0.4) 70%, transparent 88%)',
            maskImage:
              'radial-gradient(ellipse 70% 65% at 22% 70%, black 48%, rgba(0,0,0,0.4) 70%, transparent 88%)',
          }}
          initial={{ x: 0, y: 0, opacity: 0 }}
          animate={
            isAnimated
              ? {
                  x: [0, 1.8, 3.6, 2.2, 0, 0],
                  y: [0, -0.9, -1.8, -1.0, 0, 0],
                  opacity: [0, 0.45, config.foam.opacity || 0.8, 0.42, 0, 0],
                }
              : { x: 0, y: 0, opacity: shouldReduceMotion ? (config.foam.opacity || 0.75) : 0 }
          }
          transition={
            isAnimated
              ? {
                  duration: 10,
                  repeat: Infinity,
                  times: [0, 0.28, 0.58, 0.78, 0.90, 1.0],
                  ease: 'easeInOut',
                }
              : undefined
          }
        >
          <img
            src={foamImage}
            alt="Delicate watercolor sea foam waves"
            className="w-full h-full object-fill"
            loading="eager"
          />
        </motion.div>
      </div>

      {/* =====================================================================
          4. UNIFIED GOOGLE MAPS & GET DIRECTIONS CARD
          ===================================================================== */}
      <div className="relative w-full max-w-[430px] mx-auto px-4">
        <div className="relative w-full max-w-[275px] sm:max-w-[295px] mx-auto mt-3 mb-2">
          {/* Shell decoration accent placed outside the upper-right corner without blocking map controls */}
          <img
            src={shellDecorationImage}
            alt=""
            aria-hidden="true"
            className="absolute -top-3.5 -right-2 sm:-top-4 sm:-right-2.5 w-14 sm:w-16 h-auto pointer-events-none drop-shadow-[0_4px_12px_rgba(10,30,56,0.18)] z-20"
            loading="lazy"
          />

          {/* Unified Card Container with reduced corner radius (rounded-lg) and gold border */}
          <div className="relative w-full rounded-lg overflow-hidden border border-[#dfb758]/60 shadow-[0_8px_24px_rgba(10,30,56,0.12)] bg-[#0a1e38]">
            {/* Map Frame (Google Map iframe with attribution visible) */}
            <div className="relative w-full h-[120px] sm:h-[130px] overflow-hidden bg-[#e5e3df]">
              <iframe
                title="Google Maps Location - Beach Wedding Stage, Santa Barbara, CA"
                src={embedMapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full block"
              />
            </div>

            {/* Full-Width Navy "Get Directions" Button directly attached with NO gap */}
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center justify-between w-full px-3 py-2 bg-[#0a1e38] hover:bg-[#112a4c] transition-colors duration-300 border-t border-[#dfb758]/35 text-[#fbf6ed] no-underline cursor-pointer"
              aria-label="Get Directions to Beach Wedding Stage in Google Maps"
            >
              <div className="flex items-center gap-2">
                {/* Google Maps Pin Icon */}
                <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center shadow-xs shrink-0">
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 36 36"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M18 4C12.48 4 8 8.48 8 14C8 21.5 18 32 18 32C18 32 28 21.5 28 14C28 8.48 23.52 4 18 4Z"
                      fill="#EA4335"
                    />
                    <path d="M18 32C18 32 20.8 28.5 23.5 24.5L18 19V32Z" fill="#34A853" />
                    <path
                      d="M23.5 24.5C26.2 20.5 28 16.5 28 14C28 12.8 27.6 11.6 27 10.5L18 19.5L23.5 24.5Z"
                      fill="#FBBC04"
                    />
                    <path
                      d="M9 10.5C8.4 11.6 8 12.8 8 14C8 16.5 9.8 20.5 12.5 24.5L18 19.5L9 10.5Z"
                      fill="#4285F4"
                    />
                    <circle cx="18" cy="14" r="4.2" fill="#FFFFFF" />
                  </svg>
                </div>

                <span className="font-['Cormorant_Garamond',serif] text-[15px] sm:text-[16px] font-semibold tracking-[0.02em] text-[#fbf6ed]">
                  Get Directions
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-[#dfb758]">
                <span className="font-['Montserrat',sans-serif] text-[9.5px] uppercase tracking-[0.16em] text-[#dfb758]/90 font-medium">
                  Open Maps
                </span>
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Venue;
