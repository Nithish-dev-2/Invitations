import React from 'react';

interface OvalWaxSealProps {
  className?: string;
}

export const OvalWaxSeal: React.FC<OvalWaxSealProps> = ({ className = '' }) => {
  return (
    <div
      className={`relative w-[68px] h-[83px] sm:w-[74px] sm:h-[90px] flex items-center justify-center select-none cursor-pointer ${className}`}
    >
      <img
        src="/invitation-2/assets/wax_seal_vd.webp"
        alt="Pearl Wax Seal Monogram V & D"
        className="w-full h-full object-contain pointer-events-none drop-shadow-[0_10px_22px_rgba(55,42,25,0.26)] hover:drop-shadow-[0_12px_26px_rgba(55,42,25,0.34)] transition-all duration-300"
      />
    </div>
  );
};
