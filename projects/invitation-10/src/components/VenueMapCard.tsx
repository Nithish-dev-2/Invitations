import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Navigation } from 'lucide-react';

interface VenueMapCardProps {
  venueName: string;
  venueAddress: string;
  directionsUrl: string;
  mapUrl?: string;
  pinLabel?: string;
  className?: string;
}

export const VenueMapCard: React.FC<VenueMapCardProps> = ({
  venueName,
  directionsUrl,
  mapUrl,
  pinLabel = 'Venue location',
  className = '',
}) => {
  const [mapLoaded, setMapLoaded] = useState(false);
  const targetMapUrl = mapUrl || directionsUrl;

  return (
    <div
      className={`relative w-full max-w-[255px] xs:max-w-[270px] sm:max-w-[285px] rounded-2xl overflow-hidden border border-[#D5BA8F]/90 shadow-[0_5px_18px_rgba(90,63,38,0.12)] flex flex-col bg-[#FAF6EE] select-none my-1 transition-all ${className}`}
    >
      {/* 1. UPPER SECTION: VINTAGE PARCHMENT MAP CANVAS */}
      <motion.a
        href={targetMapUrl}
        target="_blank"
        rel="noopener noreferrer"
        title={`Open ${venueName} in Google Maps`}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className="relative w-full h-[114px] xs:h-[122px] sm:h-[130px] overflow-hidden bg-[#FAF5EB] block group cursor-pointer"
      >
        {/* Map Image */}
        <picture>
          <source srcSet="/invitation-10/assets/venue/vintage-parchment-map-landscape.webp" type="image/webp" />
          <img
            src="/invitation-10/assets/venue/Vintage Parchment Map Landscape.png"
            alt={`${venueName} Location Map`}
            onLoad={() => setMapLoaded(true)}
            className={`w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-105 ${
              mapLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            draggable={false}
          />
        </picture>

        {/* Antique parchment inner vignette */}
        <div className="absolute inset-0 pointer-events-none rounded-t-2xl shadow-[inset_0_0_20px_rgba(50,25,10,0.25)]" />

        {/* Location Pin Badge & Venue Pin */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[58%] flex flex-col items-center pointer-events-none z-10">
          {/* Pulsing Aura */}
          <div className="relative flex items-center justify-center">
            <span className="absolute w-6.5 h-6.5 rounded-full bg-[#640D17]/25 animate-ping opacity-75" />
            <svg
              className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-[#640D17] drop-shadow-[0_2px_5px_rgba(0,0,0,0.45)]"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              <circle cx="12" cy="9" r="2.3" fill="#FFE5A3" />
            </svg>
          </div>
          <span
            className="font-cormorant font-bold text-[9.5px] xs:text-[10px] sm:text-[10.5px] text-[#42291A] tracking-[0.02em] mt-0.5 select-none bg-[#FFFDF9]/90 px-2 py-0.5 rounded-full border border-[#D5BA8F]/60 shadow-2xs whitespace-nowrap text-nowrap max-w-[95%] truncate text-center"
          >
            {pinLabel}
          </span>
        </div>

        {/* Bottom Left: "Google Maps" */}
        <div className="absolute bottom-2 left-2.5 sm:bottom-2.5 sm:left-3 pointer-events-none select-none z-10">
          <span className="text-[10px] sm:text-[11px] font-semibold text-[#2C1D14] tracking-tight opacity-90 font-sans">
            Google Maps
          </span>
        </div>

        {/* Bottom Right: "Map preview" */}
        <div className="absolute bottom-2 right-2.5 sm:bottom-2.5 sm:right-3 pointer-events-none select-none z-10">
          <span className="italic text-[10px] sm:text-[11px] font-medium text-[#554030] tracking-wide opacity-85 font-cormorant">
            Map preview
          </span>
        </div>
      </motion.a>

      {/* 2. LOWER SECTION: DIRECTLY ATTACHED "GET DIRECTIONS" BUTTON */}
      <motion.a
        whileHover={{ backgroundColor: '#48321D' }}
        whileTap={{ scale: 0.99 }}
        href={directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full py-2 xs:py-2.5 px-3 bg-[#5A3F26] hover:bg-[#48321D] text-[#FAF6EE] font-silian text-[9px] xs:text-[9.5px] sm:text-[10px] tracking-[0.2em] uppercase font-medium border-t border-[#D1B48C]/70 flex items-center justify-center gap-1.5 transition-colors cursor-pointer group select-none pointer-events-auto"
        title={`Open Navigation Directions to ${venueName} in Google Maps`}
      >
        <Navigation className="w-3 h-3 text-[#DFCBAA] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
        <span className="whitespace-nowrap">GET DIRECTIONS</span>
      </motion.a>
    </div>
  );
};

export default VenueMapCard;
