import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { FamiliesSectionCopy, ParentPair } from '../../weddingDetails';

interface FamiliesBlessingContentProps {
  copy: FamiliesSectionCopy;
  groomFullName: string;
  brideFullName: string;
  groomParents: ParentPair;
  brideParents: ParentPair;
  onRingCelebrate?: () => void;
}

const TaperedGoldRule: React.FC<{ widthClass?: string }> = ({ widthClass = 'w-[34cqw]' }) => (
  <div aria-hidden="true" className={`flex ${widthClass} items-center justify-center gap-[1.2cqw]`}>
    <span
      data-fam-rule-line
      className="h-[1px] flex-1 origin-right bg-gradient-to-l from-[#b87e28]/90 to-transparent"
    />
    <span
      data-fam-rule-gem
      className="h-[0.95cqw] w-[0.95cqw] rotate-45 bg-[#b87e28]"
    />
    <span
      data-fam-rule-line
      className="h-[1px] flex-1 origin-left bg-gradient-to-r from-[#b87e28]/90 to-transparent"
    />
  </div>
);

interface ParentHonorBlockProps {
  roleKey: 'groom' | 'bride';
  roleLabel: string;
  fullName: string;
  relationLabel: string;
  parents: ParentPair;
}

/** Shared display block for Groom / Bride honor & parents attribution. */
const ParentHonorBlock: React.FC<ParentHonorBlockProps> = ({
  roleKey,
  roleLabel,
  fullName,
  relationLabel,
  parents,
}) => (
  <div className="flex w-full flex-col items-center">
    <p
      data-fam-role={roleKey}
      className="whitespace-nowrap font-['Cinzel',Georgia,serif] text-[2.35cqw] font-bold uppercase leading-none tracking-[0.26em] text-[#241116]"
    >
      {roleLabel}
    </p>
    <span
      data-fam-role-line={roleKey}
      aria-hidden="true"
      className="mt-[max(1.2cqw,0.65cqh)] h-[1px] w-[4.8cqw] bg-[#8e5b20]/75"
    />

    <h3
      data-fam-name={roleKey}
      className="relative mt-[max(1.8cqw,1.05cqh)] inline-block overflow-hidden whitespace-nowrap px-[1.2cqw] font-['Ethereal','Cormorant_Garamond',Georgia,serif] text-[5.55cqw] font-medium leading-[1.12] tracking-[-0.01em] text-[#680f2a]"
    >
      <span>{fullName}</span>
      <span
        data-fam-sheen
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[30%] opacity-0 mix-blend-screen"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(255, 248, 224, 0.72) 50%, transparent 100%)',
        }}
      />
    </h3>

    <p
      data-fam-relation={roleKey}
      className="mt-[max(1.35cqw,0.8cqh)] font-['Playfair_Display',Georgia,serif] text-[2.85cqw] italic leading-none text-[#47292f]"
    >
      {relationLabel}
    </p>

    <p className="mt-[max(1.15cqw,0.7cqh)] flex items-baseline justify-center gap-[1.1cqw] whitespace-nowrap font-['Playfair_Display',Georgia,serif] text-[3.25cqw] font-semibold leading-snug text-[#2d171c]">
      <span data-fam-parent="left">{parents.father}</span>
      <span
        data-fam-parent="amp"
        className="font-['Cormorant_Garamond',serif] text-[1.12em] italic text-[#7a4b1e]"
      >
        &amp;
      </span>
      <span data-fam-parent="right">{parents.mother}</span>
    </p>
  </div>
);

/**
 * Centered typography composition fitted inside the framed oval medallion
 * (top: 16.5%, bottom: 14.5%, clearing top bougainvillea crown & bottom vine):
 * - Band 1: Gold Cross, "OUR FAMILIES" & Rule 1
 * - Band 2: "Two Families, One Blessing" & Quote
 * - Band 3: Gold Rule 2
 * - Band 4: Groom Block (J. Luke Fernando & Parents)
 * - Band 5: Interactive Interlocked Gold Wedding Rings Divider
 * - Band 6: Bride Block (S. Esther Philominal & Parents)
 * - Band 7: Closing Gold Rule 3
 */
