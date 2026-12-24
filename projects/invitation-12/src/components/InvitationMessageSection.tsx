import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const InvitationMessageSection: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);

  // Parallax floating depth as the section scrolls into and out of view
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const contentY = useTransform(scrollYProgress, [0.15, 0.5, 0.85], ['26px', '0px', '-26px']);
  const bgScale = useTransform(scrollYProgress, [0.1, 0.9], [1.03, 0.98]);

  return (
    <section
      ref={containerRef}
      id="the-invitation"
      className="relative w-full h-[82svh] min-h-[520px] max-h-[700px] overflow-hidden select-none bg-[#0B0908] flex flex-col items-center justify-center text-center -mt-[1px]"
    >
      {/* ── 1. BACKGROUND: Monochrome Arabesque Arch Frame with subtle parallax depth ── */}
      <motion.div
        style={{ scale: bgScale }}
        className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden will-change-transform"
      >
        <img
          src="/invitation-12/assets/invitation_frame/monochrome_arabesque_arch_frame.png"
          alt="Monochrome Arabesque Arch Frame"
          className="w-full h-full object-cover object-center"
          loading="eager"
        />

        {/* Single continuous, full-width photographic top gradient fade: perfectly seamless blend with zero line cuts */}
        <div
          className="absolute inset-x-0 top-0 h-16 sm:h-20 pointer-events-none z-10"
          style={{
            background:
              'linear-gradient(to bottom, #0B0908 0%, rgba(11, 9, 8, 0.94) 10%, rgba(11, 9, 8, 0.80) 22%, rgba(11, 9, 8, 0.60) 36%, rgba(11, 9, 8, 0.38) 52%, rgba(11, 9, 8, 0.18) 70%, rgba(11, 9, 8, 0.05) 86%, transparent 100%)',
          }}
        />

        {/* Single continuous, full-width photographic bottom gradient fade: perfectly seamless blend with zero line cuts */}
        <div
          className="absolute inset-x-0 bottom-0 h-16 sm:h-20 pointer-events-none z-10"
          style={{
            background:
              'linear-gradient(to top, #080607 0%, rgba(8, 6, 7, 0.94) 10%, rgba(8, 6, 7, 0.80) 22%, rgba(8, 6, 7, 0.60) 36%, rgba(8, 6, 7, 0.38) 52%, rgba(8, 6, 7, 0.18) 70%, rgba(8, 6, 7, 0.05) 86%, transparent 100%)',
          }}
        />
      </motion.div>

      {/* ── 2. CENTER CONTENT: Centered inside carved arabesque frame with balanced, refined gaps ── */}
      <motion.div
        style={{ y: contentY }}
        className="relative z-10 w-full max-w-[320px] sm:max-w-[350px] px-4 flex flex-col items-center text-center my-auto -translate-y-2 sm:-translate-y-2.5 will-change-transform"
      >
        {/* Top 4-petal floral motif */}
        <motion.div
          initial={{ opacity: 0, scale: 0.65, rotate: -25 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-xs text-white/90 mb-1 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
        >
          ❖
        </motion.div>

        {/* Eyebrow Title with letter-spacing tracking reveal */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-cinzel text-[9px] sm:text-[10px] uppercase tracking-[0.34em] text-[#D2C8BC] font-medium drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]"
        >
          THE INVITATION
        </motion.p>

        {/* Elegant quotation mark */}
        <motion.span
          initial={{ opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 0.8, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-cormorant text-2xl sm:text-3xl text-[#C2B7A8]/75 leading-none mt-1.5 mb-0.5 select-none"
        >
          &ldquo;
        </motion.span>

        {/* Main Invitation Prose */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="font-cormorant text-[clamp(1.22rem,4.0vw,1.65rem)] text-white font-normal leading-[1.32] tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]"
        >
          With joyful hearts, we invite you
          <br />
          to join us as we celebrate a
          <br />
          <span className="italic font-normal text-[#FFF5EA]">beautiful beginning.</span>
        </motion.p>

        {/* Intricate Carved Arabesque Rosette Mandala with subtle rotation reveal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.75, rotate: -20 }}
          whileInView={{ opacity: 0.95, scale: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.95, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="w-8 h-7 sm:w-9 sm:h-8 my-2 sm:my-2.5 flex items-center justify-center"
        >
          <img
            src="/invitation-12/assets/invitation_frame/arabesque_rosette_hd.png"
            alt="Arabesque Rosette"
            className="w-full h-full object-contain filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] opacity-90"
            loading="eager"
          />
        </motion.div>

        {/* Subtitle / Blessing */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="font-cormorant text-[clamp(0.85rem,2.8vw,1.02rem)] text-[#D4C9BC] font-normal leading-[1.40] tracking-wide max-w-[250px] sm:max-w-[280px] drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]"
        >
          Your presence and prayers will make
          <br />
          our Nikkah celebration complete.
        </motion.p>
      </motion.div>
    </section>
  );
};

export default InvitationMessageSection;

