import React from 'react';

/* ── Top Stylized Lotus Flourish ── */
const TopLotusFlourish: React.FC = () => (
  <div className="flex items-center justify-center gap-3 w-52 mx-auto mb-2.5" aria-hidden="true">
    <span className="h-[0.75px] flex-1 bg-gradient-to-r from-transparent to-[#C5A059]/75" />
    <svg viewBox="0 0 44 26" className="w-10 h-6 text-[#C5A059]" fill="none" stroke="currentColor">
      {/* Central Petal */}
      <path
        d="M22 2 C19 9, 19 17, 22 24 C25 17, 25 9, 22 2 Z"
        fill="#C5A059"
        fillOpacity="0.28"
        strokeWidth="1.2"
      />
      {/* Mid Left & Right Petals */}
      <path
        d="M22 16 C15 13, 9 9, 6 4 C11 5, 17 9, 22 16 Z"
        fill="#C5A059"
        fillOpacity="0.22"
        strokeWidth="1.1"
      />
      <path
        d="M22 16 C29 13, 35 9, 38 4 C33 5, 27 9, 22 16 Z"
        fill="#C5A059"
        fillOpacity="0.22"
        strokeWidth="1.1"
      />
      {/* Outer Low Petals */}
      <path
        d="M22 20 C14 20, 7 16, 3 11 C9 11, 16 15, 22 20 Z"
        fill="#C5A059"
        fillOpacity="0.15"
        strokeWidth="1"
      />
      <path
        d="M22 20 C30 20, 37 16, 41 11 C35 11, 28 15, 22 20 Z"
        fill="#C5A059"
        fillOpacity="0.15"
        strokeWidth="1"
      />
      <circle cx="22" cy="24" r="1.4" fill="#C5A059" stroke="none" />
    </svg>
    <span className="h-[0.75px] flex-1 bg-gradient-to-l from-transparent to-[#C5A059]/75" />
  </div>
);

