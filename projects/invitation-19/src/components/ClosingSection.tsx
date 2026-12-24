/**
 * ClosingSection.tsx — Golden Meadow "Thank You" Closing Card
 * Renders the full 941x1672 sunlit meadow & couple illustration uncropped at exact
 * 9:16 portrait proportions with proportional HTML/SVG editorial typography:
 * botanical HM monogram, couple names, maroon/gold lotus dividers, lotus-crowned
 * scalloped THANK YOU cartouche, and four-line italic gratitude message above the couple.
 */
import React from 'react';
import { motion } from 'framer-motion';
import { prefersReducedMotion } from '../gsap';
import { ASSETS, CLOSING } from '../weddingDetails';

/** Tapered antique-gold hairline divider with centered maroon lotus above cartouche */
const UpperLotusDivider: React.FC = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 320 36"
    className="h-full w-full overflow-visible"
    fill="none"
  >
    <defs>
      {/* userSpaceOnUse avoids zero-height boundingBox collapse on horizontal lines */}
      <linearGradient id="closing-rule-l" gradientUnits="userSpaceOnUse" x1="8" y1="0" x2="132" y2="0">
        <stop offset="0%" stopColor="#9c6a16" stopOpacity="0" />
        <stop offset="100%" stopColor="#9c6a16" stopOpacity="1" />
      </linearGradient>
      <linearGradient id="closing-rule-r" gradientUnits="userSpaceOnUse" x1="188" y1="0" x2="312" y2="0">
        <stop offset="0%" stopColor="#9c6a16" stopOpacity="1" />
        <stop offset="100%" stopColor="#9c6a16" stopOpacity="0" />
      </linearGradient>
    </defs>

    <line x1="8" y1="23" x2="132" y2="23" stroke="url(#closing-rule-l)" strokeWidth="2.1" strokeLinecap="round" />
    <line x1="188" y1="23" x2="312" y2="23" stroke="url(#closing-rule-r)" strokeWidth="2.1" strokeLinecap="round" />

    {/* Crisp burgundy & gold lotus emblem */}
    <g transform="translate(160 20)">
      <path
        d="M 0,-13 C 4.8,-7 4.8,1 0,6 C -4.8,1 -4.8,-7 0,-13 Z"
        fill="#fff8e4"
        stroke="#690D23"
        strokeWidth="1.7"
      />
      <path
        d="M -2.2,5 C -8.5,1 -11.5,-5 -9.5,-10 C -4.2,-6 -2.2,0 -2.2,5 Z"
        fill="#fff8e4"
        stroke="#690D23"
        strokeWidth="1.6"
      />
      <path
        d="M 2.2,5 C 8.5,1 11.5,-5 9.5,-10 C 4.2,-6 2.2,0 2.2,5 Z"
        fill="#fff8e4"
        stroke="#690D23"
        strokeWidth="1.6"
      />
      <path
        d="M -4.2,6 C -11.5,5 -16.5,0 -15.5,-5 C -10,-2 -6.2,2 -4.2,6 Z"
        fill="#690D23"
        fillOpacity="0.16"
        stroke="#690D23"
        strokeWidth="1.45"
      />
      <path
        d="M 4.2,6 C 11.5,5 16.5,0 15.5,-5 C 10,-2 6.2,2 4.2,6 Z"
        fill="#690D23"
        fillOpacity="0.16"
        stroke="#690D23"
        strokeWidth="1.45"
      />
      <circle cx="0" cy="-1.5" r="2.2" fill="#b9862c" />
      <path d="M -9,8 Q 0,10.5 9,8" stroke="#690D23" strokeWidth="1.35" strokeLinecap="round" />
    </g>
  </svg>
);

