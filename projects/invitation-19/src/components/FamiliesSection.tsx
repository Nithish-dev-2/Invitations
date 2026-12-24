/**
 * FamiliesSection.tsx — Our Families Section (Bilingual, Vertical Luxury Stationery)
 * Features the finalized Maroon Temple Wedding Invitation Backdrop (top hanging jasmine
 * & bells preserved untouched, extendable warm gold center parchment, fixed temple landscape
 * at bottom) and stacked reusable Groom & Bride ornate FamilyCard frames.
 */
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap, prefersReducedMotion } from '../gsap';
import { ASSETS, COUPLE, FAMILIES } from '../weddingDetails';
import { FamilyCard } from './families/FamilyCard';
import { DecorativeDivider } from './families/DecorativeDivider';
import type { FamilyMemberDetails } from './families/FamilyDetails';

const GROOM_DETAILS: FamilyMemberDetails = {
  fullName: COUPLE.groom.name,
  qualification: COUPLE.groom.qualification,
  tamilName: `${COUPLE.groom.titleTa} ${COUPLE.groom.nameTa}`,
  grandparentRelation: FAMILIES.groom.lineageRelationEn,
  grandparents: FAMILIES.groom.grandparentsEn,
  parentRelation: 'Son of',
  parents: FAMILIES.groom.parentsEn,
};

const BRIDE_DETAILS: FamilyMemberDetails = {
  fullName: COUPLE.bride.name,
  qualification: COUPLE.bride.qualification,
  tamilName: `${COUPLE.bride.titleTa} ${COUPLE.bride.nameTa}`,
  grandparentRelation: FAMILIES.bride.lineageRelationEn,
  grandparents: FAMILIES.bride.grandparentsEn,
  parentRelation: 'Daughter of',
  parents: FAMILIES.bride.parentsEn,
};

