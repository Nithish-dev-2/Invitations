import React from 'react';

const DiyaIcon: React.FC = () => (
  <svg viewBox="0 0 38 30" className="w-8 h-8 shrink-0" fill="none">
    {/* Radiating rays */}
    <line x1="19" y1="2" x2="19" y2="6.5" stroke="#C5A059" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="11.5" y1="4.5" x2="13.8" y2="8.5" stroke="#C5A059" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="26.5" y1="4.5" x2="24.2" y2="8.5" stroke="#C5A059" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="6" y1="10.5" x2="9.8" y2="12.8" stroke="#C5A059" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="32" y1="10.5" x2="28.2" y2="12.8" stroke="#C5A059" strokeWidth="1.5" strokeLinecap="round" />
    {/* Flame */}
    <path d="M19 7 C17.2 10.5 16.2 13 19 15.8 C21.8 13 20.8 10.5 19 7 Z" fill="#D4AF37" />
    {/* Diya body */}
    <path d="M7 16.5 Q19 20.5 31 16.5 Q28 24.5 22.5 25.5 L24 27.5 Q19 28.5 14 27.5 L15.5 25.5 Q10 24.5 7 16.5 Z" fill="#C5A059" />
  </svg>
);

const MapPinIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="currentColor">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
  </svg>
);

