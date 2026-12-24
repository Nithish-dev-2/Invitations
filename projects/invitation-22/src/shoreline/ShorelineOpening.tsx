import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import sunlitCourtyardArt from '../assets/sunlit-temple-courtyard.webp';

interface CourtyardParticle {
  kind: 'mote' | 'jasmine';
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  alpha: number;
  phase: number;
}

/**
 * Opening Cover for Invitation 22 — Lovers in the Sunlit Temple Courtyard
 * - Height-responsive 9:16 portrait stage (scales typography & stone apron spacing dynamically with height)
 * - Diagonal volumetric afternoon temple sunbeams, floating golden pollen motes & drifting jasmine petals
 * - Staggered Best Valentina calligraphy reveal paired with a warm brushed-gold metallic pill CTA
 */
export default function ShorelineOpening({
  onOpen,
  onUnlockAudio,
}: {
  onOpen: () => void;
  onUnlockAudio: () => void;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const burstRef = useRef<(() => void) | null>(null);
  const [opening, setOpening] = useState(false);

  // Staggered sunlit courtyard arrival + calligraphy reveal + gold foil pill entrance
  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      const bgWrap = stage.querySelector<HTMLElement>('[data-open="bg-wrap"]');
      const eyebrow = stage.querySelector<HTMLElement>('[data-open="eyebrow"]');
      const groom = stage.querySelector<HTMLElement>('[data-open="groom"]');
      const amp = stage.querySelector<HTMLElement>('[data-open="amp"]');
      const bride = stage.querySelector<HTMLElement>('[data-open="bride"]');
      const btn = stage.querySelector<HTMLElement>('[data-open="cta"]');

      if (reduced) {
        gsap.set([bgWrap, eyebrow, groom, amp, bride, btn], {
          clearProps: 'all',
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          rotation: 0,
          clipPath: 'none',
        });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      if (bgWrap) {
        tl.fromTo(
          bgWrap,
          { scale: 1.08, opacity: 0.88 },
          { scale: 1.0, opacity: 1, duration: 2.9, ease: 'power2.out' },
          0,
        );
      }

      if (eyebrow) {
        tl.fromTo(
          eyebrow,
          { opacity: 0, letterSpacing: '0.2em', y: 8, filter: 'blur(4px)' },
          {
            opacity: 1,
            letterSpacing: '0.07em',
            y: 0,
            filter: 'blur(0px)',
            duration: 0.95,
            clearProps: 'filter,letterSpacing',
          },
          0.22,
        );
      }

      if (amp) {
        tl.fromTo(
          amp,
          { opacity: 0, scale: 0.65, rotation: -12 },
          { opacity: 1, scale: 1, rotation: 0, duration: 0.72, ease: 'back.out(1.6)' },
          0.55,
        );
      }

      if (groom) {
        tl.fromTo(
          groom,
          { opacity: 0, x: 16, clipPath: 'inset(-28% -8% -36% 100%)' },
          {
            opacity: 1,
            x: 0,
            clipPath: 'inset(-28% -8% -36% -8%)',
            duration: 0.95,
            ease: 'power2.out',
            clearProps: 'clipPath,transform',
          },
          0.7,
        );
      }

      if (bride) {
        tl.fromTo(
          bride,
          { opacity: 0, x: -16, clipPath: 'inset(-28% 100% -36% -8%)' },
          {
            opacity: 1,
            x: 0,
            clipPath: 'inset(-28% -8% -36% -8%)',
            duration: 0.95,
            ease: 'power2.out',
            clearProps: 'clipPath,transform',
          },
          0.76,
        );
      }

      if (btn) {
        tl.fromTo(
          btn,
          { opacity: 0, y: 14, scale: 0.92 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          1.12,
        );
      }
    }, stage);

    return () => ctx.revert();
  }, []);

  // Sunlit pollen motes + drifting temple jasmine petals synced to viewport container size
  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const syncSize = () => {
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(stage);

    const getSize = () => ({
      w: stage.clientWidth || 390,
      h: stage.clientHeight || 693,
    });

    const spawnMote = (initial = false): CourtyardParticle => {
      const { w, h } = getSize();
      return {
        kind: 'mote',
        x: (0.08 + Math.random() * 0.84) * w,
        y: initial ? Math.random() * h * 0.82 : (0.55 + Math.random() * 0.35) * h,
        vx: 4 + Math.random() * 7,
        vy: -7 - Math.random() * 9,
        size: 1.5 + Math.random() * 2.4,
        rot: 0,
        vRot: 0,
        alpha: 0.32 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
      };
    };

    const spawnJasmine = (initial = false): CourtyardParticle => {
      const { w, h } = getSize();
      return {
        kind: 'jasmine',
        x: (0.05 + Math.random() * 0.48) * w,
        y: initial ? Math.random() * h * 0.72 : -8,
        vx: 8 + Math.random() * 14,
        vy: 14 + Math.random() * 16,
        size: 2.2 + Math.random() * 1.8,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 2.2,
        alpha: 0.65 + Math.random() * 0.25,
        phase: Math.random() * Math.PI * 2,
      };
    };

    const particles: CourtyardParticle[] = [
      ...Array.from({ length: 16 }, () => spawnMote(true)),
      ...Array.from({ length: 7 }, () => spawnJasmine(true)),
    ];

    burstRef.current = () => {
      const { w, h } = getSize();
      for (let i = 0; i < 18; i++) {
        particles.push({
          kind: i % 3 === 0 ? 'jasmine' : 'mote',
          x: (0.28 + Math.random() * 0.44) * w,
          y: (0.82 + Math.random() * 0.12) * h,
          vx: (Math.random() - 0.5) * 90,
          vy: -40 - Math.random() * 85,
          size: 2.2 + Math.random() * 2.4,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 4,
          alpha: 0.85,
          phase: Math.random() * Math.PI * 2,
        });
      }
      if (particles.length > 52) {
        particles.splice(0, particles.length - 52);
      }
    };

    let rafId = 0;
    let lastT = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastT) / 1000, 0.05);
      lastT = now;
      const { w, h } = getSize();

      ctx.clearRect(0, 0, w, h);

      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        if (pt.kind === 'mote') {
          pt.x += (pt.vx + Math.sin(now * 0.0016 + pt.phase) * 8) * dt;
          pt.y += pt.vy * dt;
          if (pt.y < -12 || pt.x > w + 12) {
            if (particles.length > 23) {
              particles.splice(i, 1);
            } else {
              particles[i] = spawnMote(false);
            }
            continue;
          }

          const twinkle = 0.6 + 0.4 * Math.sin(now * 0.0032 + pt.phase);
          const rad = pt.size * 2.6;
          const grad = ctx.createRadialGradient(pt.x, pt.y, 0.2, pt.x, pt.y, rad);
          grad.addColorStop(0, `rgba(255, 250, 224, ${(pt.alpha * twinkle).toFixed(3)})`);
          grad.addColorStop(0.45, `rgba(255, 226, 152, ${(pt.alpha * 0.45 * twinkle).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(255, 226, 152, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, rad, 0, Math.PI * 2);
          ctx.fill();
        } else {
          pt.x += (pt.vx + Math.sin(now * 0.002 + pt.phase) * 14) * dt;
          pt.y += pt.vy * dt;
          pt.rot += pt.vRot * dt;
          if (pt.y > h * 0.88 || pt.x > w + 20 || pt.x < -20) {
            if (particles.length > 23) {
              particles.splice(i, 1);
            } else {
              particles[i] = spawnJasmine(false);
            }
            continue;
          }

          const fadeBottom = Math.max(0, Math.min(1, (h * 0.88 - pt.y) / 60));
          ctx.save();
          ctx.translate(pt.x, pt.y);
          ctx.rotate(pt.rot);
          ctx.scale(1.15, 0.55 + 0.28 * Math.sin(now * 0.004 + pt.phase));
          ctx.fillStyle = `rgba(255, 252, 236, ${(pt.alpha * fadeBottom).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(0, -pt.size);
          ctx.bezierCurveTo(pt.size * 0.7, -pt.size * 0.4, pt.size * 0.6, pt.size * 0.65, 0, pt.size);
          ctx.bezierCurveTo(-pt.size * 0.6, pt.size * 0.65, -pt.size * 0.7, -pt.size * 0.4, 0, -pt.size);
          ctx.fill();
          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      burstRef.current = null;
    };
  }, []);

  const handleOpenClick = useCallback(() => {
    if (opening) return;
    onUnlockAudio();
    setOpening(true);
    burstRef.current?.();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(onOpen, reduced ? 10 : 220);
  }, [onOpen, onUnlockAudio, opening]);

  return (
    <section
      aria-label="Wedding invitation for Arjun and Meera"
      className="relative grid min-h-screen supports-[height:100dvh]:min-h-[100dvh] w-full place-items-center overflow-hidden bg-transparent"
    >
      {/* Height-responsive 9:16 Stage (adjusts scale & framing dynamically with viewport height) */}
      <div
        ref={stageRef}
        className="relative aspect-9/16 h-screen supports-[height:100dvh]:h-[100dvh] w-[min(100vw,56.25vh)] supports-[height:100dvh]:w-[min(100vw,56.25dvh)] overflow-hidden bg-[#e7d8c5] [container-type:size] [--u:min(1cqw,0.5625cqh)] shadow-[24px_0_54px_-18px_rgba(44,24,18,0.22),-24px_0_54px_-18px_rgba(44,24,18,0.22)] portrait-tall:w-full portrait-tall:h-dvh portrait-tall:aspect-auto portrait-tall:shadow-none"
      >
        {/* Background Courtyard Image with focal bias preserving full couple & sunlit stone apron */}
        <div
          data-open="bg-wrap"
          className="pointer-events-none absolute inset-0 origin-[50%_30%] will-change-transform"
        >
          <img
            src={sunlitCourtyardArt}
            alt="Arjun and Meera’s wedding invitation. Shiva and Parvati walk hand in hand through a sunlit temple courtyard."
            className="h-full w-full origin-[50%_30%] object-cover object-[50%_24%] select-none animate-courtyard-breathe motion-reduce:animate-none"
          />
        </div>

        {/* Diagonal Volumetric Temple Sunbeams aligned with the natural courtyard shadow light */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] overflow-hidden">
          <div className="absolute -left-[12%] -top-[12%] h-[125%] w-[28%] origin-top bg-[linear-gradient(90deg,transparent_0%,rgba(255,246,208,0.22)_50%,transparent_100%)] mix-blend-screen animate-sunbeam-a motion-reduce:animate-none" />
          <div className="absolute left-[18%] -top-[14%] h-[128%] w-[22%] origin-top bg-[linear-gradient(90deg,transparent_0%,rgba(255,240,192,0.16)_50%,transparent_100%)] mix-blend-screen animate-sunbeam-b motion-reduce:animate-none" />
          <div className="absolute left-[48%] top-[24%] h-[42%] w-[56%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,244,205,0.34)_0%,rgba(255,222,158,0.12)_50%,transparent_76%)] mix-blend-screen" />
        </div>

        {/* Living Temple Jasmine Petals & Golden Pollen Dust Motes Canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[3] h-full w-full"
        />

        {/* Soft Translucent Sandstone Apron Wash for High Typography Contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-[31%] bg-[linear-gradient(to_bottom,rgba(246,232,216,0)_0%,rgba(245,230,210,0.44)_40%,rgba(242,223,198,0.76)_84%,rgba(238,217,190,0.88)_100%)]"
        />

        {/* Bottom Opening Copy & Warm Metallic Gold Pill Button scaled by height/width --u */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[clamp(12px,3.2cqh,34px)] z-[6] flex flex-col items-center px-[calc(4*var(--u))] text-center">
          <p
            data-open="eyebrow"
            className="m-0 font-shore-heading text-[calc(4.8*var(--u))] font-medium leading-[1.15] tracking-[0.07em] text-[#651933] [text-shadow:0_1px_12px_rgba(255,248,238,0.85)]"
          >
            Wedding Invitation
          </p>

          <h1 className="mt-[calc(3.2*var(--u))] mb-0 inline-flex items-baseline justify-center gap-[calc(2.2*var(--u))] whitespace-nowrap font-['Million_Harmony','Best_Valentina','Candlescript',Georgia,serif] text-[calc(11.85*var(--u))] font-normal leading-[1.06] tracking-[0.005em] text-[#651933] [text-shadow:0_1px_16px_rgba(255,248,238,0.88)]">
            <span data-open="groom" className="inline-block will-change-[transform,opacity,clip-path]">
              Arjun
            </span>
            <span data-open="amp" className="inline-block text-[0.94em] will-change-[transform,opacity]">
              &amp;
            </span>
            <span data-open="bride" className="inline-block will-change-[transform,opacity,clip-path]">
              Meera
            </span>
          </h1>

          <button
            type="button"
            data-open="cta"
            onClick={handleOpenClick}
            aria-label="Tap to open the invitation"
            className="pointer-events-auto relative isolate mt-[calc(5.2*var(--u))] inline-flex h-[clamp(42px,calc(10.5*var(--u)),54px)] min-w-[calc(54*var(--u))] cursor-pointer items-center justify-center overflow-hidden rounded-full border border-[#fff2be]/90 bg-[linear-gradient(180deg,#eed48d_0%,#d7aa4c_54%,#bd892c_100%)] px-[calc(9*var(--u))] font-['Playfair_Display',Georgia,serif] text-[calc(3.85*var(--u))] font-semibold tracking-[0.04em] text-[#3d111d] shadow-[inset_0_1.5px_1px_rgba(255,250,224,0.72),inset_0_-2px_4px_rgba(122,78,16,0.45),0_6px_18px_rgba(58,28,14,0.22)] transition-all duration-200 hover:-translate-y-[1.5px] hover:brightness-105 active:scale-[0.985] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#651933] touch-manipulation"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-[35%] -left-[48%] z-0 h-[170%] w-[42%] bg-[linear-gradient(105deg,rgba(255,244,200,0)_0%,rgba(255,248,214,0.34)_50%,rgba(255,244,200,0)_100%)] animate-gold-sheen motion-reduce:animate-none"
            />
            <span className="relative z-[1] whitespace-nowrap">Tap to Open</span>
          </button>
        </div>
      </div>
    </section>
  );
}
