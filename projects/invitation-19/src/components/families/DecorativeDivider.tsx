/**
 * DecorativeDivider.tsx
 * Reusable South Indian antique-gold hairline & kolam separators with smooth
 * center-outward reveal animation on scroll.
 */
import React from 'react';
import { motion } from 'framer-motion';

export type DividerVariant = 'heading' | 'card' | 'kolam' | 'blessing';

interface DecorativeDividerProps {
  variant?: DividerVariant;
  visible?: boolean;
  reducedMotion?: boolean;
  delay?: number;
  className?: string;
}

export const DecorativeDivider: React.FC<DecorativeDividerProps> = ({
  variant = 'card',
  visible = true,
  reducedMotion = false,
  delay = 0.15,
  className = '',
}) => {
  const ease = [0.22, 1, 0.36, 1] as const;
  const lineDur = reducedMotion ? 0 : 0.55;

  if (variant === 'kolam') {
    return (
      <div
        aria-hidden="true"
        className={`flex w-[58%] max-w-[230px] items-center justify-center gap-3 ${className}`}
      >
        <motion.span
          initial={reducedMotion ? false : { scaleX: 0, opacity: 0 }}
          animate={visible ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
          transition={{ duration: lineDur, delay, ease }}
          style={{ transformOrigin: 'right center' }}
          className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#B67B28]/70 to-[#780D16]/75"
        />
        <motion.svg
          viewBox="0 0 44 20"
          className="h-4 w-9 shrink-0 text-[#B67B28]"
          fill="none"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={visible ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.4, delay: delay + 0.1 }}
        >
          <path
            d="M22,2 L29,10 L22,18 L15,10 Z"
            stroke="#780D16"
            strokeWidth="1.15"
            fill="#F5D18A"
            fillOpacity="0.55"
          />
          <circle cx="22" cy="10" r="2.2" fill="#780D16" />
          <path d="M11,6 Q15,10 11,14 Q7,10 11,6 Z" stroke="#B67B28" strokeWidth="1" fill="#F5D18A" fillOpacity="0.4" />
          <path d="M33,6 Q29,10 33,14 Q37,10 33,6 Z" stroke="#B67B28" strokeWidth="1" fill="#F5D18A" fillOpacity="0.4" />
          <circle cx="4" cy="10" r="1.2" fill="#B67B28" />
          <circle cx="40" cy="10" r="1.2" fill="#B67B28" />
        </motion.svg>
        <motion.span
          initial={reducedMotion ? false : { scaleX: 0, opacity: 0 }}
          animate={visible ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
          transition={{ duration: lineDur, delay, ease }}
          style={{ transformOrigin: 'left center' }}
          className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#B67B28]/70 to-[#780D16]/75"
        />
      </div>
    );
  }

  const widthClass =
    variant === 'heading'
      ? 'w-[62%] max-w-[230px]'
      : variant === 'blessing'
        ? 'w-[48%] max-w-[170px]'
        : 'w-[54%] max-w-[165px]';

  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-2 ${widthClass} ${className}`}
    >
      <motion.span
        initial={reducedMotion ? false : { scaleX: 0, opacity: 0 }}
        animate={visible ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
        transition={{ duration: lineDur, delay, ease }}
        style={{ transformOrigin: 'right center' }}
        className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#B67B28]"
      />
      {variant === 'heading' || variant === 'blessing' ? (
        <motion.svg
          viewBox="0 0 28 16"
          className="h-3.5 w-6 shrink-0 text-[#B67B28]"
          fill="currentColor"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={visible ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.35, delay: delay + 0.08 }}
        >
          <path d="M14,1 C16,5 17,9.5 14,13.5 C11,9.5 12,5 14,1 Z" />
          <path d="M14,13.5 C9.8,11.5 6,8.2 5,4 C9,5.5 12,8.5 14,13.5 Z" fillOpacity="0.8" />
          <path d="M14,13.5 C18.2,11.5 22,8.2 23,4 C19,5.5 16,8.5 14,13.5 Z" fillOpacity="0.8" />
        </motion.svg>
      ) : (
        <motion.span
          className="flex items-center gap-1"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={visible ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.35, delay: delay + 0.08 }}
        >
          <span className="h-1 w-1 rotate-45 bg-[#B67B28]/70" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#780D16]" />
          <span className="h-1 w-1 rotate-45 bg-[#B67B28]/70" />
        </motion.span>
      )}
      <motion.span
        initial={reducedMotion ? false : { scaleX: 0, opacity: 0 }}
        animate={visible ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
        transition={{ duration: lineDur, delay, ease }}
        style={{ transformOrigin: 'left center' }}
        className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#B67B28]"
      />
    </div>
  );
};
