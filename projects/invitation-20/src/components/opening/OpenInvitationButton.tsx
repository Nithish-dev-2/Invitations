import React from 'react';
import { motion } from 'framer-motion';

interface OpenInvitationButtonProps {
  label: string;
  onOpen: () => void;
  disabled?: boolean;
}

/**
 * Vintage Tamil cinema-ticket placard CTA button.
 * Matches the warm parchment placard with double maroon border,
 * golden-ochre offset drop shadow, and play triangle.
 * Uses Framer Motion for tactile hover/tap spring physics while outer wrapper
 * attributes remain GSAP-controlled.
 */
export const OpenInvitationButton: React.FC<OpenInvitationButtonProps> = ({
  label,
  onOpen,
  disabled = false,
}) => {
  return (
    <div
      data-opening-cta
      className="relative flex w-full items-center justify-center px-[4cqw]"
    >
      {/* Main Tactile Placard Button */}
      <motion.button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onOpen();
        }}
        disabled={disabled}
        whileHover={disabled ? undefined : { y: -2, scale: 1.025 }}
        whileTap={disabled ? undefined : { y: 3, scale: 0.985 }}
        transition={{ type: 'spring', stiffness: 420, damping: 24 }}
        className="group relative inline-flex cursor-pointer items-center justify-center rounded-[1.4cqw] border-[1.5px] border-[#951912] bg-[#fce2b6] px-[4.8cqw] py-[2.3cqw] text-[#0b333b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f9d89f] disabled:cursor-default"
        style={{
          boxShadow: '0 10px 24px rgba(3, 18, 22, 0.48)',
        }}
      >
        {/* Inner maroon hairline border */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[3px] rounded-[1cqw] border border-[#951912]/70"
        />

        {/* Warm sunlight sheen sweep across button surface */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[3px] overflow-hidden rounded-[1cqw]"
        >
          <span className="animate-ticket-sheen absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
        </span>

        {/* Label & Play Triangle */}
        <span className="relative z-10 flex items-center gap-[2.4cqw]">
          <svg
            aria-hidden="true"
            viewBox="0 0 16 18"
            className="h-[3.2cqw] w-[3.2cqw] min-h-[12px] min-w-[12px] text-[#8e120c] transition-transform duration-300 group-hover:translate-x-0.5"
            fill="currentColor"
          >
            <path d="M2 1.6C2 1.05 2.6 0.72 3.06 1.02L14.4 8.42C14.82 8.7 14.82 9.3 14.4 9.58L3.06 16.98C2.6 17.28 2 16.95 2 16.4V1.6Z" />
          </svg>

          <span className="font-['Courier_Prime',monospace] text-[3.55cqw] font-bold tracking-[0.02em] text-[#0b333b] whitespace-nowrap">
            {label}
          </span>
        </span>
      </motion.button>
    </div>
  );
};
