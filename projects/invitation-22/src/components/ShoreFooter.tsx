import React, { useEffect, useId, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'framer-motion';
import { WEDDING_DETAILS } from '../weddingDetails';

gsap.registerPlugin(ScrollTrigger);

const THANK_YOU_ART = '/invitation-22/assets/footer/Vintage%20Beige%20Floral%20Diya%20Invitation%20Frame.webp';

const THANK_YOU_MESSAGE_LINES = [
  'For your presence, love, prayers',
  'and warm wishes on our special day.',
  'It truly made our celebration',
  'more memorable.',
] as const;

interface TempleParticle {
  kind: 'ember' | 'petal';
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  rot: number;
  vRot: number;
  alpha: number;
  phase: number;
  tint?: 'ivory' | 'rose';
}

/** Antique gold lotus centerpiece flanked by tapered hairlines. */
const GoldLotusDivider: React.FC<{
  lotusRef: React.RefObject<SVGGElement | null>;
  leftRuleRef: React.RefObject<HTMLSpanElement | null>;
  rightRuleRef: React.RefObject<HTMLSpanElement | null>;
}> = ({ lotusRef, leftRuleRef, rightRuleRef }) => {
  const gradId = useId();
  return (
    <div aria-hidden="true" className="mx-auto flex items-center justify-center gap-2">
      <span
        ref={leftRuleRef}
        className="h-[1.2px] w-[11.5cqw] origin-right bg-gradient-to-l from-[#9D6A23] via-[#C69343]/75 to-transparent"
      />
      <svg viewBox="0 0 42 24" fill="none" className="h-auto w-[7.8cqw]">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#C99645" />
            <stop offset="100%" stopColor="#7C4E14" />
          </linearGradient>
        </defs>
        <g ref={lotusRef} style={{ transformOrigin: '21px 18px' }}>
          <path
            d="M21 19 C13 18, 7 14, 4 9 C9 9, 15 12, 21 19 Z"
            stroke={`url(#${gradId})`}
            strokeWidth="1.2"
            fill="#F3D6A4"
            fillOpacity="0.4"
          />
          <path
            d="M21 19 C29 18, 35 14, 38 9 C33 9, 27 12, 21 19 Z"
            stroke={`url(#${gradId})`}
            strokeWidth="1.2"
            fill="#F3D6A4"
            fillOpacity="0.4"
          />
          <path
            d="M21 18 C15 14, 12 9, 12 4.5 C16.5 6.5, 19.5 11.5, 21 18 Z"
            stroke={`url(#${gradId})`}
            strokeWidth="1.2"
            fill="#F6DEC0"
            fillOpacity="0.55"
          />
          <path
            d="M21 18 C27 14, 30 9, 30 4.5 C25.5 6.5, 22.5 11.5, 21 18 Z"
            stroke={`url(#${gradId})`}
            strokeWidth="1.2"
            fill="#F6DEC0"
            fillOpacity="0.55"
          />
          <path
            d="M21 2 C24.2 7, 24.2 13.5, 21 18.5 C17.8 13.5, 17.8 7, 21 2 Z"
            stroke={`url(#${gradId})`}
            strokeWidth="1.25"
            fill="#FDE7C2"
            fillOpacity="0.7"
          />
          <path
            d="M11 20.5 Q21 18 31 20.5"
            stroke="#8B5A1A"
            strokeWidth="1.1"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      </svg>
      <span
        ref={rightRuleRef}
        className="h-[1.2px] w-[11.5cqw] origin-left bg-gradient-to-r from-[#9D6A23] via-[#C69343]/75 to-transparent"
      />
    </div>
  );
};

/** Delicate ornamental filigree knot separating body verse from signature block. */
const GoldFiligreeDivider: React.FC<{ dividerRef: React.RefObject<HTMLDivElement | null> }> = ({
  dividerRef,
}) => (
  <div
    ref={dividerRef}
    aria-hidden="true"
    className="mx-auto flex origin-center items-center justify-center gap-2"
  >
    <span className="h-[1.1px] w-[11.5cqw] bg-gradient-to-r from-transparent via-[#A4722A]/80 to-[#8A5819]" />
    <svg viewBox="0 0 36 18" fill="none" className="h-auto w-[6.8cqw]">
      <path
        d="M3 9 C8 9, 11 4.5, 15 9 C11 13.5, 8 9, 3 9 Z"
        stroke="#8C591A"
        strokeWidth="1.15"
        fill="#F6DEC0"
        fillOpacity="0.45"
      />
      <path
        d="M33 9 C28 9, 25 4.5, 21 9 C25 13.5, 28 9, 33 9 Z"
        stroke="#8C591A"
        strokeWidth="1.15"
        fill="#F6DEC0"
        fillOpacity="0.45"
      />
      <path
        d="M18 2.5 C20.5 6, 20.5 12, 18 15.5 C15.5 12, 15.5 6, 18 2.5 Z"
        stroke="#7D4C12"
        strokeWidth="1.2"
        fill="#FFE3B3"
        fillOpacity="0.72"
      />
      <circle cx="18" cy="9" r="1.4" fill="#7D4C12" />
    </svg>
    <span className="h-[1.1px] w-[11.5cqw] bg-gradient-to-l from-transparent via-[#A4722A]/80 to-[#8A5819]" />
  </div>
);

/**
 * Thank-You closing section using Vintage Floral Wreath and Golden Diya artwork,
 * centered strictly inside the jasmine-lotus ring using invitation 22 typography (Denora, serif, Million Harmony),
 * with warm diya illumination and a ScrollTrigger sacred calligraphy + lotus bloom reveal.
 */
export const ShoreFooter: React.FC = () => {
  const footerRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const artImgRef = useRef<HTMLImageElement | null>(null);
  const interiorGlowRef = useRef<HTMLDivElement | null>(null);
  const diyaGlowRef = useRef<HTMLDivElement | null>(null);

  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const lotusRef = useRef<SVGGElement | null>(null);
  const lotusLeftRuleRef = useRef<HTMLSpanElement | null>(null);
  const lotusRightRuleRef = useRef<HTMLSpanElement | null>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const filigreeDividerRef = useRef<HTMLDivElement | null>(null);
  const signOffRef = useRef<HTMLParagraphElement | null>(null);
  const signatureRef = useRef<HTMLParagraphElement | null>(null);
  const bottomRuleRef = useRef<HTMLDivElement | null>(null);

  const reduced = Boolean(useReducedMotion());

  // Canvas ambient atmosphere: warm diya embers rising from (50.16%, 79.95%) + drifting ivory & rose petals
  useEffect(() => {
    const canvas = canvasRef.current;
    const footer = footerRef.current;
    if (!canvas || !footer) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const getSize = () => ({
      w: footer.clientWidth || 390,
      h: footer.clientHeight || 693,
    });

    const syncSize = () => {
      const { w, h } = getSize();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(footer);

    const spawnEmber = (initial = false): TempleParticle => {
      const { w, h } = getSize();
      return {
        kind: 'ember',
        x: (0.484 + Math.random() * 0.04) * w,
        y: initial ? (0.68 + Math.random() * 0.16) * h : (0.8 + Math.random() * 0.035) * h,
        vx: (Math.random() - 0.5) * 6,
        vy: -(11 + Math.random() * 14),
        r: 1.3 + Math.random() * 1.4,
        rot: 0,
        vRot: 0,
        alpha: 0.62 + Math.random() * 0.3,
        phase: Math.random() * Math.PI * 2,
      };
    };

    const spawnPetal = (initial = false): TempleParticle => {
      const { w, h } = getSize();
      return {
        kind: 'petal',
        x: initial ? (0.04 + Math.random() * 0.65) * w : (0.02 + Math.random() * 0.24) * w,
        y: initial ? (0.04 + Math.random() * 0.42) * h : (0.01 + Math.random() * 0.1) * h,
        vx: 10 + Math.random() * 11,
        vy: 14 + Math.random() * 12,
        r: 3.1 + Math.random() * 1.7,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 1.4,
        alpha: 0.58 + Math.random() * 0.26,
        phase: Math.random() * Math.PI * 2,
        tint: Math.random() > 0.48 ? 'ivory' : 'rose',
      };
    };

    const particles: TempleParticle[] = [
      ...Array.from({ length: 11 }, () => spawnEmber(true)),
      ...Array.from({ length: 6 }, () => spawnPetal(true)),
    ];

    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const { w, h } = getSize();
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        if (pt.kind === 'ember') {
          pt.x += (pt.vx + Math.sin(now * 0.002 + pt.phase) * 5) * dt;
          pt.y += pt.vy * dt;
          if (pt.y < h * 0.56 || pt.x < w * 0.32 || pt.x > w * 0.68) {
            particles[i] = spawnEmber(false);
            continue;
          }
          const twinkle = 0.52 + 0.48 * Math.sin(now * 0.0042 + pt.phase);
          const fade = Math.min(1, Math.max(0, (pt.y - h * 0.56) / (h * 0.1)));
          const rad = pt.r * 2.5;
          const grad = ctx.createRadialGradient(pt.x, pt.y, 0.2, pt.x, pt.y, rad);
          grad.addColorStop(0, `rgba(255, 245, 204, ${(pt.alpha * twinkle * fade).toFixed(3)})`);
          grad.addColorStop(0.5, `rgba(246, 186, 86, ${(pt.alpha * 0.42 * twinkle * fade).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(246, 186, 86, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, rad, 0, Math.PI * 2);
          ctx.fill();
        } else {
          pt.x += (pt.vx + Math.sin(now * 0.0014 + pt.phase) * 7.5) * dt;
          pt.y += pt.vy * dt;
          pt.rot += pt.vRot * dt;
          if (pt.y > h * 0.72 || pt.x > w + 16) {
            particles[i] = spawnPetal(false);
            continue;
          }
          const dissolve = Math.min(1, Math.max(0, (h * 0.72 - pt.y) / (h * 0.14)));
          const tilt = 0.48 + 0.52 * Math.abs(Math.cos(now * 0.002 + pt.phase));
          ctx.save();
          ctx.globalAlpha = pt.alpha * dissolve;
          ctx.translate(pt.x, pt.y);
          ctx.rotate(pt.rot);
          ctx.scale(1, tilt);
          const pGrad = ctx.createLinearGradient(0, -pt.r, 0, pt.r);
          if (pt.tint === 'rose') {
            pGrad.addColorStop(0, '#F7A8BA');
            pGrad.addColorStop(1, '#DC6F8B');
          } else {
            pGrad.addColorStop(0, '#FFFDF7');
            pGrad.addColorStop(1, '#F1DABF');
          }
          ctx.fillStyle = pGrad;
          ctx.beginPath();
          ctx.moveTo(0, pt.r);
          ctx.bezierCurveTo(pt.r * 0.85, pt.r * 0.3, pt.r * 0.9, -pt.r * 0.75, 0, -pt.r);
          ctx.bezierCurveTo(-pt.r * 0.9, -pt.r * 0.75, -pt.r * 0.85, pt.r * 0.3, 0, pt.r);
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
    };
  }, []);

  // ScrollTrigger sacred reveal: Diya warmth illumination -> calligraphic heading sweep -> lotus bloom -> aperture poem -> signature
  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const lineEls = lineRefs.current.filter((el): el is HTMLSpanElement => el !== null);

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(
          [
            headingRef.current,
            lotusRef.current,
            lotusLeftRuleRef.current,
            lotusRightRuleRef.current,
            ...lineEls,
            filigreeDividerRef.current,
            signOffRef.current,
            signatureRef.current,
            bottomRuleRef.current,
          ],
          {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            scaleX: 1,
            clipPath: 'none',
            filter: 'none',
          }
        );
        return;
      }

      gsap.set(artImgRef.current, { scale: 1.045, opacity: 0.94 });
      gsap.set(interiorGlowRef.current, { opacity: 0.25, scale: 0.82 });
      gsap.set(diyaGlowRef.current, { opacity: 0.4, scale: 0.85 });

      gsap.set(headingRef.current, {
        clipPath: 'inset(-22% 100% -26% -6%)',
        opacity: 0.15,
        y: 8,
      });
      gsap.set(lotusRef.current, { scale: 0.35, opacity: 0 });
      gsap.set([lotusLeftRuleRef.current, lotusRightRuleRef.current], { scaleX: 0, opacity: 0 });
      gsap.set(lineEls, {
        clipPath: 'inset(0% 0% 100% 0%)',
        opacity: 0,
        y: 12,
        filter: 'blur(4px)',
      });
      gsap.set(filigreeDividerRef.current, { scaleX: 0, opacity: 0 });
      gsap.set(signOffRef.current, { opacity: 0, y: 10 });
      gsap.set(signatureRef.current, {
        clipPath: 'inset(-24% 100% -32% -6%)',
        opacity: 0.15,
        y: 4,
      });
      gsap.set(bottomRuleRef.current, { scaleX: 0, opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footer,
          start: 'top 66%',
          once: true,
        },
      });

      // Act 1: Artwork settles calmly & diya warmth illuminates the wreath interior
      tl.to(
        artImgRef.current,
        { scale: 1, opacity: 1, duration: 1.55, ease: 'power2.out' },
        0
      )
        .to(
          interiorGlowRef.current,
          { opacity: 0.9, scale: 1, duration: 1.4, ease: 'sine.out' },
          0.1
        )
        .to(
          diyaGlowRef.current,
          { opacity: 1, scale: 1.06, duration: 0.85, ease: 'power2.out' },
          0.1
        )
        // Act 2: Calligraphic sweep across "Thank You" (Denora) + subtle warm gold gleam
        .to(
          headingRef.current,
          {
            clipPath: 'inset(-22% -6% -26% -6%)',
            opacity: 1,
            y: 0,
            duration: 1.15,
            ease: 'power2.inOut',
          },
          0.25
        )
        .to(
          headingRef.current,
          {
            keyframes: [
              {
                textShadow:
                  '0 0 22px rgba(244, 198, 120, 0.9), 0 1px 16px rgba(255, 245, 228, 0.92)',
                duration: 0.32,
              },
              {
                textShadow: '0 1px 14px rgba(255, 244, 226, 0.82)',
                duration: 0.58,
              },
            ],
          },
          1.15
        )
        // Act 3: Lotus emblem blooms + flanking gold hairlines extend outward
        .to(
          lotusRef.current,
          { scale: 1, opacity: 1, duration: 0.65, ease: 'back.out(1.6)' },
          0.82
        )
        .to(
          [lotusLeftRuleRef.current, lotusRightRuleRef.current],
          { scaleX: 1, opacity: 1, duration: 0.68, ease: 'power2.out' },
          0.92
        )
        // Act 4: 4-line gratitude verse rises cleanly through an aperture curtain
        .to(
          lineEls,
          {
            clipPath: 'inset(-8% -4% -8% -4%)',
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.72,
            stagger: 0.16,
            ease: 'power2.out',
            clearProps: 'filter,clipPath',
          },
          1.12
        )
        // Act 5: Filigree crest, sign-off, and handwritten couple signature brushstroke
        .to(
          filigreeDividerRef.current,
          { scaleX: 1, opacity: 1, duration: 0.65, ease: 'power2.out' },
          1.88
        )
        .to(
          signOffRef.current,
          { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
          2.05
        )
        .to(
          signatureRef.current,
          {
            clipPath: 'inset(-24% -6% -32% -6%)',
            opacity: 1,
            y: 0,
            duration: 1.15,
            ease: 'power2.inOut',
          },
          2.22
        )
        .to(
          bottomRuleRef.current,
          { scaleX: 1, opacity: 1, duration: 0.7, ease: 'power2.out' },
          2.8
        );
    }, footer);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      aria-label="Closing gratitude and wedding wishes"
      className="relative z-40 -mt-6 flex w-full items-center justify-center overflow-hidden bg-[#e5cfb7] text-center text-[#5c162b]"
      style={{
        WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 24px, black 100%)',
        maskImage: 'linear-gradient(to bottom, transparent 0%, black 24px, black 100%)',
      }}
    >
      {/* Full-width native 841:1870 stage keeping left & right floral borders 100% visible with zero side crop */}
      <div className="relative aspect-[841/1870] w-full overflow-hidden [container-type:size]">
        <img
          ref={artImgRef}
          src={THANK_YOU_ART}
          alt="Vintage beige floral oval wreath frame with pink lotus blossoms and glowing golden brass diya"
          draggable={false}
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-fill will-change-transform"
        />

        {/* Warm ambient sandstone illumination inside tall oval wreath */}
        <div
          ref={interiorGlowRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-[50.5%] top-[41.2%] z-[2] h-[68cqw] w-[74cqw] -translate-x-1/2 -translate-y-1/2"
          style={{
            background:
              'radial-gradient(closest-side, rgba(255, 240, 212, 0.42) 0%, rgba(255, 224, 178, 0.20) 56%, rgba(255, 224, 178, 0) 100%)',
            mixBlendMode: 'screen',
          }}
        />

        {/* Lit Golden Brass Diya breathing aura aligned strictly to flame tip (50.42%, 84.12%) */}
        <div
          ref={diyaGlowRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-[50.42%] top-[84.12%] z-[3] -translate-x-1/2 -translate-y-1/2"
        >
          {!reduced ? (
            <motion.div
              animate={{ opacity: [0.55, 0.96, 0.68, 0.92, 0.55], scale: [0.94, 1.08, 0.98, 1.06, 0.94] }}
              transition={{ duration: 2.7, repeat: Infinity, ease: 'easeInOut' }}
              className="h-[42cqw] w-[42cqw]"
              style={{
                background:
                  'radial-gradient(closest-side, rgba(255, 250, 214, 0.66) 0%, rgba(255, 206, 114, 0.30) 40%, rgba(244, 162, 62, 0.10) 68%, rgba(244, 162, 62, 0) 100%)',
                mixBlendMode: 'screen',
              }}
            />
          ) : (
            <div
              className="h-[42cqw] w-[42cqw] opacity-70"
              style={{
                background:
                  'radial-gradient(closest-side, rgba(255, 250, 214, 0.62) 0%, rgba(255, 206, 114, 0.26) 46%, rgba(244, 162, 62, 0) 100%)',
                mixBlendMode: 'screen',
              }}
            />
          )}
        </div>

        {/* Drifting ivory & pink petals + rising diya embers canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
        />

        {/* Center Wreath Typography anchored strictly at exact tall oval center (50.5%, 41.2%) */}
        <div className="pointer-events-none absolute left-[50.5%] top-[41.2%] z-[10] flex w-[72cqw] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center text-center">
          <h2
            ref={headingRef}
            className="m-0 font-['Denora',_Georgia,_serif] text-[12.2cqw] font-normal leading-[0.94] tracking-[-0.02em] text-[#5c162b]"
            style={{ textShadow: '0 1px 14px rgba(255, 244, 226, 0.84)' }}
          >
            {WEDDING_DETAILS.closing.eyebrow}
          </h2>

          <div className="mt-[3.4cqw] w-full">
            <GoldLotusDivider
              lotusRef={lotusRef}
              leftRuleRef={lotusLeftRuleRef}
              rightRuleRef={lotusRightRuleRef}
            />
          </div>

          <p
            className="m-0 mt-[3.8cqw] flex flex-col items-center font-serif text-[4.15cqw] font-medium leading-[1.46] tracking-[0.004em] text-[#4e1a29]"
            style={{ textShadow: '0 1px 10px rgba(255, 246, 232, 0.84)' }}
          >
            {THANK_YOU_MESSAGE_LINES.map((line, i) => (
              <span
                key={line}
                ref={(el) => {
                  lineRefs.current[i] = el;
                }}
                className="block whitespace-nowrap"
              >
                {line}
              </span>
            ))}
          </p>

          <div className="mt-[4.2cqw] w-full">
            <GoldFiligreeDivider dividerRef={filigreeDividerRef} />
          </div>

          <p
            ref={signOffRef}
            className="m-0 mt-[4cqw] font-serif text-[4.2cqw] italic leading-tight text-[#5c162b]"
            style={{ textShadow: '0 1px 10px rgba(255, 246, 232, 0.8)' }}
          >
            With Best Regards,
          </p>

          <p
            ref={signatureRef}
            className="m-0 mt-[1.8cqw] whitespace-nowrap px-[2cqw] font-['Million_Harmony',_'Best_Valentina',_Candlescript,_Georgia,_serif] text-[7.75cqw] font-normal leading-[1.06] text-[#5c162b]"
            style={{ textShadow: '0 1px 14px rgba(255, 244, 226, 0.84)' }}
          >
            {WEDDING_DETAILS.couple.displayPair}
          </p>

          {/* Subtle diamond filigree rule centered cleanly inside lower oval */}
          <div
            ref={bottomRuleRef}
            aria-hidden="true"
            className="mt-[3.8cqw] flex origin-center items-center justify-center gap-2 text-[#9B6822]"
          >
            <span className="h-[1px] w-[12cqw] bg-gradient-to-r from-transparent to-[#9B6822]/85" />
            <span className="h-1 w-1 rounded-full bg-[#B47E2F]" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#8E5B18]" />
            <span className="h-1 w-1 rounded-full bg-[#B47E2F]" />
            <span className="h-[1px] w-[12cqw] bg-gradient-to-l from-transparent to-[#9B6822]/85" />
          </div>
        </div>
      </div>
    </footer>
  );
};
