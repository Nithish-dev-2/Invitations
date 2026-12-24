import React from 'react';

export const FooterSection: React.FC = () => {
  return (
    <footer
      className="relative w-full overflow-hidden select-none"
      style={{
        backgroundImage: `url('/invitation-13/ornate-gold-diya-arch-bg.webp')`,
        backgroundPosition: 'center top',
        backgroundSize: '100% 100%',
        backgroundRepeat: 'no-repeat',
        aspectRatio: '1086 / 1448',
      }}
      aria-labelledby="thank-you-title"
    >
      <div className="relative z-10 w-full max-w-[370px] mx-auto px-4 pt-[16%] pb-[29%] flex flex-col items-center justify-center text-center box-border h-full">
        {/* Top 3 Diamonds with Golden Lines */}
        <div className="flex items-center justify-center gap-2 w-32 mx-auto mb-1" aria-hidden="true">
          <span className="h-[0.75px] flex-1 bg-gradient-to-r from-transparent to-[#C5A059]" />
          <div className="flex items-center gap-1.5">
            <span className="text-[#5A101A] text-[8px] leading-none">◆</span>
            <span className="text-[#5A101A] text-[10px] leading-none">◆</span>
            <span className="text-[#5A101A] text-[8px] leading-none">◆</span>
          </div>
          <span className="h-[0.75px] flex-1 bg-gradient-to-l from-transparent to-[#C5A059]" />
        </div>

        {/* Eyebrow */}
        <p className="font-['Cinzel',serif] text-[10.5px] sm:text-[11.5px] uppercase tracking-[0.26em] font-bold text-[#5A101A] !m-0">
          With Grateful Hearts
        </p>

        {/* Main Calligraphy Title: Thank You */}
        <h2
          id="thank-you-title"
          className="font-['Great_Vibes',cursive] text-[52px] sm:text-[62px] font-normal text-[#5A101A] leading-[1.05] tracking-wide my-1"
        >
          Thank You
        </h2>

        {/* Divider below Thank You */}
        <div className="flex items-center justify-center gap-2.5 w-32 mx-auto my-1 text-[#C5A059]" aria-hidden="true">
          <span className="h-[0.75px] flex-1 bg-gradient-to-r from-transparent to-[#C5A059]" />
          <span className="text-[#5A101A] text-[9px]">❖</span>
          <span className="h-[0.75px] flex-1 bg-gradient-to-l from-transparent to-[#C5A059]" />
        </div>

        {/* Blessing Message */}
        <p className="font-['Cormorant_Garamond',serif] font-semibold text-[15px] sm:text-[16.5px] leading-[1.38] text-[#3D141A] max-w-[310px] sm:max-w-[330px] mx-auto !my-1">
          Your presence and blessings will make our celebration truly complete.
        </p>

        {/* Couple Signoff Ribbon Badge */}
        <div className="w-full max-w-[320px] sm:max-w-[340px] mx-auto my-1.5 relative">
          <svg className="w-full h-10" viewBox="0 0 340 42" fill="none" aria-hidden="true">
            <polygon
              points="16,3 324,3 336,21 324,39 16,39 4,21"
              fill="rgba(50, 8, 14, 0.25)"
              transform="translate(0, 1.5)"
            />
            <polygon
              points="16,3 324,3 336,21 324,39 16,39 4,21"
              fill="#4A0E17"
              stroke="#C5A059"
              strokeWidth="1"
            />
            <polygon
              points="18,6 322,6 331,21 322,36 18,36 9,21"
              stroke="#D4AF37"
              strokeWidth="0.65"
              strokeOpacity="0.8"
            />
            <text x="24" y="26" fill="#ECCB8E" fontSize="12">❖</text>
            <text
              x="170"
              y="26"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="Cormorant Garamond, Georgia, serif"
              fontWeight="700"
              fontSize="15.5"
            >
              With love, Aathi Rakesh &amp; Lalitha Sruthi
            </text>
            <text x="306" y="26" fill="#ECCB8E" fontSize="12">❖</text>
          </svg>
        </div>

        {/* Family Welcoming Line */}
        <div className="flex items-center justify-center gap-1.5 mt-0.5 text-[#7E5B36]" aria-hidden="true">
          <span className="text-[#C5A059] text-sm select-none font-serif italic">~</span>
          <p className="font-['Cormorant_Garamond',serif] italic font-semibold text-[15px] sm:text-[16px] text-[#7E5B36] !m-0">
            Our families look forward to welcoming you
          </p>
          <span className="text-[#C5A059] text-sm select-none font-serif italic">~</span>
        </div>
      </div>
    </footer>
  );
};
