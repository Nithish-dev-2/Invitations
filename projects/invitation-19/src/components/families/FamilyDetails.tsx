/**
 * FamilyDetails.tsx
 * Reusable bilingual family lineage hierarchy inside a FamilyCard:
 * - Member Full Name & Qualification
 * - Tamil Name
 * - Gold divider
 * - Grandparents Relationship & Names
 * - Gold divider
 * - Parents Relationship & Names
 * Animated smoothly with staggered Framer Motion opacity/translation once card enters.
 */
import React from 'react';
import { motion } from 'framer-motion';
import { DecorativeDivider } from './DecorativeDivider';

export interface FamilyMemberDetails {
  fullName: string;
  qualification: string;
  tamilName: string;
  grandparentRelation: string;
  grandparents: string[];
  parentRelation: string;
  parents: string;
}

interface FamilyDetailsProps {
  details: FamilyMemberDetails;
  visible: boolean;
  reducedMotion?: boolean;
}

export const FamilyDetails: React.FC<FamilyDetailsProps> = ({
  details,
  visible,
  reducedMotion = false,
}) => {
  const ease = [0.22, 1, 0.36, 1] as const;
  const dur = reducedMotion ? 0 : 0.52;
  const dy = reducedMotion ? 0 : 9;

  return (
    <div className="flex w-full flex-col items-center text-center">
      {/* 1. Groom / Bride Full Name + Qualification + Tamil Name */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: dy }}
        animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: dy }}
        transition={{ duration: dur, delay: reducedMotion ? 0 : 0.14, ease }}
        className="flex w-full flex-col items-center"
      >
        <h3 className="px-[4%] font-['Cormorant_Garamond',serif] text-[clamp(18.5px,5.55vw,26px)] font-bold leading-tight tracking-[0.01em] text-[#3B0308] [text-shadow:0_0.5px_0_rgba(255,248,232,0.75)]">
          {details.fullName}{' '}
          <span className="font-['Cinzel',serif] text-[clamp(9.8px,2.85vw,13px)] font-bold tracking-[0.06em] text-[#8C5312]">
            ({details.qualification})
          </span>
        </h3>
        <p className="tamil mt-1 whitespace-nowrap text-[clamp(9.2px,2.88vw,13.8px)] font-bold leading-snug text-[#5C060D]">
          {details.tamilName}
        </p>
      </motion.div>

      <DecorativeDivider
        variant="card"
        visible={visible}
        reducedMotion={reducedMotion}
        delay={reducedMotion ? 0 : 0.22}
        className="my-2.5"
      />

      {/* 2. Grandparents Details */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: dy }}
        animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: dy }}
        transition={{ duration: dur, delay: reducedMotion ? 0 : 0.28, ease }}
        className="flex flex-col items-center px-[2%]"
      >
        <p className="font-['Cormorant_Garamond',serif] text-[clamp(14px,3.65vw,16px)] font-bold italic tracking-[0.03em] text-[#5C060D]">
          {details.grandparentRelation}
        </p>
        <div className="mt-1 space-y-0.5">
          {details.grandparents.map((gp, idx) => (
            <p
              key={idx}
              className="font-['Cormorant_Garamond',serif] text-[clamp(13.5px,3.5vw,15.5px)] font-semibold leading-[1.36] text-[#2A1107]"
            >
              {gp}
            </p>
          ))}
        </div>
      </motion.div>

      <DecorativeDivider
        variant="card"
        visible={visible}
        reducedMotion={reducedMotion}
        delay={reducedMotion ? 0 : 0.36}
        className="my-2.5"
      />

      {/* 3. Parents Details */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: dy }}
        animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: dy }}
        transition={{ duration: dur, delay: reducedMotion ? 0 : 0.42, ease }}
        className="flex flex-col items-center px-[1%]"
      >
        <p className="font-['Cormorant_Garamond',serif] text-[clamp(14px,3.65vw,16px)] font-bold italic tracking-[0.03em] text-[#5C060D]">
          {details.parentRelation}
        </p>
        <p className="mt-0.5 font-['Cormorant_Garamond',serif] text-[clamp(15.5px,4.05vw,18px)] font-bold leading-snug text-[#3B0308] [text-shadow:0_0.5px_0_rgba(255,248,232,0.7)]">
          {details.parents}
        </p>
      </motion.div>
    </div>
  );
};
