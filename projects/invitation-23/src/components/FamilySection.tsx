import React from 'react';

export const FAMILY_SECTION_CONTENT = {
  heading: 'Our Families',
  subtitle: 'With the love and blessings of our families',
  groom: {
    label: "Groom's Family",
    name: 'Adam',
    relation: 'Son of',
    fatherName: 'Mr. David Mitchell',
    motherName: 'Mrs. Sarah Mitchell',
  },
  bride: {
    label: "Bride's Family",
    name: 'Eve',
    relation: 'Daughter of',
    fatherName: 'Mr. Thomas Jacob',
    motherName: 'Mrs. Miriam Jacob',
  },
} as const;

export interface FamilyCardRefs {
  headerGroupRef: React.RefObject<HTMLDivElement | null>;
  cardWrapperRef: React.RefObject<HTMLDivElement | null>;
  cardSurfaceRef: React.RefObject<HTMLDivElement | null>;
  cardContentRef: React.RefObject<HTMLDivElement | null>;
  crossRef?: React.RefObject<HTMLDivElement | null>;
  groomBlockRef?: React.RefObject<HTMLDivElement | null>;
  dividerRef?: React.RefObject<HTMLDivElement | null>;
  brideBlockRef?: React.RefObject<HTMLDivElement | null>;
}

interface FamilySectionProps {
  /** Ref bindings driven by the shared GSAP ScrollTrigger transition timeline. */
  cardRefs?: FamilyCardRefs;
  /** When true, renders the static reduced-motion fallback view over the sunlit garden gate painting. */
  reducedMotionFallback?: boolean;
  /** Optional full-bleed background image URL for reduced-motion standalone fallback. */
  fallbackBgSrc?: string;
}

const FAMILY_ARCH_FRAME_SRC = '/invitation-23/images/family/ornate-floral-plaque.webp';

/** Subtle wine-burgundy heart divider between "Our Families" and subtitle. */
const HeaderHeartRule: React.FC = () => (
  <div aria-hidden="true" className="my-[0.34vh] flex items-center justify-center gap-2.5">
    <span className="h-px w-[clamp(30px,10cqw,48px)] bg-gradient-to-r from-transparent to-[#6b162d]/65" />
    <svg viewBox="0 0 14 12" fill="none" className="h-[11px] w-[13px] shrink-0">
      <path
        d="M7 11C6.75 11 6.52 10.9 6.35 10.74C3.62 8.22 0.9 5.75 0.9 3.22C0.9 1.66 2.15 0.55 3.68 0.55C4.68 0.55 5.62 1.04 6.22 1.82L7 2.68L7.78 1.82C8.38 1.04 9.32 0.55 10.32 0.55C11.85 0.55 13.1 1.66 13.1 3.22C13.1 5.75 10.38 8.22 7.65 10.74C7.48 10.9 7.25 11 7 11Z"
        stroke="#6B102B"
        strokeWidth="1.15"
        fill="rgba(255, 240, 244, 0.45)"
      />
    </svg>
    <span className="h-px w-[clamp(30px,10cqw,48px)] bg-gradient-to-l from-transparent to-[#6b162d]/65" />
  </div>
);

/** Coordinates anchored to exact painted regions inside `ornate-floral-plaque.webp` (908 x 1295). */
interface PlaqueSlotCoords {
  bannerTop: string;
  bannerXInset: string;
  nameTop: string;
  nameXInset: string;
  relationTop: string;
  relationWidth: string;
  parentsTop: string;
}

const GROOM_PLAQUE_COORDS: PlaqueSlotCoords = {
  bannerTop: '22.9%',
  bannerXInset: 'inset-x-[17%]',
  nameTop: '32.0%',
  nameXInset: 'inset-x-[24%]',
  relationTop: '38.8%',
  relationWidth: 'w-[46cqw]',
  parentsTop: '45.4%',
};

const BRIDE_PLAQUE_COORDS: PlaqueSlotCoords = {
  bannerTop: '61.0%',
  bannerXInset: 'inset-x-[21%]',
  nameTop: '69.6%',
  nameXInset: 'inset-x-[29%]',
  relationTop: '76.2%',
  relationWidth: 'w-[42cqw]',
  parentsTop: '82.9%',
};

