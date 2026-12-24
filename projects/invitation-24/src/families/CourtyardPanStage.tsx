import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import welcomeCourt from '../welcome/art/court.webp';
import welcomeLeaf from '../welcome/art/branch.webp';
import welcomeLotus from '../welcome/art/lotus.webp';
import welcomeUruli from '../welcome/art/uruli.webp';
import petalImg from '../welcome/art/petal.webp';
import famCourt from './art/01-courtyard.webp';
import famSwing from './art/02-swing.webp';
import famPlumeria from './art/03-plumeria.webp';
import famLotus from './art/04-lotus.svg';
import './families.css';
import './courtyard-pan.css';

interface CourtyardPanStageProps {
  /** Dedicated scroll-trigger element placed immediately after the AboveClouds flight. */
  triggerSelector: string;
  /** Host window element toggled with `ac-in-pan` so the flight canvas hides seamlessly during the pan. */
  onPanVisibilityChange?: (active: boolean) => void;
  first?: string;
  second?: string;
}

const PAN_ASSETS = [
  welcomeCourt,
  welcomeLeaf,
  welcomeLotus,
  welcomeUruli,
  petalImg,
  famCourt,
  famSwing,
  famPlumeria,
  famLotus,
];

function preloadPanAssets(): Promise<void[]> {
  return Promise.all(
    PAN_ASSETS.map(
      (src) =>
        new Promise<void>((resolve) => {
          const img = new Image();
          img.decoding = 'async';
          img.src = src;
          if (typeof img.decode === 'function') {
            img.decode().then(() => resolve(), () => resolve());
          } else {
            img.onload = () => resolve();
            img.onerror = () => resolve();
          }
        }),
    ),
  );
}

/**
 * Shared 2D GSAP master timeline turning the camera right inside the same temple courtyard:
 *   0–12%   Welcome exit (text fades up 20px, camera gently pushes 1 -> 1.06)
 *   12–40%  Camera turns right across 5-depth parallax courtyard (sky 20%, trees 40%,
 *           colonnade 75%, courtyard/swing 100%, foreground blurred branch 140%)
 *   40–48%  Camera settles (scale 1.06 -> 1) with Families text still hidden
 *   48–90%  Staggered Our Families content reveal in exact order
 *   90–100% Hold full composition before releasing scroll
 */
export default function CourtyardPanStage(props: CourtyardPanStageProps) {
  const [mounted, setMounted] = useState(
    () => typeof window !== 'undefined' && window.scrollY > window.innerHeight * 0.2,
  );

  useEffect(() => {
    if (mounted) return;
    let idleId: number | null = null;
    let timerId: ReturnType<typeof setTimeout> | null = null;
    const activate = () => setMounted(true);
    const onScroll = () => {
      if (window.scrollY > window.innerHeight * 0.2) activate();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    if ('requestIdleCallback' in window) {
      idleId = (
        window as Window & {
          requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => number;
        }
      ).requestIdleCallback(activate, { timeout: 2000 });
    } else {
      timerId = setTimeout(activate, 1200);
    }
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (idleId !== null && 'cancelIdleCallback' in window) {
        (window as Window & { cancelIdleCallback: (id: number) => void }).cancelIdleCallback(idleId);
      }
      if (timerId !== null) clearTimeout(timerId);
    };
  }, [mounted]);

  if (!mounted) return null;
  return <CourtyardPanInner {...props} />;
}

