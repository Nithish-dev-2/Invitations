import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MosqueSaveTheDateSection } from './MosqueSaveTheDateSection';
import { WeddingCeremonySection } from './WeddingCeremonySection';
import { NikkahEventSection } from './NikkahEventSection';
import { WEDDING_DATA } from '../data/invitationData';

interface CoupleSplitShutterSectionProps {
  children?: React.ReactNode;
}

export const CoupleSplitShutterSection: React.FC<CoupleSplitShutterSectionProps> = ({ children }) => {
  const shutterPhaseRef = useRef<HTMLDivElement>(null);

  // Tracks shutter split + pause runway (0..120svh of scroll before frosted drawer rises)
  const { scrollYProgress } = useScroll({
    target: shutterPhaseRef,
    offset: ['start start', 'end end'],
  });

  // Shutters slide away vertically
  const topY = useTransform(scrollYProgress, [0, 0.14, 0.56, 1], ['0%', '0%', '-115%', '-115%']);
  const bottomY = useTransform(scrollYProgress, [0, 0.14, 0.56, 1], ['0%', '0%', '115%', '115%']);
  const panelOpacity = useTransform(scrollYProgress, [0.53, 0.61], [1, 0]);

  // Golden seam light beam illuminates as the panels begin parting
  const seamGlow = useTransform(scrollYProgress, [0.13, 0.25, 0.42], [0, 1, 0]);

  // Subtle zoom clarity on the underlying revealed date page
  const contentScale = useTransform(scrollYProgress, [0.14, 0.56], [0.985, 1]);

  // Pointer events on shutters: disabled once fully open
  const panelPointerEvents = useTransform(scrollYProgress, (val) => (val >= 0.56 ? 'none' : 'auto'));

  // Tapping anywhere on the closed card smoothly auto-scrolls to unveil the Save The Date section
  const handleTapToOpen = () => {
    if (shutterPhaseRef.current) {
      const rect = shutterPhaseRef.current.getBoundingClientRect();
      const totalScrollRange = rect.height - window.innerHeight;
      const targetScrollY = window.scrollY + rect.top + totalScrollRange * 0.74;
      window.scrollTo({
        top: targetScrollY,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="couple-shutter"
      className="relative w-full -mt-[1px] select-none bg-[#080607]"
    >
      {/* Absolute scroll measurement tracker covering sticky pin + runway spacer */}
      <div
        ref={shutterPhaseRef}
        className="absolute top-0 inset-x-0 h-[220svh] pointer-events-none"
        aria-hidden="true"
      />

      {/* ── CHILD 1: STICKY STAGE (Pins MosqueSaveTheDateSection + Shutters behind the frosted drawer) ── */}
      <div className="sticky top-0 w-full h-[100svh] min-h-[640px] overflow-hidden z-10 bg-[#080607]">
        {/* Revealed Mosque Save The Date Portrait */}
        <motion.div
          style={{ scale: contentScale }}
          className="absolute inset-0 w-full h-full z-10 overflow-hidden"
        >
          {children ? children : <MosqueSaveTheDateSection />}
        </motion.div>

        {/* Golden Seam Light Beam */}
        <motion.div
          style={{ opacity: seamGlow }}
          className="absolute top-1/2 left-0 right-0 h-[2px] -translate-y-1/2 z-[25] pointer-events-none bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent shadow-[0_0_28px_rgba(212,175,55,0.95)]"
        />

        {/* Top Shutter Panel (THE GROOM, Dr. Shafeeq, Family & House, Top Monogram) */}
        <motion.div
          style={{ y: topY, opacity: panelOpacity, pointerEvents: panelPointerEvents }}
          onClick={handleTapToOpen}
          className="absolute top-0 inset-x-0 h-1/2 bg-[#080607] z-30 overflow-hidden flex flex-col items-center justify-center cursor-pointer will-change-transform shadow-[0_20px_45px_rgba(0,0,0,0.98)]"
          aria-label="The Groom - Dr. Shafeeq (Tap to open)"
        >
          <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-[#0F0D0C]/70 to-transparent pointer-events-none z-[15]" />

          <div className="relative w-full max-w-[480px] h-full flex flex-col items-center justify-center px-4 pb-3 sm:pb-4 pt-3 sm:pt-4 z-10">
            <div className="flex items-center justify-center gap-3.5 sm:gap-5 w-full">
              <span className="w-8 sm:w-14 h-[1px] bg-gradient-to-r from-transparent to-white/45" />
              <span className="font-cinzel text-[11px] sm:text-[12.5px] uppercase tracking-[0.40em] text-[#DDD6CE] font-medium">
                THE GROOM
              </span>
              <span className="w-8 sm:w-14 h-[1px] bg-gradient-to-r from-white/45 to-transparent" />
            </div>

            <h2 className="font-cormorant text-[clamp(2.75rem,8.2vw,3.9rem)] text-white font-normal tracking-wide leading-[1.08] mt-3 sm:mt-4 drop-shadow-[0_4px_18px_rgba(0,0,0,0.95)] select-none">
              {WEDDING_DATA.groom.fullName}
            </h2>

            <div className="flex flex-col items-center justify-center text-center mt-3 sm:mt-4 space-y-1.5 sm:space-y-2">
              <p className="font-cormorant text-[clamp(16px,4.0vw,19px)] text-[#EDE3DA] tracking-wider italic font-normal">
                S/o Aboobacker Sidhik
              </p>
              <p className="font-cinzel text-[clamp(9px,2.1vw,11px)] text-[#B0A59A] tracking-[0.18em] sm:tracking-[0.22em] uppercase font-medium">
                Kulangarakkattil House, Biyyam, Edappal
              </p>
            </div>
          </div>

          <div className="absolute bottom-0 inset-x-0 w-full flex items-end justify-center z-20 pointer-events-none">
            <span className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-white/45" />
            <div className="w-28 sm:w-32 h-14 sm:h-16 flex items-end justify-center shrink-0">
              <img
                src="/invitation-12/assets/curtain/monogram_top.png"
                alt="SA Monogram Top"
                className="w-full h-auto object-contain object-bottom select-none pointer-events-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
                loading="eager"
              />
            </div>
            <span className="flex-1 h-[1px] bg-gradient-to-r from-white/45 via-white/20 to-transparent" />
          </div>
        </motion.div>

        {/* Bottom Shutter Panel (Bottom Monogram, THE BRIDE, Amal Diya, Family & House) */}
        <motion.div
          style={{ y: bottomY, opacity: panelOpacity, pointerEvents: panelPointerEvents }}
          onClick={handleTapToOpen}
          className="absolute bottom-0 inset-x-0 h-1/2 bg-[#080607] z-30 overflow-hidden flex flex-col items-center justify-center cursor-pointer will-change-transform shadow-[0_-20px_45px_rgba(0,0,0,0.98)]"
          aria-label="The Bride - Amal Diya (Tap to open)"
        >
          <div className="absolute top-0 inset-x-0 w-full flex items-start justify-center z-20 pointer-events-none">
            <span className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-white/45" />
            <div className="w-28 sm:w-32 h-14 sm:h-16 flex items-start justify-center shrink-0">
              <img
                src="/invitation-12/assets/curtain/monogram_bottom.png"
                alt="SA Monogram Bottom"
                className="w-full h-auto object-contain object-top select-none pointer-events-none drop-shadow-[0_-2px_8px_rgba(0,0,0,0.9)]"
                loading="eager"
              />
            </div>
            <span className="flex-1 h-[1px] bg-gradient-to-r from-white/45 via-white/20 to-transparent" />
          </div>

          <div className="relative w-full max-w-[480px] h-full flex flex-col items-center justify-center px-4 pt-3 sm:pt-4 pb-3 sm:pb-4 z-10">
            <div className="flex items-center justify-center gap-3.5 sm:gap-5 w-full">
              <span className="w-8 sm:w-14 h-[1px] bg-gradient-to-r from-transparent to-white/45" />
              <span className="font-cinzel text-[11px] sm:text-[12.5px] uppercase tracking-[0.40em] text-[#DDD6CE] font-medium">
                THE BRIDE
              </span>
              <span className="w-8 sm:w-14 h-[1px] bg-gradient-to-r from-white/45 to-transparent" />
            </div>

            <h2 className="font-cormorant text-[clamp(2.75rem,8.2vw,3.9rem)] text-white font-normal tracking-wide leading-[1.08] mt-3 sm:mt-4 drop-shadow-[0_4px_18px_rgba(0,0,0,0.95)] select-none">
              {WEDDING_DATA.bride.fullName}
            </h2>

            <div className="flex flex-col items-center justify-center text-center mt-3 sm:mt-4 space-y-1.5 sm:space-y-2">
              <p className="font-cormorant text-[clamp(16px,4.0vw,19px)] text-[#EDE3DA] tracking-wider italic font-normal">
                D/o Muhammed Haneefa (bAsHi)
              </p>
              <p className="font-cinzel text-[clamp(8.5px,2.0vw,10.5px)] text-[#C2B7AC] tracking-[0.16em] uppercase font-normal">
                Mother: Shahina &nbsp;&bull;&nbsp; Brother: Aloof
              </p>
              <p className="font-cinzel text-[clamp(9px,2.1vw,11px)] text-[#B0A59A] tracking-[0.18em] sm:tracking-[0.22em] uppercase font-medium">
                Palliparambil House, Kizhuppillikra
              </p>
            </div>
          </div>

          <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-[#0F0D0C]/70 to-transparent pointer-events-none z-[15]" />
        </motion.div>
      </div>

      {/* ── CHILD 2: RUNWAY SPACER (Gives smooth scroll reveal & pause on MosqueSaveTheDateSection) ── */}
      <div className="w-full h-[120svh] pointer-events-none" aria-hidden="true" />

      {/* ── CHILD 3: UNIFIED FROSTED GLASS DRAWER (Wedding Ceremony + The Nikkah with ZERO cut line) ── */}
      <div
        id="wedding-ceremony-drawer"
        className="relative z-[35] w-full rounded-t-[32px] sm:rounded-t-[40px] shadow-[0_-30px_70px_rgba(0,0,0,0.82)] border-t border-white/15 bg-[#1B1719]/82 backdrop-blur-2xl"
      >
        <WeddingCeremonySection />
        <NikkahEventSection />
      </div>
    </section>
  );
};

export default CoupleSplitShutterSection;
