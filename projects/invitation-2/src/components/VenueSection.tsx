import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, ChevronRight, Calendar, ExternalLink, Plus, Minus, Crosshair } from 'lucide-react';

const VENUE_LAT = 3.1439864;
const VENUE_LNG = 101.6768417;
const TILE_SIZE = 256;
const MIN_ZOOM = 13;
const MAX_ZOOM = 17;

function projectWorld(lat: number, lng: number, zoom: number) {
  const scale = TILE_SIZE * 2 ** zoom;
  const sinLat = Math.sin((lat * Math.PI) / 180);
  const clamped = Math.min(0.9999, Math.max(-0.9999, sinLat));
  const x = ((lng + 180) / 360) * scale;
  const y = (0.5 - Math.log((1 + clamped) / (1 - clamped)) / (4 * Math.PI)) * scale;
  return { x, y };
}

interface InteractiveVenueMapProps {
  venueTitle: string;
  googleMapsUrl: string;
}

/**
 * Full-bleed same-origin interactive tile map rendering Retina street tiles around The Estate on Federal Hill.
 * Avoids cross-origin OOPIF viewport shrinking on high-DPR mobile screens and DevTools mobile emulation.
 */
const InteractiveVenueMap: React.FC<InteractiveVenueMapProps> = ({
  venueTitle,
  googleMapsUrl,
}) => {
  const [zoom, setZoom] = useState(15);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ startX: number; startY: number; originX: number; originY: number } | null>(null);

  const home = projectWorld(VENUE_LAT, VENUE_LNG, zoom);
  // Nudge center slightly up/right so pin and venue label sit clearly beside top-left Maps badge
  const centerX = Math.round(home.x + pan.x - 14);
  const centerY = Math.round(home.y + pan.y - 6);

  const maxTile = 2 ** zoom;
  const centerTileX = Math.floor(centerX / TILE_SIZE);
  const centerTileY = Math.floor(centerY / TILE_SIZE);

  const tiles: Array<{ tx: number; ty: number; left: number; top: number; src: string }> = [];
  for (let dy = -1; dy <= 1; dy += 1) {
    const ty = centerTileY + dy;
    if (ty < 0 || ty >= maxTile) continue;
    for (let dx = -2; dx <= 2; dx += 1) {
      const txRaw = centerTileX + dx;
      const tx = ((txRaw % maxTile) + maxTile) % maxTile;
      tiles.push({
        tx: txRaw,
        ty,
        left: txRaw * TILE_SIZE - centerX,
        top: ty * TILE_SIZE - centerY,
        src: `https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/${zoom}/${ty}/${tx}`,
      });
    }
  }

  const pinX = Math.round(home.x - centerX);
  const pinY = Math.round(home.y - centerY);
  const hasPanned = Math.abs(pan.x) > 4 || Math.abs(pan.y) > 4;

  const handleZoom = (delta: number) => {
    setZoom((prev) => {
      const next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, prev + delta));
      if (next !== prev) {
        const factor = 2 ** (next - prev);
        setPan((p) => ({ x: p.x * factor, y: p.y * factor }));
      }
      return next;
    });
  };

  return (
    <div
      className="relative w-full h-[142px] sm:h-[155px] bg-[#E8E6E1] overflow-hidden touch-pan-y select-none cursor-grab active:cursor-grabbing"
      role="region"
      aria-label={`Interactive street map of ${venueTitle}`}
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).closest('a,button')) return;
        dragRef.current = {
          startX: e.clientX,
          startY: e.clientY,
          originX: pan.x,
          originY: pan.y,
        };
        if (e.pointerType !== 'touch') {
          e.currentTarget.setPointerCapture?.(e.pointerId);
        }
      }}
      onPointerMove={(e) => {
        if (!dragRef.current) return;
        setPan({
          x: dragRef.current.originX - (e.clientX - dragRef.current.startX),
          y: dragRef.current.originY - (e.clientY - dragRef.current.startY),
        });
      }}
      onPointerUp={() => {
        dragRef.current = null;
      }}
      onPointerCancel={() => {
        dragRef.current = null;
      }}
    >
      {/* Centered slippy tile layer filling 100% × 100% across all DPR & screen widths */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-0 w-0">
        {tiles.map((t) => (
          <img
            key={`${zoom}-${t.tx}-${t.ty}`}
            src={t.src}
            alt=""
            draggable={false}
            decoding="async"
            referrerPolicy="no-referrer-when-downgrade"
            onError={(e) => {
              const img = e.currentTarget;
              if (img.dataset.fallbackApplied) return;
              img.dataset.fallbackApplied = '1';
              img.src = `https://tile.openstreetmap.org/${zoom}/${((t.tx % maxTile) + maxTile) % maxTile}/${t.ty}.png`;
            }}
            className="absolute block max-w-none border-0 select-none"
            style={{
              left: `${t.left}px`,
              top: `${t.top}px`,
              width: `${TILE_SIZE + 0.5}px`,
              height: `${TILE_SIZE + 0.5}px`,
            }}
          />
        ))}

        {/* Pinned Location Marker & Label */}
        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${venueTitle} in Google Maps`}
          className="pointer-events-auto absolute flex flex-col items-center -translate-x-1/2 -translate-y-full group cursor-pointer"
          style={{ left: `${pinX}px`, top: `${pinY}px` }}
        >
          <span className="mb-0.5 rounded bg-white/95 px-1.5 py-0.5 font-sans text-[10px] font-semibold leading-tight text-[#1F2937] shadow-sm whitespace-nowrap border border-black/10 group-hover:text-[#1a73e8]">
            {venueTitle}
          </span>
          <svg
            width="24"
            height="32"
            viewBox="0 0 24 32"
            fill="none"
            className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)] transition-transform group-hover:scale-110"
            aria-hidden="true"
          >
            <path
              d="M12 0C5.37 0 0 5.37 0 12c0 8.55 10.65 18.78 11.11 19.21a1.3 1.3 0 0 0 1.78 0C13.35 30.78 24 20.55 24 12 24 5.37 18.63 0 12 0Z"
              fill="#EA4335"
            />
            <circle cx="12" cy="11.5" r="4.5" fill="#960A0A" />
          </svg>
        </a>
      </div>

      {/* Top-Left Google Maps Shortcut Pill */}
      <a
        href={googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-2 left-2 z-10 inline-flex items-center gap-1 rounded bg-white/95 hover:bg-white px-2 py-1 text-[11px] font-medium text-[#1a73e8] shadow-[0_1px_4px_rgba(0,0,0,0.28)] leading-none cursor-pointer"
      >
        <span>Maps</span>
        <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
      </a>

      {/* Top-Right Compact Zoom & Recenter Controls */}
      <div className="absolute top-2 right-2 z-10 flex flex-col overflow-hidden rounded bg-white/95 shadow-[0_1px_4px_rgba(0,0,0,0.28)] border border-black/10">
        <button
          type="button"
          onClick={() => handleZoom(1)}
          disabled={zoom >= MAX_ZOOM}
          aria-label="Zoom in map"
          className="flex h-6 w-6 items-center justify-center text-[#374151] hover:bg-black/5 disabled:opacity-35 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => handleZoom(-1)}
          disabled={zoom <= MIN_ZOOM}
          aria-label="Zoom out map"
          className="flex h-6 w-6 items-center justify-center border-t border-black/10 text-[#374151] hover:bg-black/5 disabled:opacity-35 cursor-pointer"
        >
          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
        {hasPanned && (
          <button
            type="button"
            onClick={() => setPan({ x: 0, y: 0 })}
            aria-label="Center map on venue"
            className="flex h-6 w-6 items-center justify-center border-t border-black/10 text-[#1a73e8] hover:bg-black/5 cursor-pointer"
          >
            <Crosshair className="w-3 h-3" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Bottom-Right Map Attribution */}
      <div className="absolute bottom-0 right-0 z-10 rounded-tl bg-white/80 px-1.5 py-[1px] text-[8.5px] leading-tight text-[#374151]">
        <span>© Esri · OpenStreetMap</span>
      </div>
    </div>
  );
};

export const VenueSection: React.FC = () => {
  const venueTitle = "The Estate on Federal Hill";
  const venueAddress = "333, Jalan Damansara, 50490 Kuala Lumpur, Malaysia";
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("The Estate on Federal Hill Kuala Lumpur")}`;

  // Add to Google Calendar URL
  const googleCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    "Wedding Reception of Venu & Dhivya"
  )}&dates=20270320T103000Z/20270320T153000Z&details=${encodeURIComponent(
    "Dinner reception celebrating the marriage of Venu & Dhivya on Saturday, 20 March 2027 at The Estate on Federal Hill, Kuala Lumpur."
  )}&location=${encodeURIComponent(
    `${venueTitle}, ${venueAddress}`
  )}`;

  return (
    <section
      id="venue-section"
      className="relative w-full select-none overflow-hidden bg-[#030D1B] pt-6 pb-14 sm:pb-16 px-[6.8%] flex flex-col space-y-4 sm:space-y-4.5"
    >
      {/* 1. Full-Bleed Background Artwork from user file: Midnight Navy Wedding Invitation Frame */}
      <img
        src="/invitation-2/assets/midnight_navy_venue_bg.webp"
        alt="Midnight Navy Wedding Invitation Frame"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none z-0"
      />

      {/* Seamless top fade from Schedule Section */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-24 sm:h-32 bg-gradient-to-b from-[#030D1B] via-[#030D1B]/60 to-transparent pointer-events-none z-[5]"
      />

      {/* ================= A. TOP HEADER ================= */}
      <div className="relative z-10 w-full text-left pointer-events-none pt-0.5 translate-y-2 sm:translate-y-2.5">
        <span className="font-cinzel text-[8.5px] sm:text-[9.5px] tracking-[0.22em] font-bold text-[#DFBE82] uppercase leading-none block drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          THE VENUE
        </span>
        <h2 className="font-cormorant text-[24px] sm:text-[28px] font-bold text-[#F7EEDB] leading-tight tracking-tight mt-0.5 sm:mt-1 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
          {venueTitle}
        </h2>
      </div>

      {/* ================= B. VENUE PHOTO CARD ================= */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative z-10 w-full p-[2px] rounded-2xl bg-gradient-to-b from-[#DFBE82]/40 via-[#9E8360]/20 to-[#DFBE82]/30 border border-[#DFBE82]/40 shadow-[0_8px_24px_rgba(0,0,0,0.5)] aspect-[16/10] overflow-hidden flex items-center justify-center"
      >
        <img
          src="/invitation-2/assets/venue_photo.jpg"
          alt="The Estate on Federal Hill"
          className="w-full h-full object-cover rounded-[14px] block select-none pointer-events-none"
        />
      </motion.div>

      {/* ================= C. VENUE DETAILS ================= */}
      <div className="relative z-10 w-full text-left pt-0.5">
        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-start gap-2.5 text-[#F7EEDB] hover:text-[#DFBE82] transition-colors group cursor-pointer"
        >
          <div className="h-[19px] sm:h-[21px] flex items-center justify-center shrink-0">
            <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#DFBE82] group-hover:scale-110 transition-transform" />
          </div>
          <div className="font-montserrat text-[12.5px] sm:text-[13.5px] font-medium text-[#E2D5C3] leading-[19px] sm:leading-[21px] tracking-[0.015em]">
            <p>333, Jalan Damansara,</p>
            <p>50490 Kuala Lumpur, Malaysia</p>
          </div>
        </a>
      </div>

      {/* ================= D. ROUNDED MAP CARD WITH ATTACHED GET DIRECTIONS BUTTON ================= */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.5)] border border-[#DFBE82]/40 bg-[#081526] flex flex-col"
      >
        {/* Full-bleed Interactive Street Map */}
        <InteractiveVenueMap venueTitle={venueTitle} googleMapsUrl={googleMapsUrl} />

        {/* Attached Action Button: Get Directions */}
        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-between px-3.5 sm:px-4 py-2.5 bg-[#0D223B]/95 hover:bg-[#122A47] active:scale-[0.99] text-[#F7EEDB] transition-all duration-200 cursor-pointer border-t border-[#DFBE82]/30 group"
        >
          {/* Left: Outline Icon Badge */}
          <div className="w-6 h-6 rounded-md border border-[#DFBE82]/60 flex items-center justify-center shrink-0 bg-[#DFBE82]/10">
            <MapPin className="w-3.5 h-3.5 text-[#DFBE82]" />
          </div>

          {/* Center: Title (Single Line) */}
          <span className="font-cinzel text-[10px] sm:text-[11px] font-bold tracking-[0.14em] text-[#F7EEDB] uppercase flex-1 text-center mx-2 leading-none whitespace-nowrap">
            GET DIRECTIONS (GOOGLE MAPS)
          </span>

          {/* Right: Chevron Arrow */}
          <ChevronRight className="w-4 h-4 text-[#DFBE82] group-hover:translate-x-0.5 transition-transform shrink-0" />
        </a>
      </motion.div>

      {/* ================= E. ATTACHED CALENDAR & ADD-TO-CALENDAR CARD ================= */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65, delay: 0.1 }}
        className="relative z-10 w-full max-w-[340px] sm:max-w-[360px] mx-auto rounded-xl overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.5)] border border-[#DFBE82]/40 bg-[#081526]/90 backdrop-blur-xs flex flex-col"
      >
        {/* Monthly Calendar Grid matching invitation 1 reference */}
        <div className="px-3.5 py-3 sm:px-4 sm:py-3.5 bg-gradient-to-b from-[#081526]/90 via-[#0B1A2F]/90 to-[#06101D]/90">
          {/* Month & Year Title */}
          <h4 className="font-cormorant text-[19px] sm:text-[21px] font-bold text-[#F7EEDB] text-center tracking-[0.14em] uppercase mb-1.5">
            MARCH 2027
          </h4>

          {/* Days of Week Header */}
          <div className="grid grid-cols-7 gap-1 text-center mb-1 border-b border-[#DFBE82]/30 pb-0.5">
            {['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'].map((day) => (
              <span
                key={day}
                className="text-[10px] sm:text-[10.5px] font-cormorant font-bold text-[#DFBE82] tracking-wider"
              >
                {day}
              </span>
            ))}
          </div>

          {/* Days Grid - March 2027 starts on Monday (1) */}
          <div className="grid grid-cols-7 gap-y-0.5 gap-x-1 text-center py-0.5">
            {Array.from({ length: 31 }, (_, i) => i + 1).map((date) => {
              const isReceptionDay = date === 20;
              return (
                <div
                  key={date}
                  className="relative flex items-center justify-center h-6.5 w-6.5 sm:h-7 sm:w-7 mx-auto"
                >
                  {isReceptionDay ? (
                    <div className="relative flex items-center justify-center w-full h-full">
                      {/* Radiant Gold Heart Badge */}
                      <svg
                        viewBox="0 0 36 34"
                        className="absolute inset-0 w-full h-full pointer-events-none scale-100 translate-y-0.5"
                        fill="none"
                      >
                        <path
                          d="M18 30 C12 24 3 18 3 11 C3 5 8 2.5 13 2.5 C15.8 2.5 17.2 3.8 18 5.2 C18.8 3.8 20.2 2.5 23 2.5 C28 2.5 33 5 33 11 C33 18 24 24 18 30 Z"
                          fill="#DFBE82"
                        />
                      </svg>
                      <span className="font-cormorant text-[11.5px] sm:text-[12.5px] font-bold text-[#030D1B] relative z-10">
                        20
                      </span>
                    </div>
                  ) : (
                    <span className="font-cormorant text-[12px] sm:text-[13px] font-medium text-[#E2D5C3]">
                      {date}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Attached Action Button: Add to Google Calendar */}
        <a
          href={googleCalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-between px-3.5 py-2 bg-[#0D223B]/95 hover:bg-[#122A47] active:scale-[0.99] text-[#F7EEDB] transition-all duration-200 cursor-pointer border-t border-[#DFBE82]/30 group"
        >
          {/* Left: Outline Icon Badge */}
          <div className="w-5 h-5 rounded-md border border-[#DFBE82]/60 flex items-center justify-center shrink-0 bg-[#DFBE82]/10">
            <Calendar className="w-3 h-3 text-[#DFBE82]" />
          </div>

          {/* Center: Title (Single Line) */}
          <span className="font-cinzel text-[9.5px] sm:text-[10px] font-bold tracking-[0.12em] text-[#F7EEDB] uppercase flex-1 text-center mx-2 leading-none whitespace-nowrap">
            ADD TO GOOGLE CALENDAR
          </span>

          {/* Right: Chevron Arrow */}
          <ChevronRight className="w-3.5 h-3.5 text-[#DFBE82] group-hover:translate-x-0.5 transition-transform shrink-0" />
        </a>
      </motion.div>

      {/* Seamless bottom fade into RSVP Section */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-28 sm:h-36 bg-gradient-to-b from-transparent via-[#030D1B]/50 to-[#030D1B] pointer-events-none z-[5]"
      />
    </section>
  );
};

export default VenueSection;
