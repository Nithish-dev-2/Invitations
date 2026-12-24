/**
 * PreWeddingSection.tsx — Pre-Wedding Ceremonies Showcase
 * Appears directly after Wedding Details, using the Ivory Mandala backdrop
 * and four custom transparent ornate ceremony card illustrations with live
 * bilingual typography centered cleanly inside each maroon title banner and
 * lower-right parchment panel.
 */
import React from 'react';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import { prefersReducedMotion } from '../gsap';
import { ASSETS } from '../weddingDetails';

interface CeremonyCardSpec {
  id: string;
  imageSrc: string;
  alt: string;
  titleEn: string;
  titleSizeCqw: number;
  titleTracking?: string;
  titleLinesTa: string[];
  taSizeCqw?: number;
  dateText: string;
  timeText: string;
  locationText: string;
  /** Visible width % inside the section container so all 4 gold card borders align */
  widthPct: number;
  aspectRatio: string;
  /** Pill vertical center (%) and strict interior bounds (%) inside each card image */
  pill: { leftPct: number; widthPct: number; centerYPct: number };
  /** Lower-right clear parchment region inside each card image */
  body: { leftPct: number; widthPct: number; topPct: number; bottomPct: number };
}

const CEREMONY_CARDS: CeremonyCardSpec[] = [
  {
    id: 'muhurthakaal',
    imageSrc: ASSETS.preweddingCards[0],
    alt: 'Muhurthakaal ceremony card with sacred decorated pillar, brass kuthuvilakku lamp, coconut and jasmine',
    titleEn: 'Muhurthakaal Ceremony',
    titleSizeCqw: 3.65,
    titleTracking: '-0.01em',
    titleLinesTa: ['முகூர்த்தக்கால் விழா'],
    taSizeCqw: 3.3,
    dateText: '8 Mar 2027',
    timeText: '10:00 AM',
    locationText: "Bride's & Groom's home",
    widthPct: 92.6,
    aspectRatio: '2149 / 1023',
    pill: { leftPct: 33.5, widthPct: 43.0, centerYPct: 17.5 },
    body: { leftPct: 37, widthPct: 49, topPct: 29.5, bottomPct: 80.5 },
  },
  {
    id: 'bride-nallungu',
    imageSrc: ASSETS.preweddingCards[1],
    alt: 'Bride Nallungu ceremony card with grinding stone, turmeric, kumkum and brass lamp',
    titleEn: "Bride's Nallungu",
    titleSizeCqw: 4.1,
    titleTracking: '0em',
    titleLinesTa: ['தாய் வீட்டு, அக்கா மாமன் &', 'அண்ணன் அண்ணி நலுங்கு'],
    taSizeCqw: 3.15,
    dateText: '8 Mar 2027',
    timeText: '11:00 AM',
    locationText: "Bride's home",
    widthPct: 93.6,
    aspectRatio: '2172 / 1034',
    pill: { leftPct: 29.0, widthPct: 50.8, centerYPct: 15.2 },
    body: { leftPct: 41.5, widthPct: 48, topPct: 27.5, bottomPct: 88 },
  },
  {
    id: 'groom-nallungu',
    imageSrc: ASSETS.preweddingCards[2],
    alt: 'Groom Nallungu ceremony card with kuthuvilakku oil lamp, turmeric roots, stone and red hibiscus',
    titleEn: "Groom's Nallungu",
    titleSizeCqw: 4.0,
    titleTracking: '0em',
    titleLinesTa: ['தாய் வீட்டு &', 'அக்கா மாமன் நலுங்கு'],
    taSizeCqw: 3.15,
    dateText: '8 Mar 2027',
    timeText: '7:00 PM',
    locationText: "Groom's home",
    widthPct: 101.6,
    aspectRatio: '2172 / 1034',
    pill: { leftPct: 30.5, widthPct: 47.8, centerYPct: 19.3 },
    body: { leftPct: 40.5, widthPct: 47, topPct: 31, bottomPct: 87.5 },
  },
  {
    id: 'maaman-attai',
    imageSrc: ASSETS.preweddingCards[3],
    alt: 'Maaman Attai Nallungu ceremony card with traditional hand mirror, red crimson silk saree, turmeric and kumkum platter',
    titleEn: 'Maaman Attai Nallungu',
    titleSizeCqw: 3.35,
    titleTracking: '-0.015em',
    titleLinesTa: ['மாமன் அத்தை', 'நலுங்கு வைபவம்'],
    taSizeCqw: 3.2,
    dateText: '9 Mar 2027',
    timeText: '7:00 PM',
    locationText: "Bride's & Groom's home",
    widthPct: 99.6,
    aspectRatio: '2172 / 1034',
    pill: { leftPct: 31.2, widthPct: 38.0, centerYPct: 23.2 },
    body: { leftPct: 39.5, widthPct: 46, topPct: 36, bottomPct: 84.5 },
  },
];

