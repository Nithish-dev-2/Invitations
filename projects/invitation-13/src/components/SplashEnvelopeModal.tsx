import React, { useState } from 'react';

interface SplashEnvelopeModalProps {
  showSplash: boolean;
  onOpening: () => void;
  onInteractionReady: () => void;
  onOpen: () => void;
}

export const SplashEnvelopeModal: React.FC<SplashEnvelopeModalProps> = ({
  showSplash,
  onOpening,
  onInteractionReady,
  onOpen,
}) => {
  const [isOpening, setIsOpening] = useState(false);

  const openInvitation = () => {
    if (isOpening) return;
    setIsOpening(true);
    onOpening();
    window.setTimeout(onInteractionReady, 760);
    window.setTimeout(onOpen, 1450);
  };

  if (!showSplash) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden transition-all duration-700 ${
        isOpening ? 'bg-transparent pointer-events-none' : 'bg-[#180506]'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Open the wedding invitation"
    >
      {/* Background ambient warm glow behind doors */}
      <div
        className={`absolute inset-0 bg-[#25090a] bg-[radial-gradient(circle_at_50%_50%,rgba(197,160,89,0.22),transparent_70%)] pointer-events-none transition-opacity duration-700 ${
          isOpening ? 'opacity-0' : 'opacity-100'
        }`}
        aria-hidden="true"
      />

      {/* Door and Arch Portal Container - spans edge to edge with zero gaps on top or sides */}
      <div className="relative w-full max-w-md h-full flex items-center justify-center overflow-hidden">
        {/* Left Temple Door Leaf — full screen, rests shifted left, slides further left on open */}
        <div
          className="absolute inset-0 w-full h-full pointer-events-none transition-transform duration-[1300ms] ease-[cubic-bezier(0.76,0,0.24,1)] will-change-transform z-10"
          style={{ transform: isOpening ? 'translateX(-100%)' : 'translateX(-22%)' }}
          aria-hidden="true"
        >
          <img
            src="/invitation-13/temple-door-left.webp"
            alt=""
            className="w-full h-full object-fill"
            fetchPriority="high"
            loading="eager"
          />
        </div>

        {/* Right Temple Door Leaf — full screen, rests shifted right, slides further right on open */}
        <div
          className="absolute inset-0 w-full h-full pointer-events-none transition-transform duration-[1300ms] ease-[cubic-bezier(0.76,0,0.24,1)] will-change-transform z-10"
          style={{ transform: isOpening ? 'translateX(100%)' : 'translateX(22%)' }}
          aria-hidden="true"
        >
          <img
            src="/invitation-13/temple-door-right.webp"
            alt=""
            className="w-full h-full object-fill"
            fetchPriority="high"
            loading="eager"
          />
        </div>

        {/* Golden Temple Arch Frame (z-20 in front of doors) */}
        <div
          className={`absolute inset-0 w-full h-full pointer-events-none z-20 transition-opacity duration-700 ${
            isOpening ? 'opacity-0 delay-700' : 'opacity-100'
          }`}
          aria-hidden="true"
        >
          <img
            src="/invitation-13/golden-temple-arch.webp"
            alt=""
            className="w-full h-full object-fill"
            fetchPriority="high"
            loading="eager"
          />
        </div>

        {/* Center Invitation Content */}
        <div
          className={`relative z-30 w-[88%] max-w-[340px] mx-auto flex flex-col items-center text-center transition-all duration-500 ease-out ${
            isOpening
              ? 'opacity-0 scale-95 -translate-y-4 pointer-events-none'
              : 'opacity-100 scale-100 translate-y-0'
          }`}
        >


          {/* Top Diamond Ornament with Lines: ─── ◇ ─── */}
          <div className="flex items-center justify-center gap-3 w-36 mx-auto mb-3" aria-hidden="true">
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#E8C68A]/80" />
            <span className="text-[#F5D6A0] text-[13px] leading-none select-none drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">◇</span>
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#E8C68A]/80" />
          </div>

          {/* Eyebrow */}
          <p className="font-['Cinzel',serif] text-[11.5px] sm:text-[12.5px] tracking-[0.32em] font-semibold text-[#F5D6A0] uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
            With all our hearts
          </p>

          {/* Middle Divider: ─── ◆ ─── */}
          <div className="flex items-center justify-center gap-2.5 w-28 mx-auto my-3" aria-hidden="true">
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#E8C68A]/80" />
            <span className="text-[#F5D6A0] text-[9px] leading-none select-none drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">◆</span>
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#E8C68A]/80" />
          </div>

          {/* Main Title: You are invited */}
          <h1 className="font-['Cormorant_Garamond',serif] text-[44px] sm:text-[50px] font-semibold text-[#FFFFFF] leading-tight tracking-tight drop-shadow-[0_3px_14px_rgba(0,0,0,1)]">
            You are invited
          </h1>

          {/* Subtitle: to celebrate with us */}
          <p className="font-['Cormorant_Garamond',serif] text-[21px] sm:text-[23px] italic font-normal text-[#F7E2C3] mt-1 drop-shadow-[0_2px_10px_rgba(0,0,0,1)]">
            to celebrate with us
          </p>

          {/* Date: 13 · 12 · 2026 */}
          <p
            className="mt-6 font-['Cinzel',serif] text-[15.5px] sm:text-[17.5px] tracking-[0.26em] font-medium text-[#F5D6A0] flex items-center justify-center gap-3 drop-shadow-[0_2px_10px_rgba(0,0,0,1)]"
            aria-label="13 December 2026"
          >
            <span>13</span>
            <i className="not-italic text-[#FCE9BF] text-[12px]" aria-hidden="true">·</i>
            <span>12</span>
            <i className="not-italic text-[#FCE9BF] text-[12px]" aria-hidden="true">·</i>
            <span>2026</span>
          </p>

          {/* Champagne Gold Metallic Pill Button (Always single line) */}
          <button
            type="button"
            onClick={openInvitation}
            disabled={isOpening}
            className="mt-8 group relative w-auto max-w-[300px] py-2.5 sm:py-3 px-6 sm:px-7 rounded-full bg-gradient-to-r from-[#ECCB8E] via-[#FCE9BF] to-[#DEBA78] shadow-[0_8px_25px_rgba(0,0,0,0.65),0_0_24px_rgba(240,213,157,0.45)] border border-[#FFF2D4]/90 hover:brightness-105 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2.5 sm:gap-3 cursor-pointer whitespace-nowrap"
          >
            <span className="text-[#260C06] text-[10px] sm:text-[11px] font-bold group-hover:rotate-45 transition-transform duration-300 shrink-0">✦</span>
            <span className="font-['Cinzel',serif] text-[12px] sm:text-[13.5px] font-extrabold uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#240B05] drop-shadow-[0_1px_0_rgba(255,255,255,0.4)] whitespace-nowrap">
              Open Invitation
            </span>
            <span className="text-[#260C06] text-[10px] sm:text-[11px] font-bold group-hover:rotate-45 transition-transform duration-300 shrink-0">✦</span>
          </button>
        </div>
      </div>
    </div>
  );
};