/** Centered typography block mapped onto the pre-painted blush banner, sprig frame, and parchment panel. */
const FamilyPlaqueBlock: React.FC<{
  blockRef?: React.RefObject<HTMLDivElement | null>;
  label: string;
  name: string;
  relation: string;
  fatherName: string;
  motherName: string;
  coords: PlaqueSlotCoords;
}> = ({ blockRef, label, name, relation, fatherName, motherName, coords }) => (
  <div ref={blockRef} className="pointer-events-none absolute inset-0 text-center">
    {/* Upper or lower blush ribbon banner caption */}
    <div
      className={`absolute ${coords.bannerXInset} flex -translate-y-1/2 items-center justify-center`}
      style={{ top: coords.bannerTop }}
    >
      <p
        className="m-0 whitespace-nowrap font-[family-name:var(--font-cinzel)] font-bold uppercase text-[#5E1220] pl-[0.13em]"
        style={{
          fontSize: '3.45cqw',
          letterSpacing: '0.13em',
          lineHeight: 1.05,
          textShadow: '0 1px 0 rgba(255, 248, 244, 0.72)',
        }}
      >
        {label}
      </p>
    </div>

    {/* Calligraphic name centered cleanly between the painted olive sprigs */}
    <div
      className={`absolute ${coords.nameXInset} flex -translate-y-1/2 items-center justify-center`}
      style={{ top: coords.nameTop }}
    >
      <p
        className="m-0 inline-block whitespace-nowrap pr-[0.04em] font-[family-name:var(--font-corinthia)] font-normal text-[#6F102B]"
        style={{
          fontSize: '15.6cqw',
          lineHeight: 0.78,
          textShadow: '0 1px 1px rgba(255, 246, 240, 0.72)',
        }}
      >
        {name}
      </p>
    </div>

    {/* Subtle horizontal hairline divider flanking "Son of" / "Daughter of" */}
    <div
      className={`absolute left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-[1.6cqw] ${coords.relationWidth}`}
      style={{ top: coords.relationTop }}
    >
      <span
        aria-hidden="true"
        className="h-[0.8px] flex-1 bg-gradient-to-l from-[#A88348]/70 to-transparent"
      />
      <p
        className="m-0 shrink-0 font-[family-name:var(--font-serif-body)] italic font-semibold text-[#421B20]"
        style={{
          fontSize: '3.95cqw',
          lineHeight: 1.08,
          letterSpacing: '0.02em',
        }}
      >
        {relation}
      </p>
      <span
        aria-hidden="true"
        className="h-[0.8px] flex-1 bg-gradient-to-r from-[#A88348]/70 to-transparent"
      />
    </div>

    {/* Parents two-line serif names seated cleanly above the central divider or bottom floral garland */}
    <div
      className="absolute inset-x-[10%] flex -translate-y-1/2 flex-col items-center justify-center text-center"
      style={{ top: coords.parentsTop }}
    >
      <div
        className="flex w-full flex-col items-center font-[family-name:var(--font-serif-body)] font-semibold text-[#2E1318]"
        style={{
          fontSize: '5.45cqw',
          lineHeight: 1.25,
          letterSpacing: '0.008em',
        }}
      >
        <span className="whitespace-nowrap">
          {fatherName}{' '}
          <span className="font-[family-name:var(--font-serif-body)] italic font-semibold text-[#6F102B]">
            &amp;
          </span>
        </span>
        <span className="whitespace-nowrap">{motherName}</span>
      </div>
    </div>
  </div>
);

/** Single ornate Gothic blush-arch plaque artwork displaying Groom's and Bride's families. */
const FamilyArchCard: React.FC<{ cardRefs?: FamilyCardRefs }> = ({ cardRefs }) => (
  <div
    ref={cardRefs?.cardSurfaceRef}
    className="pointer-events-auto relative aspect-[908/1295] w-[min(86%,440px,35.8vh)] supports-[height:100dvh]:w-[min(86%,440px,35.8dvh)] select-none [container-type:inline-size]"
  >
    {/* Ornate Floral Wedding Card Plaque Artwork (908 x 1295 cropped) */}
    <img
      src={FAMILY_ARCH_FRAME_SRC}
      alt=""
      aria-hidden="true"
      draggable={false}
      loading="eager"
      decoding="async"
      className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain"
      style={{
        filter:
          'drop-shadow(0 16px 32px rgba(72, 20, 42, 0.22)) drop-shadow(0 4px 10px rgba(84, 28, 48, 0.14))',
      }}
    />

    {/* Percentage-locked editorial text aligned to pre-painted cross, banners, olive sprigs & divider */}
    <div ref={cardRefs?.cardContentRef} className="pointer-events-none relative z-10 h-full w-full">
      {/* Zero-footprint GSAP target anchors matching the plaque's baked-in cross & central gold divider */}
      <div ref={cardRefs?.crossRef} aria-hidden="true" className="pointer-events-none absolute top-0 left-0 h-0 w-0" />
      <FamilyPlaqueBlock
        blockRef={cardRefs?.groomBlockRef}
        label={FAMILY_SECTION_CONTENT.groom.label}
        name={FAMILY_SECTION_CONTENT.groom.name}
        relation={FAMILY_SECTION_CONTENT.groom.relation}
        fatherName={FAMILY_SECTION_CONTENT.groom.fatherName}
        motherName={FAMILY_SECTION_CONTENT.groom.motherName}
        coords={GROOM_PLAQUE_COORDS}
      />
      <div ref={cardRefs?.dividerRef} aria-hidden="true" className="pointer-events-none absolute top-0 left-0 h-0 w-0" />
      <FamilyPlaqueBlock
        blockRef={cardRefs?.brideBlockRef}
        label={FAMILY_SECTION_CONTENT.bride.label}
        name={FAMILY_SECTION_CONTENT.bride.name}
        relation={FAMILY_SECTION_CONTENT.bride.relation}
        fatherName={FAMILY_SECTION_CONTENT.bride.fatherName}
        motherName={FAMILY_SECTION_CONTENT.bride.motherName}
        coords={BRIDE_PLAQUE_COORDS}
      />
    </div>
  </div>
);