/** Lotus-crowned scalloped antique-gold cartouche framing "THANK YOU" with delicate leaf sprays */
const ThankYouCartouche: React.FC = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 460 150"
    className="pointer-events-none h-full w-full overflow-visible"
    fill="none"
  >
    <defs>
      <linearGradient id="closing-frame-gold" gradientUnits="userSpaceOnUse" x1="48" y1="20" x2="412" y2="140">
        <stop offset="0%" stopColor="#c79232" />
        <stop offset="50%" stopColor="#a26e19" />
        <stop offset="100%" stopColor="#c28d2f" />
      </linearGradient>
    </defs>

    {/* Symmetrical ogee-crested notched plaque with tall generous vertical belly */}
    <path
      d="
        M 48,84
        C 57,80 63,72 65,61
        C 67,50 77,43 94,43
        L 166,43
        C 188,43 206,36 230,27
        C 254,36 272,43 294,43
        L 366,43
        C 383,43 393,50 395,61
        C 397,72 403,80 412,84
        C 403,88 397,96 395,107
        C 393,118 383,125 366,125
        L 294,125
        C 272,125 254,132 230,141
        C 206,132 188,125 166,125
        L 94,125
        C 77,125 67,118 65,107
        C 63,96 57,88 48,84 Z
      "
      fill="rgba(255, 250, 234, 0.45)"
      stroke="url(#closing-frame-gold)"
      strokeWidth="1.95"
      strokeLinejoin="round"
    />

    {/* Subtle inner bevel hairline */}
    <path
      d="
        M 57,84
        C 65,80 70,73 72,63
        C 74,54 82,48 97,48
        L 168,48
        C 189,48 208,41 230,33
        C 252,41 271,48 292,48
        L 363,48
        C 378,48 386,54 388,63
        C 390,73 395,80 403,84
        C 395,88 390,95 388,105
        C 386,114 378,120 363,120
        L 292,120
        C 271,120 252,127 230,135
        C 208,127 189,120 168,120
        L 97,120
        C 82,120 74,114 72,105
        C 70,95 65,88 57,84 Z
      "
      stroke="#b48024"
      strokeOpacity="0.42"
      strokeWidth="0.95"
      strokeLinejoin="round"
    />

    {/* Centered top golden lotus crown perched directly on the upper ogee peak */}
    <g transform="translate(230 22)">
      <path
        d="M 0,-18 C 5.5,-10 5.5,-1 0,5 C -5.5,-1 -5.5,-10 0,-18 Z"
        fill="#fef6df"
        stroke="url(#closing-frame-gold)"
        strokeWidth="1.65"
      />
      <path
        d="M -2.5,4 C -10,-1 -13,-8 -11,-14 C -5,-9 -3,-2 -2.5,4 Z"
        fill="#fef6df"
        stroke="url(#closing-frame-gold)"
        strokeWidth="1.55"
      />
      <path
        d="M 2.5,4 C 10,-1 13,-8 11,-14 C 5,-9 3,-2 2.5,4 Z"
        fill="#fef6df"
        stroke="url(#closing-frame-gold)"
        strokeWidth="1.55"
      />
      <path
        d="M -5,5 C -14,3 -20,-3 -18,-9 C -12,-5 -7,0 -5,5 Z"
        fill="#fef6df"
        stroke="url(#closing-frame-gold)"
        strokeWidth="1.45"
      />
      <path
        d="M 5,5 C 14,3 20,-3 18,-9 C 12,-5 7,0 5,5 Z"
        fill="#fef6df"
        stroke="url(#closing-frame-gold)"
        strokeWidth="1.45"
      />
      <path d="M -13,7 Q 0,10 13,7" stroke="url(#closing-frame-gold)" strokeWidth="1.4" strokeLinecap="round" />
    </g>

    {/* Left delicate curving three-leaf botanical sprig */}
    <g transform="translate(46 84)">
      <path d="M 0,0 C -11,-2 -23,-1 -31,1" stroke="#a6721c" strokeWidth="1.2" strokeLinecap="round" />
      <path
        d="M -6,-1 C -10,-12 -18,-18 -27,-19 C -23,-9 -16,-3 -6,-1 Z"
        fill="#c28e2f"
        fillOpacity="0.88"
        stroke="#9b6a17"
        strokeWidth="0.9"
      />
      <path
        d="M -12,0 C -22,-3 -31,-1 -39,3 C -30,7 -21,6 -12,0 Z"
        fill="#c28e2f"
        fillOpacity="0.88"
        stroke="#9b6a17"
        strokeWidth="0.9"
      />
      <path
        d="M -5,2 C -12,10 -19,15 -26,17 C -21,19 -12,15 -5,2 Z"
        fill="#c28e2f"
        fillOpacity="0.82"
        stroke="#9b6a17"
        strokeWidth="0.9"
      />
    </g>

    {/* Right mirrored delicate curving three-leaf botanical sprig */}
    <g transform="translate(414 84) scale(-1 1)">
      <path d="M 0,0 C -11,-2 -23,-1 -31,1" stroke="#a6721c" strokeWidth="1.2" strokeLinecap="round" />
      <path
        d="M -6,-1 C -10,-12 -18,-18 -27,-19 C -23,-9 -16,-3 -6,-1 Z"
        fill="#c28e2f"
        fillOpacity="0.88"
        stroke="#9b6a17"
        strokeWidth="0.9"
      />
      <path
        d="M -12,0 C -22,-3 -31,-1 -39,3 C -30,7 -21,6 -12,0 Z"
        fill="#c28e2f"
        fillOpacity="0.88"
        stroke="#9b6a17"
        strokeWidth="0.9"
      />
      <path
        d="M -5,2 C -12,10 -19,15 -26,17 C -21,19 -12,15 -5,2 Z"
        fill="#c28e2f"
        fillOpacity="0.82"
        stroke="#9b6a17"
        strokeWidth="0.9"
      />
    </g>
  </svg>
);

