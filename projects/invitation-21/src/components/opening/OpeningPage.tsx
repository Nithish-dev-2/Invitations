import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../../gsap';
import type { WeddingDetails } from '../../weddingDetails';
import { SanctuaryAtmosphere } from './SanctuaryAtmosphere';
import { PlaqueTypography } from './PlaqueTypography';
import { WaxSealHotspot } from './WaxSealHotspot';

interface OpeningPageProps {
  details: WeddingDetails;
  isOpen: boolean;
  onUnlockAudio?: () => void;
  onStartReveal?: () => void;
  onOpenComplete: () => void;
}

/**
 * OpeningPage.tsx
 * Gothic Cathedral Hanging Wedding Plaque Opening Section.
 *
 * GSAP drives:
 *  - Stately entrance choreography (sanctuary settle, engraved serif lines, beveled gold dividers, calligraphy reveal)
 *  - Continuous ambient life (lantern & altar candle breathing, stained-glass sunbeams, golden cathedral motes, wax seal aura)
 *  - Desktop fine-pointer parallax between gothic sanctuary depth & plaque copy
 *  - Ceremonial seal-break opening transition (radiant gold bloom, lily & burgundy petal scatter, sanctuary dolly-in dissolve)
 *
 * Framer Motion drives tactile hover/tap spring physics on the interactive burgundy wax seal.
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

  useLayoutEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage || isOpen) return;

    if (prefersReducedMotion()) {
      const hiddenEls = stage.querySelectorAll<HTMLElement>(
        '[data-plaque-line], [data-plaque-title], [data-plaque-prompt], [data-plaque-divider], [data-divider-line], [data-divider-gem], [data-seal-wrap]'
      );
      gsap.set(hiddenEls, { opacity: 1, y: 0, scale: 1, scaleX: 1 });
      return;
    }

    let cleanupParallax: (() => void) | undefined;

    const ctx = gsap.context(() => {
      const sceneLayer = stage.querySelector<HTMLElement>('[data-scene-layer]');
      const plaqueLines = stage.querySelectorAll<HTMLElement>('[data-plaque-line]');
      const plaqueTitle = stage.querySelector<HTMLElement>('[data-plaque-title]');
      const plaquePrompt = stage.querySelector<HTMLElement>('[data-plaque-prompt]');
      const dividerLines = stage.querySelectorAll<HTMLElement>('[data-divider-line]');
      const dividerGems = stage.querySelectorAll<HTMLElement>('[data-divider-gem]');
      const sealWrap = stage.querySelector<HTMLElement>('[data-seal-wrap]');
      const sealHalo = stage.querySelector<HTMLElement>('[data-seal-halo]');
      const sealCoreGlow = stage.querySelector<HTMLElement>('[data-seal-core-glow]');
      const sealSheen = stage.querySelector<HTMLElement>('[data-seal-sheen]');
      const sealEmbers = stage.querySelectorAll<HTMLElement>('[data-seal-ember]');
      const sunbeam = stage.querySelector<HTMLElement>('[data-sanctuary-sunbeam]');
      const candleGlows = stage.querySelectorAll<HTMLElement>('[data-candle-glow]');
      const motes = stage.querySelectorAll<HTMLElement>('[data-cathedral-mote]');

      const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // 1. Sanctuary artwork settles gently into frame
      if (sceneLayer) {
        introTl.fromTo(
          sceneLayer,
          { opacity: 0, scale: 1.035 },
          { opacity: 1, scale: 1, duration: 1.0, ease: 'power2.out' },
          0
        );
      }

      // 2. Engraved serif lines reveal smoothly down the cream plaque
      if (plaqueLines.length) {
        introTl.fromTo(
          plaqueLines,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.65, stagger: 0.14 },
          0.22
        );
      }

      // 3. Gold hairlines extend outward & beveled diamonds pop
      if (dividerLines.length) {
        introTl.fromTo(
          dividerLines,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.55, stagger: 0.08, ease: 'power2.out' },
          0.34
        );
      }
      if (dividerGems.length) {
        introTl.fromTo(
          dividerGems,
          { scale: 0, rotation: -45, opacity: 0 },
          { scale: 1, rotation: 0, opacity: 1, duration: 0.45, stagger: 0.12, ease: 'back.out(2)' },
          0.42
        );
      }

      // 4. "Wedding Invitation" calligraphy emerges with regal poise
      if (plaqueTitle) {
        introTl.fromTo(
          plaqueTitle,
          { opacity: 0, y: 14, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'expo.out' },
          0.56
        );
      }

      // 5. "TAP THE SEAL TO OPEN" & wax seal glow awaken
      if (plaquePrompt) {
        introTl.fromTo(
          plaquePrompt,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.6 },
          0.78
        );
      }
      if (sealWrap) {
        introTl.fromTo(
          sealWrap,
          { opacity: 0, scale: 1.26, rotation: -8 },
          { opacity: 1, scale: 1, rotation: 0, duration: 0.68, ease: 'back.out(1.7)' },
          0.82
        );
      }

      // Ambient A: Breathing lantern & altar candle flames
      candleGlows.forEach((el) => {
        const duration = Number(el.dataset.duration ?? 2.5);
        const delay = Number(el.dataset.delay ?? 0);
        const intensity = Number(el.dataset.intensity ?? 0.65);

        gsap.to(el, {
          scale: 1.15,
          opacity: intensity,
          duration,
          delay,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      // Ambient B: Warm stained-glass sunbeam breath
      if (sunbeam) {
        gsap.to(sunbeam, {
          opacity: 0.72,
          duration: 4.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      // Ambient C: Wax seal gentle breathing, interior cross glow, gold-leaf sheen & rising embers
      const sealImg = stage.querySelector<HTMLElement>('[data-seal-img]');
      if (sealImg) {
        gsap.to(sealImg, {
          scale: 1.035,
          duration: 2.3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
      if (sealHalo) {
        gsap.to(sealHalo, {
          scale: 1.2,
          opacity: 0.9,
          duration: 2.0,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
      if (sealCoreGlow) {
        gsap.to(sealCoreGlow, {
          scale: 1.12,
          opacity: 0.72,
          duration: 2.3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
      if (sealSheen) {
        gsap.fromTo(
          sealSheen,
          { xPercent: -140, skewX: -20, opacity: 0 },
          {
            xPercent: 280,
            skewX: -20,
            opacity: 0.95,
            duration: 1.5,
            ease: 'power2.inOut',
            repeat: -1,
            repeatDelay: 2.7,
            delay: 1.1,
          }
        );
      }
      sealEmbers.forEach((el) => {
        const dx = Number(el.dataset.dx ?? 4);
        const dy = Number(el.dataset.dy ?? -20);
        const duration = Number(el.dataset.duration ?? 3.2);
        const delay = Number(el.dataset.delay ?? 0.5);

        gsap
          .timeline({ repeat: -1, delay: delay + 0.9 })
          .fromTo(
            el,
            { opacity: 0, x: 0, y: 0, scale: 0.6 },
            { opacity: 0.82, x: dx * 0.45, y: dy * 0.45, scale: 1.05, duration: duration * 0.45, ease: 'sine.out' }
          )
          .to(el, {
            opacity: 0,
            x: dx,
            y: dy,
            scale: 0.45,
            duration: duration * 0.55,
            ease: 'sine.in',
          });
      });

      // Ambient D: Sunlit golden cathedral dust motes
      motes.forEach((el) => {
        const dx = Number(el.dataset.dx ?? 10);
        const dy = Number(el.dataset.dy ?? -22);
        const duration = Number(el.dataset.duration ?? 5.5);
        const delay = Number(el.dataset.delay ?? 0);

        const loop = gsap.timeline({ repeat: -1, delay });
        loop
          .fromTo(
            el,
            { opacity: 0, x: 0, y: 0, scale: 0.7 },
            { opacity: 0.75, x: dx * 0.5, y: dy * 0.5, scale: 1, duration: duration * 0.45, ease: 'sine.out' }
          )
          .to(el, {
            opacity: 0,
            x: dx,
            y: dy,
            scale: 0.75,
            duration: duration * 0.55,
            ease: 'sine.in',
          });
      });

      // Subtle fine-pointer desktop depth parallax
      const plaqueCopy = stage.querySelector<HTMLElement>('[data-plaque-copy]');
      if (sceneLayer && plaqueCopy && window.matchMedia('(pointer: fine)').matches) {
        const xScene = gsap.quickTo(sceneLayer, 'x', { duration: 0.7, ease: 'power2.out' });
        const yScene = gsap.quickTo(sceneLayer, 'y', { duration: 0.7, ease: 'power2.out' });
        const xText = gsap.quickTo(plaqueCopy, 'x', { duration: 0.7, ease: 'power2.out' });
        const yText = gsap.quickTo(plaqueCopy, 'y', { duration: 0.7, ease: 'power2.out' });

        const onPointerMove = (ev: PointerEvent) => {
          const rect = stage.getBoundingClientRect();
          const nx = ((ev.clientX - rect.left) / rect.width - 0.5) * 2;
          const ny = ((ev.clientY - rect.top) / rect.height - 0.5) * 2;
          xScene(nx * -3.2);
          yScene(ny * -2.6);
          xText(nx * -1.4);
          yText(ny * -1.2);
        };

        const onPointerLeave = () => {
          xScene(0);
          yScene(0);
          xText(0);
          yText(0);
        };

        root.addEventListener('pointermove', onPointerMove);
        root.addEventListener('pointerleave', onPointerLeave);

        cleanupParallax = () => {
          root.removeEventListener('pointermove', onPointerMove);
          root.removeEventListener('pointerleave', onPointerLeave);
        };
      }
    }, stage);

    return () => {
      cleanupParallax?.();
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
    onUnlockAudio?.();

    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage || prefersReducedMotion()) {
      onStartReveal?.();
      setPhase('done');
      onOpenComplete();
      return;
    }

    const plaqueCopy = stage.querySelector<HTMLElement>('[data-plaque-copy]');
    const sealBtn = stage.querySelector<HTMLElement>('[data-seal-btn]');
    const sealHalo = stage.querySelector<HTMLElement>('[data-seal-halo]');
    const sealWaves = stage.querySelectorAll<HTMLElement>('[data-seal-wave]');
    const sealEmbers = stage.querySelectorAll<HTMLElement>('[data-seal-ember]');
    const sealBloom = stage.querySelector<HTMLElement>('[data-seal-bloom]');
    const sceneLayer = stage.querySelector<HTMLElement>('[data-scene-layer]');
    const burstPetals = stage.querySelectorAll<HTMLElement>('[data-burst-petal]');

    const tl = gsap.timeline({
      onComplete: () => {
        setPhase('done');
        onOpenComplete();
      },
    });
    openTlRef.current = tl;

    // 1. Wax seal presses in, lifts off cord knot with golden light waves & sanctuary bloom
    if (sealBtn) {
      tl.fromTo(
        sealBtn,
        { scale: 0.9, y: 2, rotation: 0 },
        { scale: 1.18, y: -12, rotation: 14, autoAlpha: 0, duration: 0.46, ease: 'power2.out' },
        0.04
      );
    }
    if (sealHalo) {
      tl.to(sealHalo, { scale: 1.45, autoAlpha: 0, duration: 0.52, ease: 'power2.out' }, 0.04);
    }
    if (sealEmbers.length) {
      tl.to(sealEmbers, { autoAlpha: 0, duration: 0.25 }, 0.04);
    }
    if (sealWaves.length) {
      tl.fromTo(
        sealWaves,
        { scale: 0.72, opacity: 0.92 },
        {
          scale: 2.25,
          opacity: 0,
          duration: 0.76,
          stagger: 0.12,
          ease: 'power2.out',
        },
        0.02
      );
    }
    if (sealBloom) {
      tl.fromTo(
        sealBloom,
        { autoAlpha: 0, scale: 0.2 },
        { autoAlpha: 0.98, scale: 1.55, duration: 0.85, ease: 'power2.out' },
        0.04
      );
    }

    // 2. Plaque typography rises & fades gracefully
    if (plaqueCopy) {
      tl.to(plaqueCopy, { y: -14, autoAlpha: 0, duration: 0.46, ease: 'power2.in' }, 0.14);
    }

    // 3. White lily, burgundy & gold sparks scatter from the opened wax seal
    burstPetals.forEach((el, i) => {
      const dx = Number(el.dataset.dx ?? 60);
      const dy = Number(el.dataset.dy ?? -80);
      const rot = Number(el.dataset.rot ?? 120);
      tl.fromTo(
        el,
        { autoAlpha: 0, x: 0, y: 0, rotation: 0, scale: 0.45 },
        {
          autoAlpha: 0.96,
          x: dx * 0.48,
          y: dy * 0.45,
          rotation: rot * 0.45,
          scale: 1,
          duration: 0.44,
          ease: 'power2.out',
        },
        0.12 + i * 0.025
      ).to(
        el,
        {
          autoAlpha: 0,
          x: dx,
          y: dy,
          rotation: rot,
          scale: 0.78,
          duration: 0.68,
          ease: 'power1.in',
        },
        0.5 + i * 0.025
      );
    });

    // 4. Gothic cathedral doorway dollies warmly inward as opening dissolves
    if (sceneLayer) {
      tl.to(
        sceneLayer,
        {
          scale: 1.14,
          transformOrigin: '50% 48%',
          duration: 1.05,
          ease: 'power2.inOut',
        },
        0.24
      );
    }

    tl.call(() => onStartReveal?.(), [], 0.86).to(
      root,
      {
        autoAlpha: 0,
        duration: 0.46,
        ease: 'power2.out',
      },
      0.94
    );
  };

  if (isOpen || phase === 'done') return null;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Wedding invitation opening page for ${details.couple.displayPair}`}
      onClick={handleOpen}
      className={`fixed inset-0 z-40 flex items-center justify-center overflow-hidden bg-[#1a040c] ${
        phase === 'opening' ? 'pointer-events-none' : 'cursor-pointer'
      }`}
    >
      {/* Atmospheric blurred cathedral backdrop filling wider desktop & tall mobile margins */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <img
          src={details.assets.openingPlaqueBg}
          alt=""
          draggable={false}
          className="h-full w-full scale-110 object-cover opacity-50 blur-2xl brightness-75 saturate-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2b0815]/55 via-[#18040b]/25 to-[#140309]/75" />
      </div>

      {/* Responsive Gothic Plaque Stage — 100% screen W×H on portrait mobile, full-height 9:16 column on desktop */}
      <div
        ref={stageRef}
        className="plaque-stage relative shrink-0 overflow-hidden shadow-[0_0_95px_rgba(0,0,0,0.8)]"
      >
        <SanctuaryAtmosphere bgSrc={details.assets.openingPlaqueBg} />

        <PlaqueTypography
          copy={details.opening}
          onPromptClick={handleOpen}
          disabled={phase !== 'idle'}
        />

        <WaxSealHotspot
          sealSrc={details.assets.openingWaxSeal}
          ariaLabel={details.opening.sealAriaLabel}
          onOpen={handleOpen}
          disabled={phase !== 'idle'}
        />
      </div>
    </div>
  );
};
