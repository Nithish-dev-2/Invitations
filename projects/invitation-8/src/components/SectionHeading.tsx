import React from 'react';
import { RevealOnScroll } from './RevealOnScroll';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  alignment?: 'center' | 'left' | 'right';
  variant?: 'light' | 'dark';
  className?: string;
  withDivider?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  subtitle,
  eyebrow,
  alignment = 'center',
  variant = 'light',
  className = '',
  withDivider = false,
}) => {
  const alignClass =
    alignment === 'center'
      ? 'text-center items-center'
      : alignment === 'right'
      ? 'text-right items-end'
      : 'text-left items-start';

  const isLight = variant === 'light';

  return (
    <RevealOnScroll className={`flex flex-col ${alignClass} ${className}`}>
      {eyebrow && (
        <span
          className={`text-[11px] sm:text-xs uppercase tracking-[0.25em] font-sans font-medium mb-2 ${
            isLight ? 'text-[#80665C]' : 'text-[#D8B17C]'
          }`}
        >
          {eyebrow}
        </span>
      )}

      <h2
        className={`font-editorial text-3xl sm:text-4xl md:text-5xl tracking-normal font-normal leading-tight ${
          isLight ? 'text-[#321D20]' : 'text-[#F4E7DF]'
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-2 text-xs sm:text-sm uppercase tracking-[0.2em] font-sans font-light max-w-md ${
            isLight ? 'text-[#6F2335]' : 'text-[#D7B5AF]'
          }`}
        >
          {subtitle}
        </p>
      )}

      {withDivider && (
        <div className="flex items-center justify-center gap-3 my-4 w-full max-w-[200px]">
          <div
            className={`h-[1px] flex-1 ${
              isLight ? 'bg-[#D8B17C]/60' : 'bg-[#D8B17C]/40'
            }`}
          />
          <div className="rotate-45 w-1.5 h-1.5 bg-[#D8B17C]" />
          <div
            className={`h-[1px] flex-1 ${
              isLight ? 'bg-[#D8B17C]/60' : 'bg-[#D8B17C]/40'
            }`}
          />
        </div>
      )}
    </RevealOnScroll>
  );
};
