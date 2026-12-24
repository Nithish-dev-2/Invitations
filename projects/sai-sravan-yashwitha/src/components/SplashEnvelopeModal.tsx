import React, { useState } from 'react';

interface SplashEnvelopeModalProps {
  showSplash: boolean;
  onOpening: () => void;
  onInteractionReady: () => void;
  onOpen: () => void;
}

export const SplashEnvelopeModal: React.FC<SplashEnvelopeModalProps> = ({
  showSplash, onOpening, onInteractionReady, onOpen,
}) => {
  const [isOpening, setIsOpening] = useState(false);
  const openInvitation = () => {
    if (isOpening) return;
    setIsOpening(true);
    onOpening();
    window.setTimeout(onInteractionReady, 760);
    window.setTimeout(onOpen, 1450);
  };
  if (!showSplash) return null;

  return (
    <div className={`temple-intro${isOpening ? ' temple-intro--opening' : ''}`} role="dialog" aria-modal="true" aria-label="Open the wedding invitation">
      <picture className="temple-intro__hall" aria-hidden="true">
        <source media="(min-width: 600px) and (min-aspect-ratio: 4/3)" srcSet="/temple-entrance-wide-v2.webp" />
        <img alt="" />
      </picture>
      <img className="temple-intro__diya temple-intro__diya--left" src="/splash-diya.webp" alt="" aria-hidden="true" />
      <img className="temple-intro__diya temple-intro__diya--right" src="/splash-diya.webp" alt="" aria-hidden="true" />
      <div className="temple-intro__flank temple-intro__flank--left" aria-hidden="true">
        <span className="temple-intro__flank-role">The Groom</span>
        <span className="temple-intro__flank-name">Aathi Rakesh</span>
        <span className="temple-intro__flank-rule"><i /></span>
      </div>
      <div className="temple-intro__flank temple-intro__flank--right" aria-hidden="true">
        <span className="temple-intro__flank-role">The Bride</span>
        <span className="temple-intro__flank-name">Lalitha Sruthi</span>
        <span className="temple-intro__flank-rule"><i /></span>
      </div>
      <div className="temple-intro__stage">
        <div className="temple-intro__door temple-intro__door--left" aria-hidden="true">
          <img src="/temple-door-left.webp" alt="" fetchPriority="high" />
        </div>
        <div className="temple-intro__door temple-intro__door--right" aria-hidden="true">
          <img src="/temple-door-right.webp" alt="" fetchPriority="high" />
        </div>
        <img className="temple-intro__arch" src="/golden-temple-arch.webp" alt="" aria-hidden="true" fetchPriority="high" />
        <div className="temple-intro__content">
          <p className="temple-intro__eyebrow">With all our hearts</p>
          <div className="temple-intro__ornament" aria-hidden="true"><span /><i /><span /></div>
          <h1>You are invited</h1>
          <p className="temple-intro__subtitle">to celebrate with us</p>
          <p className="temple-intro__date" aria-label="13 December 2026">
            <span aria-hidden="true" />13 <i aria-hidden="true" /> 12 <i aria-hidden="true" /> 2026<span aria-hidden="true" />
          </p>
          <button type="button" onClick={openInvitation} disabled={isOpening} className="temple-intro__button">
            <i aria-hidden="true" />
            <span className="temple-intro__button-label">Open Invitation</span>
            <i aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