/* ── Thin Ornamental Divider with Diamond ── */
const DiamondRule: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-2 ${className}`} aria-hidden="true">
    <span className="h-[0.75px] flex-1 bg-gradient-to-r from-transparent via-[#C5A059]/50 to-[#C5A059]/80" />
    <span className="text-[#C5A059] text-[10px] leading-none select-none">❖</span>
    <span className="h-[0.75px] flex-1 bg-gradient-to-l from-transparent via-[#C5A059]/50 to-[#C5A059]/80" />
  </div>
);

/* ── Scalloped Arch Cloud Badge for Engagement Rings ── */
const RingsBadge: React.FC = () => (
  <div className="relative w-16 h-14 mx-auto mb-2.5 flex items-center justify-center">
    {/* Scalloped Arch Cloud Frame */}
    <svg viewBox="0 0 72 58" className="absolute inset-0 w-full h-full text-[#C5A059]" fill="none">
      <path
        d="M 16 52 C 5 52 5 39 13 34 C 4 28 8 13 19 13 C 24 3 48 3 53 13 C 64 13 68 28 59 34 C 67 39 67 52 56 52 Z"
        fill="#FFFDF8"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
    {/* Interlocking Rings with Diamond */}
    <svg viewBox="0 0 34 28" className="relative z-10 w-8 h-7" fill="none">
      {/* Right Ring */}
      <ellipse cx="20.5" cy="16.5" rx="7.5" ry="7" stroke="#B8863A" strokeWidth="1.8" />
      {/* Left Ring */}
      <ellipse cx="13.5" cy="16.5" rx="7.5" ry="7" stroke="#C5A059" strokeWidth="1.8" />
      {/* Diamond Sparkle atop Left Ring */}
      <polygon points="13.5,5.5 16,8.5 13.5,11.5 11,8.5" fill="#5A121C" stroke="#C5A059" strokeWidth="0.8" />
      {/* Sparkle rays */}
      <line x1="13.5" y1="2" x2="13.5" y2="4.5" stroke="#C5A059" strokeWidth="1" strokeLinecap="round" />
      <line x1="9.5" y1="4" x2="11" y2="5.5" stroke="#C5A059" strokeWidth="1" strokeLinecap="round" />
      <line x1="17.5" y1="4" x2="16" y2="5.5" stroke="#C5A059" strokeWidth="1" strokeLinecap="round" />
    </svg>
  </div>
);

/* ── Scalloped Arch Cloud Badge for Reception Celebration ── */
const ReceptionCheersBadge: React.FC = () => (
  <div className="relative w-16 h-14 mx-auto mb-2.5 flex items-center justify-center">
    {/* Scalloped Arch Cloud Frame */}
    <svg viewBox="0 0 72 58" className="absolute inset-0 w-full h-full text-[#C5A059]" fill="none">
      <path
        d="M 16 52 C 5 52 5 39 13 34 C 4 28 8 13 19 13 C 24 3 48 3 53 13 C 64 13 68 28 59 34 C 67 39 67 52 56 52 Z"
        fill="#FFFDF8"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
    <span
      role="img"
      aria-label="Clinking glasses"
      className="relative z-10 block w-6 h-6 bg-[#C5A059]"
      style={{
        maskImage: "url('/invitation-13/icons8-cheers-50.png')",
        WebkitMaskImage: "url('/invitation-13/icons8-cheers-50.png')",
        maskRepeat: 'no-repeat',
        WebkitMaskRepeat: 'no-repeat',
        maskPosition: 'center',
        WebkitMaskPosition: 'center',
        maskSize: 'contain',
        WebkitMaskSize: 'contain',
      }}
    />
  </div>
);

/* ── Location Bracket Badge: <( LOCATION – MADURAI )> ── */
const LocationBadge: React.FC = () => (
  <div className="inline-flex items-center justify-center my-2 select-none" aria-hidden="true">
    <svg className="h-7 w-56 sm:w-60" viewBox="0 0 230 28" fill="none">
      <path
        d="M 14 14 C 7 8 9 2 19 2 L 211 2 C 221 2 223 8 216 14 C 223 20 221 26 211 26 L 19 26 C 9 26 7 20 14 14 Z"
        fill="#FAF3E3"
        stroke="#C5A059"
        strokeWidth="0.9"
      />
      <text
        x="115"
        y="18"
        textAnchor="middle"
        fill="#8A5E2E"
        fontFamily="Cinzel, serif"
        fontWeight="700"
        fontSize="9.5"
        letterSpacing="0.26em"
      >
        LOCATION – MADURAI
      </text>
    </svg>
  </div>
);

/* ── Small Gold Clock Icon ── */
const ClockIcon: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    className="w-3.5 h-3.5 text-[#C5A059] shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9" />
    <polyline points="12 7 12 12 15 14" />
  </svg>
);

/* ── Main Component ── */
export const EngagementReceptionSection: React.FC = () => {
  return (
    <section
      id="engagement-reception"
      className="relative w-full overflow-hidden select-none"
      style={{
        background: `
          radial-gradient(ellipse 75% 42% at 50% 34%, rgba(255,245,225,0.7) 0%, rgba(255,228,190,0.3) 55%, transparent 75%),
          radial-gradient(ellipse 90% 50% at 50% 0%, rgba(255,232,200,0.55) 0%, transparent 65%),
          radial-gradient(ellipse 80% 45% at 50% 100%, rgba(245,210,155,0.4) 0%, transparent 60%),
          #FFEBD2
        `,
      }}
      aria-labelledby="engagement-reception-title"
    >
      {/* ── Top blend: seamless dissolve from WeddingDetailsSection (#FFEBD2) ── */}
      <div
        className="absolute top-0 inset-x-0 h-20 pointer-events-none z-20"
        style={{
          background: 'linear-gradient(to bottom, #FFEBD2 0%, rgba(255,235,210,0.7) 50%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* ── Content Container ── */}
      <div className="relative z-10 w-full max-w-[440px] mx-auto px-5 pt-12 pb-14 flex flex-col items-center">

        {/* Top Lotus Emblem */}
        <div className="reveal-fade-up">
          <TopLotusFlourish />
        </div>

        {/* Main Title: Engagement & Reception */}
        <h2
          id="engagement-reception-title"
          className="text-center my-0 reveal-fade-up reveal-delay-1"
        >
          <span className="block font-['Cormorant_Garamond',serif] text-[42px] sm:text-[50px] font-semibold text-[#4A1016] leading-[1.08] tracking-tight">
            Engagement &amp;
          </span>
          <span className="block font-['Cormorant_Garamond',serif] text-[42px] sm:text-[50px] font-semibold text-[#4A1016] leading-[1.08] tracking-tight mt-1">
            Reception
          </span>
        </h2>

        {/* Subtitle / Eyebrow */}
        <p className="font-['Cinzel',serif] text-[9px] sm:text-[10.5px] font-bold uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#8C6239] text-center mt-2.5 mb-3 whitespace-nowrap reveal-fade-up reveal-delay-1">
          Two Beautiful Occasions · One Journey
        </p>

        {/* Small Divider */}
        <DiamondRule className="w-28 mb-3 reveal-fade-up reveal-delay-1" />

        {/* ── Central Arch Illustration with Date Overlay ── */}
        <div className="relative w-full max-w-[320px] sm:max-w-[350px] mx-auto mt-2 mb-2 reveal-fade-up reveal-delay-2">
          {/* Soft ambient halo behind the arch for seamless organic blending with section */}
          <div
            className="absolute inset-0 -m-3 rounded-full pointer-events-none -z-10 bg-[radial-gradient(ellipse_at_center,rgba(255,248,235,0.85)_0%,rgba(255,236,205,0.45)_50%,transparent_75%)]"
            aria-hidden="true"
          />

          {/* Soft grounding contact shadow beneath the rings plate and pillars */}
          <div
            className="absolute -bottom-1.5 inset-x-6 h-5 pointer-events-none -z-10 bg-[radial-gradient(ellipse_at_center,rgba(160,110,40,0.22)_0%,rgba(160,110,40,0.06)_50%,transparent_80%)]"
            aria-hidden="true"
          />

          {/* Arch with Rings Image (Cutout with transparent center) */}
          <img
            src="/invitation-13/Ornate Golden Wedding Arch with Rings (1).webp"
            alt="Ornate golden wedding arch with rings"
            className="h-[270px] sm:h-[300px] w-full object-contain select-none pointer-events-none"
            style={{
              filter: 'drop-shadow(0 4px 16px rgba(160,105,30,0.18)) drop-shadow(0 1px 3px rgba(74,16,22,0.06))',
            }}
            draggable={false}
          />

          {/* Date Block Overlay: positioned inside the upper arch opening */}
          <div
            className="absolute inset-x-0 flex flex-col items-center justify-center pointer-events-none"
            style={{ top: '18%', height: '52%' }}
          >
            {/* Day of Week */}
            <span className="font-['Cinzel',serif] text-[13px] sm:text-[14px] font-bold tracking-[0.26em] uppercase text-[#4A1016]">
              Saturday
            </span>

            {/* Date Numeral */}
            <div className="flex items-center justify-center gap-2 my-0.5">
              <span
                className="font-['Bodoni_Moda',serif] font-bold text-[#5A121C] leading-[0.88] tabular-nums"
                style={{ fontSize: 'clamp(66px, 17vw, 78px)' }}
              >
                12
              </span>
            </div>

            {/* Month & Year */}
            <span className="font-['Cinzel',serif] text-[12px] sm:text-[13.5px] font-bold tracking-[0.22em] uppercase text-[#4A1016]">
              December 2026
            </span>
          </div>
        </div>

        {/* ── Two-Column Schedule Cards (Engagement & Reception) ── */}
        <div className="w-full max-w-[360px] mx-auto mt-3 mb-4 flex items-center justify-between relative reveal-fade-up reveal-delay-3">
          {/* Left Column: Engagement Ceremony */}
          <div className="w-[48%] flex flex-col items-center text-center px-1">
            <RingsBadge />
            <h4 className="font-['Cormorant_Garamond',serif] text-[21px] sm:text-[24px] font-semibold text-[#4A1016] leading-[1.08] m-0">
              Engagement<br />Ceremony
            </h4>
            <div className="flex items-center justify-center gap-1.5 mt-2">
              <ClockIcon />
              <span className="font-['Cinzel',serif] text-[11px] sm:text-[12px] font-semibold text-[#4A2016] tracking-wider">
                5:00 PM – 6:30 PM
              </span>
            </div>
          </div>

          {/* Vertical Divider Line */}
          <div className="h-28 w-[1px] bg-gradient-to-b from-transparent via-[#C5A059]/50 to-transparent self-center" aria-hidden="true" />

          {/* Right Column: Reception Celebration */}
          <div className="w-[48%] flex flex-col items-center text-center px-1">
            <ReceptionCheersBadge />
            <h4 className="font-['Cormorant_Garamond',serif] text-[21px] sm:text-[24px] font-semibold text-[#4A1016] leading-[1.08] m-0">
              Reception<br />Celebration
            </h4>
            <div className="flex items-center justify-center gap-1.5 mt-2">
              <ClockIcon />
              <span className="font-['Cinzel',serif] text-[11px] sm:text-[12px] font-semibold text-[#4A2016] tracking-wider">
                After 7:00 PM
              </span>
            </div>
          </div>
        </div>

        {/* Small Diamond Divider */}
        <DiamondRule className="w-44 mb-4 reveal-fade-up reveal-delay-3" />

        {/* ── Venue Section ── */}
        <div className="w-full flex flex-col items-center text-center reveal-fade-up reveal-delay-4">
          {/* Gold Pin Icon + Eyebrow */}
          <div className="flex items-center justify-center gap-1.5 mb-1" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 text-[#B8863A] shrink-0" fill="currentColor">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
            <span className="font-['Cinzel',serif] text-[9.5px] sm:text-[10.5px] font-bold uppercase tracking-[0.24em] text-[#8A5E2E]">
              Wedding &amp; Reception Venue
            </span>
          </div>

          {/* Venue Name */}
          <h3 className="font-['Cormorant_Garamond',serif] text-[28px] sm:text-[34px] font-semibold text-[#4A1016] leading-[1.1] my-0.5">
            Raja Muthiah Mandram
          </h3>

          {/* Location Ribbon Badge */}
          <LocationBadge />

          {/* Address */}
          <address className="not-italic font-['Cormorant_Garamond',serif] italic text-[15px] sm:text-[16.5px] text-[#4A241A] mt-0.5 leading-snug">
            Melur Main Road, K.K.Nagar, Madurai
          </address>

          {/* ── Get Directions CTA Button ── */}
          <div className="mt-5 w-full max-w-[280px] sm:max-w-[300px] reveal-cta-pulse reveal-delay-5">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Raja%20Muthiah%20Mandram%2C%20Melur%20Main%20Road%2C%20K.K.Nagar%2C%20Madurai"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 w-full py-3 px-6 rounded-[7px] bg-gradient-to-r from-[#4E0E15] via-[#5D121B] to-[#4E0E15] border border-[#C5A059] shadow-[0_4px_18px_rgba(74,14,20,0.35)] hover:shadow-[0_6px_22px_rgba(74,14,20,0.5)] active:scale-[0.98] transition-all group cursor-pointer"
              aria-label="Get directions to Raja Muthiah Mandram on Google Maps"
            >
              {/* Location pin in button */}
              <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#ECCB8E] shrink-0" fill="currentColor">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
              <span className="font-['Cinzel',serif] text-[12px] sm:text-[13px] font-bold tracking-[0.22em] uppercase text-[#FFF8EB]">
                Get Directions
              </span>
              <span className="text-[#ECCB8E] text-[15px] group-hover:translate-x-1 transition-transform">
                &rarr;
              </span>
            </a>
          </div>
        </div>

      </div>

      {/* ── Bottom Decorative Curves / Waves blending into Photo Gallery (#FFEBD2) ── */}
      <div className="relative w-full h-16 pointer-events-none -mt-4 overflow-hidden" aria-hidden="true">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          {/* Back wave */}
          <path
            d="M 0,40 C 300,10 600,80 1200,30 L 1200,120 L 0,120 Z"
            fill="rgba(240, 205, 160, 0.35)"
          />
          {/* Front wave */}
          <path
            d="M 0,70 C 400,30 800,100 1200,60 L 1200,120 L 0,120 Z"
            fill="#FFEBD2"
          />
        </svg>
      </div>
    </section>
  );
};
