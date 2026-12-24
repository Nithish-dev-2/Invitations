import React from 'react';

const FloralDivider = () => (
  <svg
    className="w-64 sm:w-72 h-3.5 mx-auto my-0.5 sm:my-1 text-[#C5A059]"
    viewBox="0 0 280 20"
    fill="none"
    aria-hidden="true"
  >
    {/* Left tapered line: needle-sharp at x=12, meets center ornament at x=124 */}
    <path
      d="M 12,10 C 35,9.6 70,9.3 124,9.2 L 124,10.8 C 70,10.7 35,10.4 12,10 Z"
      fill="currentColor"
    />
    {/* Center Floral Motif */}
    <circle cx="140" cy="10" r="2.2" fill="currentColor" />
    <path d="M140 10 C137 4, 131 4, 128 10 C131 16, 137 16, 140 10 Z" stroke="currentColor" strokeWidth="1.2" />
    <path d="M140 10 C143 4, 149 4, 152 10 C149 16, 143 16, 140 10 Z" stroke="currentColor" strokeWidth="1.2" />
    <path d="M140 10 C138 6, 139 3, 140 1 C141 3, 142 6, 140 10 Z" stroke="currentColor" strokeWidth="1.2" />
    <path d="M140 10 C138 14, 139 17, 140 19 C141 17, 142 14, 140 10 Z" stroke="currentColor" strokeWidth="1.2" />
    {/* Right tapered line: meets center ornament at x=156, needle-sharp at x=268 */}
    <path
      d="M 156,9.2 C 210,9.3 245,9.6 268,10 L 268,10 C 245,10.4 210,10.7 156,10.8 Z"
      fill="currentColor"
    />
  </svg>
);

const DiamondDivider = () => (
  <svg
    className="w-64 sm:w-72 h-4 mx-auto my-1.5 text-[#C5A059]"
    viewBox="0 0 280 20"
    fill="none"
    aria-hidden="true"
  >
    {/* Left tapered line: needle-sharp at x=12, meets center ornament at x=124 */}
    <path
      d="M 12,10 C 35,9.6 70,9.3 124,9.2 L 124,10.8 C 70,10.7 35,10.4 12,10 Z"
      fill="currentColor"
    />
    {/* Center 3 Diamonds */}
    <polygon points="131,8 133,10 131,12 129,10" fill="currentColor" />
    <polygon points="140,5.5 144.5,10 140,14.5 135.5,10" fill="currentColor" />
    <polygon points="149,8 151,10 149,12 147,10" fill="currentColor" />
    {/* Right tapered line: meets center ornament at x=156, needle-sharp at x=268 */}
    <path
      d="M 156,9.2 C 210,9.3 245,9.6 268,10 L 268,10 C 245,10.4 210,10.7 156,10.8 Z"
      fill="currentColor"
    />
  </svg>
);

const RoleBadge = ({ role }: { role: string }) => (
  <svg className="w-44 sm:w-48 h-8 mx-auto my-1" viewBox="0 0 180 32" fill="none" aria-hidden="true">
    {/* Subtle drop shadow */}
    <polygon
      points="14,3 166,3 176,16 166,29 14,29 4,16"
      fill="rgba(50, 8, 14, 0.28)"
      transform="translate(0, 1.5)"
    />
    {/* Main Ribbon Body */}
    <polygon
      points="14,3 166,3 176,16 166,29 14,29 4,16"
      fill="#4A0E17"
      stroke="#C5A059"
      strokeWidth="1"
    />
    {/* Inner Inset Line */}
    <polygon
      points="16,5 164,5 173,16 164,27 16,27 7,16"
      stroke="#D4AF37"
      strokeWidth="0.6"
      strokeOpacity="0.75"
    />
    {/* Text */}
    <text
      x="90"
      y="20.5"
      textAnchor="middle"
      fill="#FFF0D4"
      fontFamily="Cinzel, serif"
      fontWeight="700"
      fontSize="11"
      letterSpacing="0.22em"
    >
      ✦ {role} ✦
    </text>
  </svg>
);