/* ── thin ornamental rule ── ❖ ── */
const OrnaDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center gap-2 ${className}`} aria-hidden="true">
    <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C5A059]/70" />
    <span className="text-[#C5A059] text-xs leading-none select-none">❖</span>
    <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C5A059]/70" />
  </div>
);

export const WeddingDetailsSection: React.FC = () => (
  <section
    id="venue"
    className="relative w-full overflow-hidden"
  >
    {/* ── Top blend: match ParentsBlessingSection bottom colour seamlessly ── */}
    <div
      className="absolute top-0 inset-x-0 pointer-events-none z-20"
      style={{
        height: '80px',
        background: 'linear-gradient(to bottom, #FFECD4 0%, rgba(255,236,212,0.5) 50%, transparent 100%)',
      }}
      aria-hidden="true"
    />

    {/* ── content wrapper ── */}
    <div className="venue-spread relative z-10 w-full max-w-[440px] mx-auto px-5 pt-16 pb-12 flex flex-col items-center">

      {/* ── Title ── */}
      <h2
        className="font-['Cormorant_Garamond',serif] text-[36px] sm:text-[42px] font-semibold text-[#4A1016] tracking-tight text-center leading-tight reveal-fade-up reveal-delay-1"
        style={{ marginBottom: 0 }}
      >
        Wedding Ceremony
      </h2>

      {/* ── Subtitle divider ── */}
      <OrnaDivider className="w-28 mt-3 mb-3 reveal-fade-up reveal-delay-1" />

      {/* ── Tagline ── */}
      <p
        className="font-['Cormorant_Garamond',serif] italic text-[15px] sm:text-[16.5px] text-[#5B2E14] text-center leading-[1.4] max-w-[230px] reveal-fade-up reveal-delay-2"
      >
        Join us as we unite our lives and our families celebrate this holy bond.
      </p>

      {/* ── Mandapam + Date — date overlaid inside the lotus circle ── */}
      <div className="venue-spread__art relative w-full flex flex-col items-center -mt-2 sm:-mt-3 mb-1 reveal-fade-up reveal-delay-2">

        {/* Container: image + date overlay stacked */}
        <div className="relative w-full max-w-[380px] sm:max-w-[420px]">

          {/* Golden Mandapam image — enlarged */}
          <img
            src="/golden-mandapam-lotus.webp"
            alt="Golden mandapam with lotus halo"
            className="w-full object-contain select-none pointer-events-none"
            style={{ filter: 'drop-shadow(0 4px 24px rgba(180,130,40,0.20))' }}
            draggable={false}
          />

          {/* Date block — absolutely centred inside the lotus circle */}
          <div
            className="absolute inset-x-0 flex flex-col items-center justify-center pointer-events-none"
            style={{ top: '15%', bottom: '41%' }}
          >
            <span
              className="font-['Cinzel',serif] text-[10.5px] sm:text-[12px] font-bold tracking-[0.26em] uppercase text-[#4A1016]"
            >
              Sunday
            </span>
            <span
              className="font-['Playfair_Display',serif] font-medium text-[#4A1016] leading-[0.95] my-0.5 lining-nums"
              style={{ fontSize: 'clamp(64px, 16.5vw, 80px)' }}
            >
              13
            </span>
            <span
              className="font-['Cinzel',serif] text-[10.5px] sm:text-[11.5px] font-bold tracking-[0.22em] uppercase text-[#4A1016]"
            >
              December 2026
            </span>
          </div>
        </div>
      </div>

      {/* ── Muhurtham block (centred to match the heading and date above) ── */}
      <div className="w-full flex flex-col items-center text-center mt-2 reveal-fade-up reveal-delay-3">
        <DiyaIcon />
        <h4
          className="mt-1.5 font-['Cormorant_Garamond',serif] text-[23px] sm:text-[26px] font-semibold text-[#4A1016] leading-tight"
        >
          Muhurtham &amp; Wedding
        </h4>
        <p
          className="mt-1 font-['Cinzel',serif] text-[12px] sm:text-[13px] font-semibold text-[#4A2016] tracking-[0.14em]"
        >
          10:00 AM – 11:30 AM
        </p>
      </div>

      {/* ── Venue divider ── */}
      <OrnaDivider className="w-32 my-5 reveal-fade-up reveal-delay-3" />

      {/* ── Venue block ── */}
      <div className="w-full flex flex-col items-center text-center reveal-fade-up reveal-delay-4">
        <p
          className="font-['Cinzel',serif] text-[9.5px] sm:text-[10.5px] font-bold uppercase tracking-[0.24em] text-[#8A5E2E]"
        >
          Wedding &amp; Reception Venue
        </p>
        <h4
          className="mt-1.5 font-['Cormorant_Garamond',serif] text-[28px] sm:text-[32px] font-semibold text-[#4A1016] leading-[1.1]"
        >
          Raja Muthiah Mandram
        </h4>
        <address className="mt-2 flex items-center justify-center gap-1.5 not-italic font-['Cormorant_Garamond',serif] text-[15px] sm:text-[16px] text-[#4A241A] leading-snug">
          <span className="text-[#B8863A]"><MapPinIcon /></span>
          Melur Main Road, K.K.Nagar, Madurai
        </address>
      </div>

      {/* ── Get Directions CTA ── */}
      <div className="mt-6 mb-10 flex justify-center reveal-cta-pulse reveal-delay-5">
        <a
          href="https://www.google.com/maps/search/?api=1&query=Raja%20Muthiah%20Mandram%2C%20Melur%20Main%20Road%2C%20K.K.Nagar%2C%20Madurai"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-3 px-8 py-3 rounded-full bg-[#531018] border border-[#C5A059]/70 shadow-[0_6px_20px_rgba(74,14,20,0.3)] hover:bg-[#3E0A10] active:scale-[0.98] transition-all group"
          aria-label="Get directions to Raja Muthiah Mandram on Google Maps"
        >
          <span
            className="font-['Cinzel',serif] text-[12px] sm:text-[13px] font-bold tracking-[0.2em] uppercase text-[#FFF8EB]"
          >
            Get Directions
          </span>
          <svg
            className="w-4 h-4 text-[#ECCB8E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </a>
      </div>
    </div>

    {/* ── Bottom blend: ivory → the silk's maroon → Reception's deep maroon (#360c13) ── */}
    <div
      className="absolute bottom-0 inset-x-0 h-20 pointer-events-none"
      style={{
        background:
          'linear-gradient(to bottom, rgba(54,12,19,0) 0%, rgba(60,13,21,0.12) 22%, rgba(58,12,20,0.38) 45%, rgba(56,12,19,0.68) 68%, rgba(54,12,19,0.9) 86%, #360c13 100%)',
      }}
      aria-hidden="true"
    />
  </section>
);