/** Tapered antique-gold hairline divider with flanking dots & golden outline lotus below message */
const LowerLotusDivider: React.FC = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 320 38"
    className="h-full w-full overflow-visible"
    fill="none"
  >
    <defs>
      <linearGradient id="closing-bot-l" gradientUnits="userSpaceOnUse" x1="8" y1="0" x2="118" y2="0">
        <stop offset="0%" stopColor="#9c6a16" stopOpacity="0" />
        <stop offset="100%" stopColor="#9c6a16" stopOpacity="1" />
      </linearGradient>
      <linearGradient id="closing-bot-r" gradientUnits="userSpaceOnUse" x1="202" y1="0" x2="312" y2="0">
        <stop offset="0%" stopColor="#9c6a16" stopOpacity="1" />
        <stop offset="100%" stopColor="#9c6a16" stopOpacity="0" />
      </linearGradient>
    </defs>

    <line x1="8" y1="22" x2="118" y2="22" stroke="url(#closing-bot-l)" strokeWidth="2.1" strokeLinecap="round" />
    <circle cx="128" cy="22" r="2.4" fill="#9c6a16" />

    <g transform="translate(160 21)">
      <path
        d="M 0,-15 C 5,-8 5,0 0,5 C -5,0 -5,-8 0,-15 Z"
        fill="rgba(255,250,234,0.45)"
        stroke="#a8761f"
        strokeWidth="1.55"
      />
      <path
        d="M -2.5,4 C -9,-1 -12,-7 -10,-12 C -5,-8 -3,-1 -2.5,4 Z"
        fill="rgba(255,250,234,0.45)"
        stroke="#a8761f"
        strokeWidth="1.45"
      />
      <path
        d="M 2.5,4 C 9,-1 12,-7 10,-12 C 5,-8 3,-1 2.5,4 Z"
        fill="rgba(255,250,234,0.45)"
        stroke="#a8761f"
        strokeWidth="1.45"
      />
      <path
        d="M -4.5,5 C -12,3 -18,-2 -16,-7 C -11,-4 -7,1 -4.5,5 Z"
        fill="rgba(255,250,234,0.35)"
        stroke="#a8761f"
        strokeWidth="1.35"
      />
      <path
        d="M 4.5,5 C 12,3 18,-2 16,-7 C 11,-4 7,1 4.5,5 Z"
        fill="rgba(255,250,234,0.35)"
        stroke="#a8761f"
        strokeWidth="1.35"
      />
      <path d="M -10,7 Q 0,9.5 10,7" stroke="#a8761f" strokeWidth="1.3" strokeLinecap="round" />
    </g>

    <circle cx="192" cy="22" r="2.4" fill="#9c6a16" />
    <line x1="202" y1="22" x2="312" y2="22" stroke="url(#closing-bot-r)" strokeWidth="2.1" strokeLinecap="round" />
  </svg>
);

