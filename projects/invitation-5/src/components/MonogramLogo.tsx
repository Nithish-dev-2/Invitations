import React from 'react';

interface MonogramLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const MonogramLogo: React.FC<MonogramLogoProps> = ({ className = '', size = 'md' }) => {
  const sizeClasses = {
    sm: {
      letter: 'text-[22px]',
      amp: 'text-[19px] mx-1.5',
    },
    md: {
      letter: 'text-[32px] min-[360px]:text-[36px] sm:text-[40px]',
      amp: 'text-[28px] min-[360px]:text-[32px] sm:text-[36px] mx-2 sm:mx-2.5',
    },
    lg: {
      letter: 'text-[42px] sm:text-[48px]',
      amp: 'text-[38px] sm:text-[44px] mx-2.5 sm:mx-3',
    },
    xl: {
      letter: 'text-[54px] sm:text-[62px]',
      amp: 'text-[48px] sm:text-[56px] mx-3 sm:mx-4',
    },
  };

  const currentSize = sizeClasses[size];

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      aria-label="Amit &amp; Ishwary Logo"
    >
      <div className="flex items-center justify-center leading-none tracking-[0.14em]">
        <span
          className={`font-playfair font-normal leading-none bg-clip-text text-transparent bg-gradient-to-b from-[#FFFDF9] via-[#F7E1A6] to-[#C5A059] drop-shadow-[0_2px_12px_rgba(212,175,55,0.45)] ${currentSize.letter}`}
        >
          A
        </span>
        <span
          className={`font-cormorant italic font-normal leading-none text-[#F5DF9E] drop-shadow-[0_2px_8px_rgba(212,175,55,0.35)] ${currentSize.amp}`}
        >
          &amp;
        </span>
        <span
          className={`font-playfair font-normal leading-none bg-clip-text text-transparent bg-gradient-to-b from-[#FFFDF9] via-[#F7E1A6] to-[#C5A059] drop-shadow-[0_2px_12px_rgba(212,175,55,0.45)] ${currentSize.letter}`}
        >
          I
        </span>
      </div>
    </div>
  );
};

export default MonogramLogo;
