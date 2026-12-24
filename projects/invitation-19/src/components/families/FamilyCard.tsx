/**
 * FamilyCard.tsx
 * Reusable segmented wedding card displaying the authentic ornate frame artwork
 * (`families-card-groom.webp` or `families-card-bride.webp`) without distorting
 * corners, draped maroon silk, golden tassels, or empty nameplate:
 *  - Top Band (0..630): locks corners, silk drape, tassel & top maroon nameplate
 *  - Middle Band (630..680): pure straight gold side rails + smooth cream parchment
 *  - Bottom Band (680..end): bottom draped silk corner & double bottom gold borders
 * GSAP animates only outer card entrance; Framer Motion staggers inner text cleanly.
 */
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap, prefersReducedMotion } from '../../gsap';
import { FamilyDetails, type FamilyMemberDetails } from './FamilyDetails';
import './FamiliesSection.css';

interface FamilyCardProps {
  side: 'groom' | 'bride';
  titleEn: string;
  imageSrc: string;
  imageAlt: string;
  nativeWidth: number;
  nativeHeight: number;
  details: FamilyMemberDetails;
  entranceDelay?: number;
}

const TOP_CROP_H = 630;
const MID_CROP_H = 50; // y=630..680 pure uniform vertical rails + cream parchment

export const FamilyCard: React.FC<FamilyCardProps> = ({
  side,
  titleEn,
  imageSrc,
  imageAlt,
  nativeWidth,
  nativeHeight,
  details,
  entranceDelay = 0,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = prefersReducedMotion();
  const [contentVisible, setContentVisible] = useState(reducedMotion);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || reducedMotion) {
      setContentVisible(true);
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.78,
          delay: entranceDelay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
            onEnter: () => setContentVisible(true),
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [entranceDelay, reducedMotion]);

  const botCropH = nativeHeight - (TOP_CROP_H + MID_CROP_H);

  return (
    <article
      ref={cardRef}
      data-side={side}
      aria-label={`${titleEn} — ${details.fullName}`}
      className="relative mx-auto flex w-[94%] max-w-[445px] flex-col items-center select-none"
      style={{
        minHeight: 'clamp(300px, 79vw, 370px)',
      }}
    >
      {/* ── Segmented Native Artwork Layers (zero extra CSS borders, radii, or shadows) ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex flex-col"
      >
        {/* Top Band: Floral Corners, Draped Silk, Full Tassel & Empty Maroon Nameplate */}
        <svg
          viewBox={`0 0 ${nativeWidth} ${TOP_CROP_H}`}
          preserveAspectRatio="xMidYMin meet"
          className="block w-full shrink-0"
          role="img"
          aria-label={imageAlt}
        >
          <image
            href={imageSrc}
            x="0"
            y="0"
            width={nativeWidth}
            height={nativeHeight}
          />
        </svg>

        {/* Middle Expandable Band: Straight Side Gold Rails & Cream Parchment Only */}
        <svg
          viewBox={`0 ${TOP_CROP_H} ${nativeWidth} ${MID_CROP_H}`}
          preserveAspectRatio="none"
          className="-my-[1.5px] block w-full flex-1"
        >
          <image
            href={imageSrc}
            x="0"
            y="0"
            width={nativeWidth}
            height={nativeHeight}
          />
        </svg>

        {/* Bottom Band: Draped Corner Silk & Bottom Ornate Gold Frame */}
        <svg
          viewBox={`0 ${TOP_CROP_H + MID_CROP_H} ${nativeWidth} ${botCropH}`}
          preserveAspectRatio="xMidYMax meet"
          className="block w-full shrink-0"
        >
          <image
            href={imageSrc}
            x="0"
            y="0"
            width={nativeWidth}
            height={nativeHeight}
          />
        </svg>
      </div>

      {/* Top-band locked Nameplate Title Overlay (`y = 1.2%..12.9%` of card -> inside top frame) */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-20"
        style={{ aspectRatio: `${nativeWidth} / ${TOP_CROP_H}` }}
      >
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 4 }}
          animate={contentVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 4 }}
          transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : 0.08 }}
          className="absolute inset-x-[26%] top-[1.8%] flex h-[20.8%] items-center justify-center px-2 text-center"
        >
          <h3 className="whitespace-nowrap font-['Cormorant_Garamond',serif] text-[clamp(13.5px,3.6vw,17px)] font-bold leading-none tracking-[0.03em] text-[#FFF0CE] [text-shadow:0_1px_4px_rgba(32,4,6,0.9)]">
            <span>{titleEn}</span>
          </h3>
        </motion.div>
      </div>

      {/* One-shot subtle masked gold shimmer across card borders upon entrance */}
      <div
        aria-hidden="true"
        className={`family-card-glint z-15 ${contentVisible ? 'is-active' : ''}`}
      />

      {/* Foreground Cream Parchment Content Area (strictly padded clear of silk & tassels) */}
      <div className="relative z-10 flex w-full flex-1 flex-col items-center justify-center px-[9.5%] pt-[clamp(40px,10.5vw,50px)] pb-[clamp(62px,16.5vw,76px)]">
        <FamilyDetails
          details={details}
          visible={contentVisible}
          reducedMotion={reducedMotion}
        />
      </div>
    </article>
  );
};