export const FamiliesSection: React.FC = () => {
  const headingRef = useRef<HTMLDivElement>(null);
  const blessingRef = useRef<HTMLDivElement>(null);
  const reducedMotion = prefersReducedMotion();
  const [headingVisible, setHeadingVisible] = useState(reducedMotion);
  const [blessingVisible, setBlessingVisible] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setHeadingVisible(true);
      setBlessingVisible(true);
      return;
    }

    const ctx = gsap.context(() => {
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headingRef.current,
              start: 'top 86%',
              once: true,
              onEnter: () => setHeadingVisible(true),
            },
          }
        );
      }

      if (blessingRef.current) {
        gsap.fromTo(
          blessingRef.current,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: blessingRef.current,
              start: 'top 90%',
              once: true,
              onEnter: () => setBlessingVisible(true),
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="families"
      aria-label="Our Families — Groom and Bride Lineage"
      className="blend-soft relative isolate flex w-full justify-center overflow-hidden bg-[#46020a]"
    >
      {/* Desktop/Tablet wide ambient backdrop preserving centered invitation aesthetic */}
      <img
        src={ASSETS.familiesBg}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 -z-10 h-full w-full scale-110 object-cover blur-2xl brightness-75"
      />

      {/* Centered mobile-first vertical invitation column (max-w-[30rem]) */}
      <div
        className="relative flex w-full max-w-[30rem] shrink-0 flex-col items-center overflow-hidden"
        style={{
          minHeight: 'min(177.68vw, 853px)',
          background:
            'linear-gradient(180deg, #4E030C 0%, #F4CE95 28%, #FCE1B2 52%, #F5CC91 82%, #FCD281 100%)',
        }}
      >
        {/* Seamless Extended Center Parchment Texture Layer (from plain mid-zone y=560..1240 of backdrop) */}
        <svg
          aria-hidden="true"
          viewBox="0 560 941 680"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <image
            href={ASSETS.familiesBg}
            x="0"
            y="0"
            width="941"
            height="1672"
          />
        </svg>

        {/* Top Fixed-Aspect Backdrop Anchor: Preserves Hanging Jasmine, Mango Leaves & Bells */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 w-full overflow-hidden"
          style={{
            aspectRatio: '941 / 1672',
            WebkitMaskImage:
              'linear-gradient(to bottom, #000 0%, #000 28%, rgba(0,0,0,0.45) 36%, transparent 44%)',
            maskImage:
              'linear-gradient(to bottom, #000 0%, #000 28%, rgba(0,0,0,0.45) 36%, transparent 44%)',
          }}
        >
          <img
            src={ASSETS.familiesBg}
            alt="Carved temple arch with hanging mango leaves, jasmine garlands, bells, and warm parchment"
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
        </div>

        {/* Bottom Temple Landscape Anchor blends directly in warm golden parchment into Details */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 w-full overflow-hidden"
          style={{
            aspectRatio: '941 / 1672',
            WebkitMaskImage:
              'linear-gradient(to top, #000 0%, #000 18%, rgba(0,0,0,0.5) 26%, transparent 35%)',
            maskImage:
              'linear-gradient(to top, #000 0%, #000 18%, rgba(0,0,0,0.5) 26%, transparent 35%)',
          }}
        >
          <img
            src={ASSETS.familiesBg}
            alt="South Indian temple gopuram and reflection water tank"
            loading="lazy"
            className="h-full w-full object-cover object-bottom"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-28 bg-gradient-to-b from-transparent via-[#fce1ad]/65 to-[#fde8be]"
        />

        {/* ── Foreground Vertical Flow ─────────────────────────────────────── */}
        <div className="relative z-10 flex w-full flex-col items-center px-[3%] pb-[clamp(142px,35vw,176px)] pt-[clamp(138px,33.5vw,166px)]">
          {/* 1. Section Heading (no background box) */}
          <div ref={headingRef} className="flex flex-col items-center text-center">
            <motion.p
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={headingVisible ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.45 }}
              className="font-['Cinzel',serif] text-[clamp(10.5px,2.8vw,12.5px)] font-semibold uppercase tracking-[0.28em] text-[#780D16]"
            >
              WITH BLESSINGS &amp; LOVE
            </motion.p>

            <motion.h2
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={headingVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : 0.08 }}
              className="font-alex-brush mt-1 px-2 text-[clamp(40px,10.8vw,48px)] font-normal leading-[1.08] tracking-[0.01em] text-[#50070C] [text-shadow:0_1px_0_rgba(255,244,218,0.65)]"
            >
              Our Families
            </motion.h2>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={headingVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.16 }}
              className="tamil mt-1 text-[clamp(16px,4.2vw,18px)] font-semibold leading-snug text-[#780D16]"
            >
              எங்கள் குடும்பத்தினர்
            </motion.p>

            <DecorativeDivider
              variant="heading"
              visible={headingVisible}
              reducedMotion={reducedMotion}
              delay={reducedMotion ? 0 : 0.24}
              className="mt-3"
            />
          </div>

          {/* 2. Stacked Family Cards (Always vertical, even on desktop) */}
          <div className="mt-5 flex w-full flex-col items-center">
            <FamilyCard
              side="groom"
              titleEn="Groom's Family"
              imageSrc={ASSETS.familiesGroomCard}
              imageAlt="Ornate maroon and gold silk-draped Groom's Family stationery frame"
              nativeWidth={1447}
              nativeHeight={1087}
              details={GROOM_DETAILS}
              entranceDelay={0}
            />

            {/* Traditional Golden Kolam Separator Between Cards */}
            <DecorativeDivider
              variant="kolam"
              visible={headingVisible}
              reducedMotion={reducedMotion}
              delay={reducedMotion ? 0 : 0.3}
              className="my-0.5"
            />

            <FamilyCard
              side="bride"
              titleEn="Bride's Family"
              imageSrc={ASSETS.familiesBrideCard}
              imageAlt="Ornate burgundy and gold silk-draped Bride's Family stationery frame"
              nativeWidth={1448}
              nativeHeight={1086}
              details={BRIDE_DETAILS}
              entranceDelay={0.12}
            />
          </div>

          {/* 3. Final Tamil Blessing Above Temple Landscape */}
          <div
            ref={blessingRef}
            className="mt-6 flex max-w-[330px] flex-col items-center px-3 text-center"
          >
            <p className="tamil text-[clamp(14px,3.7vw,16px)] font-semibold leading-[1.75] text-[#50070C]">
              தங்கள் மேலான நல்வாழ்த்தை அன்புடன் எதிர்நோக்குகிறோம்.
            </p>
            <DecorativeDivider
              variant="blessing"
              visible={blessingVisible}
              reducedMotion={reducedMotion}
              delay={reducedMotion ? 0 : 0.15}
              className="mt-2.5"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
