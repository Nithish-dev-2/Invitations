import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from 'framer-motion';
import './mountain-mist.css';
import mistHeroVideo from './assets/mist-hero-clean.mp4';
import mountainsArt from './assets/mountains.webp';
import settledArt from './assets/settled-art.webp';
import { OpenFlowerShower } from '../components/OpenFlowerShower';

interface MountainMistHeroProps {
  /** True once the shoreline opening finishes transitioning out and hero is visible. */
  isActive: boolean;
  eyebrow?: string;
  coupleTitle?: string;
  subline?: string;
}

const HERO_PLAYBACK_RATE = 1.85;

const ARTWORK_ALT =
  'Lord Shiva emerging through misty sage mountain ridges as Goddess Parvathy stands in flowing mauve silk amid valley clouds and pink blossoms.';

/**
 * MountainMistHero
 * Full-bleed 9:16 portrait hero playing mist-hero-clean.mp4 once on reveal
 * with GSAP typography synchronized directly to video.currentTime, falling back
 * cleanly to settled-art.webp when reduced motion is enabled or playback is unavailable.
 */
export default function MountainMistHero({
  isActive,
  eyebrow = 'Together with our families',
  coupleTitle = 'Arjun & Meera',
  subline = 'We invite you to celebrate our wedding.',
}: MountainMistHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const reduced = useReducedMotion();
  const [inView, setInView] = useState(false);
  const [playbackUnavailable, setPlaybackUnavailable] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);

  const showStaticArt = Boolean(reduced) || playbackUnavailable;

  // Observe when the hero stage enters the viewport
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.15) {
            setInView(true);
          }
        }
      },
      { threshold: [0.15, 0.4] }
    );

    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  // Unique valley-mist reveal choreography locked directly to video.currentTime (3.45s -> 6.5s)
  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const ctx = gsap.context(() => {
      const topRow = stage.querySelector<HTMLElement>('[data-hero-row="top"]');
      const mistDivider = stage.querySelector<HTMLElement>('[data-hero-divider]');
      const arjunWord = stage.querySelector<HTMLElement>('[data-hero-word="arjun"]');
      const ampWord = stage.querySelector<HTMLElement>('[data-hero-word="amp"]');
      const meeraWord = stage.querySelector<HTMLElement>('[data-hero-word="meera"]');
      const bottomRow = stage.querySelector<HTMLElement>('[data-hero-row="bottom"]');
      const scrollCue = stage.querySelector<HTMLElement>('[data-hero-scroll]');

      if (showStaticArt || hasEnded) {
        gsap.set([topRow, arjunWord, ampWord, meeraWord, bottomRow], {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          clipPath: 'inset(-20% -5% -20% -5%)',
          clearProps: 'filter,clipPath,letterSpacing,transform',
        });
        if (mistDivider) {
          gsap.set(mistDivider, { opacity: 0.5, scaleX: 1 });
        }
        if (scrollCue) {
          gsap.set(scrollCue, { opacity: 1, clearProps: 'opacity' });
        }
        timelineRef.current = null;
        return;
      }

      const tl = gsap.timeline({ paused: true });

      // 1. "Together with our families" reveals crisply via upward mask (no costly CSS blur over video)
      if (topRow) {
        tl.fromTo(
          topRow,
          {
            opacity: 0,
            y: 12,
            letterSpacing: '0.12em',
            clipPath: 'inset(0% 0% 100% 0%)',
          },
          {
            opacity: 1,
            y: 0,
            letterSpacing: '0.055em',
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.72,
            ease: 'power2.out',
          },
          3.05
        );
      }

      // Subtle misty pearl-gold horizon line parting softly beneath the eyebrow
      if (mistDivider) {
        tl.fromTo(
          mistDivider,
          { opacity: 0, scaleX: 0 },
          { opacity: 0.55, scaleX: 1, duration: 0.7, ease: 'power2.out' },
          3.2
        );
      }

      // 2. Words materialize sequentially out of a crisp upward mask reveal
      if (arjunWord) {
        tl.fromTo(
          arjunWord,
          {
            opacity: 0,
            y: 16,
            clipPath: 'inset(0% 0% 100% 0%)',
          },
          {
            opacity: 1,
            y: 0,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.72,
            ease: 'power2.out',
          },
          3.4
        );
      }

      if (ampWord) {
        tl.fromTo(
          ampWord,
          {
            opacity: 0,
            y: 14,
            clipPath: 'inset(0% 0% 100% 0%)',
          },
          {
            opacity: 1,
            y: 0,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.65,
            ease: 'power2.out',
          },
          3.62
        );
      }

      if (meeraWord) {
        tl.fromTo(
          meeraWord,
          {
            opacity: 0,
            y: 16,
            clipPath: 'inset(0% 0% 100% 0%)',
          },
          {
            opacity: 1,
            y: 0,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.72,
            ease: 'power2.out',
          },
          3.76
        );
      }

      // 3. Bottom invitation subline rises cleanly out of an upward curtain mask
      if (bottomRow) {
        tl.fromTo(
          bottomRow,
          {
            opacity: 0,
            y: 14,
            clipPath: 'inset(0% 0% 100% 0%)',
          },
          {
            opacity: 1,
            y: 0,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.68,
            ease: 'power2.out',
          },
          4.16
        );
      }

      // 4. Down-scroll prompt fades softly in beneath the settled subline
      if (scrollCue) {
        tl.fromTo(
          scrollCue,
          { opacity: 0 },
          { opacity: 1, duration: 0.67, ease: 'power2.out' },
          4.6
        );
      }

      tl.to({}, { duration: 0.85 }, 5.65);
      tl.time(0);
      timelineRef.current = tl;
    }, stage);

    return () => {
      timelineRef.current = null;
      ctx.revert();
    };
  }, [showStaticArt, hasEnded]);

  // Start one-shot inline muted video playback when active & in view
  useEffect(() => {
    if (showStaticArt || !isActive || !inView || hasStarted || hasEnded) return;
    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;
    setHasStarted(true);

    const startPlayback = () => {
      if (cancelled) return;
      video.defaultPlaybackRate = HERO_PLAYBACK_RATE;
      video.playbackRate = HERO_PLAYBACK_RATE;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          if (!cancelled) {
            setPlaybackUnavailable(true);
          }
        });
      }
    };

    if (video.readyState >= 2) {
      startPlayback();
    } else {
      const onCanPlay = () => startPlayback();
      video.addEventListener('canplay', onCanPlay, { once: true });
      startPlayback();
      return () => {
        cancelled = true;
        video.removeEventListener('canplay', onCanPlay);
      };
    }

    return () => {
      cancelled = true;
    };
  }, [showStaticArt, isActive, inView, hasStarted, hasEnded]);

  // Keep GSAP text timeline locked cleanly to video.currentTime
  useEffect(() => {
    if (showStaticArt || !hasStarted || hasEnded) return;

    const syncToVideo = () => {
      const video = videoRef.current;
      const tl = timelineRef.current;
      if (!video || !tl) return;

      const t = video.ended ? 6.5 : video.currentTime;
      tl.time(Math.min(Math.max(t, 0), 6.5), false);
    };

    gsap.ticker.add(syncToVideo);
    return () => {
      gsap.ticker.remove(syncToVideo);
    };
  }, [showStaticArt, hasStarted, hasEnded]);

  // Fallback watchdog if video stream fails to advance after starting
  useEffect(() => {
    if (showStaticArt || !hasStarted || hasEnded) return;

    const timer = window.setTimeout(() => {
      const video = videoRef.current;
      if (video && video.paused && video.currentTime < 0.05 && video.readyState < 2) {
        setPlaybackUnavailable(true);
      }
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [showStaticArt, hasStarted, hasEnded]);

  const handleVideoEnded = () => {
    setHasEnded(true);
    timelineRef.current?.progress(1);
  };

  const handleScrollToWelcome = () => {
    document.getElementById('welcome')?.scrollIntoView({
      behavior: reduced ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="mist-hero-shell"
      aria-label={`Wedding hero for ${coupleTitle}`}
    >
      <div ref={stageRef} className="mist-hero-stage">
        {showStaticArt ? (
          <img
            className="mist-hero-media"
            src={settledArt}
            alt={ARTWORK_ALT}
          />
        ) : (
          <video
            ref={videoRef}
            className="mist-hero-media"
            src={mistHeroVideo}
            poster={mountainsArt}
            muted
            playsInline
            preload="auto"
            aria-label={ARTWORK_ALT}
            onLoadedMetadata={(e) => {
              e.currentTarget.defaultPlaybackRate = HERO_PLAYBACK_RATE;
              e.currentTarget.playbackRate = HERO_PLAYBACK_RATE;
            }}
            onPlay={(e) => {
              e.currentTarget.playbackRate = HERO_PLAYBACK_RATE;
            }}
            onEnded={handleVideoEnded}
            onError={() => setPlaybackUnavailable(true)}
          />
        )}

        <OpenFlowerShower isActive />

        <div aria-hidden="true" className="mist-hero-bottom-seam" />

        <header className="mist-hero-copy">
          <div className="mist-row mist-row-top">
            <p data-hero-row="top" className="mist-row-eyebrow">
              {eyebrow}
            </p>
            <span aria-hidden="true" data-hero-divider className="mist-hero-divider" />
          </div>
          <div className="mist-row mist-row-names">
            <h1 className="mist-row-title">
              {coupleTitle.includes('&') ? (
                <>
                  <span data-hero-word="arjun" className="mist-row-word">
                    {coupleTitle.split('&')[0].trim()}
                  </span>
                  <span data-hero-word="amp" className="mist-row-word mist-row-word--amp">
                    &amp;
                  </span>
                  <span data-hero-word="meera" className="mist-row-word">
                    {coupleTitle.split('&').slice(1).join('&').trim()}
                  </span>
                </>
              ) : (
                <span data-hero-word="arjun" className="mist-row-word">
                  {coupleTitle}
                </span>
              )}
            </h1>
          </div>
          <div className="mist-row mist-row-bottom">
            <p data-hero-row="bottom" className="mist-row-eyebrow">
              {subline}
            </p>
          </div>
        </header>

        <button
          type="button"
          data-hero-scroll
          onClick={handleScrollToWelcome}
          aria-label="Scroll to welcome message"
          className="mist-scroll-cue"
        >
          <span className="mist-scroll-cue__label">Scroll</span>
          <svg
            aria-hidden="true"
            className="mist-scroll-cue__chevron"
            viewBox="0 0 18 11"
            fill="none"
          >
            <path
              d="M2 2L9 9L16 2"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </section>
  );
}