export const FamiliesBlessingContent: React.FC<FamiliesBlessingContentProps> = ({
  copy,
  groomFullName,
  brideFullName,
  groomParents,
  brideParents,
  onRingCelebrate,
}) => {
  const [ringPulse, setRingPulse] = useState(0);

  const handleRingsClick = () => {
    setRingPulse((prev) => prev + 1);
    onRingCelebrate?.();
  };

  return (
    <div
      className="pointer-events-none absolute inset-x-0 z-20 flex flex-col items-center justify-evenly px-[12cqw] text-center select-none"
      style={{ top: '16.5%', bottom: '14.5%' }}
    >
      {/* Band 1: Antique Gold Latin Cross, "OUR FAMILIES" & Rule 1 */}
      <div className="flex w-full flex-col items-center">
        <svg
          data-fam-cross
          aria-hidden="true"
          viewBox="0 0 36 48"
          className="h-[5.4cqw] w-auto text-[#b87e22]"
          fill="currentColor"
        >
          <rect x="16.4" y="4" width="3.2" height="40" rx="0.6" />
          <rect x="7" y="13.6" width="22" height="3.2" rx="0.6" />
        </svg>

        <p
          data-fam-eyebrow
          className="mt-[max(1.1cqw,0.6cqh)] whitespace-nowrap font-['Cinzel',Georgia,serif] text-[2.75cqw] font-bold uppercase leading-none tracking-[0.25em] text-[#241116]"
        >
          {copy.eyebrow}
        </p>

        <div className="mt-[max(1.2cqw,0.7cqh)]">
          <TaperedGoldRule />
        </div>
      </div>

      {/* Band 2: "Two Families, One Blessing" & Poetic Blessing Sentiment */}
      <header className="flex w-full flex-col items-center">
        <h2
          data-fam-heading
          className="relative inline-block overflow-hidden whitespace-nowrap px-[1cqw] font-['Playfair_Display',Georgia,serif] text-[4.35cqw] font-bold leading-[1.12] tracking-[-0.01em] text-[#680f2a]"
        >
          <span>{copy.heading}</span>
          <span
            data-fam-sheen
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-[30%] opacity-0 mix-blend-screen"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255, 248, 224, 0.72) 50%, transparent 100%)',
            }}
          />
        </h2>

        <p className="mt-[max(1.7cqw,1.0cqh)] font-['Playfair_Display',Georgia,serif] text-[3.05cqw] font-medium italic leading-[1.44] text-[#3a2026]">
          {copy.blessingLines.map((line) => (
            <span key={line} data-fam-quote-line className="block whitespace-nowrap">
              {line}
            </span>
          ))}
        </p>
      </header>

      {/* Band 3: Gold Rule 2 */}
      <TaperedGoldRule />

      {/* Band 4: Groom Honor Block */}
      <ParentHonorBlock
        roleKey="groom"
        roleLabel={copy.groomRoleLabel}
        fullName={groomFullName}
        relationLabel={copy.groomRelationLabel}
        parents={groomParents}
      />

      {/* Band 5: Interlocked Twin Gold Wedding Rings Divider */}
      <div className="relative flex w-[50cqw] items-center justify-center gap-[1.6cqw]">
        <span
          data-fam-rings-line
          className="h-[1px] flex-1 origin-right bg-gradient-to-l from-[#8d6127]/75 to-transparent"
        />

        <motion.button
          type="button"
          onClick={handleRingsClick}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          aria-label="Send wedding blessing shimmer across families"
          className="pointer-events-auto relative flex cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b87e22]/70"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 64 36"
            className="h-[4.0cqw] w-auto overflow-visible"
            fill="none"
          >
            {/* Left Ring */}
            <g data-fam-ring="left">
              <circle cx="24" cy="18" r="11.5" stroke="#c89234" strokeWidth="2.4" />
              <circle cx="24" cy="18" r="9.8" stroke="#f6df98" strokeWidth="0.9" opacity="0.7" />
            </g>
            {/* Right Ring */}
            <g data-fam-ring="right">
              <circle cx="40" cy="18" r="11.5" stroke="#b67d22" strokeWidth="2.4" />
              <circle cx="40" cy="18" r="9.8" stroke="#f6df98" strokeWidth="0.9" opacity="0.7" />
            </g>
          </svg>

          {ringPulse > 0 && (
            <motion.span
              key={ringPulse}
              aria-hidden="true"
              initial={{ scale: 0.5, opacity: 0.85 }}
              animate={{ scale: 2.3, opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-0 rounded-full border border-[#d69f44]"
            />
          )}
        </motion.button>

        <span
          data-fam-rings-line
          className="h-[1px] flex-1 origin-left bg-gradient-to-r from-[#8d6127]/75 to-transparent"
        />
      </div>

      {/* Band 6: Bride Honor Block */}
      <ParentHonorBlock
        roleKey="bride"
        roleLabel={copy.brideRoleLabel}
        fullName={brideFullName}
        relationLabel={copy.brideRelationLabel}
        parents={brideParents}
      />

      {/* Band 7: Closing Gold Rule 3 */}
      <TaperedGoldRule />
    </div>
  );
};
