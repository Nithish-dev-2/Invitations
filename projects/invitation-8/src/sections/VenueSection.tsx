import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { weddingData } from '../data/weddingData';

export const VenueSection: React.FC = () => {
  const { event } = weddingData;

  return (
    <div id="venue" className="contents">
      {/* Interactive Hotspots over the 3 feature columns for rich UX */}
      <div className="absolute inset-x-0 top-[85.2%] h-[5.8%] flex items-center justify-between px-3 sm:px-6 z-20 pointer-events-auto">
        {/* Col 1: Easy Access & Parking */}
        <div
          className="w-1/3 h-full rounded-lg transition-colors hover:bg-[#8C4656]/5 cursor-default"
          title="Easy Access & Parking - On-site valet and guest parking provided"
        />
        {/* Col 2: Nearby Accommodation */}
        <div
          className="w-1/3 h-full rounded-lg transition-colors hover:bg-[#8C4656]/5 cursor-default"
          title="Nearby Accommodation - Boutique suites & partner hotels within 5 minutes"
        />
        {/* Col 3: Scenic Surroundings */}
        <div
          className="w-1/3 h-full rounded-lg transition-colors hover:bg-[#8C4656]/5 cursor-default"
          title="Scenic Surroundings - Panoramic sunset lake and tranquil mountain grounds"
        />
      </div>

      {/* 3 Amenity Text Labels under the icons - moved down very slightly */}
      <div className="absolute inset-x-0 top-[91.8%] sm:top-[92%] h-[3.4%] grid grid-cols-3 px-2 sm:px-4 text-center items-start z-20 pointer-events-none select-none">
        {/* Col 1: Easy Access & Parking */}
        <div className="flex flex-col items-center justify-center">
          <span className="font-sans text-[10px] min-[375px]:text-[11px] sm:text-[13px] md:text-[14px] text-[#4A262D] font-medium leading-tight">
            Easy Access<br />&amp; Parking
          </span>
        </div>

        {/* Col 2: Nearby Accommodation */}
        <div className="flex flex-col items-center justify-center">
          <span className="font-sans text-[10px] min-[375px]:text-[11px] sm:text-[13px] md:text-[14px] text-[#4A262D] font-medium leading-tight">
            Nearby<br />Accommodation
          </span>
        </div>

        {/* Col 3: Scenic Surroundings */}
        <div className="flex flex-col items-center justify-center">
          <span className="font-sans text-[10px] min-[375px]:text-[11px] sm:text-[13px] md:text-[14px] text-[#4A262D] font-medium leading-tight">
            Scenic<br />Surroundings
          </span>
        </div>
      </div>

      {/* Watercolor Rose & Burgundy Branch spanning between Venue & RSVP sections (under button, above bg) */}
      <img decoding="async"
        src="/invitation-8/assets/rsvp-burgundy-floral-branch.webp"
        alt=""
        aria-hidden="true"
        className="absolute bottom-0 right-0 z-20 w-[145px] sm:w-[195px] translate-x-[12%] translate-y-[58%] -scale-x-100 opacity-95 pointer-events-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.08)]"
      />

      {/* Action Button: VIEW DIRECTIONS cleanly positioned and fully visible (z-30 sits above floral branch) - moved down very slightly */}
      <div className="absolute inset-x-0 top-[95.8%] sm:top-[96%] flex items-center justify-center px-4 z-30 pointer-events-auto">
        <motion.a
          href={event.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="w-full max-w-[270px] sm:max-w-[320px] py-2.5 sm:py-3.5 px-6 rounded-[3px] bg-[#FAF5EE] hover:bg-[#6F2335] hover:text-[#FAF5EE] border border-[#6F2335] shadow-[0_4px_16px_rgba(111,35,53,0.12)] hover:shadow-[0_8px_24px_rgba(111,35,53,0.22)] flex items-center justify-center gap-2.5 text-[#4A1E27] transition-all duration-300 cursor-pointer group"
          aria-label="View directions to the venue on Google Maps"
        >
          <span className="font-sans text-[10.5px] sm:text-xs font-medium tracking-[0.24em] uppercase">
            VIEW DIRECTIONS
          </span>
          <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#6F2335] group-hover:text-[#FAF5EE] group-hover:translate-x-1 transition-transform" />
        </motion.a>
      </div>
    </div>
  );
};

export default VenueSection;
