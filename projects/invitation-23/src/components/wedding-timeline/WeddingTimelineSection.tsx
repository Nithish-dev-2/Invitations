import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'framer-motion';
import './wedding-timeline.css';
import {
  DEFAULT_TIMELINE_EVENTS,
  WEDDING_TIMELINE_ASSETS,
  type TimelineEventItem,
} from './timelineData';

gsap.registerPlugin(ScrollTrigger);

export interface WeddingTimelineSectionProps {
  /** Optional custom event schedule items overriding the default ceremony timeline. */
  events?: readonly TimelineEventItem[];
  /** Optional small eyebrow word above main title (defaults to "Wedding"). */
  eyebrow?: string;
  /** Optional main section title (defaults to "Timeline"). */
  title?: string;
}

const DRIFTING_PETALS = [
  { id: 1, left: '12%', delay: '0s', variant: 'petal-a', size: 13 },
  { id: 2, left: '86%', delay: '3.2s', variant: 'petal-b', size: 12 },
  { id: 3, left: '72%', delay: '6.8s', variant: 'petal-a', size: 14 },
] as const;

/** Antique-gold hand-drawn open lotus divider placed symmetrically below "TIMELINE". */
const TimelineHeaderLotusRule: React.FC = () => {
  const strokeGradId = useId();
  return (
    <div
      aria-hidden="true"
      className="wt-header-divider mt-2.5 flex w-[min(62cqw,230px)] items-center justify-center gap-3 origin-center"
    >
      <span className="wt-header-rule-l h-px flex-1 origin-right bg-gradient-to-r from-transparent via-[#b08642]/75 to-[#8f6424]" />
      <svg
        width="26"
        height="17"
        viewBox="0 0 28 18"
        fill="none"
        className="wt-header-lotus shrink-0"
      >
        <defs>
          <linearGradient id={strokeGradId} x1="14" y1="2" x2="14" y2="16" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#bd8f42" />
            <stop offset="100%" stopColor="#7a511c" />
          </linearGradient>
        </defs>
        <path
          d="M14 2.2C15.9 5.3 16.5 8.8 15.6 12.6L14 14.3L12.4 12.6C11.5 8.8 12.1 5.3 14 2.2Z"
          stroke={`url(#${strokeGradId})`}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M11.6 12.5C8.8 10.1 7.6 7.4 7.9 4.9C10.3 6.2 11.8 8.8 12.1 11.8L11.6 12.5Z"
          stroke={`url(#${strokeGradId})`}
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        <path
          d="M16.4 12.5C19.2 10.1 20.4 7.4 20.1 4.9C17.7 6.2 16.2 8.8 15.9 11.8L16.4 12.5Z"
          stroke={`url(#${strokeGradId})`}
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        <path
          d="M10.4 13.7C7.4 12.9 5 11.1 3.7 8.7C6.4 9.1 8.7 10.7 10.6 13.1L10.4 13.7Z"
          stroke={`url(#${strokeGradId})`}
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <path
          d="M17.6 13.7C20.6 12.9 23 11.1 24.3 8.7C21.6 9.1 19.3 10.7 17.4 13.1L17.6 13.7Z"
          stroke={`url(#${strokeGradId})`}
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
      </svg>
      <span className="wt-header-rule-r h-px flex-1 origin-left bg-gradient-to-l from-transparent via-[#b08642]/75 to-[#8f6424]" />
    </div>
  );
};

