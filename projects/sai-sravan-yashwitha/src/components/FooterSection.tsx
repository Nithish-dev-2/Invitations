import React from 'react';

export const FooterSection: React.FC = () => {
  return (
    <>
    <footer
      className="thank-you-footer relative w-full overflow-hidden select-none"
      style={{
        backgroundImage: `url('/ornate-gold-diya-arch-bg.webp')`,
        backgroundPosition: 'center top',
        backgroundSize: '100% 100%',
        backgroundRepeat: 'no-repeat',
        aspectRatio: '1086 / 1448',
      }}
      aria-labelledby="thank-you-title"
    >
      <div className="thank-you-footer__inner relative z-10 w-full max-w-[370px] mx-auto px-4 pt-[16%] pb-[29%] flex flex-col items-center justify-center text-center box-border h-full">
        {/* ── 1. Eyebrow ── */}
        <p className="font-['Cinzel',serif] text-[10px] sm:text-[11px] uppercase tracking-[0.32em] mr-[-0.32em] font-bold text-[#7A3A22] !m-0">
          With Grateful Hearts
        </p>

        {/* ── 2. Title ── */}
        <h2
          id="thank-you-title"
          className="font-['Great_Vibes',cursive] text-[42px] sm:text-[48px] font-normal text-[#5A101A] leading-[1.2] mt-1 mb-0 px-2"
        >
          Thank You
        </h2>

        {/* Fine gold rule */}
        <div className="flex items-center justify-center gap-2.5 w-28 mx-auto mt-1 mb-3" aria-hidden="true">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C5A059]" />
          <span className="w-1.5 h-1.5 rotate-45 bg-[#C5A059]" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C5A059]" />
        </div>

        {/* ── 3. Blessing message ── */}
        <p className="font-['Cormorant_Garamond',serif] italic font-medium text-[16px] sm:text-[17px] leading-[1.45] text-[#3D141A] max-w-[270px] sm:max-w-[300px] mx-auto !m-0">
          Your presence and blessings will make our celebration truly complete.
        </p>

        {/* ── 4. Signature ── */}
        <div className="mt-5 flex flex-col items-center">
          <span className="font-['Cormorant_Garamond',serif] italic text-[15px] text-[#7E5B36] leading-none">
            With love,
          </span>
          <p className="mt-1.5 font-['Cormorant_Garamond',serif] text-[23px] sm:text-[26px] font-semibold text-[#4A0E17] leading-tight !mb-0">
            Aathi <span className="font-normal italic text-[#B08236]">&amp;</span> Sruthi
          </p>
        </div>

        {/* ── 5. Family welcome ── */}
        <p className="mt-4 font-['Cormorant_Garamond',serif] italic font-semibold text-[14.5px] sm:text-[15.5px] text-[#7E5B36] leading-snug text-center !mb-0">
          Our families look forward to welcoming you
        </p>
      </div>
    </footer>
    <footer className="invitation-credit" aria-label="Invitation design credit">
      <a
        href="https://wa.me/918124548133?text=Hi%21%20I%27d%20like%20to%20create%20my%20own%20premium%20digital%20invitation"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span>Made with love by <strong>Zubizoart</strong></span>
      </a>
    </footer>
    </>
  );
};
