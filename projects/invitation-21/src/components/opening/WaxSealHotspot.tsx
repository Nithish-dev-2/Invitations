import React from 'react';
import { motion } from 'framer-motion';

interface WaxSealHotspotProps {
  sealSrc: string;
  ariaLabel: string;
  onOpen: () => void;
  disabled?: boolean;
}

const SEAL_EMBERS = [
  { id: 1, left: '36%', top: '16%', dx: -6, dy: -20, duration: 3.1, delay: 0.2, size: 3.5 },
  { id: 2, left: '50%', top: '12%', dx: 3, dy: -24, duration: 3.5, delay: 1.4, size: 4 },
  { id: 3, left: '64%', top: '18%', dx: 7, dy: -19, duration: 3.2, delay: 2.3, size: 3 },
];

/**
 * Interactive stitched-to-cord burgundy wax seal component
 * (centered over the gold cord knot at x=49.95%, y=80.70%).
 *
 * Uses aspect-ratio: 1/1 in container width units so the medallion always renders
 * cleanly circular across tall phones and 9:16 desktops, paired with candlelit halos,
 * radially feathered gold-leaf sheen, cross sparkles, and rising embers.
 */
export const WaxSealHotspot: React.FC<WaxSealHotspotProps> = ({
  sealSrc,
  ariaLabel,
  onOpen,
  disabled = false,
}) => {
  return (
    <div
      data-seal-wrap
      className="pointer-events-auto absolute z-30 -translate-x-1/2 -translate-y-1/2 select-none"
      style={{
        left: '49.95%',
        top: '80.70%',
        width: '19.6cqw',
        aspectRatio: '1 / 1',
      }}
    >
      {/* Diffused outer amber candlelit halo behind the scalloped wax petals */}
      <span
        data-seal-halo
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[26%] rounded-full opacity-45 blur-[10px] mix-blend-screen"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 224, 152, 0.56) 0%, rgba(214, 148, 56, 0.24) 40%, transparent 72%)',
        }}
      />

      {/* Celebratory concentric feathered light waves triggered on seal tap */}
      <span
        data-seal-wave
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[6%] rounded-full opacity-0 blur-[5px] mix-blend-screen"
        style={{
          background:
            'radial-gradient(circle, transparent 42%, rgba(255, 232, 168, 0.72) 56%, rgba(232, 164, 58, 0.35) 66%, transparent 76%)',
        }}
      />
      <span
        data-seal-wave
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[10%] rounded-full opacity-0 blur-[7px] mix-blend-screen"
        style={{
          background:
            'radial-gradient(circle, transparent 44%, rgba(255, 244, 208, 0.58) 58%, rgba(196, 62, 88, 0.28) 68%, transparent 78%)',
        }}
      />

      {/* Tactile Framer Motion seal trigger wrapping the actual Burgundy Wax Seal image */}
      <motion.button
        data-seal-btn
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onOpen();
        }}
        disabled={disabled}
        aria-label={ariaLabel}
        whileHover={disabled ? undefined : { scale: 1.07, y: -2 }}
        whileTap={disabled ? undefined : { scale: 0.91, y: 1.5 }}
        transition={{ type: 'spring', stiffness: 420, damping: 22 }}
        className="group relative flex h-full w-full cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5d88e]/80 disabled:cursor-default"
      >
        {/* Physical embossed Burgundy Wax Seal artwork with warm cathedral shadow */}
        <img
          data-seal-img
          src={sealSrc}
          alt=""
          draggable={false}
          className="pointer-events-none h-full w-full object-contain drop-shadow-[0_7px_12px_rgba(24,4,10,0.58)] transition-all duration-300 group-hover:brightness-105 group-hover:drop-shadow-[0_10px_18px_rgba(24,4,10,0.68)]"
        />

        {/* Soft breathing wax-core warmth centered directly over the embossed cross */}
        <span
          data-seal-core-glow
          aria-hidden="true"
          className="pointer-events-none absolute inset-[16%] rounded-full opacity-35 blur-[5px] mix-blend-screen"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 232, 174, 0.54) 0%, rgba(232, 164, 62, 0.22) 48%, transparent 74%)',
          }}
        />

        {/* Feathered diagonal gold-leaf sheen masked cleanly inside the stamped wax crest */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[15%] overflow-hidden mix-blend-screen"
          style={{
            maskImage: 'radial-gradient(circle, rgba(0,0,0,1) 36%, transparent 66%)',
            WebkitMaskImage: 'radial-gradient(circle, rgba(0,0,0,1) 36%, transparent 66%)',
          }}
        >
          <span
            data-seal-sheen
            className="absolute inset-y-[-10%] left-0 w-[44%] -skew-x-20 opacity-0"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255, 240, 192, 0.28) 32%, rgba(255, 250, 226, 0.68) 50%, rgba(255, 240, 192, 0.28) 68%, transparent 100%)',
            }}
          />
        </span>

        {/* Warm interior highlight intensified gently on hover/press */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[14%] rounded-full opacity-0 blur-[6px] mix-blend-screen transition-opacity duration-300 group-hover:opacity-65 group-active:opacity-90"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 236, 178, 0.72) 0%, rgba(236, 174, 72, 0.3) 46%, transparent 72%)',
          }}
        />

        {/* Primary 4-point gold twinkle perched on upper cross finial */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute h-[20%] w-[20%] -translate-x-1/2 -translate-y-1/2"
          style={{ left: '53%', top: '26%' }}
        >
          <svg
            viewBox="0 0 24 24"
            className="animate-seal-glint h-full w-full drop-shadow-[0_0_6px_rgba(255,232,168,0.92)]"
          >
            <path
              d="M12 1 L14.2 9.8 L23 12 L14.2 14.2 L12 23 L9.8 14.2 L1 12 L9.8 9.8 Z"
              fill="#fff3cf"
            />
          </svg>
        </span>

        {/* Secondary out-of-phase twinkle along the embossed left laurel wreath */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute h-[14%] w-[14%] -translate-x-1/2 -translate-y-1/2"
          style={{ left: '34%', top: '47%' }}
        >
          <svg
            viewBox="0 0 24 24"
            className="animate-seal-glint-delayed h-full w-full drop-shadow-[0_0_5px_rgba(255,224,148,0.85)]"
          >
            <path
              d="M12 1 L14.2 9.8 L23 12 L14.2 14.2 L12 23 L9.8 14.2 L1 12 L9.8 9.8 Z"
              fill="#ffe9b0"
            />
          </svg>
        </span>
      </motion.button>

      {/* Delicate candlelight embers drifting softly upward from wax rim */}
      {SEAL_EMBERS.map((ember) => (
        <span
          key={ember.id}
          data-seal-ember
          data-dx={ember.dx}
          data-dy={ember.dy}
          data-duration={ember.duration}
          data-delay={ember.delay}
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full bg-[#ffe8ae] opacity-0"
          style={{
            left: ember.left,
            top: ember.top,
            width: ember.size,
            height: ember.size,
            boxShadow: '0 0 6px 1.5px rgba(255, 214, 122, 0.72)',
          }}
        />
      ))}
    </div>
  );
};
