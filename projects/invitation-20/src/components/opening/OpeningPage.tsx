import React, { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../../gsap';
import type { WeddingDetails } from '../../weddingDetails';
import { LivingVillageScene } from './LivingVillageScene';
import { InvitationHeader } from './InvitationHeader';
import { OpenInvitationButton } from './OpenInvitationButton';

interface OpeningPageProps {
  details: WeddingDetails;
  isOpen: boolean;
  onUnlockAudio?: () => void;
  onStartReveal?: () => void;
  onOpenComplete: () => void;
}

/**
 * OpeningPage.tsx
 * Borderless Warm Tamil Village Wedding Opening Scene.
 *
 * GSAP handles:
 *  - Entrance choreography (scene settle, Kolam SVG stroke-draw, copy reveal, CTA rise)
 *  - Continuous ambient lighting & particle life (porch tungsten bulb breath, dusk fireflies, drifting jasmine/rose petals)
 *  - Pointer depth parallax on desktop hover
 *  - Celebratory doorway lantern bloom & dolly-in transition on Open Invitation click
 *
 * Framer Motion handles tactile button hover/tap springs inside OpenInvitationButton
 * and downstream scene transitions.
 */
export const OpeningPage: React.FC<OpeningPageProps> = ({
  details,
  isOpen,
  onUnlockAudio,
  onStartReveal,
  onOpenComplete,
}) => {
  const [phase, setPhase] = useState<'idle' | 'opening' | 'done'>('idle');
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const openTlRef = useRef<gsap.core.Timeline | null>(null);

  // Setup GSAP entrance choreography, ambient living scene loops, and subtle pointer parallax
  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage || isOpen) return;

    if (prefersReducedMotion()) {
      const hiddenEls = stage.querySelectorAll<HTMLElement>(
        '[data-header-item], [data-header-name], [data-opening-cta]'
      );
      gsap.set(hiddenEls, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      const sceneLayer = stage.querySelector<HTMLElement>('[data-scene-layer]');
      const kolamPaths = stage.querySelectorAll<SVGPathElement>('[data-kolam-path]');
      const kolamDots = stage.querySelectorAll<SVGCircleElement>('[data-kolam-dot]');
      const headerItems = stage.querySelectorAll<HTMLElement>('[data-header-item]');
      const headerNames = stage.querySelectorAll<HTMLElement>('[data-header-name]');
      const ctaWrap = stage.querySelector<HTMLElement>('[data-opening-cta]');
      const porchGlow = stage.querySelector<HTMLElement>('[data-porch-glow]');
      const doorSpill = stage.querySelector<HTMLElement>('[data-door-spill]');
      const particles = stage.querySelectorAll<HTMLElement>('[data-ambient-particle]');

      // Prepare SVG Kolam strokes for authentic draw-in
      kolamPaths.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      });

      const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // 1. Subtle dusk scene settle
      if (sceneLayer) {
        introTl.fromTo(
          sceneLayer,
          { opacity: 0, scale: 1.035 },
          { opacity: 1, scale: 1, duration: 1.05, ease: 'power2.out' },
          0
        );
      }

      // 2. Kolam stroke draw + pulli dots pop
      if (kolamPaths.length) {
        introTl.to(
          kolamPaths,
          {
            strokeDashoffset: 0,
            duration: 0.95,
            stagger: 0.14,
            ease: 'power2.inOut',
          },
          0.16
        );
      }
      if (kolamDots.length) {
        introTl.fromTo(
          kolamDots,
          { scale: 0, transformOrigin: '50% 50%', opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.38, stagger: 0.04, ease: 'back.out(2)' },
          0.62
        );
      }

      // 3. "YOU'RE INVITED" & "to the wedding of"
      introTl.fromTo(
        headerItems,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.65, stagger: 0.12 },
        0.34
      );

      // 4. Couple names in Berkshire Swash emerge smoothly
      introTl.fromTo(
        headerNames,
        { opacity: 0, y: 18, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.85, stagger: 0.14, ease: 'expo.out' },
        0.52
      );

      // 5. Open Invitation ticket CTA slides gently onto the teal road
      if (ctaWrap) {
        introTl.fromTo(
          ctaWrap,
          { opacity: 0, y: 20, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.75, ease: 'power3.out' },
          0.74
        );
      }

      // Ambient loop A: Warm breathing porch bulb & doorway light spill
      if (porchGlow) {
        gsap.to(porchGlow, {
          scale: 1.14,
          opacity: 0.9,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
      if (doorSpill) {
        gsap.to(doorSpill, {
          scale: 1.07,
          opacity: 0.85,
          duration: 3.3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 0.5,
        });
      }

      // Ambient loop B: Gentle dusk fireflies & drifting jasmine/rose petals
      particles.forEach((el) => {
        const dx = Number(el.dataset.dx ?? 12);
        const dy = Number(el.dataset.dy ?? 30);
        const rot = Number(el.dataset.rot ?? 40);
        const duration = Number(el.dataset.duration ?? 6);
        const delay = Number(el.dataset.delay ?? 0);

        const loop = gsap.timeline({ repeat: -1, delay });
        loop
          .fromTo(
            el,
            { opacity: 0, x: 0, y: 0, rotation: 0, scale: 0.7 },
            {
              opacity: 0.82,
              x: dx * 0.48,
              y: dy * 0.45,
              rotation: rot * 0.45,
              scale: 1,
              duration: duration * 0.45,
              ease: 'sine.out',
            }
          )
          .to(el, {
            opacity: 0,
            x: dx,
            y: dy,
            rotation: rot,
            scale: 0.75,
            duration: duration * 0.55,
            ease: 'sine.in',
          });
      });

      // Subtle desktop pointer parallax between artwork and typography
      const headerWrap = stage.querySelector<HTMLElement>('[data-header-wrap]');
      if (sceneLayer && headerWrap && window.matchMedia('(pointer: fine)').matches) {
        const xScene = gsap.quickTo(sceneLayer, 'x', { duration: 0.7, ease: 'power2.out' });
        const yScene = gsap.quickTo(sceneLayer, 'y', { duration: 0.7, ease: 'power2.out' });
        const xText = gsap.quickTo(headerWrap, 'x', { duration: 0.7, ease: 'power2.out' });
        const yText = gsap.quickTo(headerWrap, 'y', { duration: 0.7, ease: 'power2.out' });

        const onPointerMove = (ev: PointerEvent) => {
          const rect = stage.getBoundingClientRect();
          const nx = ((ev.clientX - rect.left) / rect.width - 0.5) * 2;
          const ny = ((ev.clientY - rect.top) / rect.height - 0.5) * 2;
          xScene(nx * -4.5);
          yScene(ny * -3.5);
          xText(nx * 2.5);
          yText(ny * 2);
        };

        const onPointerLeave = () => {
          xScene(0);
          yScene(0);
          xText(0);
          yText(0);
        };

        root.addEventListener('pointermove', onPointerMove);
        root.addEventListener('pointerleave', onPointerLeave);

        return () => {
          root.removeEventListener('pointermove', onPointerMove);
          root.removeEventListener('pointerleave', onPointerLeave);
        };
      }
    }, stage);

    return () => {
      ctx.revert();
    };
  }, [isOpen]);

  useEffect(() => {
    return () => {
      openTlRef.current?.kill();
    };
  }, []);

  const handleOpen = () => {
    if (phase !== 'idle') return;
    setPhase('opening');
    // Trigger wedding soundtrack synchronously inside user click gesture so mobile/Safari allow playback
    onUnlockAudio?.();

    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage || prefersReducedMotion()) {
      onStartReveal?.();
      setPhase('done');
      onOpenComplete();
      return;
    }

    const headerWrap = stage.querySelector<HTMLElement>('[data-header-wrap]');
    const ctaWrap = stage.querySelector<HTMLElement>('[data-opening-cta]');
    const sceneLayer = stage.querySelector<HTMLElement>('[data-scene-layer]');
    const doorwayBloom = stage.querySelector<HTMLElement>('[data-doorway-bloom]');
    const burstPetals = stage.querySelectorAll<HTMLElement>('[data-burst-petal]');

    const tl = gsap.timeline({
      onComplete: () => {
        setPhase('done');
        onOpenComplete();
      },
    });
    openTlRef.current = tl;

    // 1. CTA + upper text lift away cleanly
    if (ctaWrap) {
      tl.to(ctaWrap, { y: 18, autoAlpha: 0, scale: 0.94, duration: 0.38, ease: 'power3.in' }, 0.08);
    }
    if (headerWrap) {
      tl.to(headerWrap, { y: -18, autoAlpha: 0, duration: 0.44, ease: 'power2.in' }, 0.1);
    }

    // 2. Celebratory jasmine & rose petals float out from the decorated doorway
    burstPetals.forEach((el, i) => {
      const dx = Number(el.dataset.dx ?? 60);
      const dy = Number(el.dataset.dy ?? 120);
      const rot = Number(el.dataset.rot ?? 120);
      tl.fromTo(
        el,
        { autoAlpha: 0, x: 0, y: 0, rotation: 0, scale: 0.5 },
        {
          autoAlpha: 0.95,
          x: dx * 0.45,
          y: dy * 0.38,
          rotation: rot * 0.45,
          scale: 1,
          duration: 0.42,
          ease: 'power2.out',
        },
        0.18 + i * 0.03
      ).to(
        el,
        {
          autoAlpha: 0,
          x: dx,
          y: dy,
          rotation: rot,
          scale: 0.85,
          duration: 0.65,
          ease: 'power1.in',
        },
        0.55 + i * 0.03
      );
    });

    // 3. Warm lantern hospitality bloom + smooth dolly into the lit Tamil doorway
    if (sceneLayer) {
      tl.to(
        sceneLayer,
        {
          scale: 1.15,
          transformOrigin: '71% 58%',
          duration: 1.05,
          ease: 'power2.inOut',
        },
        0.22
      );
    }
    if (doorwayBloom) {
      tl.fromTo(
        doorwayBloom,
        { autoAlpha: 0, scale: 0.2 },
        { autoAlpha: 0.95, scale: 1.35, duration: 0.82, ease: 'power2.out' },
        0.26
      );
    }

    // 4. Reveal HeroSection underneath as doorway bloom peaks, then dissolve opening overlay
    tl.call(() => onStartReveal?.(), [], 0.85).to(
      root,
      {
        autoAlpha: 0,
        duration: 0.45,
        ease: 'power2.out',
      },
      0.9
    );
  };

  if (isOpen || phase === 'done') return null;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Wedding invitation opening page for ${details.groomName} and ${details.brideName}`}
      onClick={handleOpen}
      className={`fixed inset-0 z-40 flex items-center justify-center overflow-hidden bg-[#062b31] ${
        phase === 'opening' ? 'pointer-events-none' : 'cursor-pointer'
      }`}
    >
      {/* Ambient blurred village backdrop filling wider side margins across all zoom levels */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <img
          src={details.assets.openingBg}
          alt=""
          className="h-full w-full scale-110 object-cover opacity-55 blur-2xl brightness-90 saturate-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2b1f14]/40 via-transparent to-[#041d22]/65" />
      </div>

      {/* Centered Borderless Stage — exact 100vh height across all viewports */}
      <div
        ref={stageRef}
        className="invitation-column section-stage relative flex shrink-0 flex-col justify-between overflow-hidden shadow-[0_0_90px_rgba(0,0,0,0.65)] sm:shadow-[0_0_110px_rgba(0,0,0,0.72)]"
      >
        {/* Full-stage Living Village Artwork */}
        <div className="pointer-events-none absolute inset-0">
          <LivingVillageScene bgSrc={details.assets.openingBg} />
        </div>

        {/* Top Parchment Typography Layer (cleanly sits in upper parchment sky above the arch) */}
        <div
          data-header-wrap
          className="relative z-20 pt-[max(2.9cqh,4.2cqw)]"
        >
          <InvitationHeader
            heading={details.invitedHeading}
            subheading={details.invitedSubheading}
            groomName={details.groomName}
            brideName={details.brideName}
          />
        </div>

        {/* Bottom Teal Road CTA Layer */}
        <div className="relative z-20 pb-[max(4.2cqh,6.2cqw)]">
          <OpenInvitationButton
            label={details.openButtonLabel}
            onOpen={handleOpen}
            disabled={phase !== 'idle'}
          />
        </div>
      </div>
    </div>
  );
};
