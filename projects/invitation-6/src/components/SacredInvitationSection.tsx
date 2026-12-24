import { useState, useEffect, useRef } from 'react';

const COUPLE_FRAMES = [
  '/invitation-6/assets/invitation-section/couple-1.webp',
  '/invitation-6/assets/invitation-section/couple-2.webp',
  '/invitation-6/assets/invitation-section/couple-3.webp',
  '/invitation-6/assets/invitation-section/couple-4.webp',
  '/invitation-6/assets/invitation-section/couple-5.webp',
  '/invitation-6/assets/invitation-section/couple-6.webp',
  '/invitation-6/assets/invitation-section/couple-7.webp',
  '/invitation-6/assets/invitation-section/couple-8.webp',
  '/invitation-6/assets/invitation-section/couple-9.webp',
  '/invitation-6/assets/invitation-section/couple-10.webp',
];

// Romantic 10-step sequence:
// 0: standing slightly apart
// 1-3: bride gradually stepping closer
// 4: hands reaching towards each other
// 5: fingers touching
// 6: holding hands closely
// 7: bride tilting her head towards him
// 8: bride leaning in toward his shoulder
// 9: tender emotional hold as bride rests her head on his shoulder (1800ms hold)
// Cycles back smoothly to standing apart
const SEQUENCE_STEPS = [
  { frame: 0, duration: 650 },
  { frame: 1, duration: 180 },
  { frame: 2, duration: 180 },
  { frame: 3, duration: 180 },
  { frame: 4, duration: 200 },
  { frame: 5, duration: 200 },
  { frame: 6, duration: 220 },
  { frame: 7, duration: 220 },
  { frame: 8, duration: 240 },
  { frame: 9, duration: 1800 }, // tender romantic hold when bride rests head on groom's shoulder
  { frame: 8, duration: 220 },
  { frame: 7, duration: 200 },
  { frame: 6, duration: 200 },
  { frame: 5, duration: 180 },
  { frame: 4, duration: 180 },
  { frame: 3, duration: 180 },
  { frame: 2, duration: 180 },
  { frame: 1, duration: 180 },
];

const FLOATING_PETALS = [
  { left: '14%', delay: '0s', duration: '10s', size: 'w-3 h-4', rotate: '12deg' },
  { left: '26%', delay: '3.2s', duration: '12s', size: 'w-2.5 h-3.5', rotate: '-25deg' },
  { left: '48%', delay: '1.5s', duration: '11s', size: 'w-3.5 h-4.5', rotate: '45deg' },
  { left: '72%', delay: '4.8s', duration: '13s', size: 'w-2.5 h-3.5', rotate: '-15deg' },
  { left: '84%', delay: '2.1s', duration: '9.5s', size: 'w-3 h-4', rotate: '30deg' },
  { left: '92%', delay: '6s', duration: '11.5s', size: 'w-2 h-3', rotate: '-40deg' },
];

export interface SacredInvitationSectionProps {
  className?: string;
}