/**
 * FamilySection — Single blush Gothic arch card uniting Groom's & Bride's families
 * cleanly above the sunlit garden gates and hillside chapel.
 */
export const FamilySection: React.FC<FamilySectionProps> = ({
  cardRefs,
  reducedMotionFallback = false,
  fallbackBgSrc,
}) => {
  const headerBlock = (
    <div
      ref={cardRefs?.headerGroupRef}
      className="relative z-[2] flex flex-col items-center px-12 text-center"
    >
      <h2
        className="m-0 font-[family-name:var(--font-corinthia)] font-normal tracking-[0.012em] text-[#6B102B]"
        style={{
          fontSize: 'clamp(2.2rem, min(13.6cqw, 5.7vh), 3.85rem)',
          lineHeight: 0.85,
          textShadow:
            '0 1px 16px rgba(255, 250, 248, 0.98), 0 0 28px rgba(255, 236, 228, 0.92)',
        }}
      >
        {FAMILY_SECTION_CONTENT.heading}
      </h2>
      <HeaderHeartRule />
      <p
        className="m-0 whitespace-nowrap font-[family-name:var(--font-serif-body)] italic font-semibold text-[#540D22]"
        style={{
          fontSize: 'clamp(0.84rem, min(3.95cqw, 1.78vh), 1.16rem)',
          lineHeight: 1.2,
          letterSpacing: '0.015em',
          textShadow: '0 1px 14px rgba(255, 250, 248, 0.96)',
        }}
      >
        {FAMILY_SECTION_CONTENT.subtitle}
      </p>
    </div>
  );

  if (reducedMotionFallback) {
    return (
      <section
        id="family"
        aria-label="Our Families"
        className="relative isolate flex min-h-[100vh] supports-[height:100svh]:min-h-[100svh] w-full flex-col items-center justify-start gap-2.5 overflow-hidden pt-5 pb-10 select-none [container-type:inline-size]"
      >
        {fallbackBgSrc && (
          <img
            src={fallbackBgSrc}
            alt="Sunlit garden gates opening along a flower-lined path toward a hillside chapel"
            className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-[50%_72%]"
            draggable={false}
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'linear-gradient(180deg, rgba(255, 232, 239, 0.60) 0%, rgba(252, 224, 232, 0.34) 24%, rgba(252, 224, 232, 0.14) 54%, rgba(252, 224, 232, 0) 80%)',
          }}
        />
        {headerBlock}
        <FamilyArchCard />
      </section>
    );
  }

  return (
    <div
      id="family"
      role="region"
      aria-label="Our Families"
      className="pointer-events-none absolute inset-0 z-[40] overflow-hidden"
    >
      {/* Top Title anchoring the single unified arch card */}
      <div className="absolute inset-x-0 top-[1.8vh] supports-[height:100dvh]:top-[1.8dvh] flex justify-center">
        {headerBlock}
      </div>

      {/* Showcase mask positioned cleanly below subtitle so card bottom sits right above the hillside chapel */}
      <div
        className="pointer-events-none absolute inset-x-0 top-[11.8vh] bottom-0 supports-[height:100dvh]:top-[11.8dvh] overflow-hidden"
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.45) 1.4%, black 3.0%, black 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.45) 1.4%, black 3.0%, black 100%)',
        }}
      >
        <div
          ref={cardRefs?.cardWrapperRef}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-start pt-[0.4vh] supports-[height:100dvh]:pt-[0.4dvh] opacity-0 will-change-transform"
        >
          <FamilyArchCard cardRefs={cardRefs} />
        </div>
      </div>
    </div>
  );
};

export default FamilySection;
