import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, CalendarPlus, Check, Clock, MapPin } from 'lucide-react';

interface SaveTheDateScheduleProps {
  subtitleLines: [string, string];
  weekday: string;
  fullDateLabel: string;
  timeLabel: string;
  venueLines: [string, string];
  venueCity: string;
  buttonLabel: string;
  savedLabel: string;
  mapButtonLabel: string;
  mapUrl: string;
  calendarTitle: string;
  calendarDescription: string;
  calendarLocation: string;
  calendarStart: string;
  calendarEnd: string;
}

function downloadIcsFile(props: SaveTheDateScheduleProps) {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Invitation 20//Wedding Save The Date//EN',
    'BEGIN:VEVENT',
    `UID:karthik-meera-wedding-${props.calendarStart}@invitation20`,
    `DTSTAMP:${props.calendarStart}Z`,
    `DTSTART:${props.calendarStart}`,
    `DTEND:${props.calendarEnd}`,
    `SUMMARY:${props.calendarTitle}`,
    `DESCRIPTION:${props.calendarDescription}`,
    `LOCATION:${props.calendarLocation}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Karthik-and-Meera-Wedding.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Middle schedule, notched venue plaque, and dual action pills overlaid cleanly
 * on the Golden South Indian Wedding Evening courtyard sky (y=30.5%..69.5%).
 */
export const SaveTheDateSchedule: React.FC<SaveTheDateScheduleProps> = (props) => {
  const [saved, setSaved] = useState(false);

  const handleAddToCalendar = () => {
    downloadIcsFile(props);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2600);
  };

  return (
    <div className="pointer-events-none absolute inset-0 z-20 select-none">
      {/* Subtitle + 8-Petal Gold Flower Divider (centered at y = 32.2% .. 41.3%) */}
      <div
        className="absolute inset-x-0 flex flex-col items-center px-[8cqw] text-center"
        style={{ top: '32.2%' }}
      >
        <p
          data-std-subtitle
          className="font-['Playfair_Display',Georgia,serif] text-[4.25cqw] font-semibold italic leading-[1.28] tracking-[0.005em] text-[#2e4115]"
        >
          <span className="block">{props.subtitleLines[0]}</span>
          <span className="block">{props.subtitleLines[1]}</span>
        </p>

        {/* Gold 8-Petal Floral Divider */}
        <div
          data-std-flower-div
          aria-hidden="true"
          className="mt-[1.8cqw] flex w-[48cqw] items-center justify-center gap-[1.6cqw]"
        >
          <span className="h-[1px] flex-1 bg-gradient-to-l from-[#c49540] to-transparent" />
          <span className="h-[1cqw] w-[1cqw] rotate-45 bg-[#c49540]" />
          <svg viewBox="0 0 28 28" className="h-[3.5cqw] w-[3.5cqw] shrink-0 text-[#b8862e]" fill="none" stroke="currentColor" strokeWidth="1.4">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <ellipse
                key={deg}
                cx="14"
                cy="7.5"
                rx="2"
                ry="4.2"
                transform={`rotate(${deg} 14 14)`}
              />
            ))}
            <circle cx="14" cy="14" r="2.2" fill="#d4a042" stroke="none" />
          </svg>
          <span className="h-[1cqw] w-[1cqw] rotate-45 bg-[#c49540]" />
          <span className="h-[1px] flex-1 bg-gradient-to-r from-[#c49540] to-transparent" />
        </div>
      </div>

      {/* Date & Time Lockup (centrally aligned beneath divider, y = 43.2% .. 52.0%) */}
      <div
        className="absolute inset-x-0 flex flex-col items-center px-[8cqw]"
        style={{ top: '43.2%' }}
      >
        {/* Row 1: Calendar Icon | Wednesday, 10 March 2027 */}
        <div data-std-row className="flex w-full items-center justify-center gap-[3.2cqw]">
          <CalendarDays className="h-[5.4cqw] w-[5.4cqw] shrink-0 text-[#7a1810]" strokeWidth={1.6} />
          <span aria-hidden="true" className="h-[7.2cqw] w-[1.2px] bg-[#b88b3a]/65" />
          <div className="text-left leading-tight">
            <p className="font-['Playfair_Display',Georgia,serif] text-[3.55cqw] font-semibold italic text-[#304316]">
              {props.weekday}
            </p>
            <p className="mt-[0.3cqw] whitespace-nowrap font-['Playfair_Display',Georgia,serif] text-[5.1cqw] font-bold leading-none lining-nums text-[#7a1810]">
              {props.fullDateLabel}
            </p>
          </div>
        </div>

        {/* Hairline Separator */}
        <div
          data-std-row
          aria-hidden="true"
          className="my-[2.0cqw] h-[1px] w-[56cqw] bg-gradient-to-r from-transparent via-[#b88b3a]/60 to-transparent"
        />

        {/* Row 2: Clock Icon | 10:15 AM – 12:01 PM */}
        <div data-std-row className="flex w-full items-center justify-center gap-[3.0cqw]">
          <Clock className="h-[4.3cqw] w-[4.3cqw] shrink-0 text-[#7a1810]" strokeWidth={1.7} />
          <span aria-hidden="true" className="h-[4.2cqw] w-[1.2px] bg-[#b88b3a]/65" />
          <p className="whitespace-nowrap font-['Playfair_Display',Georgia,serif] text-[3.75cqw] font-bold tracking-[0.01em] lining-nums text-[#304316]">
            {props.timeLabel}
          </p>
        </div>
      </div>

      {/* Ornate Notched Parchment Venue Plaque (centrally aligned, y = 54.7% .. 65.7%) */}
      <div
        data-std-plaque
        className="absolute"
        style={{ left: '19.5%', right: '19.5%', top: '54.7%' }}
      >
        <div className="relative flex items-center justify-center px-[3.6cqw] py-[2.8cqw] drop-shadow-[0_6px_14px_rgba(88,46,12,0.22)]">
          {/* Scalloped Notched Parchment Background SVG + Side Brass Pins */}
          <svg
            aria-hidden="true"
            viewBox="0 0 320 112"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            <defs>
              <linearGradient id="stdPlaqueBg" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fbe8ba" />
                <stop offset="55%" stopColor="#f4d498" />
                <stop offset="100%" stopColor="#e8bf78" />
              </linearGradient>
            </defs>
            <path
              d="M28,4 L292,4 C296,15 304,22 314,24 L314,88 C304,90 296,97 292,108 L28,108 C24,97 16,90 6,88 L6,24 C16,22 24,15 28,4 Z"
              fill="url(#stdPlaqueBg)"
              stroke="#c99642"
              strokeWidth="1.5"
            />
            <path
              d="M31,9 L289,9 C292,18 300,25 309,27 L309,85 C300,87 292,94 289,103 L31,103 C28,94 20,87 11,85 L11,27 C20,25 28,18 31,9 Z"
              fill="none"
              stroke="#fff4d6"
              strokeOpacity="0.65"
              strokeWidth="1"
            />
            {/* Left & Right Brass Side Scroll Knobs */}
            <circle cx="4" cy="56" r="4" fill="#b47e2c" stroke="#7a5116" strokeWidth="0.9" />
            <circle cx="-1" cy="56" r="2.2" fill="#e6bd6b" />
            <circle cx="316" cy="56" r="4" fill="#b47e2c" stroke="#7a5116" strokeWidth="0.9" />
            <circle cx="321" cy="56" r="2.2" fill="#e6bd6b" />
          </svg>

          {/* Venue Details Row */}
          <div className="relative z-10 flex items-center justify-center gap-[2.4cqw] text-center">
            <MapPin className="h-[5.4cqw] w-[5.4cqw] shrink-0 fill-[#7a1810] text-[#fbe8ba]" strokeWidth={1.6} />
            <div className="leading-tight">
              <p className="font-['Playfair_Display',Georgia,serif] text-[4.05cqw] font-bold leading-[1.18] text-[#7a1810]">
                <span className="block">{props.venueLines[0]}</span>
                <span className="block">{props.venueLines[1]}</span>
              </p>
              <p className="mt-[0.7cqw] font-['Playfair_Display',Georgia,serif] text-[3.1cqw] font-bold text-[#304316]">
                {props.venueCity}
              </p>
            </div>
          </div>

          {/* Pinned White Jasmine Blossom & Leaves on Bottom-Left Plaque Corner */}
          <svg
            aria-hidden="true"
            viewBox="0 0 64 46"
            className="pointer-events-none absolute -bottom-[2.1cqw] left-[1.8cqw] z-20 h-[6.2cqw] w-auto drop-shadow-[0_2px_4px_rgba(40,22,6,0.35)]"
          >
            <ellipse cx="22" cy="24" rx="13" ry="5" transform="rotate(-24 22 24)" fill="#4c6b1c" />
            <ellipse cx="38" cy="28" rx="12" ry="4.5" transform="rotate(20 38 28)" fill="#5c7e24" />
            <ellipse cx="28" cy="34" rx="11" ry="4.2" transform="rotate(165 28 34)" fill="#3e5915" />
            <g transform="translate(30 22)">
              {[0, 72, 144, 216, 288].map((a) => (
                <ellipse
                  key={a}
                  cx="0"
                  cy="-7.5"
                  rx="4.2"
                  ry="6.8"
                  transform={`rotate(${a})`}
                  fill="#fffdf5"
                  stroke="#e3d3ae"
                  strokeWidth="0.6"
                />
              ))}
              <circle cx="0" cy="0" r="3.4" fill="#ebb434" />
            </g>
          </svg>
        </div>
      </div>

      {/* Dual Interactive Action Pill Buttons (centrally aligned, y = 68.2% .. 71.9%) */}
      <div
        data-std-actions
        className="pointer-events-auto absolute flex items-center justify-center gap-[2.4cqw]"
        style={{ left: '15%', right: '15%', top: '68.2%' }}
      >
        {/* Left Button: Dark Forest Green — Add to Calendar */}
        <motion.button
          type="button"
          onClick={handleAddToCalendar}
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.97, y: 1 }}
          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
          className="group inline-flex flex-1 cursor-pointer items-center justify-center gap-[1.3cqw] rounded-full border border-[#d6ab56]/75 bg-gradient-to-b from-[#2c5c17] to-[#1e420e] px-[2.0cqw] py-[1.75cqw] text-[#f8ebd0] shadow-[0_6px_14px_rgba(24,42,10,0.32)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7a1810]"
        >
          {saved ? (
            <Check className="h-[3.0cqw] w-[3.0cqw] min-h-[12px] min-w-[12px] shrink-0 text-[#f5d583]" />
          ) : (
            <CalendarPlus className="h-[3.0cqw] w-[3.0cqw] min-h-[12px] min-w-[12px] shrink-0 text-[#f5d583]" />
          )}
          <span aria-hidden="true" className="h-[3.0cqw] w-[1px] bg-[#e6c678]/45" />
          <span className="whitespace-nowrap font-['Playfair_Display',Georgia,serif] text-[2.7cqw] font-semibold leading-none tracking-[0.01em]">
            {saved ? props.savedLabel : props.buttonLabel}
          </span>
        </motion.button>

        {/* Right Button: Warm Parchment — View on Map */}
        <motion.a
          href={props.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.97, y: 1 }}
          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-[1.3cqw] rounded-full border border-[#a87932]/85 bg-gradient-to-b from-[#fbe9be] to-[#f1d091] px-[2.0cqw] py-[1.75cqw] text-[#2d3f14] shadow-[0_6px_14px_rgba(88,46,12,0.22)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7a1810]"
        >
          <MapPin className="h-[3.0cqw] w-[3.0cqw] min-h-[12px] min-w-[12px] shrink-0 text-[#7a1810]" />
          <span className="whitespace-nowrap font-['Playfair_Display',Georgia,serif] text-[2.7cqw] font-bold leading-none tracking-[0.01em]">
            {props.mapButtonLabel}
          </span>
        </motion.a>
      </div>
    </div>
  );
};
