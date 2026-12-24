import { useEffect, useId, useState, useRef } from 'react';

type Phase = 'idle' | 'running' | 'settled';

export interface WeddingHeroProps {
  brideName?: string;
  groomName?: string;
  dateLabel?: string;
  dateISO?: string;
  eyebrow?: string;
  line?: string;
  assetBase?: string;
  startReveal?: boolean;
  revealKey?: number | string;
  onRevealComplete?: () => void;
}

const HERO_ASSETS = [
  '01-background.webp',
  '02-road.webp',
  '03-church.webp',
  '04-trees-left.webp',
  '05-trees-right.webp',
  '06-couple.webp',
  '07-flower-top-left.webp',
  '08-flower-bottom-right.webp',
  '09-cloud-reveal-left.webp',
  '10-cloud-reveal-right.webp',
  '11-sky-clouds.webp',
] as const;

function preloadAndDecodeImage(url: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {}).finally(resolve);
      } else {
        resolve();
      }
    };
    img.onerror = () => resolve();
    img.src = url;
  });
}

export function WeddingHero({
  brideName = 'Jasmine',
  groomName = 'Peter',
  dateLabel = '20 JUNE 2027',
  dateISO = '2027-06-20',
  eyebrow = 'THE WEDDING OF',
  line = 'A lifetime of love begins here.',
  startReveal = true,
  revealKey = 0,
  onRevealComplete,
}: WeddingHeroProps) {
  const [phase, setPhase] = useState<Phase>('idle');
  const [isAssetsReady, setIsAssetsReady] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  // 1. Preload and decode all raster hero images
  useEffect(() => {
    let active = true;
    Promise.allSettled(
      HERO_ASSETS.map((file) => preloadAndDecodeImage(`/invitation-6/assets/navy-vows/${file}`))
    ).then(() => {
      if (active) setIsAssetsReady(true);
    });
    return () => {
      active = false;
    };
  }, []);

  // 2. Control entrance timeline based on startReveal, isAssetsReady, and revealKey
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!startReveal) {
      setPhase('idle');
      return;
    }

    if (motionQuery.matches) {
      setPhase('settled');
      onRevealComplete?.();
      return;
    }

    // Trigger running state once startReveal is active and assets are ready
    if (isAssetsReady) {
      setPhase('running');

      const timer = setTimeout(() => {
        setPhase('settled');
        onRevealComplete?.();
      }, 3600);

      return () => clearTimeout(timer);
    } else {
      setPhase('idle');
    }
  }, [startReveal, isAssetsReady, revealKey, onRevealComplete]);

  // 3. Tab Visibility handling
  useEffect(() => {
    const onVisibility = () => {
      if (!stageRef.current) return;
      if (document.hidden) {
        stageRef.current.classList.add('[&_*]:![animation-play-state:paused]');
      } else {
        stageRef.current.classList.remove('[&_*]:![animation-play-state:paused]');
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  return (
    <section
      className="relative w-full h-[100svh] bg-[#081d33] overflow-hidden flex items-center justify-center select-none"
      aria-label="Wedding Hero Celebration Invitation"
    >
      <style>{`
        @keyframes navy-cloud-left {
          0% { transform: translateX(0); opacity: 1; }
          45% { opacity: 0.95; }
          100% { transform: translateX(-110%); opacity: 0; }
        }
        @keyframes navy-cloud-right {
          0% { transform: translateX(0); opacity: 1; }
          45% { opacity: 0.95; }
          100% { transform: translateX(110%); opacity: 0; }
        }
        @keyframes navy-veil-out {
          from { opacity: 1; }
          to { opacity: 0; }
        }
        @keyframes navy-church-mask-in {
          0% {
            opacity: 0;
            -webkit-mask-position: 0 0%;
            mask-position: 0 0%;
          }
          12% {
            opacity: 1;
          }
          100% {
            opacity: 1;
            -webkit-mask-position: 0 100%;
            mask-position: 0 100%;
          }
        }
        @keyframes navy-couple-front-in {
          0% {
            opacity: 0;
            transform: translate3d(0, 115%, 0) scale(0.92);
          }
          15% {
            opacity: 1;
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        @keyframes navy-couple-depth-drift {
          0% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          50% {
            transform: translate3d(0, -3.5px, 0) scale(1.022);
          }
          100% {
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        @keyframes navy-copy-in {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes navy-fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes navy-flower-top-wind {
          0% {
            transform: rotate(-3.2deg) translate3d(-1.5px, 1.2px, 0) scale(1);
          }
          50% {
            transform: rotate(2.8deg) translate3d(1.5px, -1px, 0) scale(1.012, 0.995);
          }
          100% {
            transform: rotate(-3.2deg) translate3d(-1.5px, 1.2px, 0) scale(1);
          }
        }
        @keyframes navy-flower-bottom-wind {
          0% {
            transform: rotate(-3.0deg) translate3d(-1.2px, -1.5px, 0) scale(1);
          }
          50% {
            transform: rotate(2.6deg) translate3d(1.5px, 1.2px, 0) scale(1.008, 0.996);
          }
          100% {
            transform: rotate(-3.0deg) translate3d(-1.2px, -1.5px, 0) scale(1);
          }
        }
        @keyframes navy-trees-left-wind {
          0% {
            transform: rotate(-1.2deg) translate3d(0, 0, 0) scale(1, 0.998);
          }
          50% {
            transform: rotate(1.1deg) translate3d(1px, -0.8px, 0) scale(1.003, 1.002);
          }
          100% {
            transform: rotate(-1.2deg) translate3d(0, 0, 0) scale(1, 0.998);
          }
        }
        @keyframes navy-trees-right-wind {
          0% {
            transform: rotate(1.2deg) translate3d(0, 0, 0) scale(1, 0.998);
          }
          50% {
            transform: rotate(-1.1deg) translate3d(-1px, -0.8px, 0) scale(1.003, 1.002);
          }
          100% {
            transform: rotate(1.2deg) translate3d(0, 0, 0) scale(1, 0.998);
          }
        }
        @keyframes navy-sky-drift {
          from { transform: translate(-2px, 0); }
          to { transform: translate(2px, -2px); }
        }
      `}</style>

      {/* Hero Stage 941/1672 Aspect Ratio Canvas */}
      <div
        ref={stageRef}
        className="relative aspect-[941/1672] h-full max-h-[100svh] w-auto max-w-full overflow-hidden select-none isolate bg-[#081d33] [container-type:inline-size] shadow-[0_18px_80px_rgba(0,0,0,0.5)] [@media(max-aspect-ratio:941/1672)]:w-full [@media(max-aspect-ratio:941/1672)]:h-full [@media(max-aspect-ratio:941/1672)]:max-h-[100svh] [@media(max-aspect-ratio:941/1672)]:aspect-auto"
        aria-labelledby={titleId}
      >
        {/* Layer 0: Background Sky, Hills & Terrain */}
        <div
          className="absolute inset-0 w-full h-full pointer-events-none z-0"
          aria-hidden="true"
        >
          <img
            src="/invitation-6/assets/navy-vows/01-background.webp"
            className="w-full h-full object-cover object-center"
            alt=""
            draggable="false"
            fetchPriority="high"
          />
        </div>

        {/* Layer 1: Permanent Sky Clouds (Gentle Ambient Drift) */}
        <div
          className="absolute inset-0 w-full h-full pointer-events-none z-[1] opacity-[0.66]"
          aria-hidden="true"
        >
          <div className={`w-full h-full will-change-transform ${phase === 'running' || phase === 'settled' ? 'animate-[navy-sky-drift_18s_ease-in-out_infinite_alternate]' : ''}`}>
            <img
              src="/invitation-6/assets/navy-vows/11-sky-clouds.webp"
              className="w-full h-full object-cover object-top select-none"
              alt=""
              draggable="false"
            />
          </div>
        </div>

        {/* Layer 3: Stone Road / Aisle */}
        <div
          className="absolute inset-0 w-full h-full pointer-events-none z-[3]"
          aria-hidden="true"
        >
          <img
            src="/invitation-6/assets/navy-vows/02-road.webp"
            className="w-full h-full object-cover object-bottom select-none"
            alt=""
            draggable="false"
          />
        </div>

        {/* Layer 4: Warm Ivory Stone Church (Rises from Below) */}
        <div
          className="absolute pointer-events-none z-[4] left-[15.49741%] top-[20.90566%] w-[68.93193%]"
          aria-hidden="true"
        >
          <div
            className={
              phase === 'idle'
                ? 'opacity-0'
                : phase === 'running'
                ? 'animate-[navy-church-mask-in_2.2s_0.35s_cubic-bezier(0.16,1,0.3,1)_both] [mask-image:linear-gradient(to_top,black_0%,black_45%,rgba(0,0,0,0)_80%,rgba(0,0,0,0)_100%)] [-webkit-mask-image:linear-gradient(to_top,black_0%,black_45%,rgba(0,0,0,0)_80%,rgba(0,0,0,0)_100%)] [mask-size:100%_260%] [-webkit-mask-size:100%_260%] [mask-repeat:no-repeat] [-webkit-mask-repeat:no-repeat]'
                : 'opacity-100 [mask-image:none] [-webkit-mask-image:none]'
            }
          >
            <img
              src="/invitation-6/assets/navy-vows/03-church.webp"
              width="941"
              height="1672"
              className="w-full h-auto block select-none"
              alt=""
              draggable="false"
            />
          </div>
        </div>

        {/* Layer 5: Left Tree Groups (Subtle Ambient Sway) */}
        <div
          className="absolute pointer-events-none z-[5] left-[-1.2%] top-[30.10541%] w-[63.26486%]"
          aria-hidden="true"
        >
          <div
            className={`origin-[18%_98%] will-change-transform ${
              phase === 'running' || phase === 'settled'
                ? 'animate-[navy-trees-left-wind_7.2s_ease-in-out_infinite_alternate]'
                : ''
            }`}
          >
            <img
              src="/invitation-6/assets/navy-vows/04-trees-left.webp"
              width="941"
              height="1672"
              className="w-full h-auto block select-none"
              alt=""
              draggable="false"
            />
          </div>
        </div>

        {/* Layer 5: Right Tree Groups (Subtle Ambient Sway) */}
        <div
          className="absolute pointer-events-none z-[5] left-[50.07831%] top-[41.07831%] w-[51.42169%]"
          aria-hidden="true"
        >
          <div
            className={`origin-[85%_99%] will-change-transform ${
              phase === 'running' || phase === 'settled'
                ? 'animate-[navy-trees-right-wind_8.0s_ease-in-out_infinite_alternate-reverse_-2.2s]'
                : ''
            }`}
          >
            <img
              src="/invitation-6/assets/navy-vows/05-trees-right.webp"
              width="941"
              height="1672"
              className="w-full h-auto block select-none"
              alt=""
              draggable="false"
            />
          </div>
        </div>

        {/* Layer 7: Bride & Groom (Steps Forward From Front, Subtle Front-and-Back Sway) */}
        <div
          className="absolute pointer-events-none z-[7] left-[22.1%] top-[51.8%] w-[47.8%]"
          aria-hidden="true"
        >
          <div
            className={
              phase === 'idle'
                ? 'opacity-0'
                : phase === 'running'
                ? 'animate-[navy-couple-front-in_2.2s_0.75s_cubic-bezier(0.16,1,0.3,1)_both]'
                : 'opacity-100'
            }
          >
            <div
              className={`origin-[55%_94%] will-change-transform ${
                phase === 'running' || phase === 'settled'
                  ? 'animate-[navy-couple-depth-drift_6.2s_2.65s_ease-in-out_infinite]'
                  : ''
              }`}
            >
              <img
                src="/invitation-6/assets/navy-vows/06-couple.webp"
                width="941"
                height="1672"
                className="w-full h-auto block select-none"
                alt=""
                draggable="false"
              />
            </div>
          </div>
        </div>

        {/* Layer 9: Static Gold Arched Frame SVG */}
        <div
          className={`absolute inset-0 w-full h-full pointer-events-none z-[9] ${
            phase === 'idle'
              ? 'opacity-0'
              : phase === 'running'
              ? 'animate-[navy-fade-in_1.1s_2.15s_ease-out_both]'
              : 'opacity-100'
          }`}
          aria-hidden="true"
        >
          <img
            src="/invitation-6/assets/navy-vows/12-gold-arch.svg"
            className="w-full h-full object-contain select-none [@media(max-aspect-ratio:941/1672)]:object-[center_top]"
            alt=""
            draggable="false"
          />
        </div>

        {/* Layer 10: Decorative Gold Cross SVG */}
        <div
          className={`absolute left-[47.5%] top-[3.6%] w-[5%] z-10 pointer-events-none [@media(max-aspect-ratio:941/1672)]:!top-[2.8%] ${
            phase === 'idle'
              ? 'opacity-0'
              : phase === 'running'
              ? 'animate-[navy-copy-in_0.8s_1.6s_ease-out_both]'
              : 'opacity-100'
          }`}
          aria-hidden="true"
        >
          <img
            src="/invitation-6/assets/navy-vows/13-gold-cross.svg"
            width="64"
            height="88"
            className="w-full h-auto block select-none"
            alt=""
            draggable="false"
          />
        </div>

        {/* Layer 10: Pure Real HTML Invitation Typography */}
        <header
          className="absolute inset-x-0 top-[7.8%] z-10 pointer-events-none flex flex-col items-center text-center px-4 [@media(max-aspect-ratio:941/1672)]:!top-[8.0%]"
        >
          {/* Kicker: THE WEDDING OF */}
          <p
            className={`font-['Cinzel',serif] uppercase m-0 text-[#efcf92] tracking-[0.32em] drop-shadow-[0_2px_10px_rgba(9,32,60,0.85)] text-[clamp(10px,2.4cqw,12.5px)] leading-none mb-6 sm:mb-8 ${
              phase === 'idle'
                ? 'opacity-0'
                : phase === 'running'
                ? 'animate-[navy-copy-in_0.8s_1.6s_ease-out_both]'
                : 'opacity-100'
            }`}
          >
            {eyebrow}
          </p>

          {/* Names: Jessica & Peter (Ananda Calligraphy - Reduced Size) */}
          <h1
            id={titleId}
            className={`m-0 text-[#f8dfa6] drop-shadow-[0_2px_14px_rgba(9,32,60,0.95)] flex flex-col items-center ${
              phase === 'idle'
                ? 'opacity-0'
                : phase === 'running'
                ? 'animate-[navy-copy-in_1s_1.85s_ease-out_both]'
                : 'opacity-100'
            }`}
          >
            <span className="block font-['Ananda'] font-normal text-[11.2cqw] sm:text-[11.8cqw] leading-[0.98] select-none [@media(max-aspect-ratio:941/1672)]:!text-[10.8cqw]">
              {brideName}
            </span>
            <span className="flex items-center justify-center gap-3 my-1.5 sm:my-2 font-['Ivory_Cormorant',serif] italic text-[#efcf92] text-[3.6cqw] leading-none">
              <i
                className="inline-block w-8 sm:w-11 h-px bg-gradient-to-r from-transparent to-[#efcf92]/60"
                aria-hidden="true"
              />
              &amp;
              <i
                className="inline-block w-8 sm:w-11 h-px bg-gradient-to-l from-transparent to-[#efcf92]/60"
                aria-hidden="true"
              />
            </span>
            <span className="block font-['Ananda'] font-normal text-[11.2cqw] sm:text-[11.8cqw] leading-[0.98] select-none [@media(max-aspect-ratio:941/1672)]:!text-[10.8cqw]">
              {groomName}
            </span>
          </h1>

          {/* Date: 20 JUNE 2027 (Cinzel / Wedding Numbers) */}
          <time
            className={`block font-['Cinzel',serif] font-normal uppercase m-0 text-[#efcf92] tracking-[0.28em] drop-shadow-[0_2px_10px_rgba(9,32,60,0.85)] text-[clamp(10.5px,2.7cqw,13.5px)] leading-none mt-4 sm:mt-5 ${
              phase === 'idle'
                ? 'opacity-0'
                : phase === 'running'
                ? 'animate-[navy-copy-in_0.85s_2.1s_ease-out_both]'
                : 'opacity-100'
            }`}
            dateTime={dateISO}
          >
            {dateLabel}
          </time>

          {/* Tagline: A lifetime of love begins here. */}
          <p
            className={`font-['Ivory_Cormorant',serif] italic m-0 text-[#f3dec0] leading-tight drop-shadow-[0_2px_10px_rgba(9,32,60,0.85)] text-[clamp(11.5px,3.0cqw,15px)] mt-2 sm:mt-2.5 ${
              phase === 'idle'
                ? 'opacity-0'
                : phase === 'running'
                ? 'animate-[navy-copy-in_0.8s_2.35s_ease-out_both]'
                : 'opacity-100'
            }`}
          >
            {line}
          </p>
        </header>

        {/* Layer 12: Corner Flowers Top-Left (Wind Sway) */}
        <div
          className="absolute pointer-events-none z-12 left-[1.13675%] top-[2.4297%] w-[30.02918%]"
          aria-hidden="true"
        >
          <div
            className={
              phase === 'idle'
                ? 'opacity-0'
                : phase === 'running'
                ? 'animate-[navy-fade-in_1s_2.45s_ease-out_both]'
                : 'opacity-100'
            }
          >
            <div
              className={`origin-[92%_8%] will-change-transform ${
                phase === 'running' || phase === 'settled'
                  ? 'animate-[navy-flower-top-wind_5.2s_ease-in-out_infinite_alternate]'
                  : ''
              }`}
            >
              <img
                src="/invitation-6/assets/navy-vows/07-flower-top-left.webp"
                width="1313"
                height="1198"
                className="w-full h-auto block select-none"
                alt=""
                draggable="false"
              />
            </div>
          </div>
        </div>

        {/* Layer 12: Corner Flowers Bottom-Right (Wind Sway) */}
        <div
          className="absolute pointer-events-none z-12 right-0 bottom-0 w-[30.20432%]"
          aria-hidden="true"
        >
          <div
            className={
              phase === 'idle'
                ? 'opacity-0'
                : phase === 'running'
                ? 'animate-[navy-fade-in_1s_2.45s_ease-out_both]'
                : 'opacity-100'
            }
          >
            <div
              className={`origin-[94%_94%] will-change-transform ${
                phase === 'running' || phase === 'settled'
                  ? 'animate-[navy-flower-bottom-wind_6.0s_ease-in-out_infinite_alternate_-1.6s]'
                  : ''
              }`}
            >
              <img
                src="/invitation-6/assets/navy-vows/08-flower-bottom-right.webp"
                width="1254"
                height="1254"
                className="w-full h-auto block select-none"
                alt=""
                draggable="false"
              />
            </div>
          </div>
        </div>

        {/* Temporary Veil */}
        {phase !== 'settled' && (
          <div
            className={`absolute inset-0 bg-[#081d33] z-[29] pointer-events-none ${
              phase === 'running' ? 'animate-[navy-veil-out_0.45s_ease-out_both]' : 'opacity-0'
            }`}
            aria-hidden="true"
          />
        )}

        {/* Layer 30: Left Cloud Reveal Curtain */}
        {phase !== 'settled' && (
          <div
            className="absolute inset-0 w-full h-full z-[30] pointer-events-none"
            aria-hidden="true"
          >
            <div
              className={`w-full h-full ${
                phase === 'running'
                  ? 'animate-[navy-cloud-left_1.85s_cubic-bezier(0.22,0.75,0.2,1)_both]'
                  : ''
              }`}
            >
              <img
                src="/invitation-6/assets/navy-vows/09-cloud-reveal-left.webp"
                className="w-full h-full object-cover select-none"
                alt=""
                draggable="false"
              />
            </div>
          </div>
        )}

        {/* Layer 31: Right Cloud Reveal Curtain */}
        {phase !== 'settled' && (
          <div
            className="absolute inset-0 w-full h-full z-[31] pointer-events-none"
            aria-hidden="true"
          >
            <div
              className={`w-full h-full ${
                phase === 'running'
                  ? 'animate-[navy-cloud-right_1.85s_cubic-bezier(0.22,0.75,0.2,1)_both]'
                  : ''
              }`}
            >
              <img
                src="/invitation-6/assets/navy-vows/10-cloud-reveal-right.webp"
                className="w-full h-full object-cover select-none"
                alt=""
                draggable="false"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default WeddingHero;
