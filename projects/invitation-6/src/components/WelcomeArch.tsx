interface WelcomeArchProps {
  assetBase: string;
  brideName?: string;
  groomName?: string;
}

export function WelcomeArch({
  assetBase,
  brideName = 'Jasmine',
  groomName = 'Peter',
}: WelcomeArchProps) {
  const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    `Wedding of ${brideName} & ${groomName}`
  )}&dates=20270620T130000Z/20270620T210000Z&details=${encodeURIComponent(
    `A lifetime of love begins here. Join ${brideName} and ${groomName} at The Chapel of St. Gabriel.`
  )}&location=${encodeURIComponent('The Chapel of St. Gabriel & Olive Gardens, Valldemossa')}`;

  return (
    <section
      id="invitation-details"
      className="relative w-full min-h-[100svh] bg-[#f7f3eb] px-4 sm:px-6 py-8 text-center scroll-mt-5 flex flex-col items-center justify-center select-none overflow-hidden"
      aria-labelledby="details-title"
    >
      <div className="relative px-6 pt-28 pb-10 border border-[#b49c72]/30 rounded-t-[180px] shadow-[inset_0_0_0_7px_#f7f3eb,inset_0_0_0_8px_rgba(180,156,114,0.18)]">
        <img
          className="absolute -top-9 -left-[14%] w-[60%] h-auto -rotate-[18deg] pointer-events-none"
          src={`${assetBase}/ivory-florals.webp`}
          width="1536"
          height="1024"
          alt=""
          loading="lazy"
        />
        <p className="relative text-[10px] tracking-[0.26em] text-[#736546] font-medium mb-4 uppercase">
          WITH OPEN HEARTS
        </p>
        <h2
          id="details-title"
          className="font-['Ivory_Cormorant'] font-normal text-3xl sm:text-4xl text-[#394337] leading-[1.15] m-0"
        >
          Our favourite day.<br />
          <em className="italic text-[#55604f]">Our favourite people.</em>
        </h2>
        <p className="text-xs sm:text-[13px] leading-[1.9] max-w-[320px] mx-auto mt-5 text-[#66705f]">
          Together with our families, we joyfully invite you to celebrate our sacred union and the beginning of a lifetime of love.
        </p>
        <div className="my-6 text-[#8d724a] text-sm" aria-hidden="true">
          ✧
        </div>
        <p className="font-['Ivory_Cormorant'] text-xl sm:text-2xl tracking-wide text-[#394337] m-0">
          Sunday, 20 June 2027
        </p>
        <p className="mt-3 text-[10px] tracking-wider text-[#8f8d83]">
          The Chapel of St. Gabriel · Valldemossa
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a
            href={googleCalendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-10 px-4 py-2 border border-[#aa9567]/50 rounded bg-white/70 hover:bg-white hover:border-[#8d724a] text-[#43503b] text-[11px] tracking-wider uppercase transition-all duration-200 shadow-sm"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            Add to Calendar
          </a>
          <a
            href="#itinerary"
            className="inline-flex items-center justify-center gap-2 min-h-10 px-4 py-2 border border-[#aa9567]/50 rounded bg-white/70 hover:bg-white hover:border-[#8d724a] text-[#43503b] text-[11px] tracking-wider uppercase transition-all duration-200 shadow-sm"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            View Schedule
          </a>
        </div>
      </div>
    </section>
  );
}

export default WelcomeArch;
