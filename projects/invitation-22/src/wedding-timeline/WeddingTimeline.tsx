import { useId, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import "@fontsource/pinyon-script/latin-400.css";
import emblem from "./assets/emblem.webp";
import hanger from "./assets/hanger.webp";
import { weddingEvents } from "./events";
import "./WeddingTimeline.css";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const last = weddingEvents.length - 1;
const hold = 0.06;
const clamp = gsap.utils.clamp;
const indexAt = (progress: number) => clamp(0, 1, (progress - hold) / (1 - 2 * hold)) * last;
const stopAt = (index: number) => hold + (index / last) * (1 - 2 * hold);

export function WeddingTimeline({ backgroundUrl }: { backgroundUrl?: string }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);
  const goTo = useRef<(index: number) => void>(() => {});
  const [active, setActive] = useState(0);
  const [instant, setInstant] = useState(false);
  const targetTilt = useMotionValue(0);
  const swing = useSpring(targetTilt, { stiffness: 145, damping: 14, mass: 0.75 });
  const headingId = useId();

  useLayoutEffect(() => {
    const panel = section.current!;
    const rail = track.current!;
    const cards = Array.from(rail.children) as HTMLElement[];
    const setX = gsap.quickSetter(rail, "x", "px");
    const setIndex = (index: number) => {
      activeRef.current = index;
      setActive(index);
    };
    const media = gsap.matchMedia();
    media.add({
      motion: "(prefers-reduced-motion: no-preference)",
      reduced: "(prefers-reduced-motion: reduce)",
      spacious: "(min-height: 481px)",
    }, context => {
      const animated = Boolean(context.conditions?.motion && context.conditions?.spacious);
      setInstant(!animated);
      // Translation and rotation are on separate elements. Adjacent card positions
      // give the actual center spacing, including the responsive gap.
      let stride = 0;
      const measure = () => {
        stride = cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
      };
      measure();
      if (!animated) {
        targetTilt.jump(0);
        swing.jump(0);
        const select = (index: number) => {
          setX(-index * stride);
          setIndex(index);
        };
        goTo.current = select;
        select(activeRef.current);
        const observer = new ResizeObserver(() => { measure(); select(activeRef.current); });
        observer.observe(panel);
        return () => { observer.disconnect(); goTo.current = () => {}; };
      }

      let settleTimer: ReturnType<typeof setTimeout> | undefined;
      let jumpTween: gsap.core.Tween | undefined;
      const draw = (trigger: ScrollTrigger, moving: boolean) => {
        const position = indexAt(trigger.progress);
        setX(-stride * position);
        const nearest = Math.round(position);
        if (nearest !== activeRef.current) setIndex(nearest);
        if (!moving) return;
        const movingAlongRope = position > 0 && position < last;
        const scale = (last * stride) / ((trigger.end - trigger.start) * (1 - 2 * hold));
        targetTilt.set(movingAlongRope ? clamp(-3.5, 3.5, -trigger.getVelocity() * scale * 0.006) : 0);
        clearTimeout(settleTimer);
        settleTimer = setTimeout(() => targetTilt.set(0), 80);
      };

      const emblemEl = panel.querySelector<HTMLElement>(".wt-emblem");
      const titleEl = panel.querySelector<HTMLElement>("h2");
      const dividerEl = panel.querySelector<HTMLElement>(".wt-divider");
      const ropeEl = panel.querySelector<HTMLElement>(".wt-rope");
      const swingEls = Array.from(panel.querySelectorAll<HTMLElement>(".wt-swing"));
      const copyEl = panel.querySelector<HTMLElement>(".wt-copy");
      const stopsEl = panel.querySelector<HTMLElement>(".wt-stops");

      gsap.set(emblemEl, { opacity: 0, y: 12, scale: 0.88 });
      gsap.set(titleEl, { clipPath: "inset(0% 50% 0% 50%)", opacity: 1 });
      gsap.set(dividerEl, { scaleX: 0, opacity: 0 });
      gsap.set(ropeEl, { clipPath: "inset(0% 100% 0% 0%)" });
      gsap.set(swingEls, { opacity: 0, y: -18 });
      gsap.set(copyEl, { opacity: 0, y: 14 });
      gsap.set(stopsEl, { opacity: 0, y: 10 });

      const revealTl = gsap.timeline({
        scrollTrigger: {
          trigger: panel,
          start: "top 72%",
          once: true,
        },
      });

      revealTl
        .to(emblemEl, { opacity: 1, y: 0, scale: 1, duration: 0.72, ease: "power2.out" }, 0)
        .to(titleEl, { clipPath: "inset(0% -4% 0% -4%)", duration: 0.88, ease: "power3.out" }, 0.12)
        .to(dividerEl, { scaleX: 1, opacity: 1, duration: 0.65, ease: "power2.out" }, 0.34)
        .to(ropeEl, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.92, ease: "power2.inOut" }, 0.25)
        .to(
          swingEls,
          { opacity: 1, y: 0, duration: 0.85, stagger: 0.1, ease: "power3.out" },
          0.48
        )
        .to(copyEl, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, 0.7)
        .to(stopsEl, { opacity: 1, y: 0, duration: 0.65, ease: "power2.out" }, 0.82);

      const trigger = ScrollTrigger.create({
        trigger: panel,
        start: "top top",
        end: () => "+=" + Math.round(panel.clientHeight * last * 0.95),
        pin: true,
        pinSpacing: true,
        invalidateOnRefresh: true,
        snap: {
          snapTo: (p: number) => p <= hold || p >= 1 - hold ? p : stopAt(Math.round(indexAt(p))),
          inertia: false, delay: 0.16, duration: { min: 0.14, max: 0.34 }, ease: "power2.out",
        },
        onRefresh: self => { measure(); draw(self, false); },
        onUpdate: self => draw(self, true),
      });
      draw(trigger, false);
      goTo.current = index => {
        jumpTween?.kill();
        const snapTween = trigger.getTween(true);
        if (snapTween) snapTween.kill();
        jumpTween = gsap.to(window, {
          scrollTo: { y: trigger.start + stopAt(index) * (trigger.end - trigger.start), autoKill: true },
          duration: 0.4, ease: "power2.inOut", overwrite: "auto",
        });
      };
      // Refresh on container size changes, including embedded layouts.
      let lastWidth = panel.clientWidth;
      let lastHeight = panel.clientHeight;
      let frame = 0;
      const refreshLayout = () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => ScrollTrigger.refresh());
      };
      // A pinned element has inline dimensions until refresh. Listen to the
      // viewport as well so a rotated phone can release those measurements.
      window.addEventListener("resize", refreshLayout);
      const observer = new ResizeObserver(() => {
        if (panel.clientWidth === lastWidth && panel.clientHeight === lastHeight) return;
        lastWidth = panel.clientWidth;
        lastHeight = panel.clientHeight;
        refreshLayout();
      });
      observer.observe(panel);
      return () => {
        observer.disconnect();
        window.removeEventListener("resize", refreshLayout);
        cancelAnimationFrame(frame);
        clearTimeout(settleTimer);
        jumpTween?.kill();
        revealTl.kill();
        trigger.kill();
        targetTilt.jump(0);
        swing.jump(0);
        goTo.current = () => {};
      };
    }, panel);
    return () => media.revert();
  }, [swing, targetTilt]);

  return (
    <section ref={section} aria-labelledby={headingId} tabIndex={0} className="wt-panel"
      style={{ backgroundImage: backgroundUrl ? `url("${backgroundUrl}")` : undefined }}
      onKeyDown={event => {
        if (event.altKey || event.metaKey || event.ctrlKey) return;
        const index = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: last }[event.key];
        if (index === undefined) return;
        event.preventDefault();
        const next = clamp(0, last, index);
        goTo.current(next);
        if (event.target instanceof HTMLButtonElement) {
          section.current?.querySelector<HTMLButtonElement>(`[data-stop="${next}"]`)?.focus({ preventScroll: true });
        }
      }}>
      <header className="wt-header flex flex-col items-center text-center">
        <img className="wt-emblem" src={emblem} alt="" draggable={false} />
        <h2 id={headingId}>Wedding Timeline</h2>
        <span className="wt-divider" aria-hidden="true">
          <i />
          <svg viewBox="0 0 32 22" fill="currentColor">
            <path d="M16 1c6 6 6 11 0 17-6-6-6-11 0-17ZM3 6c7 0 11 4 12 13C8 18 4 14 3 6Zm26 0c-7 0-11 4-12 13 7-1 11-5 12-13ZM0 15c4 0 7 1 10 5-5 1-8-1-10-5Zm32 0c-4 0-7 1-10 5 5 1 8-1 10-5Z"/>
          </svg>
          <i />
        </span>
      </header>
      <div className="wt-rope" aria-hidden="true" />
      <div className="wt-track" ref={track}>
        {weddingEvents.map((event, index) => (
          <article className="wt-slot" key={event.title} aria-hidden={index !== active}>
            <motion.div className="wt-swing" style={{ rotate: swing }}>
              <div className="wt-plaque">
                <img className="wt-art" src={event.image} alt={event.alt} width="1122" height="1402" draggable={false} />
                <h3>{event.title}</h3>
              </div>
              <img className="wt-hanger" src={hanger} alt="" draggable={false} />
            </motion.div>
          </article>
        ))}
      </div>
      <div className="wt-copy" aria-live="polite" aria-atomic="true">
        <AnimatePresence mode="wait">
          <motion.p
            key={active}
            initial={instant ? false : { opacity: 0, y: 12, filter: "blur(3px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={instant ? undefined : { opacity: 0, y: -8, filter: "blur(2px)" }}
            transition={{ duration: instant ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="wt-sr">{weddingEvents[active].title}. </span>
            {weddingEvents[active].description}
          </motion.p>
        </AnimatePresence>
      </div>
      <nav className="wt-stops flex justify-center" aria-label="Wedding events">
        <button
          type="button"
          className="wt-arrow"
          aria-label="Previous event"
          disabled={active === 0}
          onClick={() => goTo.current(clamp(0, last, active - 1))}
        >
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M10.5 3.5L6 8l4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        {weddingEvents.map((event, index) => (
          <button type="button" className="wt-dot" key={event.title} data-stop={index} aria-label={event.title}
            aria-current={active === index ? "step" : undefined} onClick={() => goTo.current(index)}>
            <span />
          </button>
        ))}
        <button
          type="button"
          className="wt-arrow"
          aria-label="Next event"
          disabled={active === last}
          onClick={() => goTo.current(clamp(0, last, active + 1))}
        >
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M5.5 3.5L10 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </nav>
    </section>
  );
}