export const ClosingSection: React.FC = () => {
  const reducedMotion = prefersReducedMotion();

  const reveal = (delay: number) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 8 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.18 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="thank-you"
      aria-label="Thank You — Harikumar and Dr. Muvileswari"
      className="relative isolate -mt-px flex w-full justify-center overflow-hidden bg-transparent"
    >
      {/* Full uncropped 941:1672 golden meadow portrait canvas */}
      <div
        data-closing-canvas
        className="relative w-full max-w-[30rem] shrink-0 overflow-hidden bg-[#f9eed4]"
        style={{
          aspectRatio: '941 / 1672',
          containerType: 'inline-size',
        }}
      >
        <img
          src={ASSETS.closing}
          alt="Harikumar and Dr. Muvileswari holding hands walking together through a sunlit golden meadow bordered by white jasmine blossoms and a scalloped maroon lotus base"
          loading="lazy"
          className="pointer-events-none block h-full w-full select-none"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.16) 2.2%, rgba(0,0,0,0.52) 5.5%, rgba(0,0,0,0.86) 8.8%, #000 12%, #000 100%)',
            maskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.16) 2.2%, rgba(0,0,0,0.52) 5.5%, rgba(0,0,0,0.86) 8.8%, #000 12%, #000 100%)',
          }}
        />

        {/* 1. Official HM Monogram Logo (matching OpeningPage asset) */}
        <motion.div
          {...reveal(0.05)}
          data-closing-monogram
          className="absolute inset-x-0 top-[4.6%] z-10 mx-auto flex h-[11.8%] w-[36%] items-center justify-center"
        >
          <img
            src={ASSETS.logo}
            alt="Harikumar and Dr. Muvileswari — HM wedding monogram logo"
            loading="lazy"
            className="h-full w-full object-contain drop-shadow-[0_2px_6px_rgba(68,14,18,0.14)] select-none"
          />
        </motion.div>

        {/* 2. Couple Names Subheading */}
        <motion.p
          {...reveal(0.1)}
          data-closing-couple
          className="font-display absolute inset-x-[6%] top-[19.0%] z-10 whitespace-nowrap text-center text-[3.7cqw] font-semibold uppercase tracking-[0.09em] text-[#690D23]"
        >
          Harikumar &amp; Muvileswari
        </motion.p>

        {/* 3. Upper Burgundy Lotus Divider */}
        <motion.div
          {...reveal(0.14)}
          data-closing-top-divider
          className="absolute inset-x-0 top-[22.2%] z-10 mx-auto h-[2.5%] w-[56%]"
        >
          <UpperLotusDivider />
        </motion.div>

        {/* 4. Lotus-Crowned Scalloped Gold Cartouche & "THANK YOU" Heading */}
        <motion.div
          {...reveal(0.18)}
          data-closing-cartouche
          className="absolute inset-x-[9%] top-[25.6%] z-10 h-[13.2%]"
        >
          <ThankYouCartouche />
          <h2
            data-closing-heading
            className="font-display absolute inset-x-[15%] top-[56%] -translate-y-1/2 whitespace-nowrap text-center text-[6.9cqw] font-semibold uppercase leading-none tracking-[0.055em] text-[#690D23]"
          >
            {CLOSING.headingEn}
          </h2>
        </motion.div>

        {/* 5. Four-Line Italic Gratitude Message */}
        <motion.p
          {...reveal(0.24)}
          data-closing-message
          className="font-['Cormorant_Garamond',serif] absolute inset-x-[9%] top-[39.5%] z-10 text-center text-[3.85cqw] font-semibold italic leading-[1.35] tracking-[-0.005em] text-[#4e131b]"
        >
          {CLOSING.messageLinesEn.map((line, i) => (
            <React.Fragment key={line}>
              {line}
              {i < CLOSING.messageLinesEn.length - 1 && <br />}
            </React.Fragment>
          ))}
        </motion.p>

        {/* 6. Lower Gold Lotus Divider */}
        <motion.div
          {...reveal(0.28)}
          data-closing-bottom-divider
          className="absolute inset-x-0 top-[52.8%] z-10 mx-auto h-[2.6%] w-[56%]"
        >
          <LowerLotusDivider />
        </motion.div>
      </div>
    </section>
  );
};