/** Top sculpted golden lotus emblem crowning the section header */
const HeaderLotusCrown: React.FC = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 280 56"
    className="h-full w-full overflow-visible"
    fill="none"
  >
    <defs>
      <linearGradient id="pw-top-l" gradientUnits="userSpaceOnUse" x1="8" y1="0" x2="108" y2="0">
        <stop offset="0%" stopColor="#b88224" stopOpacity="0" />
        <stop offset="100%" stopColor="#b88224" stopOpacity="0.92" />
      </linearGradient>
      <linearGradient id="pw-top-r" gradientUnits="userSpaceOnUse" x1="172" y1="0" x2="272" y2="0">
        <stop offset="0%" stopColor="#b88224" stopOpacity="0.92" />
        <stop offset="100%" stopColor="#b88224" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="pw-lotus-fill" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#fce7a2" />
        <stop offset="55%" stopColor="#d1932e" />
        <stop offset="100%" stopColor="#8c580f" />
      </linearGradient>
    </defs>

    <line x1="8" y1="36" x2="108" y2="36" stroke="url(#pw-top-l)" strokeWidth="1.4" />
    <line x1="172" y1="36" x2="272" y2="36" stroke="url(#pw-top-r)" strokeWidth="1.4" />

    <g transform="translate(140 34)">
      <path d="M 0,-28 C 8,-16 8,-4 0,4 C -8,-4 -8,-16 0,-28 Z" fill="url(#pw-lotus-fill)" stroke="#8e5b10" strokeWidth="1.1" />
      <path d="M -3,3 C -13,-4 -18,-14 -14,-23 C -7,-16 -4,-6 -3,3 Z" fill="url(#pw-lotus-fill)" stroke="#8e5b10" strokeWidth="1.05" />
      <path d="M 3,3 C 13,-4 18,-14 14,-23 C 7,-16 4,-6 3,3 Z" fill="url(#pw-lotus-fill)" stroke="#8e5b10" strokeWidth="1.05" />
      <path d="M -7,4 C -19,1 -26,-6 -24,-14 C -16,-9 -10,-2 -7,4 Z" fill="url(#pw-lotus-fill)" stroke="#8e5b10" strokeWidth="1" />
      <path d="M 7,4 C 19,1 26,-6 24,-14 C 16,-9 10,-2 7,4 Z" fill="url(#pw-lotus-fill)" stroke="#8e5b10" strokeWidth="1" />
      <circle cx="-18" cy="3.5" r="2.2" fill="#f2cb6c" stroke="#8e5b10" strokeWidth="0.7" />
      <circle cx="18" cy="3.5" r="2.2" fill="#f2cb6c" stroke="#8e5b10" strokeWidth="0.7" />
      <path d="M -14,7 Q 0,10 14,7" stroke="#c8902e" strokeWidth="1.3" strokeLinecap="round" />
    </g>
  </svg>
);

