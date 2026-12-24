import React from 'react';

// Tablet/desktop backdrop behind the mobile-width invitation: the card's own burgundy floral
// artwork, softly blurred and vignetted, covering the whole screen edge to edge.
export const DesktopBackdrop: React.FC<{ className?: string }> = ({ className = 'fixed' }) => (
  <div aria-hidden="true" className={`hidden sm:block ${className} inset-0 z-0 pointer-events-none overflow-hidden`}>
    <img decoding="async"
      src="/invitation-8/assets/burgundy-floral-gold-frame.webp"
      alt=""
      draggable={false}
      className="absolute inset-0 w-full h-full object-cover scale-110 blur-[6px] opacity-90"
    />
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(23,9,12,0.25)_0%,rgba(23,9,12,0.6)_55%,rgba(23,9,12,0.88)_100%)]" />
  </div>
);