function CourtyardPanInner({
  triggerSelector,
  onPanVisibilityChange,
  first = 'Karthik',
  second = 'Ananya',
}: CourtyardPanStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const welcomeCopyRef = useRef<HTMLDivElement>(null);
  const famCopyRef = useRef<HTMLDivElement>(null);

  // Parallax layers (outer GSAP wrappers — separate from inner ambient CSS keyframes)
  const wSkyRef = useRef<HTMLDivElement>(null);
  const fSkyRef = useRef<HTMLDivElement>(null);
  const wTreesRef = useRef<HTMLDivElement>(null);
  const fTreesRef = useRef<HTMLDivElement>(null);
  const wArchRef = useRef<HTMLDivElement>(null);
  const fArchRef = useRef<HTMLDivElement>(null);
  const wCourtRef = useRef<HTMLDivElement>(null);
  const fCourtRef = useRef<HTMLDivElement>(null);
  const fCourtMaskRef = useRef<HTMLDivElement>(null);
  const wLeafRef = useRef<HTMLDivElement>(null);
  const fSprigRef = useRef<HTMLDivElement>(null);

  // Staggered Families reveal refs (inner spans keep outer centering untouched)
  const fHeadingRef = useRef<HTMLSpanElement>(null);
  const fLotusRef = useRef<HTMLImageElement>(null);
  const fIntro1Ref = useRef<HTMLSpanElement>(null);
  const fIntro2Ref = useRef<HTMLSpanElement>(null);
  const fName1Ref = useRef<HTMLSpanElement>(null);
  const fRole1Ref = useRef<HTMLParagraphElement>(null);
  const fP1LeftRef = useRef<HTMLSpanElement>(null);
  const fP1AmpRef = useRef<HTMLSpanElement>(null);
  const fP1RightRef = useRef<HTMLSpanElement>(null);
  const fDivLotusRef = useRef<SVGGElement>(null);
  const fDivLineLeftRef = useRef<SVGPathElement>(null);
  const fDivLineRightRef = useRef<SVGPathElement>(null);
  const fName2Ref = useRef<HTMLSpanElement>(null);
  const fRole2Ref = useRef<HTMLParagraphElement>(null);
  const fP2LeftRef = useRef<HTMLSpanElement>(null);
  const fP2AmpRef = useRef<HTMLSpanElement>(null);
  const fP2RightRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      let alive = true;
      let masterTl: gsap.core.Timeline | null = null;
      let trigger: ScrollTrigger | null = null;
      let panVisible = false;
      let mode: 'idle' | 'playing' | 'done' = 'idle';

      const setVisible = (next: boolean) => {
        if (panVisible === next) return;
        panVisible = next;
        stageEl.classList.toggle('cp-visible', next);
        onPanVisibilityChange?.(next);
      };

      const setInteractive = (interactive: boolean) => {
        famCopyRef.current?.classList.toggle('cp-fam-live', interactive);
      };

      const snapToFamiliesComplete = () => {
        if (!masterTl) return;
        mode = 'done';
        setVisible(true);
        setInteractive(true);
        fCourtMaskRef.current?.classList.remove('cp-feathered');
        masterTl.progress(1);
      };

      const resetToWelcome = () => {
        if (!masterTl) return;
        mode = 'idle';
        masterTl.pause(0);
        fCourtMaskRef.current?.classList.add('cp-feathered');
        setInteractive(false);
        setVisible(false);
      };

      const onSnapEvent = () => {
        if (mode !== 'done') snapToFamiliesComplete();
      };
      window.addEventListener('inv24:snap-families', onSnapEvent);

      // Defer offscreen pan image decoding & GSAP timeline setup until browser is idle
      // or the visitor begins scrolling, keeping initial hero LCP & main thread clear.
      let initStarted = false;
      let idleId: number | null = null;
      let timeoutId: ReturnType<typeof setTimeout> | null = null;

      const cancelDeferred = () => {
        if (idleId !== null && 'cancelIdleCallback' in window) {
          (window as Window & { cancelIdleCallback: (id: number) => void }).cancelIdleCallback(idleId);
          idleId = null;
        }
        if (timeoutId !== null) {
          clearTimeout(timeoutId);
          timeoutId = null;
        }
        window.removeEventListener('scroll', onEarlyScroll);
      };

      const startPanInit = () => {
        if (initStarted || !alive) return;
        initStarted = true;
        cancelDeferred();
        preloadPanAssets().then(() => {
          if (!alive) return;
          const triggerEl = document.querySelector<HTMLElement>(triggerSelector);
          if (!triggerEl) return;

          // Establish initial clean states (0s = exact Welcome composition)
          gsap.set(cameraRef.current, { scale: 1, transformOrigin: '50% 62%' });
          gsap.set(welcomeCopyRef.current, { opacity: 1, y: 0, filter: 'blur(0px)' });

          gsap.set([wSkyRef.current, wTreesRef.current, wArchRef.current, wCourtRef.current, wLeafRef.current], {
            xPercent: 0,
            opacity: 1,
          });
          gsap.set(fSkyRef.current, { xPercent: 20, opacity: 0 });
          gsap.set(fTreesRef.current, { xPercent: 40, opacity: 0 });
          gsap.set(fArchRef.current, { xPercent: 75, opacity: 0 });
          gsap.set(fCourtRef.current, { xPercent: 100 });
          gsap.set(fSprigRef.current, { xPercent: 140, opacity: 0 });

          // Hidden start states for creative Our Families reveal (outer wrappers keep -50%/-50%)
          gsap.set([fHeadingRef.current, fName1Ref.current, fName2Ref.current], {
            opacity: 0,
            y: 12,
            rotation: -1.5,
            filter: 'blur(5px)',
            clipPath: 'inset(-22% 106% -26% -8%)',
          });
          gsap.set(fLotusRef.current, {
            xPercent: -50,
            yPercent: -50,
            opacity: 0,
            scale: 0.36,
            rotation: -18,
            filter: 'brightness(1.65)',
          });
          gsap.set([fIntro1Ref.current, fIntro2Ref.current], { opacity: 0, yPercent: 115 });
          gsap.set([fRole1Ref.current, fRole2Ref.current], {
            opacity: 0,
            letterSpacing: '1.85cqw',
            paddingLeft: '1.85cqw',
          });
          gsap.set([fP1LeftRef.current, fP2LeftRef.current], {
            opacity: 0,
            x: -18,
            filter: 'blur(3px)',
          });
          gsap.set([fP1RightRef.current, fP2RightRef.current], {
            opacity: 0,
            x: 18,
            filter: 'blur(3px)',
          });
          gsap.set([fP1AmpRef.current, fP2AmpRef.current], {
            opacity: 0,
            scale: 0.36,
            rotation: -14,
            filter: 'brightness(1.6)',
          });
          gsap.set(fDivLotusRef.current, {
            opacity: 0,
            scale: 0.35,
            transformOrigin: '107px 20px',
          });
          gsap.set(fDivLineLeftRef.current, {
            scaleX: 0,
            opacity: 0,
            transformOrigin: '73px 24px',
          });
          gsap.set(fDivLineRightRef.current, {
            scaleX: 0,
            opacity: 0,
            transformOrigin: '141px 24px',
          });

          // Trigger-once master timeline (~4.75s): plays completely upon scrolling into the section
          masterTl = gsap.timeline({
            paused: true,
            defaults: { ease: 'power2.inOut' },
            onComplete: () => {
              mode = 'done';
            },
          });

          // === PHASE 1: Welcome Exit & Camera Push-in (0.00 -> 0.48s) ===
          masterTl
            .to(
              welcomeCopyRef.current,
              { opacity: 0, y: -22, filter: 'blur(4px)', duration: 0.44, ease: 'power2.in' },
              0.0,
            )
            .to(
              cameraRef.current,
              { scale: 1.06, duration: 0.48, ease: 'power1.inOut' },
              0.0,
            )

            // === PHASE 2: 5-Depth Parallax Courtyard Turn Right (0.34 -> 1.86s) ===
            // Distant sky (20% speed)
            .to(wSkyRef.current, { xPercent: -20, duration: 1.52, ease: 'power2.inOut' }, 0.34)
            .to(fSkyRef.current, { xPercent: 0, opacity: 1, duration: 1.52, ease: 'power2.inOut' }, 0.34)
            // Background trees (40% speed)
            .to(wTreesRef.current, { xPercent: -40, duration: 1.52, ease: 'power2.inOut' }, 0.34)
            .to(fTreesRef.current, { xPercent: 0, duration: 1.52, ease: 'power2.inOut' }, 0.34)
            .to(fTreesRef.current, { opacity: 1, duration: 0.42, ease: 'power1.out' }, 0.34)
            .to(wTreesRef.current, { opacity: 0, duration: 0.38, ease: 'power1.out' }, 1.48)
            // Temple architecture & colonnade (75% speed)
            .to(wArchRef.current, { xPercent: -75, duration: 1.52, ease: 'power2.inOut' }, 0.34)
            .to(fArchRef.current, { xPercent: 0, duration: 1.52, ease: 'power2.inOut' }, 0.34)
            .to(fArchRef.current, { opacity: 1, duration: 0.42, ease: 'power1.out' }, 0.34)
            .to(wArchRef.current, { opacity: 0, duration: 0.38, ease: 'power1.out' }, 1.48)
            // Main courtyard floor, tree & garlanded swing (100% speed)
            .to(wCourtRef.current, { xPercent: -100, duration: 1.52, ease: 'power2.inOut' }, 0.34)
            .to(fCourtRef.current, { xPercent: 0, duration: 1.52, ease: 'power2.inOut' }, 0.34)
            // Welcome upper-left flowering branch clears rapidly (140% speed)
            .to(wLeafRef.current, { xPercent: -140, duration: 1.05, ease: 'power2.in' }, 0.34)
            // Families top-right sprig drifts gently into place
            .to(fSprigRef.current, { xPercent: 0, opacity: 1, duration: 1.18, ease: 'power2.out' }, 0.92)
            .call(() => {
              fCourtMaskRef.current?.classList.remove('cp-feathered');
              setInteractive(true);
            }, [], 1.8)

            // === PHASE 3: Camera Settles (1.78 -> 2.18s) ===
            .to(cameraRef.current, { scale: 1, duration: 0.42, ease: 'power2.out' }, 1.78)

            // === PHASE 4: Creative Heirloom Our Families Reveal (1.72 -> 4.75s) ===
            // Calligraphic quill-stroke heading
            .to(
              fHeadingRef.current,
              {
                opacity: 1,
                y: 0,
                rotation: 0,
                filter: 'blur(0px)',
                clipPath: 'inset(-22% -8% -26% -8%)',
                duration: 0.78,
                ease: 'power3.out',
              },
              1.72,
            )
            // Blooming golden lotus
            .to(
              fLotusRef.current,
              {
                opacity: 1,
                scale: 1,
                rotation: 0,
                filter: 'brightness(1)',
                duration: 0.6,
                ease: 'back.out(1.65)',
              },
              2.12,
            )
            // Intro two lines veiled baseline rise
            .to(
              fIntro1Ref.current,
              { opacity: 1, yPercent: 0, duration: 0.6, ease: 'power3.out' },
              2.36,
            )
            .to(
              fIntro2Ref.current,
              { opacity: 1, yPercent: 0, duration: 0.62, ease: 'power3.out' },
              2.52,
            )
            // Karthik — sweeping ink flourish
            .to(
              fName1Ref.current,
              {
                opacity: 1,
                y: 0,
                rotation: 0,
                filter: 'blur(0px)',
                clipPath: 'inset(-22% -8% -26% -8%)',
                duration: 0.68,
                ease: 'power3.out',
              },
              2.72,
            )
            // SON OF — tracked-out collapse
            .to(
              fRole1Ref.current,
              {
                opacity: 1,
                letterSpacing: '0.92cqw',
                paddingLeft: '0.92cqw',
                duration: 0.48,
                ease: 'power2.out',
              },
              3.04,
            )
            // Rajendran & Lakshmi — opposing embrace + blooming golden &
            .to(
              [fP1LeftRef.current, fP1RightRef.current],
              { opacity: 1, x: 0, filter: 'blur(0px)', duration: 0.54, ease: 'power3.out' },
              3.2,
            )
            .to(
              fP1AmpRef.current,
              {
                opacity: 1,
                scale: 1,
                rotation: 0,
                filter: 'brightness(1)',
                duration: 0.48,
                ease: 'back.out(1.75)',
              },
              3.34,
            )
            // Golden divider — lotus blooms first, filigree spears extend outward
            .to(
              fDivLotusRef.current,
              { opacity: 1, scale: 1, duration: 0.36, ease: 'back.out(1.7)' },
              3.48,
            )
            .to(
              [fDivLineLeftRef.current, fDivLineRightRef.current],
              { opacity: 1, scaleX: 1, duration: 0.48, ease: 'power3.out' },
              3.6,
            )
            // Ananya — sweeping ink flourish
            .to(
              fName2Ref.current,
              {
                opacity: 1,
                y: 0,
                rotation: 0,
                filter: 'blur(0px)',
                clipPath: 'inset(-22% -8% -26% -8%)',
                duration: 0.68,
                ease: 'power3.out',
              },
              3.68,
            )
            // DAUGHTER OF — tracked-out collapse
            .to(
              fRole2Ref.current,
              {
                opacity: 1,
                letterSpacing: '0.92cqw',
                paddingLeft: '0.92cqw',
                duration: 0.48,
                ease: 'power2.out',
              },
              3.98,
            )
            // Srinivasan & Meenakshi — opposing embrace + blooming golden &
            .to(
              [fP2LeftRef.current, fP2RightRef.current],
              { opacity: 1, x: 0, filter: 'blur(0px)', duration: 0.54, ease: 'power3.out' },
              4.14,
            )
            .to(
              fP2AmpRef.current,
              {
                opacity: 1,
                scale: 1,
                rotation: 0,
                filter: 'brightness(1)',
                duration: 0.48,
                ease: 'back.out(1.75)',
              },
              4.26,
            );

          const evaluateTrigger = (p: number) => {
            if (p >= 0.03) {
              if (mode === 'idle') {
                if (p >= 0.92) {
                  snapToFamiliesComplete();
                } else {
                  mode = 'playing';
                  setVisible(true);
                  masterTl?.restart();
                }
              }
            } else if (p <= 0.012 && mode !== 'idle') {
              resetToWelcome();
            }
          };

          trigger = ScrollTrigger.create({
            trigger: triggerEl,
            start: 'top top',
            end: 'bottom bottom',
            invalidateOnRefresh: true,
            onUpdate: (self) => evaluateTrigger(self.progress),
            onRefresh: (self) => {
              if (self.progress >= 0.92 && mode !== 'done') {
                snapToFamiliesComplete();
              } else if (self.progress <= 0.012 && mode !== 'idle') {
                resetToWelcome();
              }
            },
          });

          evaluateTrigger(trigger.progress);
          ScrollTrigger.refresh();
        });
      };

      const onEarlyScroll = () => {
        if (window.scrollY > window.innerHeight * 0.25) startPanInit();
      };

      if (window.scrollY > window.innerHeight * 0.25) {
        startPanInit();
      } else {
        window.addEventListener('scroll', onEarlyScroll, { passive: true });
        if ('requestIdleCallback' in window) {
          idleId = (
            window as Window & {
              requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => number;
            }
          ).requestIdleCallback(startPanInit, { timeout: 2200 });
        } else {
          timeoutId = setTimeout(startPanInit, 1400);
        }
      }

      return () => {
        alive = false;
        cancelDeferred();
        window.removeEventListener('inv24:snap-families', onSnapEvent);
        trigger?.kill();
        masterTl?.kill();
        stageEl.classList.remove('cp-visible');
        onPanVisibilityChange?.(false);
      };
    });

    return () => mm.revert();
  }, [triggerSelector, onPanVisibilityChange]);

  return (
    <div ref={stageRef} className="cp-stage" aria-label="Our Families courtyard scene">
      {/* Camera scale wrapper (push-in 1 -> 1.06 -> 1) */}
      <div ref={cameraRef} className="cp-camera" aria-hidden="true">
        {/* === 20% SPEED: Distant Sky Band === */}
        <div className="cp-sky-clip">
          <div ref={wSkyRef} className="cp-plane cp-sky-w">
            <img className="cp-img" src={welcomeCourt} alt="" />
          </div>
          <div ref={fSkyRef} className="cp-plane cp-sky-f">
            <img className="cp-img cp-img-fam" src={famCourt} alt="" />
          </div>
        </div>

        {/* === 40% SPEED: Distant Background Trees === */}
        <div className="cp-trees-clip">
          <div ref={wTreesRef} className="cp-plane cp-trees-w">
            <img className="cp-img" src={welcomeCourt} alt="" />
          </div>
          <div ref={fTreesRef} className="cp-plane cp-trees-f">
            <img className="cp-img cp-img-fam" src={famCourt} alt="" />
          </div>
        </div>

        {/* === 75% SPEED: Temple Architecture & Colonnade === */}
        <div className="cp-arch-clip">
          <div ref={wArchRef} className="cp-plane cp-arch-w">
            <img className="cp-img" src={welcomeCourt} alt="" />
          </div>
          <div ref={fArchRef} className="cp-plane cp-arch-f">
            <img className="cp-img cp-img-fam" src={famCourt} alt="" />
          </div>
        </div>

        {/* === 100% SPEED: Courtyard Floor, Brass Uruli, Tree & Garlanded Swing === */}
        <div ref={wCourtRef} className="cp-plane cp-court-w">
          <img className="cp-w-frame" src={welcomeCourt} alt="" />
          <div className="cp-w-vessel">
            <img src={welcomeUruli} alt="" />
          </div>
        </div>

        <div ref={fCourtRef} className="cp-plane">
          <div ref={fCourtMaskRef} className="cp-court-f-mask cp-feathered">
            <img className="cp-f-back" src={famCourt} alt="" />
            <i className="cp-f-shadow" />
            <div className="cp-f-assembly">
              <img src={famSwing} alt="" />
            </div>
          </div>
        </div>

        {/* Welcome upper-left flowering branch (clears at 140% speed) */}
        <div ref={wLeafRef} className="cp-plane">
          <img className="cp-w-leaf" src={welcomeLeaf} alt="" />
        </div>

        {/* Approved Families top-right sprig (sways gently in breeze) */}
        <div ref={fSprigRef} className="cp-f-sprig-outer">
          <img src={famPlumeria} alt="" />
        </div>

        {/* Occasional subtle drifting pink petals */}
        <div className="cp-petal-layer">
          <img className="cp-petal cp-petal-1" src={petalImg} alt="" />
          <img className="cp-petal cp-petal-2" src={petalImg} alt="" />
        </div>
      </div>

      {/* Welcome Copy Layer (matches src/welcome/Welcome.tsx; fades up 20px during 0–12%) */}
      <div ref={welcomeCopyRef} className="cp-welcome-copy" aria-hidden="true">
        <h2 className="cp-w-heading">Welcome</h2>
        <img className="cp-w-emblem" src={welcomeLotus} alt="" />
        <p className="cp-w-lead">
          When we picture our wedding day,
          <br />
          we see you there with us.
        </p>
        <p className="cp-w-msg">
          With the blessings of our families,
          <br />
          we invite you to share in the rituals,
          <br />
          the laughter and the joy of our
          <br />
          first day as husband and wife.
        </p>
        <p className="cp-w-signoff">With love</p>
        <p className="cp-w-names">
          {first} <span>&amp;</span> {second}
        </p>
      </div>

      {/* Families Content Layer (exact approved typography & SVG ornament placement; auto-plays after pan) */}
      <div ref={famCopyRef} className="cp-fam-copy">
        <h2 className="cp-f-heading">
          <span ref={fHeadingRef} className="cp-f-ink">
            Our Families
          </span>
        </h2>
        <img ref={fLotusRef} className="cp-f-lotus" src={famLotus} alt="" aria-hidden="true" />
        <p className="cp-f-intro">
          <span className="cp-f-intro-mask">
            <span ref={fIntro1Ref} className="cp-f-intro-line">
              Two homes taught us how to love.
            </span>
          </span>
          <span className="cp-f-intro-mask">
            <span ref={fIntro2Ref} className="cp-f-intro-line">
              Now we’re building one of our own.
            </span>
          </span>
        </p>

        <div className="cp-fam-first">
          <h3 className="cp-f-name">
            <span ref={fName1Ref} className="cp-f-ink">
              {first}
            </span>
          </h3>
          <p ref={fRole1Ref} className="cp-f-role">
            Son of
          </p>
          <p className="cp-f-parents">
            <span ref={fP1LeftRef} className="cp-f-parent-word">
              Rajendran
            </span>
            <span ref={fP1AmpRef} className="cp-f-amp">
              &amp;
            </span>
            <span ref={fP1RightRef} className="cp-f-parent-word">
              Lakshmi
            </span>
          </p>
        </div>

        <svg
          className="cp-f-rule"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 214 36"
          fill="none"
          aria-hidden="true"
        >
          <path
            ref={fDivLineLeftRef}
            fill="#ce8100"
            d="M1 24L37 22.3L73 24L37 25.7Z"
          />
          <path
            ref={fDivLineRightRef}
            fill="#ce8100"
            d="M141 24L177 22.3L213 24L177 25.7Z"
          />
          <g
            ref={fDivLotusRef}
            stroke="#cd7b00"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M107 2C99 14 98 19 107 29C116 19 115 14 107 2Z" />
            <path d="M107 29Q99 13 83 15Q90 33 107 29Q124 33 131 15Q115 13 107 29ZM107 29V32" />
          </g>
        </svg>

        <div className="cp-fam-second">
          <h3 className="cp-f-name">
            <span ref={fName2Ref} className="cp-f-ink">
              {second}
            </span>
          </h3>
          <p ref={fRole2Ref} className="cp-f-role">
            Daughter of
          </p>
          <p className="cp-f-parents">
            <span ref={fP2LeftRef} className="cp-f-parent-word">
              Srinivasan
            </span>
            <span ref={fP2AmpRef} className="cp-f-amp">
              &amp;
            </span>
            <span ref={fP2RightRef} className="cp-f-parent-word">
              Meenakshi
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
