import { useEffect, useRef, type ReactNode } from 'react';
import { gsap } from 'gsap';
import './family.css';

export interface FamilySceneProps {
  children?: ReactNode;
  assetBase?: string;
}

/**
 * 9:16 Sacred Devotion / Family stage with scroll-triggered GSAP glide
 * bringing Sivan's upturned palm and Parvathy's outstretched foot into contact
 * behind the foreground stone ledge, then softly crossfading into the merged
 * ceremonial sunset composition while keeping upper-sky copy selectable.
 */
export function FamilyScene({ children, assetBase = '/invitation-22/families' }: FamilySceneProps) {
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = scene.current;
    if (!root) return;

    const media = gsap.matchMedia();
    media.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const hand = root.querySelector<HTMLImageElement>('.family-hand');
        const foot = root.querySelector<HTMLImageElement>('.family-foot');
        const settledBg = root.querySelector<HTMLImageElement>('.family-settled-bg');
        if (!hand || !foot) return;

        const timeline = gsap.timeline({
          paused: true,
          defaults: { ease: 'sine.inOut' },
        });

        timeline.from(hand, { xPercent: 18.54, yPercent: 9.93, duration: 1.3 }, 0);
        timeline.from(foot, { xPercent: -13.25, yPercent: -5.56, duration: 1.45 }, 0.12);
        if (settledBg) {
          timeline.fromTo(
            settledBg,
            { opacity: 0 },
            { opacity: 1, duration: 0.9, ease: 'power2.inOut' },
            1.5,
          );
        }

        let active = true;
        let observer: IntersectionObserver | undefined;
        const ready = Array.from(root.querySelectorAll('img')).map((img) => img.decode());

        Promise.allSettled(ready).then(() => {
          if (!active) return;

          observer = new IntersectionObserver(
            (entries) => {
              if (entries.some((entry) => entry.isIntersecting)) {
                timeline.play();
                observer?.disconnect();
              }
            },
            { threshold: 0.25 },
          );
          observer.observe(root);
        });

        return () => {
          active = false;
          observer?.disconnect();
        };
      },
      root,
    );

    return () => media.revert();
  }, [assetBase]);

  return (
    <div className="family-scene" ref={scene} role="region" aria-label="Our families">
      <img
        className="family-background"
        src={`${assetBase}/family-background.webp`}
        alt=""
      />
      <div className="family-top-blend" aria-hidden="true" />
      <div className="family-motes" aria-hidden="true">
        <span className="family-mote family-mote--1" />
        <span className="family-mote family-mote--2" />
        <span className="family-mote family-mote--3" />
      </div>
      <img
        className="family-hand"
        src={`${assetBase}/sivan-hand.webp`}
        alt="Shiva's upturned hand welcoming Parvathy's step"
      />
      <img
        className="family-foot"
        src={`${assetBase}/parvathy-foot.webp`}
        alt="Parvathy's silk-draped foot stepping into devotion"
      />
      <img className="family-ledge" src={`${assetBase}/ledge.webp`} alt="" />
      <img
        className="family-settled-bg"
        src={`${assetBase}/ceremonial-joined-sunset.webp`}
        alt="Shiva's blue hand cradling Parvathy's silk-draped foot on a sunlit stone ledge with a white blossom at sunrise"
      />
      {children && <div className="family-copy">{children}</div>}
    </div>
  );
}