/** Hand-painted pastel pink petal floating subtly in the corner atmosphere. */
const SoftTimelinePetal: React.FC<{ size: number }> = ({ size }) => {
  const gradId = useId();
  return (
    <svg width={size} height={size * 0.72} viewBox="0 0 28 20" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="2" y1="14" x2="26" y2="5" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#df6e8d" />
          <stop offset="55%" stopColor="#f3a3ba" />
          <stop offset="100%" stopColor="#fde0e6" />
        </linearGradient>
      </defs>
      <path
        d="M2.2 13.5C5.2 6.4 13.5 2.4 25.4 4.1C21.8 11.4 14.5 16.9 3.6 15.8C2.6 15.7 1.8 14.5 2.2 13.5Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
};

/**
 * Interactive Wedding Timeline section placed immediately after Our Stories.
 * Features the silk-draped creamy floral canvas, central tapered gold spine drawn progressively on enter,
 * glowing gold bead nodes, watercolor scalloped crests, and choreographed GSAP milestone reveals.
 */
export const WeddingTimelineSection: React.FC<WeddingTimelineSectionProps> = ({
  events = DEFAULT_TIMELINE_EVENTS,
  eyebrow = 'Wedding',
  title = 'Timeline',
}) => {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const timelineStageRef = useRef<HTMLDivElement>(null);

  const [isInView, setIsInView] = useState(true);

  // Preload optimized background + all 5 watercolor scalloped crests cleanly on mount
  useEffect(() => {
    if (typeof Image === 'undefined') return;
    [WEDDING_TIMELINE_ASSETS.background, ...events.map((e) => e.badgeSrc)].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, [events]);

  // Pause CSS ambient petals & gentle crest breath whenever scrolled outside viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Slow, serene one-by-one reveal triggered once upon reaching Timeline (no scroll scrubbing required)
  useLayoutEffect(() => {
    const container = timelineStageRef.current;
    const section = sectionRef.current;
    const header = headerRef.current;
    if (!container || !section || !header) return;

    ScrollTrigger.config({ ignoreMobileResize: true });

    const ctx = gsap.context(() => {
      const spine = container.querySelector('.wt-spine-line');
      const spark = container.querySelector('.wt-spine-spark');
      const badges = gsap.utils.toArray<HTMLElement>('.wt-badge-anim', container);
      const nodes = gsap.utils.toArray<HTMLElement>('.wt-node-bead', container);
      const rings = gsap.utils.toArray<HTMLElement>('.wt-node-ring', container);
      const armsL = gsap.utils.toArray<HTMLElement>('.wt-node-arm-l', container);
      const armsR = gsap.utils.toArray<HTMLElement>('.wt-node-arm-r', container);
      const times = gsap.utils.toArray<HTMLElement>('.wt-time-anim', container);
      const titles = gsap.utils.toArray<HTMLElement>('.wt-title-anim', container);
      const rules = gsap.utils.toArray<HTMLElement>('.wt-row-rule', container);

      const headerEyebrow = header.querySelector('.wt-header-eyebrow');
      const headerTitle = header.querySelector('.wt-header-title');
      const headerLotus = header.querySelector('.wt-header-lotus');
      const headerRuleL = header.querySelector('.wt-header-rule-l');
      const headerRuleR = header.querySelector('.wt-header-rule-r');

      if (prefersReducedMotion) {
        gsap.set(
          [
            headerEyebrow,
            headerTitle,
            headerLotus,
            headerRuleL,
            headerRuleR,
            spine,
            ...badges,
            ...nodes,
            ...armsL,
            ...armsR,
            ...times,
            ...titles,
            ...rules,
          ],
          {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            scaleX: 1,
            scaleY: 1,
            rotation: 0,
            filter: 'blur(0px)',
          },
        );
        gsap.set([rings, spark], { opacity: 0 });
        return;
      }

      // Initial tucked states across header, thread, and milestones
      gsap.set(headerEyebrow, {
        opacity: 0,
        x: -14,
        y: 10,
        scale: 0.96,
        filter: 'blur(3.5px)',
      });
      gsap.set(headerTitle, { opacity: 0, y: 18, scale: 0.94, filter: 'blur(4px)' });
      gsap.set(headerLotus, { opacity: 0, scale: 0.45, y: 8 });
      gsap.set([headerRuleL, headerRuleR], { scaleX: 0, opacity: 0 });

      gsap.set(spine, { scaleY: 0, transformOrigin: '50% 0%', opacity: 0.35 });
      gsap.set(spark, { top: '2%', opacity: 0, scale: 0.4 });
      gsap.set(badges, {
        opacity: 0,
        x: -22,
        y: 12,
        scale: 0.72,
        rotation: -8,
        filter: 'blur(4px)',
      });
      gsap.set(nodes, { scale: 0, opacity: 0 });
      gsap.set(rings, { scale: 0.65, opacity: 0 });
      gsap.set(armsL, { scaleX: 0, opacity: 0, transformOrigin: '100% 50%' });
      gsap.set(armsR, { scaleX: 0, opacity: 0, transformOrigin: '0% 50%' });
      gsap.set(times, { opacity: 0, x: -10, y: 4, filter: 'blur(3px)' });
      gsap.set(titles, { opacity: 0, y: 12, filter: 'blur(2.5px)' });
      gsap.set(rules, { scaleX: 0, transformOrigin: '0% 50%' });

      const masterTl = gsap.timeline({ paused: true });

      // Beat 1 (0.0s -> 0.80s): Editorial "Wedding TIMELINE" & lotus crown emerge smoothly
      masterTl
        .to(
          headerEyebrow,
          {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            filter: 'blur(0px)',
            duration: 0.54,
            ease: 'power2.out',
          },
          0,
        )
        .to(
          headerTitle,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            filter: 'blur(0px)',
            duration: 0.58,
            ease: 'power3.out',
          },
          0.1,
        )
        .to(
          headerLotus,
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.44,
            ease: 'back.out(1.5)',
          },
          0.28,
        )
        .to(
          [headerRuleL, headerRuleR],
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.48,
            ease: 'power2.out',
          },
          0.32,
        );

      // Beat 2 (0.46s -> ~2.95s): Spark traces down bead by bead at a balanced one-by-one pace
      const count = Math.max(1, events.length);
      const slotDur = 0.44;
      const timelineStart = 0.46;

      masterTl.to(spark, { opacity: 1, scale: 1, duration: 0.16, ease: 'power1.out' }, timelineStart);

      events.forEach((_, idx) => {
        const slotStart = timelineStart + idx * slotDur;
        const targetFraction = (idx + 0.5) / count;
        const targetTopPct = `${(2 + 96 * targetFraction).toFixed(2)}%`;

        const travelDur = 0.18;
        const revealAt = slotStart + 0.14;

        masterTl
          .to(
            spine,
            { scaleY: targetFraction, opacity: 1, duration: travelDur, ease: 'power1.inOut' },
            slotStart,
          )
          .to(
            spark,
            { top: targetTopPct, duration: travelDur, ease: 'power1.inOut' },
            slotStart,
          );

        const bead = nodes[idx];
        const ring = rings[idx];
        const armL = armsL[idx];
        const armR = armsR[idx];
        const badge = badges[idx];
        const time = times[idx];
        const titleEl = titles[idx];
        const rule = rules[idx];

        if (bead) {
          masterTl
            .to(
              bead,
              { scale: 1.28, opacity: 1, duration: 0.15, ease: 'power2.out' },
              revealAt,
            )
            .to(
              bead,
              { scale: 1, duration: 0.13, ease: 'power2.inOut' },
              revealAt + 0.15,
            );
        }
        if (ring) {
          masterTl.fromTo(
            ring,
            { scale: 0.7, opacity: 0.85 },
            { scale: 2.55, opacity: 0, duration: 0.52, ease: 'power2.out' },
            revealAt + 0.025,
          );
        }
        if (armL && armR) {
          masterTl.to(
            [armL, armR],
            { scaleX: 1, opacity: 0.85, duration: 0.26, ease: 'power2.out' },
            revealAt + 0.03,
          );
        }
        if (badge) {
          masterTl.to(
            badge,
            {
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              rotation: 0,
              filter: 'blur(0px)',
              duration: 0.52,
              ease: 'power3.out',
            },
            revealAt + 0.03,
          );
        }
        if (time) {
          masterTl.to(
            time,
            {
              opacity: 1,
              x: 0,
              y: 0,
              filter: 'blur(0px)',
              duration: 0.38,
              ease: 'power2.out',
            },
            revealAt + 0.08,
          );
        }
        if (rule) {
          masterTl.to(
            rule,
            { scaleX: 1, duration: 0.32, ease: 'power2.out' },
            revealAt + 0.13,
          );
        }
        if (titleEl) {
          masterTl.to(
            titleEl,
            {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 0.44,
              ease: 'power2.out',
            },
            revealAt + 0.16,
          );
        }
      });

      const endAt = timelineStart + count * slotDur;
      masterTl
        .to(spine, { scaleY: 1, duration: 0.26, ease: 'power1.out' }, endAt)
        .to(spark, { top: '98%', duration: 0.26, ease: 'power1.out' }, endAt)
        .to(spark, { opacity: 0, scale: 0.35, duration: 0.26, ease: 'power1.in' }, endAt + 0.035);

      ScrollTrigger.create({
        trigger: section,
        start: 'top 74%',
        once: true,
        refreshPriority: -1,
        onEnter: () => masterTl.play(),
        onRefresh: (self) => {
          if (self.progress > 0 && masterTl.progress() === 0 && !masterTl.isActive()) {
            masterTl.play();
          }
        },
      });
    }, section);

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      ctx.revert();
    };
  }, [prefersReducedMotion, events]);

  return (
    <section
      ref={sectionRef}
      id="wedding-timeline"
      aria-label="Wedding day timeline schedule"
      className={`wedding-timeline-section relative isolate z-[26] -mt-20 flex min-h-[100svh] w-full flex-col justify-start overflow-hidden bg-transparent px-2.5 pt-[clamp(5.0rem,10.4svh,6.6rem)] pb-[max(clamp(2.4rem,5.5svh,4rem),env(safe-area-inset-bottom))] [container-type:inline-size] select-none ${
        isInView ? '' : 'is-paused'
      }`}
      style={{
        WebkitMaskImage:
          'linear-gradient(to bottom, transparent 0px, rgba(0, 0, 0, 0.14) 12px, rgba(0, 0, 0, 0.55) 34px, rgba(0, 0, 0, 0.9) 54px, #000 70px, #000 100%)',
        maskImage:
          'linear-gradient(to bottom, transparent 0px, rgba(0, 0, 0, 0.14) 12px, rgba(0, 0, 0, 0.55) 34px, rgba(0, 0, 0, 0.9) 54px, #000 70px, #000 100%)',
      }}
    >
      {/* Layer 0: Silk-draped blush & ivory botanical lakeside backdrop */}
      <img
        src={WEDDING_TIMELINE_ASSETS.background}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full select-none object-cover object-top"
      />

      {/* Top atmospheric blush-to-parchment dissolve seamlessly linking from Our Stories bottom edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-28"
        style={{
          background:
            'linear-gradient(to bottom, rgba(252, 214, 204, 0.72) 0%, rgba(251, 222, 206, 0.34) 54%, rgba(251, 222, 200, 0) 100%)',
        }}
      />

      {/* Layer 1: Subtle falling painted petals matching corner bougainvillea */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[4] overflow-hidden">
          {DRIFTING_PETALS.map((petal) => (
            <div
              key={petal.id}
              className={`wt-${petal.variant} absolute top-[-6%]`}
              style={{ left: petal.left, animationDelay: petal.delay }}
            >
              <SoftTimelinePetal size={petal.size} />
            </div>
          ))}
        </div>
      )}

      {/* Layer 2: Upper Editorial Heading — "Wedding" in couple-names script above serif "TIMELINE" */}
      <header ref={headerRef} className="relative z-10 flex shrink-0 flex-col items-center text-center">
        <p className="wt-header-eyebrow m-0 py-0.5 font-[family-name:var(--font-corinthia)] text-[clamp(38px,11.4cqw,50px)] font-normal tracking-[0.01em] leading-[1.02] text-[#7b5220]">
          {eyebrow}
        </p>

        <h2
          className="wt-header-title m-0 mt-0.5 pl-[0.18em] font-[family-name:var(--font-rosemartin)] text-[clamp(35px,10.5cqw,48px)] font-normal uppercase leading-[0.95] tracking-[0.18em] text-[#6e0f28]"
          style={{ textShadow: '0 1px 10px rgba(255, 248, 242, 0.85)' }}
        >
          {title}
        </h2>

        <TimelineHeaderLotusRule />
      </header>

      {/* Layer 3: Asymmetric Vertical Timeline Spine (41% X) + 5 Larger Watercolor Medallions anchored higher below lotus */}
      <div
        ref={timelineStageRef}
        className="relative z-10 mx-auto mt-[clamp(0.75rem,1.8svh,1.35rem)] mb-auto flex w-full max-w-[445px] flex-col py-0.5"
      >
        {/* Continuous tapered antique-gold vertical spine + glowing tip spark synced to scroll */}
        <div
          aria-hidden="true"
          className="wt-spine-line pointer-events-none absolute left-[41%] top-[2%] bottom-[2%] w-[1.8px] -translate-x-1/2"
          style={{
            background:
              'linear-gradient(to bottom, transparent 0%, #c89f54 9%, #aa7b2d 50%, #c89f54 91%, transparent 100%)',
          }}
        />
        <span
          aria-hidden="true"
          className="wt-spine-spark pointer-events-none absolute left-[41%] top-[2%] z-20 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full"
        />

        <ol className="m-0 flex list-none flex-col gap-[clamp(4px,0.9svh,8px)] p-0">
          {events.map((event, idx) => (
            <li
              key={event.id}
              className="relative grid w-full grid-cols-[41%_59%] items-center"
            >
              {/* Left Column: Larger scalloped watercolor illustration medallion */}
              <div className="flex items-center justify-end pr-[clamp(16px,4.4cqw,22px)]">
                <motion.div
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
                  className="wt-badge-anim relative h-[clamp(88px,24.8cqw,110px)] w-[clamp(88px,24.8cqw,110px)] shrink-0 cursor-default will-change-[transform,opacity,filter]"
                >
                  <div
                    className={idx % 2 === 0 ? 'wt-badge-float-even h-full w-full' : 'wt-badge-float-odd h-full w-full'}
                    style={{ animationDelay: `${(idx * 0.35).toFixed(2)}s` }}
                  >
                    <img
                      src={event.badgeSrc}
                      alt={event.badgeAlt}
                      loading="eager"
                      decoding="async"
                      draggable={false}
                      className="wt-badge-shadow pointer-events-none h-full w-full scale-[1.18] select-none object-contain"
                    />
                  </div>
                </motion.div>
              </div>

              {/* Center Timeline Node: Horizontal botanical branch arms + 3D brushed gold spherical bead + ripple ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[41%] top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
              >
                <span className="wt-node-arm-l absolute right-full top-1/2 mr-[2px] h-px w-[clamp(10px,3cqw,14px)] -translate-y-1/2 bg-gradient-to-l from-[#b98a3b]/80 to-transparent" />
                <span className="wt-node-arm-r absolute left-full top-1/2 ml-[2px] h-px w-[clamp(10px,3cqw,14px)] -translate-y-1/2 bg-gradient-to-r from-[#b98a3b]/80 to-transparent" />
                <span className="wt-node-ring absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d6ac5d]/80" />
                <span
                  className="wt-node-bead relative block h-[clamp(11.5px,3.2cqw,14px)] w-[clamp(11.5px,3.2cqw,14px)] rounded-full border border-[#f8e4b4]/70"
                  style={{
                    background:
                      'radial-gradient(circle at 32% 30%, #fff0c2 0%, #d4a14c 48%, #8f5c1a 100%)',
                    boxShadow: '0 2px 6px rgba(102, 64, 18, 0.35)',
                  }}
                />
              </div>

              {/* Right Column: Larger Italic Crimson Time -> Thin Gold Divider -> Dark Espresso Title & Venue */}
              <div className="flex flex-col items-start pl-[clamp(16px,4.5cqw,22px)] pr-1 text-left">
                <span
                  className="wt-time-anim font-[family-name:var(--font-serif-body)] italic font-bold text-[#7c162d] tabular-nums"
                  style={{
                    fontSize: 'clamp(18px,5.2cqw,22.5px)',
                    lineHeight: 1.08,
                    letterSpacing: '0.03em',
                    fontVariantNumeric: 'lining-nums tabular-nums',
                  }}
                >
                  {event.time}
                </span>

                {/* Delicate gold hairline rule beneath timestamp */}
                <span
                  aria-hidden="true"
                  className="wt-row-rule my-[clamp(2.5px,0.85cqw,5px)] h-px w-[clamp(58px,17.5cqw,80px)] bg-gradient-to-r from-[#b88941]/80 via-[#c9a15d]/45 to-transparent"
                />

                <div className="wt-title-anim flex flex-col items-start">
                  <h3
                    className="m-0 font-[family-name:var(--font-serif-body)] font-bold text-[#47241a]"
                    style={{
                      fontSize: 'clamp(17.5px,5cqw,22px)',
                      lineHeight: 1.15,
                      letterSpacing: '0.008em',
                    }}
                  >
                    {event.title}
                  </h3>

                  {event.subtitle && (
                    <p
                      className="m-0 mt-0.5 font-[family-name:var(--font-serif-body)] italic font-semibold text-[#663f2e]"
                      style={{
                        fontSize: 'clamp(13.5px,3.85cqw,16px)',
                        lineHeight: 1.18,
                      }}
                    >
                      {event.subtitle}
                    </p>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default WeddingTimelineSection;
