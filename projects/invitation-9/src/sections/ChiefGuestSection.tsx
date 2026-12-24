import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const ChiefGuestSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const luxuryEase = [0.16, 1, 0.3, 1] as const;

  return (
    <section
      id="chief-guest"
      className="relative w-full bg-[#FAF6EE] text-[#0A261C] overflow-hidden select-none"
    >
      {/* Soft top edge fade for seamless continuity with preceding section */}
      <div className="absolute top-0 inset-x-0 h-6 xs:h-8 bg-gradient-to-b from-[#FAF6EE] via-[#FAF6EE]/60 to-transparent pointer-events-none z-15" />

      {/* ================= SHARED POSITIONING CONTAINER (964:1632 NATURAL RATIO) ================= */}
      {/* Centers composition with max-width ~520px on desktop, scaling background, portrait, and typography together */}
      <div className="relative w-full max-w-[520px] mx-auto aspect-[964/1632] overflow-hidden flex flex-col justify-between">
        {/* ================= LAYER 1: NATURAL 964:1632 BACKDROP IMAGE ================= */}
        {/* Preserves the entire arch, gold framing, palm fronds, and armchair without stretching or cropping */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.1, ease: luxuryEase }}
          className="absolute inset-0 w-full h-full pointer-events-none z-0"
        >
          <img decoding="async"
            src="/invitation-9/images/chief-guest-bg.webp"
            alt="Ivory backdrop with emerald arch and fluted luxury armchair"
            className="w-full h-full object-contain object-center select-none pointer-events-none"
            loading="lazy"
          />
        </motion.div>

        {/* ================= LAYER 2: OVERLAY SEATED GUEST PORTRAIT ================= */}
        {/* Transparent guest cutout positioned over armchair with soft CSS mask blending lower edge */}
        <motion.div
          initial={
            shouldReduceMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 16 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 1.15,
            delay: shouldReduceMotion ? 0 : 0.18,
            ease: luxuryEase,
          }}
          className="absolute pointer-events-none z-10"
          style={{
            width: '92%',
            left: '1.8%',
            top: '23.5%',
          }}
        >
          <img decoding="async"
            src="/invitation-9/images/chief-guest-person.webp"
            alt="Our Chief Guest Arjun Mehra seated on luxury armchair"
            className="w-full h-auto select-none pointer-events-none drop-shadow-[0_10px_24px_rgba(8,30,22,0.18)]"
            style={{
              maskImage:
                'linear-gradient(to bottom, black 0%, black 66%, rgba(0,0,0,0.85) 74%, rgba(0,0,0,0.2) 86%, transparent 94%)',
              WebkitMaskImage:
                'linear-gradient(to bottom, black 0%, black 66%, rgba(0,0,0,0.85) 74%, rgba(0,0,0,0.2) 86%, transparent 94%)',
            }}
            loading="lazy"
          />
        </motion.div>

        {/* ================= LAYER 3: TOP INTRODUCTORY & HEADING TYPOGRAPHY ================= */}
        <motion.div
          initial={
            shouldReduceMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: -14 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.95,
            delay: shouldReduceMotion ? 0 : 0.28,
            ease: luxuryEase,
          }}
          className="absolute top-[4.2%] xs:top-[4.5%] inset-x-0 flex flex-col items-center text-center px-4 pointer-events-none z-20"
        >
          {/* Eyebrow: WITH GREAT PLEASURE in small gold uppercase lettering */}
          <p className="font-montserrat text-[10px] xs:text-[11px] sm:text-[12px] font-semibold tracking-[0.32em] text-[#B38E46] uppercase">
            WITH GREAT PLEASURE
          </p>

          {/* Heading: Our Chief Guest in elegant emerald serif typography with increased vertical gap */}
          <h2 className="font-rosemartin text-[28px] xs:text-[33px] sm:text-[38px] leading-[1.08] font-normal text-[#082F24] tracking-tight whitespace-nowrap text-center mt-2.5 xs:mt-3 sm:mt-3.5">
            Our Chief Guest
          </h2>
        </motion.div>

        {/* ================= LAYER 4: BOTTOM NAME, ROLE & HANDWRITTEN SIGNATURE ================= */}
        {/* Moved further down into ivory area, line above name removed, signature shifted right and slanting upwards */}
        <motion.div
          initial={
            shouldReduceMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 16 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.95,
            delay: shouldReduceMotion ? 0 : 0.38,
            ease: luxuryEase,
          }}
          className="absolute bottom-[1.2%] xs:bottom-[1.5%] sm:bottom-[1.8%] inset-x-0 flex flex-col items-center text-center px-6 pointer-events-none z-20"
        >
          {/* Guest Name in elegant emerald serif typography */}
          <h3 className="font-rosemartin text-[26px] xs:text-[30px] sm:text-[34px] leading-[1.05] font-normal text-[#082F24] tracking-tight whitespace-nowrap -translate-x-20 xs:-translate-x-24 sm:-translate-x-28">
            Arjun Mehra
          </h3>

          {/* Role: ACTOR • RACER in small gold uppercase lettering with vertical gap */}
          <span className="font-montserrat text-[9px] xs:text-[10px] sm:text-[11px] font-semibold tracking-[0.32em] text-[#B38E46] uppercase mt-2.5 xs:mt-3 sm:mt-3.5 whitespace-nowrap -translate-x-20 xs:-translate-x-24 sm:-translate-x-28">
            ACTOR &nbsp;•&nbsp; RACER
          </span>

          {/* Signature shifted to the right and slanting upwards to the right */}
          <div className="flex flex-col items-end self-center translate-x-24 xs:translate-x-28 sm:translate-x-32 mt-1.5 xs:mt-2 -rotate-[6deg] origin-bottom-left">
            <span className="font-signature text-[22px] xs:text-[24px] sm:text-[27px] text-[#0A261C]/90 select-none leading-none tracking-normal">
              Arjun Mehra
            </span>
            <svg
              width="95"
              height="10"
              viewBox="0 0 130 14"
              fill="none"
              className="-mt-1 pointer-events-none"
            >
              <motion.path
                initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 1.0,
                  delay: shouldReduceMotion ? 0 : 0.6,
                  ease: luxuryEase,
                }}
                d="M6 5C38 10 88 10 124 5"
                stroke="#082F24"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ChiefGuestSection;
