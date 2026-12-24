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
    style={{
      /* Base: #FFECD4 with a soft radial arch-glow gradient — pure CSS, no image */
      background: `
        radial-gradient(ellipse 85% 55% at 50% 0%, rgba(255,220,170,0.70) 0%, transparent 70%),
        radial-gradient(ellipse 60% 40% at 50% 100%, rgba(240,200,140,0.40) 0%, transparent 65%),
        radial-gradient(ellipse 40% 30% at 20% 50%, rgba(255,230,190,0.25) 0%, transparent 60%),
        radial-gradient(ellipse 40% 30% at 80% 50%, rgba(255,230,190,0.25) 0%, transparent 60%),
        #FFECD4
      `,
    }}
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
    <div className="relative z-10 w-full max-w-[440px] mx-auto px-5 pt-10 pb-12 flex flex-col items-center">

      {/* ── Eyebrow: THE ── */}
      <div className="flex items-center gap-3 mb-1 reveal-fade-up">
        <span className="h-px w-16 sm:w-20 bg-gradient-to-r from-transparent via-[#C5A059]/70 to-[#C5A059]" />
        <span
          className="font-['Cinzel',serif] text-[11px] sm:text-[12px] font-bold tracking-[0.28em] uppercase text-[#8A5E2E]"
        >
          THE
        </span>
        <span className="h-px w-16 sm:w-20 bg-gradient-to-l from-transparent via-[#C5A059]/70 to-[#C5A059]" />
      </div>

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
      <div className="relative w-full flex flex-col items-center -mt-2 sm:-mt-3 mb-1 reveal-fade-up reveal-delay-2">

        {/* Container: image + date overlay stacked */}
        <div className="relative w-full max-w-[380px] sm:max-w-[420px]">

          {/* Golden Mandapam image — enlarged */}
          <img
            src="/invitation-13/golden-mandapam-lotus.png"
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
              className="font-['Bodoni_Moda',serif] font-bold text-[#4A1016] leading-[0.88] my-0.5 tabular-nums"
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

      {/* ── Muhurtham row ── */}
      <div
        className="w-full flex items-center gap-3.5 py-3 border-t border-[#C5A059]/30 mt-1 reveal-fade-up reveal-delay-3"
      >
        <DiyaIcon />
        <div>
          <h4
            className="font-['Cormorant_Garamond',serif] text-[22px] sm:text-[25px] font-semibold text-[#4A1016] leading-none"
          >
            Muhurtham &amp; Wedding
          </h4>
          <p
            className="font-['Cinzel',serif] text-[12.5px] sm:text-[13.5px] font-semibold text-[#4A2016] tracking-wider mt-1"
          >
            10:00 AM – 11:30 AM
          </p>
        </div>
      </div>

      {/* ── Venue divider ── */}
      <OrnaDivider className="w-full mb-4 reveal-fade-up reveal-delay-3" />

      {/* ── Venue block ── */}
      <div className="w-full flex items-start gap-3 reveal-fade-up reveal-delay-4">
        <div className="text-[#B8863A] pt-0.5">
          <MapPinIcon />
        </div>
        <div className="flex-1">
          <p
            className="font-['Cinzel',serif] text-[9.5px] sm:text-[10.5px] font-bold uppercase tracking-[0.24em] text-[#8A5E2E] mb-0.5"
          >
            Wedding &amp; Reception Venue
          </p>
          <h4
            className="font-['Cormorant_Garamond',serif] text-[27px] sm:text-[32px] font-semibold text-[#4A1016] leading-[1.1]"
          >
            Raja Muthiah Mandram
          </h4>
          <p
            className="font-['Cinzel',serif] text-[9.5px] sm:text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#A06828] mt-1.5"
          >
            Location – Madurai
          </p>
          <address className="not-italic font-['Cormorant_Garamond',serif] text-[14.5px] sm:text-[16px] text-[#4A241A] mt-0.5 leading-snug">
            Melur Main Road, K.K.Nagar, Madurai
          </address>
        </div>
      </div>

      {/* ── Get Directions CTA ── */}
      <div className="mt-5 w-full reveal-cta-pulse reveal-delay-5">
        <a
          href="https://www.google.com/maps/search/?api=1&query=Raja%20Muthiah%20Mandram%2C%20Melur%20Main%20Road%2C%20K.K.Nagar%2C%20Madurai"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-3 w-full px-6 py-3 rounded-[7px] bg-[#531018] border border-[#C5A059]/60 shadow-[0_4px_18px_rgba(74,14,20,0.3)] hover:bg-[#3E0A10] active:scale-[0.98] transition-all group"
          aria-label="Get directions to Raja Muthiah Mandram on Google Maps"
        >
          <span
            className="font-['Cinzel',serif] text-[12.5px] sm:text-[13.5px] font-bold tracking-[0.2em] uppercase text-[#FFF8EB]"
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

    {/* ── Bottom blend into next section ── */}
    <div
      className="absolute bottom-0 inset-x-0 h-20 pointer-events-none"
      style={{ background: 'linear-gradient(to bottom, transparent, #FFEBD2)' }}
      aria-hidden="true"
    />
  </section>
);