/** Header gold floral rosette divider beneath Tamil title */
const HeaderRosetteDivider: React.FC = () => (
  <svg aria-hidden="true" viewBox="0 0 260 32" className="h-full w-full overflow-visible" fill="none">
    <defs>
      <linearGradient id="pw-sub-l" gradientUnits="userSpaceOnUse" x1="12" y1="0" x2="108" y2="0">
        <stop offset="0%" stopColor="#b98427" stopOpacity="0" />
        <stop offset="100%" stopColor="#b98427" stopOpacity="0.92" />
      </linearGradient>
      <linearGradient id="pw-sub-r" gradientUnits="userSpaceOnUse" x1="152" y1="0" x2="248" y2="0">
        <stop offset="0%" stopColor="#b98427" stopOpacity="0.92" />
        <stop offset="100%" stopColor="#b98427" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="pw-rosette" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#fae095" />
        <stop offset="65%" stopColor="#c58b29" />
        <stop offset="100%" stopColor="#8d5c12" />
      </linearGradient>
    </defs>

    <line x1="12" y1="16" x2="108" y2="16" stroke="url(#pw-sub-l)" strokeWidth="1.3" strokeLinecap="round" />
    <circle cx="113" cy="16" r="1.8" fill="#c79130" />

    <g transform="translate(130 16)">
      <ellipse cx="0" cy="-7" rx="2.4" ry="5.5" fill="url(#pw-rosette)" stroke="#8e5c13" strokeWidth="0.7" />
      <ellipse cx="0" cy="7" rx="2.4" ry="5.5" fill="url(#pw-rosette)" stroke="#8e5c13" strokeWidth="0.7" />
      <ellipse cx="-7" cy="0" rx="5.5" ry="2.2" fill="url(#pw-rosette)" stroke="#8e5c13" strokeWidth="0.7" />
      <ellipse cx="7" cy="0" rx="5.5" ry="2.2" fill="url(#pw-rosette)" stroke="#8e5c13" strokeWidth="0.7" />
      <ellipse cx="-4.8" cy="-4.8" rx="2" ry="4.5" transform="rotate(-45 -4.8 -4.8)" fill="url(#pw-rosette)" stroke="#8e5c13" strokeWidth="0.6" />
      <ellipse cx="4.8" cy="-4.8" rx="2" ry="4.5" transform="rotate(45 4.8 -4.8)" fill="url(#pw-rosette)" stroke="#8e5c13" strokeWidth="0.6" />
      <ellipse cx="-4.8" cy="4.8" rx="2" ry="4.5" transform="rotate(45 -4.8 4.8)" fill="url(#pw-rosette)" stroke="#8e5c13" strokeWidth="0.6" />
      <ellipse cx="4.8" cy="4.8" rx="2" ry="4.5" transform="rotate(-45 4.8 4.8)" fill="url(#pw-rosette)" stroke="#8e5c13" strokeWidth="0.6" />
      <circle cx="0" cy="0" r="2.2" fill="#fff1c2" stroke="#8e5c13" strokeWidth="0.7" />
    </g>

    <circle cx="147" cy="16" r="1.8" fill="#c79130" />
    <line x1="152" y1="16" x2="248" y2="16" stroke="url(#pw-sub-r)" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

/** Tiny golden flower divider between Tamil ceremony name & timing inside each card */
const CardMiniDivider: React.FC = () => (
  <svg aria-hidden="true" viewBox="0 0 180 18" className="h-full w-full overflow-visible" fill="none">
    <defs>
      <linearGradient id="pw-card-l" gradientUnits="userSpaceOnUse" x1="8" y1="0" x2="77" y2="0">
        <stop offset="0%" stopColor="#c59032" stopOpacity="0" />
        <stop offset="100%" stopColor="#c59032" stopOpacity="0.88" />
      </linearGradient>
      <linearGradient id="pw-card-r" gradientUnits="userSpaceOnUse" x1="103" y1="0" x2="172" y2="0">
        <stop offset="0%" stopColor="#c59032" stopOpacity="0.88" />
        <stop offset="100%" stopColor="#c59032" stopOpacity="0" />
      </linearGradient>
    </defs>

    <line x1="8" y1="9" x2="77" y2="9" stroke="url(#pw-card-l)" strokeWidth="1" strokeLinecap="round" />
    <g transform="translate(90 9)">
      <ellipse cx="0" cy="-4.2" rx="1.5" ry="3.2" fill="#d49e3a" />
      <ellipse cx="0" cy="4.2" rx="1.5" ry="3.2" fill="#d49e3a" />
      <ellipse cx="-4.2" cy="0" rx="3.2" ry="1.5" fill="#d49e3a" />
      <ellipse cx="4.2" cy="0" rx="3.2" ry="1.5" fill="#d49e3a" />
      <circle cx="0" cy="0" r="1.6" fill="#fae3a1" stroke="#a6721a" strokeWidth="0.6" />
    </g>
    <line x1="103" y1="9" x2="172" y2="9" stroke="url(#pw-card-r)" strokeWidth="1" strokeLinecap="round" />
  </svg>
);

/** Solid burgundy map pin icon matching the rounded drop silhouette in reference */
const SolidPinIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M12 2.25C7.99 2.25 4.75 5.49 4.75 9.5c0 5.08 6.13 11.27 6.83 11.96a.6.6 0 0 0 .84 0c.7-.69 6.83-6.88 6.83-11.96 0-4.01-3.24-7.25-7.25-7.25Zm0 10.1a2.85 2.85 0 1 1 0-5.7 2.85 2.85 0 0 1 0 5.7Z" />
  </svg>
);