export const ParentsBlessingSection: React.FC = () => {
  return (
    <section
      className="family-story relative w-full overflow-hidden"
      id="parents"
      style={{
        backgroundImage: `url('/invitation-13/Golden Temple Arch Wedding Background.webp')`,
        backgroundPosition: 'center top',
        backgroundSize: '100% 100%',
        backgroundRepeat: 'no-repeat',
        marginTop: 0,
      }}
    >
      {/* ── Full arch area fade: completely hides BG under the arch overlay ── */}
      <div
        className="absolute top-0 inset-x-0 pointer-events-none z-10"
        style={{
          height: '42%',
          background: 'linear-gradient(to bottom, #D5B9A0 0%, #EDE0CC 18%, #F5EBD8 38%, #FAF4EC 58%, rgba(250,244,236,0.85) 78%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* ── Golden Ornamental Arch with Hanging Diyas – mask-reveal animation ── */}
      <div
        className="arch-diya-reveal absolute top-0 inset-x-0 pointer-events-none z-20 w-full select-none"
        aria-hidden="true"
        style={{
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 13%, black 87%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 18%, black 100%)',
          WebkitMaskComposite: 'source-over',
          maskImage: 'linear-gradient(to right, transparent 0%, black 13%, black 87%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 18%, black 100%)',
          maskComposite: 'add',
        }}
      >
        <img
          src="/invitation-13/Golden Ornamental Arch with Hanging Diyas.webp"
          alt=""
          className="w-full h-auto object-contain pointer-events-none select-none drop-shadow-[0_4px_12px_rgba(74,16,22,0.35)]"
        />
      </div>

      <div className="w-full max-w-[380px] mx-auto px-4 text-center pt-0 -mt-6 pb-28 sm:pb-36 flex flex-col items-center relative z-30 box-border">
        {/* Top Header */}
        <header className="mb-4 flex flex-col items-center">
          <p className="reveal-fade-down font-['Cinzel',serif] text-[11px] sm:text-[12px] uppercase tracking-[0.26em] font-semibold text-[#7E5B36] !m-0">
            With the blessings of
          </p>
          <h2 className="reveal-calligraphy reveal-delay-1 font-['Cormorant_Garamond',serif] text-[46px] sm:text-[52px] font-semibold text-[#4A1016] leading-[1.06] tracking-tight !mt-1 !mb-0">
            Our Families
          </h2>
          <div className="reveal-fade-up reveal-delay-2">
            <FloralDivider />
          </div>
          <p className="reveal-fade-up reveal-delay-2 font-['Cormorant_Garamond',serif] italic text-[17px] sm:text-[19px] text-[#2E070D] leading-[1.38] !mt-0 !mb-0">
            With joyful hearts, we invite you to celebrate
            <br />
            our wedding.
          </p>
        </header>

        {/* Groom Profile */}
        <div className="reveal-heritage-left reveal-delay-2 w-full flex flex-col items-center mt-0.5">
          <RoleBadge role="THE GROOM" />
          <h3 className="font-['Cormorant_Garamond',serif] text-[36px] sm:text-[42px] font-semibold text-[#4A1016] leading-tight mt-1.5 mb-0">
            Aathi Rakesh R
          </h3>
          <p className="font-['Cormorant_Garamond',serif] italic text-[15.5px] sm:text-[16.5px] text-[#4A1016] mt-1 mb-1">
            Son of
          </p>
          <p className="font-['Cormorant_Garamond',serif] font-bold text-[18px] sm:text-[19.5px] text-[#1E080B] leading-snug m-0">
            Mr. A.Ramasubbu <span className="font-normal text-[#C5A059] mx-1.5">&amp;</span> Mrs. R.Jeyanthi
          </p>
          <p className="font-['Cormorant_Garamond',serif] text-[14.5px] sm:text-[15.5px] font-semibold text-[#7E5B36] mt-0.5 mb-0">
            Madurai, Tamil Nadu, India
          </p>
        </div>

        {/* Connecting "and" with tapered lines and diamond accents */}
        <div className="reveal-fade-up reveal-delay-3 flex items-center justify-center w-80 sm:w-[340px] mx-auto my-2 sm:my-2.5 text-[#C5A059]" aria-hidden="true">
          <svg className="w-full h-12 sm:h-14" viewBox="0 0 300 52" fill="none">
            {/* Left tapered line: needle-sharp at x=14, meets diamond at x=86 */}
            <path
              d="M 14,26 C 36,25.6 60,25.3 86,25.2 L 86,26.8 C 60,26.7 36,26.4 14,26 Z"
              fill="currentColor"
            />
            {/* Left diamond accent */}
            <polygon points="92,23.5 95,26 92,28.5 89,26" fill="currentColor" />

            {/* Calligraphic “and” matching the parent-section divider reference */}
            <text
              x="150"
              y="40"
              textAnchor="middle"
              fill="#5A121C"
              fontFamily="Great Vibes, cursive"
              fontSize="52"
              fontWeight="400"
            >
              and
            </text>

            {/* Right diamond accent */}
            <polygon points="208,23.5 211,26 208,28.5 205,26" fill="currentColor" />
            {/* Right tapered line: meets diamond at x=208, needle-sharp at x=286 */}
            <path
              d="M 214,25.2 C 240,25.3 264,25.6 286,26 L 286,26 C 264,26.4 240,26.7 214,26.8 Z"
              fill="currentColor"
            />
          </svg>
        </div>

        {/* Bride Profile */}
        <div className="reveal-heritage-right reveal-delay-3 w-full flex flex-col items-center">
          <RoleBadge role="THE BRIDE" />
          <h3 className="font-['Cormorant_Garamond',serif] text-[36px] sm:text-[42px] font-semibold text-[#4A1016] leading-tight mt-1.5 mb-0">
            K. Lalitha Sruthi
          </h3>
          <p className="font-['Cormorant_Garamond',serif] italic text-[15.5px] sm:text-[16.5px] text-[#4A1016] mt-1 mb-1">
            Daughter of
          </p>
          <p className="font-['Cormorant_Garamond',serif] font-bold text-[18px] sm:text-[19.5px] text-[#1E080B] leading-snug m-0">
            Mr. S.Kandasamy @
          </p>
          <p className="font-['Cormorant_Garamond',serif] font-bold text-[18px] sm:text-[19.5px] text-[#1E080B] leading-snug mt-0.5 mb-0">
            Vijayakumar <span className="font-normal text-[#C5A059] mx-1.5">&amp;</span> Mrs. K.Meenakshi
          </p>
          <p className="font-['Cormorant_Garamond',serif] text-[14.5px] sm:text-[15.5px] font-semibold text-[#7E5B36] mt-0.5 mb-0">
            Madurai, Tamil Nadu, India
          </p>
        </div>


      </div>

      {/* ── Bottom blend: arch warm tone fades into wedding section #FFECD4 ── */}
      <div
        className="absolute bottom-0 inset-x-0 pointer-events-none z-20"
        style={{
          height: '100px',
          background: 'linear-gradient(to bottom, transparent 0%, rgba(255,236,212,0.7) 60%, #FFECD4 100%)',
        }}
        aria-hidden="true"
      />
    </section>
  );
};
