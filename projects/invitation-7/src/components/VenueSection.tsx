import React, { useRef, useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { IS_LITE } from '../utils/lite';

// Desktop Safari + every iOS browser (all WebKit). iOS Chrome reports "CriOS", not "Chrome".
const IS_WEBKIT =
  typeof navigator !== 'undefined' &&
  /AppleWebKit/.test(navigator.userAgent) &&
  !/Chrome|Chromium|Android|Edg/.test(navigator.userAgent);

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

export interface VenueSectionProps {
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

export const VenueSection: React.FC<VenueSectionProps> = ({
  className = '',
  venueHeading = 'Venue',
  venueName = 'Beach Wedding',
  locationLabel = 'SANTA BARBARA',
  address = 'Butterfly Beach, Santa Barbara, CA',
  timeLabel = '11:00 AM onwards',
  mapsUrl = 'https://maps.google.com/?q=Butterfly+Beach+1260+Channel+Dr+Santa+Barbara+CA+93108',
  embedMapUrl = 'https://www.google.com/maps?q=34.4172,-119.6433&hl=en&z=14&output=embed',
  bgImage = '/invitation-7/assets/venue/venue-background.webp',
  waterImage = '/invitation-7/assets/venue/venue-water.webp',
  stageGroundImage = '/invitation-7/assets/venue/venue-stage-ground.webp',
  foamImage = '/invitation-7/assets/venue/venue-foam.webp',
  shellDecorationImage = '/invitation-7/assets/venue/venue-shell-decoration.webp',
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

  const isAnimated = isInView && isTabVisible && !shouldReduceMotion && !IS_LITE;

  return (
    <section
      ref={sectionRef}
      id="venue"
      aria-label="Wedding Venue & Location Details"
      className={`relative w-full overflow-hidden select-none pt-2 pb-12 sm:pt-4 sm:pb-14 ${className}`}
    >
      {/* =====================================================================
          1. CONTINUOUS WATERCOLOR BACKGROUND TEXTURE
          Full-bleed powder blue watercolor backdrop seamless from timeline above
          ===================================================================== */}
      <img decoding="async"
        src="/invitation-7/assets/wedding-journey/journey-background.webp"
        alt=""
        aria-hidden="true"
        className="absolute top-0 left-0 w-full h-full object-fill pointer-events-none -z-10"
        loading="lazy"
      />

      {/* =====================================================================
          UNIQUE SVG DEFINITIONS: Water Ripple Filter & Horizon Mask
          ===================================================================== */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          {/* Subtle SVG displacement filter for watercolor ripples (1–2 CSS px visible distortion) */}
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
          2. HEADER BLOCK (Centered, clean and elegant)
          ===================================================================== */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-[430px] mx-auto px-4"
      >
        <div className="flex flex-col items-center text-center mb-4 sm:mb-6 px-2">
          {/* Eyebrow: {venueHeading} */}
          <span className="font-['Montserrat',sans-serif] text-[12px] sm:text-[13px] tracking-[0.28em] uppercase text-[#8a5f0f] font-bold mb-1 drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]">
            {venueHeading}
          </span>

          {/* Main Title: {venueName} */}
          <h2 className="font-['Cormorant_Garamond',serif] font-bold text-[34px] sm:text-[42px] leading-tight text-[#071830] tracking-[-0.01em] mt-1 mb-2 drop-shadow-[0_1px_2px_rgba(255,255,255,0.85)]">
            {venueName}
          </h2>

          {/* Delicate Gold Divider: — ◆ — */}
          <div className="flex items-center justify-center gap-2.5 w-[140px] sm:w-[170px] my-1.5">
            <div className="h-[0.85px] flex-1 bg-gradient-to-r from-transparent via-[#8a5f0f]/80 to-[#8a5f0f]" />
            <div className="w-1.5 h-1.5 rotate-45 bg-[#8a5f0f]" />
            <div className="h-[0.85px] flex-1 bg-gradient-to-l from-transparent via-[#8a5f0f]/80 to-[#8a5f0f]" />
          </div>

          {/* Subtitle: Daniel & Grace’s Celebration */}
          <p className="font-['Cormorant_Garamond',serif] text-[16px] sm:text-[18px] text-[#0f2c52] italic font-semibold leading-relaxed max-w-[340px] drop-shadow-[0_1px_2px_rgba(255,255,255,0.85)]">
            Daniel &amp; Grace’s Celebration
          </p>
        </div>
      </motion.div>

      {/* ===================================================================
          3. FULL-WIDTH BEACH SCENE CONTAINER (aspect-ratio: 3 / 2 landscape canvas)
          Both left and right sides touch the very ends of the screen!
          =================================================================== */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 18 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full aspect-[3/2] overflow-hidden my-3 sm:my-5 pointer-events-none select-none"
        style={{
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 14px, black calc(100% - 16px), transparent 100%)',
          maskImage:
            'linear-gradient(to bottom, transparent 0%, black 14px, black calc(100% - 16px), transparent 100%)',
        }}
      >
        {/* LAYER 1: Background Sky, Clouds & Distant Mountains (Stationary) */}
        <img decoding="async"
          src={bgImage}
          alt="Powder blue watercolor sky and mountains backdrop"
          className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none"
          style={{
            zIndex: 1,
            transform: `translate3d(${config.background.x}px, ${config.background.y}px, 0) scale(${config.background.scale})`,
            opacity: config.background.opacity,
          }}
          loading="lazy"
        />

        {/* LAYER 2: Ocean Water with Subtle Watercolor Ripple Displacement
            Horizon remains stationary; water extends underneath sand with no gaps */}
        <div
          className="absolute inset-0 pointer-events-none select-none overflow-hidden"
          style={{
            zIndex: 2,
            transform: `translate3d(${config.water.x}px, ${config.water.y}px, 0) scale(${config.water.scale})`,
            opacity: config.water.opacity,
          }}
        >
          <img decoding="async"
            src={waterImage}
            alt="Watercolor turquoise ocean waves"
            className="w-full h-full object-fill"
            style={{
              // Safari/iOS (WebKit) renders SVG filters on HTML images badly — skip the ripple there.
              filter: IS_WEBKIT || IS_LITE ? undefined : 'url(#venue-water-displacement-filter)',
            }}
            loading="lazy"
          />
        </div>

        {/* LAYER 3: Wedding Stage, Bamboo Arch, Steps, Palm Trees & Beach Ground (Stationary) */}
        <img decoding="async"
          src={stageGroundImage}
          alt="Christian Beach Wedding Altar with bamboo arch, flowers, cross and lantern"
          className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none"
          style={{
            zIndex: 3,
            transform: `translate3d(${config.stageGround.x}px, ${config.stageGround.y}px, 0) scale(${config.stageGround.scale})`,
            opacity: config.stageGround.opacity,
          }}
          loading="lazy"
        />

        {/* LAYER 4: Sea Foam Overlay Animated Toward Sandy Shore
            Soft shoreline mask ensures foam never touches stage, steps, flowers, or lantern.
            Resets position while invisible (0% opacity) to avoid any visible jump. */}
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
          <img decoding="async"
            src={foamImage}
            alt="Delicate watercolor sea foam waves"
            className="w-full h-full object-fill"
            loading="lazy"
          />
        </motion.div>
      </motion.div>

      {/* =====================================================================
          4. UNIFIED GOOGLE MAPS & GET DIRECTIONS CARD
          Location, Address & Timing positioned directly above the map
          ===================================================================== */}
      <div className="relative w-full max-w-[430px] mx-auto px-4 mt-2 sm:mt-3">
        {/* Location, Date & Time details moved above the map (High visibility & card-free time styling) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center mb-3.5 sm:mb-4 px-2"
        >
          <span className="font-['Montserrat',sans-serif] text-[12px] sm:text-[13px] font-bold tracking-[0.28em] uppercase text-[#8a5f0f] drop-shadow-[0_1px_3px_rgba(255,255,255,0.95)]">
            {locationLabel}
          </span>
          <p className="font-['Cormorant_Garamond',serif] text-[18.5px] sm:text-[21px] text-[#071830] font-bold leading-snug mt-1 mb-0.5 max-w-[340px] drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
            {address}
          </p>
          <p className="font-['Cormorant_Garamond',serif] text-[16px] sm:text-[17.5px] text-[#0f2c52] italic font-semibold leading-snug mb-1 drop-shadow-[0_1px_2px_rgba(255,255,255,0.85)]">
            Saturday, 24th April 2027
          </p>

          {/* Time: Not in a card, styled with superior size, deep contrast & refined gold accents */}
          <div className="flex items-center justify-center gap-2.5 mt-2 mb-1">
            <span className="h-px w-6 sm:w-9 bg-gradient-to-r from-transparent to-[#8a5f0f]" />
            <span className="w-1.5 h-1.5 rotate-45 bg-[#8a5f0f] shrink-0" />
            <span className="font-['Montserrat',sans-serif] text-[13.5px] sm:text-[15px] font-bold tracking-[0.2em] uppercase text-[#06152b] drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
              {timeLabel}
            </span>
            <span className="w-1.5 h-1.5 rotate-45 bg-[#8a5f0f] shrink-0" />
            <span className="h-px w-6 sm:w-9 bg-gradient-to-l from-transparent to-[#8a5f0f]" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-[275px] sm:max-w-[295px] mx-auto mt-1 mb-2"
        >
          {/* Shell decoration accent placed outside the upper-right corner without blocking map controls */}
          <img decoding="async"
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
        </motion.div>
      </div>
    </section>
  );
};

export default VenueSection;