export const PreWeddingSection: React.FC = () => {
  const reducedMotion = prefersReducedMotion();

  const reveal = (delay: number) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.14 },
          transition: { duration: 0.56, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="pre-wedding"
      aria-label="Pre-Wedding Ceremonies — Muhurthakaal and Nallungu"
      className="relative isolate -mt-px flex w-full justify-center overflow-hidden bg-[#fee3ad]"
    >
      {/* Full vertical card container with 3-slice scalable Ivory Mandala parchment */}
      <div
        data-prewedding-canvas
        className="relative w-full max-w-[30rem] shrink-0 overflow-hidden bg-[#fee3ad]"
        style={{ containerType: 'inline-size' }}
      >
        {/* Seamless 2-slice ivory parchment stack (clean golden borders without maroon bottom fade) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex flex-col select-none"
        >
          <img src={ASSETS.preweddingBgTop} alt="" className="block w-full shrink-0" />
          <div
            className="w-full flex-1"
            style={{
              backgroundImage: `url(${ASSETS.preweddingBgMid})`,
              backgroundSize: '100% auto',
              backgroundRepeat: 'repeat-y',
            }}
          />
        </div>

        {/* Soft seamless light-gold parchment feathering at the very top edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[10cqw]"
          style={{
            background: 'linear-gradient(180deg, #fee3ad 0%, rgba(254, 227, 173, 0.55) 45%, transparent 100%)',
          }}
        />
        {/* Seamless full-width bottom blend: tapers double gold lines & warms ivory into RSVP top parchment */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[14cqw]"
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, rgba(246, 227, 194, 0.48) 46%, rgba(245, 225, 191, 0.92) 82%, #f5e1bf 100%)',
          }}
        />

        <div className="relative z-10 flex w-full flex-col items-center pb-[14cqw] pt-[2.8cqw]">
          {/* Section Crown Lotus */}
          <motion.div {...reveal(0.02)} className="h-[8.8cqw] w-[62%]">
            <HeaderLotusCrown />
          </motion.div>

          {/* Header English & Tamil Titles */}
          <motion.h2
            {...reveal(0.06)}
            data-pw-heading
            className="mt-[1.4cqw] whitespace-nowrap text-center font-heading text-[6.85cqw] font-bold italic leading-[1.06] tracking-[-0.015em] text-[#6d0d1f] [text-shadow:0_1px_0_rgba(255,248,228,0.85)]"
          >
            Pre-Wedding Ceremonies
          </motion.h2>

          <motion.p
            {...reveal(0.1)}
            data-pw-tamil
            className="tamil mt-[0.8cqw] whitespace-nowrap text-center text-[3.35cqw] font-semibold leading-snug text-[#4e1019]"
          >
            திருமணத்திற்கு முந்தைய சுப நிகழ்வுகள்
          </motion.p>

          <motion.div {...reveal(0.12)} className="mt-[0.7cqw] h-[4.8cqw] w-[64%]">
            <HeaderRosetteDivider />
          </motion.div>

          {/* Four Illustrated Ceremony Cards */}
          <div className="mt-[1.4cqw] flex w-full flex-col items-center gap-[2.3cqw]">
            {CEREMONY_CARDS.map((card, index) => (
              <motion.article
                key={card.id}
                {...reveal(0.08 + index * 0.07)}
                data-pw-card={card.id}
                className="relative shrink-0 select-none"
                style={{
                  width: `${card.widthPct}%`,
                  aspectRatio: card.aspectRatio,
                  containerType: 'inline-size',
                }}
              >
                <img
                  src={card.imageSrc}
                  alt={card.alt}
                  loading="lazy"
                  className="pointer-events-none block h-full w-full drop-shadow-[0_6px_14px_rgba(68,28,14,0.16)]"
                />

                {/* Ceremony Title Centered Strictly Inside Ornate Maroon Ribbon Banner */}
                <div
                  data-pw-pill-box={card.id}
                  className="absolute flex items-center justify-center px-[1cqw]"
                  style={{
                    left: `${card.pill.leftPct}%`,
                    width: `${card.pill.widthPct}%`,
                    top: `${card.pill.centerYPct}%`,
                    transform: 'translateY(-50%)',
                  }}
                >
                  <h3
                    data-pw-title={card.id}
                    className="whitespace-nowrap text-center font-heading font-semibold italic leading-none text-[#fff8ea] [text-shadow:0_1px_2px_rgba(32,4,8,0.65)]"
                    style={{
                      fontSize: `${card.titleSizeCqw}cqw`,
                      letterSpacing: card.titleTracking ?? '-0.01em',
                    }}
                  >
                    {card.titleEn}
                  </h3>
                </div>

                {/* Lower-Right Clear Parchment Panel: Tamil Name, Divider, Date/Time & Home */}
                <div
                  data-pw-body-box={card.id}
                  className="absolute flex flex-col items-center justify-center text-center"
                  style={{
                    left: `${card.body.leftPct}%`,
                    width: `${card.body.widthPct}%`,
                    top: `${card.body.topPct}%`,
                    bottom: `${100 - card.body.bottomPct}%`,
                  }}
                >
                  <p
                    data-pw-ta={card.id}
                    className="tamil whitespace-nowrap text-center font-semibold leading-[1.32] text-[#4c111a]"
                    style={{ fontSize: `${card.taSizeCqw ?? 2.85}cqw` }}
                  >
                    {card.titleLinesTa.map((ln, li) => (
                      <React.Fragment key={ln}>
                        {ln}
                        {li < card.titleLinesTa.length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </p>

                  <div className="my-[1.4cqw] h-[2.8cqw] w-[72%]">
                    <CardMiniDivider />
                  </div>

                  <div className="flex flex-col items-start gap-[1.3cqw] text-left font-['Cormorant_Garamond',serif] text-[3.85cqw] font-bold leading-none text-[#4c111a]">
                    <p
                      data-pw-datetime={card.id}
                      className="flex items-center gap-[1.8cqw] whitespace-nowrap"
                      style={{ fontVariantNumeric: 'lining-nums', fontFeatureSettings: '"lnum" 1' }}
                    >
                      <Calendar className="h-[3.8cqw] w-[3.8cqw] shrink-0 text-[#690D23]" strokeWidth={1.9} />
                      <span>
                        {card.dateText}
                        <span className="mx-[1.4cqw] font-normal text-[#8e5c13]/75">|</span>
                        {card.timeText}
                      </span>
                    </p>
                    <p
                      data-pw-loc={card.id}
                      className="flex items-center gap-[1.8cqw] whitespace-nowrap"
                    >
                      <SolidPinIcon className="h-[3.8cqw] w-[3.8cqw] shrink-0 text-[#690D23]" />
                      <span>{card.locationText}</span>
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