export function SacredInvitationSection({ className = '' }: SacredInvitationSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [sequenceIndex, setSequenceIndex] = useState(0);

  // Intersection observer to activate animations when scrolled into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Fast frame sequence loop
  useEffect(() => {
    if (!isVisible) return;

    const currentStep = SEQUENCE_STEPS[sequenceIndex];
    const timer = setTimeout(() => {
      setSequenceIndex((prev) => (prev + 1) % SEQUENCE_STEPS.length);
    }, currentStep.duration);

    return () => clearTimeout(timer);
  }, [isVisible, sequenceIndex]);

  const activeFrame = SEQUENCE_STEPS[sequenceIndex].frame;

  return (
    <section
      ref={sectionRef}
      className={`relative w-full h-[100svh] bg-[#09111b] overflow-hidden flex items-center justify-center select-none ${className}`}
      aria-label="Sacred Wedding Invitation"
    >
      <style>{`
        @keyframes sacred-leaves-sway {
          0%, 100% {
            transform: rotate(0deg) translate3d(0, 0, 0);
          }
          50% {
            transform: rotate(0.4deg) translate3d(1.5px, -1px, 0);
          }
        }
        @keyframes sacred-floral-sway-left {
          0%, 100% {
            transform: rotate(0deg) translate3d(0, 0, 0);
          }
          50% {
            transform: rotate(0.4deg) translate3d(1.5px, -1px, 0);
          }
        }
        @keyframes sacred-floral-sway-right {
          0%, 100% {
            transform: rotate(0deg) translate3d(0, 0, 0);
          }
          50% {
            transform: rotate(-0.45deg) translate3d(-1.5px, 1px, 0);
          }
        }
        @keyframes sacred-petal-fall {
          0% {
            transform: translate3d(0, -20px, 0) rotate(0deg) scale(0.8);
            opacity: 0;
          }
          15% {
            opacity: 0.75;
          }
          85% {
            opacity: 0.75;
          }
          100% {
            transform: translate3d(60px, 110vh, 0) rotate(380deg) scale(1.1);
            opacity: 0;
          }
        }
        @keyframes sacred-fade-up {
          0% {
            opacity: 0;
            transform: translate3d(0, 30px, 0) scale(0.96);
            filter: blur(8px);
          }
          60% {
            filter: blur(1px);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
            filter: blur(0px);
          }
        }
        @keyframes sacred-star-reveal {
          0% {
            opacity: 0;
            transform: scale(0) rotate(-75deg);
            filter: drop-shadow(0 0 0px rgba(255, 216, 138, 0));
          }
          65% {
            transform: scale(1.4) rotate(15deg);
            filter: drop-shadow(0 0 16px rgba(255, 216, 138, 1));
          }
          100% {
            opacity: 1;
            transform: scale(1) rotate(0deg);
            filter: drop-shadow(0 0 8px rgba(255, 216, 138, 0.9));
          }
        }
        @keyframes sacred-rule-left {
          0% {
            opacity: 0;
            transform: scaleX(0);
            transform-origin: right center;
          }
          100% {
            opacity: 0.85;
            transform: scaleX(1);
            transform-origin: right center;
          }
        }
        @keyframes sacred-rule-right {
          0% {
            opacity: 0;
            transform: scaleX(0);
            transform-origin: left center;
          }
          100% {
            opacity: 0.85;
            transform: scaleX(1);
            transform-origin: left center;
          }
        }
        @keyframes sacred-calligraphy-reveal {
          0% {
            opacity: 0;
            transform: translate3d(0, 24px, 0) scale(0.92);
            filter: blur(10px) brightness(1.5);
          }
          50% {
            filter: blur(2px) brightness(1.2);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
            filter: blur(0px) brightness(1);
          }
        }
      `}</style>

      {/* Aspect Ratio 941/1672 Canvas matching Save the Date section */}
      <div
        className="relative aspect-[941/1672] h-full max-h-[100svh] w-auto max-w-full overflow-hidden bg-[#09111b] select-none shadow-[0_0_80px_rgba(0,0,0,0.8)] [@media(max-aspect-ratio:941/1672)]:w-full [@media(max-aspect-ratio:941/1672)]:h-full [@media(max-aspect-ratio:941/1672)]:max-h-[100svh] [@media(max-aspect-ratio:941/1672)]:aspect-auto"
      >
        {/* Layer 1: Background Layer (Twilight serenity) */}
        <div className="invitation-bg absolute inset-0 z-0">
          <img
            src="/invitation-6/assets/invitation-section/bg.webp"
            alt="Sacred Twilight Sky"
            className="w-full h-full object-cover object-center pointer-events-none"
            loading="eager"
          />
          {/* Soft top transition from car section */}
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#09111b] via-[#09111b]/60 to-transparent pointer-events-none z-1" />
          {/* Seamless bottom transition blending into Countdown section */}
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0a1c33] via-[#09111b]/80 to-transparent pointer-events-none z-1" />
        </div>

        {/* Layer 2: Side Floral & Tree Overlays */}
        {/* Left 1: Solid Braided Goldenwood Tree Trunk (Shifted further to the left, Stationary - Zero Movement) */}
        <div
          className="absolute inset-0 z-18 pointer-events-none"
          style={{ transform: 'translateX(-7.5%)' }}
        >
          <img
            src="/invitation-6/assets/invitation-section/tree-trunk-left.webp"
            alt="Braided Goldenwood Tree Trunk"
            className="w-full h-full object-cover pointer-events-none drop-shadow-[0_8px_20px_rgba(0,0,0,0.45)]"
            loading="eager"
          />
        </div>

        {/* Left 2: Left Leaves & Flowers Alone (Shifted further to the left, Ultra-Slow Gentle Breeze Sway - 14s) */}
        <div
          className="absolute inset-0 z-20 pointer-events-none"
          style={{ transform: 'translateX(-7.5%)' }}
        >
          <div
            className="floral-left w-full h-full pointer-events-none will-change-transform"
            style={{
              transformOrigin: '15% 20%',
              animation: isVisible ? 'sacred-leaves-sway 14s ease-in-out infinite' : 'none',
            }}
          >
            <img
              src="/invitation-6/assets/invitation-section/leaves-left.webp"
              alt="Left Garden Leaves & Florals"
              className="w-full h-full object-cover pointer-events-none drop-shadow-[0_4px_14px_rgba(0,0,0,0.35)]"
              loading="eager"
            />
          </div>
        </div>

        {/* Right: Hanging Foliage & Floral Garland (Shifted further to the right, Ultra-Slow Gentle Breeze Sway - 15.5s) */}
        <div
          className="absolute inset-0 z-20 pointer-events-none"
          style={{ transform: 'translateX(7.5%)' }}
        >
          <div
            className="floral-right w-full h-full pointer-events-none will-change-transform"
            style={{
              transformOrigin: '90% 15%',
              animation: isVisible ? 'sacred-floral-sway-right 15.5s ease-in-out infinite' : 'none',
              animationDelay: '-5.2s',
            }}
          >
            <img
              src="/invitation-6/assets/invitation-section/floral-right.webp"
              alt="Right Floral Garland"
              className="w-full h-full object-cover pointer-events-none drop-shadow-[0_8px_20px_rgba(0,0,0,0.45)]"
              loading="eager"
            />
          </div>
        </div>

        {/* Layer 3: Couple Animation Layer (Delicately scaled, grounded comfortably at bottom edge) */}
        <div
          className="couple-animation absolute z-15 pointer-events-none w-[51%] sm:w-[54%] aspect-[941/1672] will-change-transform"
          style={{
            left: '50.5%',
            transform: 'translateX(-50%)',
            bottom: '-3.8%',
          }}
        >
          {COUPLE_FRAMES.map((src, idx) => (
            <img
              key={idx}
              src={src}
              alt={`Couple Romantic Movement Frame ${idx + 1}`}
              className={`couple-frame absolute inset-0 w-full h-full object-contain pointer-events-none transition-opacity duration-150 ease-out ${
                activeFrame === idx ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
              loading="eager"
            />
          ))}
        </div>

        {/* Optional Gentle Floating Petals */}
        <div className="absolute inset-0 z-25 pointer-events-none overflow-hidden" aria-hidden="true">
          <svg className="hidden">
            <defs>
              <linearGradient id="sacredPetalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fde2e4" stopOpacity="0.95" />
                <stop offset="60%" stopColor="#f8bbd0" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#e6c875" stopOpacity="0.75" />
              </linearGradient>
            </defs>
          </svg>

          {isVisible &&
            FLOATING_PETALS.map((petal, i) => (
              <div
                key={i}
                className={`absolute ${petal.size}`}
                style={{
                  left: petal.left,
                  top: '-30px',
                  animation: `sacred-petal-fall ${petal.duration} linear infinite`,
                  animationDelay: petal.delay,
                  transform: `rotate(${petal.rotate})`,
                }}
              >
                <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]">
                  <path
                    d="M12 2C8 6 3.5 11 4.5 16C5.5 20.5 9.5 22 13 22C17.5 22 20.5 18 19.5 13C18.5 7 14 3 12 2Z"
                    fill="url(#sacredPetalGrad)"
                  />
                </svg>
              </div>
            ))}
        </div>

        {/* Layer 5: Content / Text Layer (Moved up to top: 15%) */}
        <div
          className="absolute inset-x-0 z-30 flex flex-col items-center text-center px-6 sm:px-8 pointer-events-none [@media(max-aspect-ratio:941/1672)]:!pt-[13.5%]"
          style={{ top: '15%' }}
        >
          {/* Subtle soft backdrop radial glow for pristine readability */}
          <div className="absolute -top-6 inset-x-2 h-[520px] bg-gradient-to-b from-[#09111b]/80 via-[#09111b]/40 to-transparent blur-2xl -z-10 pointer-events-none rounded-full" />

          {/* Heading: Regal Cinzel Serif with Expanding Gold Flanking Rules */}
          <div
            className={`invitation-title flex items-center justify-center gap-2.5 sm:gap-3 mb-1.5 sm:mb-2 ${
              isVisible ? '' : 'opacity-0'
            }`}
            style={{
              animation: isVisible ? 'sacred-fade-up 1.05s cubic-bezier(0.16, 1, 0.3, 1) forwards' : 'none',
              animationDelay: '0.15s',
            }}
          >
            <span
              className="w-8 sm:w-10 h-px bg-gradient-to-r from-transparent via-[#d4af37]/80 to-transparent"
              style={{
                animation: isVisible ? 'sacred-rule-left 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards' : 'none',
                animationDelay: '0.3s',
              }}
            />
            <h2 className="font-['Cinzel',serif] text-[13.5px] sm:text-[15.5px] font-semibold tracking-[0.28em] uppercase text-[#f5e2b3] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] whitespace-nowrap">
              The Invitation
            </h2>
            <span
              className="w-8 sm:w-10 h-px bg-gradient-to-l from-transparent via-[#d4af37]/80 to-transparent"
              style={{
                animation: isVisible ? 'sacred-rule-right 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards' : 'none',
                animationDelay: '0.3s',
              }}
            />
          </div>

          {/* Quote: Delicate Italic Serif */}
          <p
            className={`invitation-quote font-['Ivory_Cormorant',serif] italic text-[16px] sm:text-[18.5px] text-[#f8e8cb] leading-[1.35] max-w-[290px] sm:max-w-[320px] mx-auto mt-1.5 mb-2 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] ${
              isVisible ? '' : 'opacity-0'
            }`}
            style={{
              animation: isVisible ? 'sacred-fade-up 1.1s cubic-bezier(0.16, 1, 0.3, 1) forwards' : 'none',
              animationDelay: '0.38s',
            }}
          >
            “Your presence will make our day unforgettable.”
          </p>

          {/* Golden Ornament Accent: Twinkling Star Expansion */}
          <div
            className={`my-2 sm:my-2.5 flex items-center justify-center ${
              isVisible ? '' : 'opacity-0'
            }`}
            style={{
              animation: isVisible ? 'sacred-star-reveal 1.15s cubic-bezier(0.2, 0.9, 0.3, 1.2) forwards' : 'none',
              animationDelay: '0.6s',
            }}
          >
            <span className="text-[#ffd88a] text-[13px] sm:text-[14px] opacity-90 drop-shadow-[0_0_8px_rgba(255,216,138,0.9)]">✦</span>
          </div>

          {/* Invitation Lines: Families' blessings & Wedding */}
          <div
            className={`invitation-lines font-['Ivory_Cormorant',serif] text-[#f2e7d7] text-[17px] sm:text-[19.5px] font-normal leading-[1.48] max-w-[290px] sm:max-w-[330px] mx-auto space-y-0.5 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] ${
              isVisible ? '' : 'opacity-0'
            }`}
            style={{
              animation: isVisible ? 'sacred-fade-up 1.15s cubic-bezier(0.16, 1, 0.3, 1) forwards' : 'none',
              animationDelay: '0.8s',
            }}
          >
            <p className="m-0">With our families’ blessings,</p>
            <p className="m-0">we invite you to celebrate</p>
            <p className="m-0 text-[#f5d59a] font-medium tracking-wide">our wedding</p>
          </div>

          {/* Signoff: Romantic Calligraphy with Golden Radiance Shimmer */}
          <div
            className={`invitation-signoff mt-2 sm:mt-2.5 ${
              isVisible ? '' : 'opacity-0'
            }`}
            style={{
              animation: isVisible ? 'sacred-calligraphy-reveal 1.25s cubic-bezier(0.16, 1, 0.3, 1) forwards' : 'none',
              animationDelay: '1.05s',
            }}
          >
            <p className="font-['Ananda'] text-[32px] sm:text-[37px] text-[#ffd88a] tracking-wide leading-none select-none drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]">
              With all our hearts
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SacredInvitationSection;
