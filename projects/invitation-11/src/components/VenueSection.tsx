import React, { useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import { WEDDING_DATA } from '../data/invitationData';

export const VenueSection: React.FC = () => {
  const [bgLoaded, setBgLoaded] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);

  // Staggered Entrance Animations
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.08,
      },
    },
  };

  const childFadeVariants: Variants = {
    hidden: { opacity: 0, y: 14, filter: 'blur(3px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="venue"
      className="venue-section relative w-full min-h-[100svh] overflow-hidden select-none -mt-8 sm:-mt-10 z-[5] m-0 p-0 max-w-none flex flex-col justify-between items-center pt-8 sm:pt-10 pb-3 sm:pb-4 px-4"
      style={{
        backgroundColor: '#2C0405',
      }}
    >
      {/* ── Background: Illuminated Wedding Pavilion on Burgundy ── */}
      <div className="absolute inset-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
        <picture>
          <source srcSet="/invitation-11/assets/venue/illuminated-wedding-pavilion.webp" type="image/webp" />
          <img
            src="/invitation-11/assets/venue/Illuminated wedding pavilion on burgundy.png"
            alt="Mithila Marriage Hall - Illuminated Wedding Pavilion"
            onLoad={() => setBgLoaded(true)}
            className={`w-full h-full block object-cover object-center transition-opacity duration-1000 ${
              bgLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            draggable={false}
          />
        </picture>

        {/* Continuous velvet top fade from previous section (#300300) for seamless joining area */}
        <div
          className="absolute inset-x-0 top-0 h-32 sm:h-40 pointer-events-none"
          style={{
            background:
              'linear-gradient(to bottom, #300300 0%, rgba(48, 3, 0, 0.85) 35%, rgba(44, 4, 5, 0.5) 70%, transparent 100%)',
          }}
        />

        {/* Soft bottom dark gradient for smooth transition to next section */}
        <div
          className="absolute inset-x-0 bottom-0 h-24 sm:h-30 pointer-events-none"
          style={{
            background:
              'linear-gradient(to bottom, transparent 0%, rgba(44, 4, 5, 0.75) 55%, #2C0405 100%)',
          }}
        />
      </div>

      {/* ── 1. TOP HEADER BLOCK: 3-line layout with Cinzel font matching Welcome text, moved up ── */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="w-full max-w-[460px] flex flex-col items-center text-center z-10 pt-3.5 sm:pt-5 px-2"
      >
        {/* Line 1: "THE WEDDING VENUE" Tracked Roman Eyebrow */}
        <motion.p
          variants={childFadeVariants}
          className="font-cinzel uppercase text-center select-none mb-2.5 sm:mb-3.5"
          style={{
            fontFamily: "'Cinzel', Georgia, serif",
            fontWeight: 600,
            fontSize: 'clamp(11.5px, 2.9vw, 13.5px)',
            letterSpacing: '0.28em',
            color: '#E5BE6C',
            textShadow: '0 1px 4px rgba(0,0,0,0.85)',
          }}
        >
          THE WEDDING VENUE
        </motion.p>

        {/* Line 2: "Mangal Rang" in Imperial Royal Serif (Cinzel) and Rich Gold Gradient */}
        <motion.h2
          variants={childFadeVariants}
          className="font-cinzel text-center select-none font-semibold uppercase leading-tight mb-2 sm:mb-2.5 whitespace-nowrap"
          style={{
            fontFamily: "'Cinzel', 'Playfair Display', Georgia, serif",
            fontSize: 'clamp(28px, 7.5vw, 42px)',
            letterSpacing: '0.14em',
            background:
              'linear-gradient(180deg, #FFFBE8 0%, #F5DE9B 35%, #E2BA55 70%, #C28722 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter:
              'drop-shadow(0 2px 8px rgba(0,0,0,0.95)) drop-shadow(0 0 16px rgba(226,191,122,0.35))',
          }}
        >
          Mangal Rang
        </motion.h2>

        {/* Line 3: "Where our forever begins" Italic Subtitle */}
        <motion.p
          variants={childFadeVariants}
          className="font-cormorant italic text-center select-none"
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontStyle: 'italic',
            fontWeight: 400,
            fontSize: 'clamp(14px, 3.8vw, 17.5px)',
            letterSpacing: '0.02em',
            color: '#E8D5B5',
            textShadow: '0 1px 5px rgba(0,0,0,0.85)',
          }}
        >
          Where our forever begins
        </motion.p>
      </motion.div>

      {/* ── 2. BOTTOM BLOCK: FIND YOUR WAY, Map Card, Get Directions Button ── */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="w-full max-w-[360px] sm:max-w-[390px] flex flex-col items-center text-center z-10 pb-0 sm:pb-1"
      >
        {/* "FIND YOUR WAY" Tracked Roman Sub-heading */}
        <motion.p
          variants={childFadeVariants}
          className="font-cinzel uppercase text-center select-none mb-2 sm:mb-2.5"
          style={{
            fontFamily: "'Cinzel', Georgia, serif",
            fontWeight: 600,
            fontSize: 'clamp(11.5px, 2.9vw, 13.5px)',
            letterSpacing: '0.32em',
            color: '#E5BE6C',
            textShadow: '0 1px 4px rgba(0,0,0,0.85)',
          }}
        >
          FIND YOUR WAY
        </motion.p>

        {/* Vintage Parchment Map Card */}
        <motion.a
          variants={childFadeVariants}
          href={WEDDING_DATA.venueMapUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="Open Mangal Rang in Google Maps"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="relative w-full max-w-[270px] sm:max-w-[290px] aspect-[1.85/1] rounded-2xl overflow-hidden block select-none cursor-pointer group border border-[#D4AF37]/75 shadow-[0_8px_30px_rgba(0,0,0,0.7),0_0_16px_rgba(212,175,55,0.22)] transition-shadow duration-300 hover:shadow-[0_10px_35px_rgba(0,0,0,0.8),0_0_22px_rgba(246,211,109,0.35)]"
        >
          {/* Map Image */}
          <picture>
            <source srcSet="/invitation-11/assets/venue/vintage-parchment-map-landscape.webp" type="image/webp" />
            <img
              src="/invitation-11/assets/venue/Vintage Parchment Map Landscape.png"
              alt="Mithila Marriage Hall Location Map"
              onLoad={() => setMapLoaded(true)}
              className={`w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-105 ${
                mapLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              draggable={false}
            />
          </picture>

          {/* Antique parchment inner vignette */}
          <div className="absolute inset-0 pointer-events-none rounded-2xl shadow-[inset_0_0_18px_rgba(50,25,10,0.28)]" />

          {/* Centered Map Marker Pin & "Venue location" Label */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[58%] flex flex-col items-center pointer-events-none">
            {/* Teardrop Location Marker Pin */}
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6 text-[#7D0A14] drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              <circle cx="12" cy="9" r="2.3" fill="#FFFFFF" />
            </svg>
            <span
              className="font-medium text-[10px] sm:text-[11px] text-[#3D2517] tracking-[0.02em] mt-0.5 select-none"
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontWeight: 600,
              }}
            >
              Venue location
            </span>
          </div>

          {/* Bottom Left: "Google Maps" */}
          <div className="absolute bottom-2 left-2.5 sm:bottom-2.5 sm:left-3 pointer-events-none select-none">
            <span
              className="text-[10.5px] sm:text-[11.5px] font-semibold text-[#2C1D14] tracking-tight opacity-90"
              style={{
                fontFamily: "system-ui, -apple-system, sans-serif",
              }}
            >
              Google Maps
            </span>
          </div>

          {/* Bottom Right: "Map preview" */}
          <div className="absolute bottom-2 right-2.5 sm:bottom-2.5 sm:right-3 pointer-events-none select-none">
            <span
              className="italic text-[10.5px] sm:text-[11.5px] font-medium text-[#554030] tracking-wide opacity-85"
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
              }}
            >
              Map preview
            </span>
          </div>
        </motion.a>

        {/* "Get Directions" Button */}
        <motion.a
          variants={childFadeVariants}
          href={WEDDING_DATA.venueMapUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.97 }}
          className="mt-2.5 sm:mt-3 w-full max-w-[270px] sm:max-w-[290px] py-2.5 sm:py-3 px-6 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2.5 cursor-pointer group border border-[#D4AF37]/85 shadow-[0_4px_16px_rgba(0,0,0,0.65),0_0_12px_rgba(212,175,55,0.25)] hover:border-[#F6D36D] hover:shadow-[0_6px_22px_rgba(0,0,0,0.75),0_0_18px_rgba(246,211,109,0.38)] transition-all duration-300"
          style={{
            background: 'linear-gradient(180deg, #44060C 0%, #2A0206 100%)',
          }}
        >
          {/* Navigation Paper Arrow Icon */}
          <svg
            className="w-4 h-4 text-[#E5BE6C] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
          </svg>

          {/* Button Text */}
          <span
            className="font-medium text-[14.5px] sm:text-[15.5px] text-[#FFF7E6] tracking-[0.04em] select-none"
            style={{
              fontFamily: "'Playfair Display', 'Cormorant Garamond', Georgia, serif",
            }}
          >
            Get Directions
          </span>
        </motion.a>
      </motion.div>
    </section>
  );
};

export default VenueSection;
