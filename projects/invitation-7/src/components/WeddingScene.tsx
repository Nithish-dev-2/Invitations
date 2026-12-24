import React, { useRef, useState, useEffect } from 'react';

export interface WeddingSceneProps {
  children?: React.ReactNode;
  className?: string;
  maxWidthClass?: string;
  invitationOffsetTop?: number;
}

export const WeddingScene: React.FC<WeddingSceneProps> = ({
  children,
  className = '',
  maxWidthClass = 'max-w-[480px]',
}) => {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [gradientStops, setGradientStops] = useState<{
    churchEndPct: number;
    dateMidPct: number;
    transitionStartPct: number;
    invitationStartPct: number;
  }>({
    churchEndPct: 42,
    dateMidPct: 56,
    transitionStartPct: 66,
    invitationStartPct: 75,
  });

  useEffect(() => {
    const updateStops = () => {
      if (!sceneRef.current) return;
      const sceneHeight = sceneRef.current.offsetHeight;
      if (sceneHeight <= 0) return;

      const heroEl = sceneRef.current.querySelector('section[aria-label="Christian Wedding Invitation Hero"]') as HTMLElement;
      const dateEl = sceneRef.current.querySelector('section[aria-label="Save The Date Animated Journey"]') as HTMLElement;
      const invEl = sceneRef.current.querySelector('section[aria-label="Wedding Invitation Section"]') as HTMLElement;

      if (heroEl && dateEl && invEl) {
        const heroHeight = heroEl.offsetHeight;
        const dateHeight = dateEl.offsetHeight;
        const invStart = heroHeight + dateHeight;

        // Transition starts smoothly behind the lower car area (~480px before invitation)
        const transitionStart = Math.max(heroHeight, invStart - 480);

        setGradientStops({
          churchEndPct: Math.round((heroHeight * 0.85 / sceneHeight) * 100),
          dateMidPct: Math.round(((heroHeight + dateHeight * 0.45) / sceneHeight) * 100),
          transitionStartPct: Math.round((transitionStart / sceneHeight) * 100),
          invitationStartPct: Math.round((invStart / sceneHeight) * 100),
        });
      }
    };

    updateStops();
    const observer = new ResizeObserver(updateStops);
    if (sceneRef.current) {
      observer.observe(sceneRef.current);
    }
    window.addEventListener('resize', updateStops);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateStops);
    };
  }, []);

  return (
    <div
      ref={sceneRef}
      className={`relative isolate w-full ${maxWidthClass} mx-auto transition-all duration-300 overflow-visible ${className}`}
      id="wedding-scene"
    >
      {/* =====================================================================
          CONTINUOUS UNDERLYING BACKGROUND CANVAS (Requirement 2 & 4)
          - Bright blue behind the church (#0589ef / #1b76cb)
          - Medium blue behind the date and car (#408ecc)
          - Silk gradient transition smoothly melting down behind car (#4c90c7 -> #6ba5d4 -> #90c0e5 -> #b9dbf4)
          - Pale powder blue behind the invitation (#e3f0fb -> #d4e8f7)
          Stationary in layout, guaranteed seamless with no seams or gaps
          ===================================================================== */}
      <div
        className="absolute inset-0 w-full h-full pointer-events-none -z-50 select-none overflow-hidden"
        style={{
          background: `linear-gradient(
            to bottom,
            #0589ef 0%,
            #1b76cb ${gradientStops.churchEndPct}%,
            #307bb5 ${gradientStops.dateMidPct}%,
            #358bc7 ${gradientStops.transitionStartPct}%,
            #5baae8 ${gradientStops.invitationStartPct}%,
            #62abdf ${gradientStops.invitationStartPct + 6}%,
            #9ecdee ${gradientStops.invitationStartPct + 14}%,
            #d4e8f7 100%
          )`,
        }}
        aria-hidden="true"
      />

      {/* Sections in normal document flow */}
      {children}
    </div>
  );
};

export default WeddingScene;
