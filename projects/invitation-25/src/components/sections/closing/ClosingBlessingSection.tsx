import React, { memo, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Send, X } from 'lucide-react';
import { WEDDING_DETAILS } from '../../../config/details';
import { animateThankYou } from './thankYouAnimations';
import arch from '../../../assets/closing/golden-kolam-arch.svg?raw';
import divider from '../../../assets/closing/golden-divider.svg?raw';
import diamonds from '../../../assets/closing/golden-diamonds.svg?raw';
import sareeBackgroundUrl from '../../../assets/closing/saree-background.webp';
import bottomPlatformUrl from '../../../assets/closing/bottom-platform.webp';
import pinkGoldTasselUrl from '../../../assets/closing/pink-gold-tassel.webp';
import brassUrliUrl from '../../../assets/closing/brass-urli.webp';
import diyaFlameUrl from '../../../assets/closing/diya-flame.webp';
import foregroundPetalsUrl from '../../../assets/closing/foreground-petals.webp';

const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

interface PinnedBlessing {
  text: string;
  author: string;
}

const QUICK_BLESSINGS = [
  'May your sacred bond grow richer with every passing year.',
  `Wishing ${WEDDING_DETAILS.couple.displayPairFormal} a lifetime of love & harmony.`,
  'May Lord Ganesha shower endless peace and joy upon your home.',
];

// Prefix SVG paint servers & fragment links so copied dividers keep unique IDs.
const Ornament = memo(function Ornament({ markup, className }: { markup: string; className: string }) {
  const id = 'i25-' + useId().replace(/[^a-z0-9_-]/gi, '') + '-';
  const html = markup.replace(/(id="|href="#|url\(#)([\w-]+)/g, `$1${id}$2`);
  return <div aria-hidden="true" className={className} dangerouslySetInnerHTML={{ __html: html }} />;
});

// Rising warm light particles kept clear of the central calligraphy; mounted while active.
const LAMP_LIGHTS: readonly [number, number, number, number, number][] = [
  [46, 20, 8.4, 0.6, 5],
  [80, 52, 9.4, 2, -5],
  [29, 74, 7.5, 1.6, -4],
  [52, 79, 7.1, 0, 6],
  [66, 76, 6.2, 1.3, 4],
  [42, 82, 5, 0.2, -4],
  [55, 83, 6.4, 2.5, 3],
  [48, 81, 7.6, 1.2, -6],
];

function LampLight() {
  return (
    <div
      className="i25-lights pointer-events-none select-none absolute inset-0 motion-reduce:hidden"
      aria-hidden="true"
    >
      {LAMP_LIGHTS.map(([x, y, duration, delay, drift], i) => (
        <motion.i
          key={i}
          className="absolute [width:clamp(1px,.44cqw,3px)] aspect-square rounded-full bg-[#fffbd3] shadow-[0_0_4px_1px_#fff698,0_0_7px_#ffc153]"
          style={{ left: `${x}%`, top: `${y}%` }}
          initial={{ opacity: 0 }}
          animate={{ y: [0, -32], x: [0, drift], opacity: [0, 0.7, 0.32, 0] }}
          transition={{ duration, delay, repeat: Infinity, repeatDelay: 1.5, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}

const centeredBlock =
  'absolute whitespace-nowrap left-1/2 [translate:-50%_-50%] m-0 p-0 w-max border-0 bg-none text-center tracking-normal normal-case [text-shadow:none]';
const tasselBase =
  'i25-tassel absolute top-[63.27%] [--half:min(3.825cqw,1.75cqh)] [width:calc(2*var(--half))] h-[5.95%] [transform-origin:50%_4%] [filter:drop-shadow(0_.46cqh_.46cqh_#a0443566)]';
const waterBar =
  'block h-[33%] mx-auto bg-[radial-gradient(ellipse_closest-side,#fffee6_16%,#ffd54ea1_47%,transparent)]';

export interface ClosingBlessingSectionProps {
  id?: string;
  className?: string;
  /** Omit for the normal document scrollbar. */
  scroller?: Element | string;
  /** Incrementing signal from Countdown's "Send a Blessing" CTA to open the blessing modal. */
  openComposerSignal?: number;
}

/**
 * Stage 8 — "Thank You" Closing Finale:
 * Uses the Invitation 25 draped silk backdrop, self-drawing pearl kolam arch, swaying silk
 * tassels, live bespoke script calligraphy, and carved brass floral uruli with animated flame,
 * water reflections, floating petals, and Countdown blessing modal integration.
 */
export const ClosingBlessingSection: React.FC<ClosingBlessingSectionProps> = ({
  id = 'closing',
  className = '',
  scroller,
  openComposerSignal = 0,
}) => {
  const reduced = Boolean(useReducedMotion());
  const ref = useRef<HTMLElement>(null);
  const headingId = useId();
  const [ready, setReady] = useState(false);
  const [lit, setLit] = useState(false);

  const [composerOpen, setComposerOpen] = useState(false);
  const [blessingInput, setBlessingInput] = useState('');
  const [authorInput, setAuthorInput] = useState('');
  const [submittedNote, setSubmittedNote] = useState<PinnedBlessing | null>(null);

  useEffect(() => {
    let alive = true;
    const safetyTimer = window.setTimeout(() => {
      if (alive) setReady(true);
    }, 2000);
    const imgs = Array.from(ref.current?.querySelectorAll('img') ?? []);
    Promise.allSettled([
      document.fonts?.load('400 48px "I25 Display"', 'Thank You'),
      document.fonts?.load('400 40px "I25 Script"', WEDDING_DETAILS.closing.signOff),
      document.fonts?.load('500 20px "I25 Serif"'),
      document.fonts?.load('italic 500 20px "I25 Serif"'),
      ...imgs.map((img) => img.decode()),
    ]).then(() => {
      window.clearTimeout(safetyTimer);
      if (alive) setReady(true);
    });
    return () => {
      alive = false;
      window.clearTimeout(safetyTimer);
    };
  }, []);

  useBrowserLayoutEffect(() => {
    if (!ready || !ref.current) return;
    return animateThankYou(ref.current, ready, setLit, scroller);
  }, [ready, scroller]);

  useEffect(() => {
    if (openComposerSignal > 0) {
      setComposerOpen(true);
    }
  }, [openComposerSignal]);

  useEffect(() => {
    if (!submittedNote) return;
    const timer = window.setTimeout(() => setSubmittedNote(null), 5000);
    return () => window.clearTimeout(timer);
  }, [submittedNote]);

  const handleSubmitBlessing = (e: React.FormEvent) => {
    e.preventDefault();
    const text = blessingInput.trim() || WEDDING_DETAILS.closing.defaultBlessing;
    const author = authorInput.trim() || 'Family & Friends';

    setComposerOpen(false);
    setBlessingInput('');
    setAuthorInput('');
    setSubmittedNote({ text, author });
  };

  const verseLines = WEDDING_DETAILS.closing.verse.split('\n');

  return (
    <section
      ref={ref}
      id={id}
      tabIndex={-1}
      aria-labelledby={headingId}
      className={`i25-thanks relative isolate w-full h-screen [@supports(height:100svh)]:h-[100svh] overflow-hidden outline-none text-center bg-[#f9c9b5] text-[#623b2c] font-['I25_Serif','Times_New_Roman',serif] font-medium text-[1rem] leading-none [font-synthesis:none] [font-kerning:normal] normal-case tracking-normal [-webkit-text-size-adjust:100%] [text-size-adjust:100%] box-border [&_img]:block [&_img]:max-w-none [&_svg]:block [&_svg]:max-w-none [--i25-top:max(0px,calc(env(safe-area-inset-top,0px)-2svh))] [--i25-bottom:max(0px,calc(env(safe-area-inset-bottom,0px)-3.5svh))] [--i25-gutter:max(env(safe-area-inset-left,0px),env(safe-area-inset-right,0px))] ${className}`}
    >
      {/* Draped Kanchipuram Rose Silk Backdrop, Sunlight & Stone Platform */}
      <div className="i25-scenery pointer-events-none select-none absolute inset-0" aria-hidden="true">
        <picture className="i25-silk absolute inset-x-0 top-0 block [height:calc(88%-var(--i25-bottom))]">
          <img src={sareeBackgroundUrl} alt="" draggable={false} className="h-full w-full" />
        </picture>
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[5%] bg-[linear-gradient(to_right,#fabcb6_0%,#fbd0bd_22%,#fce2c5_50%,#fbd0bd_78%,#fabcb6_100%)] [mask-image:linear-gradient(to_bottom,black_0%,rgba(0,0,0,0.6)_42%,transparent_100%)]"
        />
        <div className="i25-sunlight absolute inset-0 bg-[radial-gradient(ellipse_46%_72%_at_50%_39%,#fff1da70,#fff2e234_63%,transparent_96%)] [@media(min-aspect-ratio:4/5)]:bg-[radial-gradient(ellipse_34svh_69%_at_50%_39%,#fff0de91,transparent_98%)]" />
        <div className="i25-platform absolute inset-x-0 bottom-0 [height:calc(12.1%+var(--i25-bottom))] bg-[#ffcfc3] shadow-[0_-3px_9px_#c4654d1c]">
          <img
            src={bottomPlatformUrl}
            alt=""
            draggable={false}
            className="h-full w-full opacity-[0.86]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(to_bottom,#a344291f,#ffefe45c_12%,transparent_70%)]"
          />
        </div>
      </div>

      {/* Main 692x1600 Reference Composition */}
      <div className="i25-safe absolute [inset:var(--i25-top)_var(--i25-gutter)_var(--i25-bottom)] [container-type:size]">
        <div
          className="i25-composition relative [width:min(100%,49.5cqh)] h-full mx-auto [container-type:size] [@media(max-height:620px)]:[width:min(100%,52cqh)]"
          style={{ visibility: ready || reduced ? 'visible' : 'hidden' }}
        >
          {/* Self-drawing gold pearl kolam arch & swaying tassels */}
          <div className="i25-embroidery pointer-events-none select-none absolute inset-0" aria-hidden="true">
            <Ornament
              markup={arch}
              className="i25-arch absolute inset-x-0 top-[2.2%] bottom-auto h-[62.2%] [&_svg]:w-full [&_svg]:h-full"
            />
            <img
              className={`${tasselBase} i25-left [left:calc(7.37%-var(--half))]`}
              src={pinkGoldTasselUrl}
              alt=""
              draggable={false}
            />
            <img
              className={`${tasselBase} i25-right [right:calc(7.37%-var(--half))]`}
              src={pinkGoldTasselUrl}
              alt=""
              draggable={false}
            />
          </div>

          <h2
            id={headingId}
            className={`i25-title ${centeredBlock} top-[24.2%] ml-[-0.53cqw] [word-spacing:0.038em] font-['I25_Display','I25_Script',cursive] [font-size:clamp(min(43px,17cqw),17.34cqw,7.75cqh)] text-[#980d30] font-normal leading-none`}
          >
            <span className="block py-[0.22em] px-[0.25em] -my-[0.22em] -mx-[0.25em]">Thank You</span>
          </h2>

          <Ornament
            markup={divider}
            className={`i25-rule i25-first ${centeredBlock} top-[31.8%] [width:min(36.1cqw,16.1cqh)] [&_svg]:w-full [&_svg]:h-auto`}
          />

          <p
            className={`i25-message ${centeredBlock} top-[42.6%] [-webkit-text-stroke:0.007em] [font-size:clamp(min(16px,5.27cqw),5.44cqw,2.56cqh)] leading-[3.45cqh] [@media(max-height:620px)]:[font-size:min(5.64cqw,2.8cqh)] [@media(max-height:620px)]:leading-[3.55cqh] [&_span]:block [&>span:first-child]:tracking-[-0.023em]`}
          >
            {verseLines.map((line, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && ' '}
                <span>{line}</span>
              </React.Fragment>
            ))}
          </p>

          <Ornament
            markup={divider}
            className={`i25-rule i25-second ${centeredBlock} top-[53.2%] [width:min(29.8cqw,13cqh)] [&_svg]:w-full [&_svg]:h-auto`}
          />

          <p
            className={`i25-love ${centeredBlock} top-[57.8%] italic [-webkit-text-stroke:0.007em] [font-size:clamp(min(16px,5.3cqw),5.72cqw,2.67cqh)] [@media(max-height:620px)]:[font-size:min(5.66cqw,2.76cqh)] [&_span]:block`}
          >
            <span>{WEDDING_DETAILS.closing.loveNote}</span>
          </p>

          <p
            className={`i25-names ${centeredBlock} top-[63.4%] [scale:1_1.075] [-webkit-text-stroke:0.006em] [font-size:clamp(min(28px,9.5cqw),9.62cqw,4.55cqh)] [@media(max-height:620px)]:[font-size:min(9.6cqw,4.92cqh)] font-['I25_Script','I25_Serif',cursive] text-[#980d30] font-normal leading-none`}
          >
            <span className="block py-[0.22em] px-[0.25em] -my-[0.22em] -mx-[0.25em]">
              {WEDDING_DETAILS.closing.signOff}
            </span>
          </p>

          <p
            className={`i25-families ${centeredBlock} top-[68.4%] italic [-webkit-text-stroke:0.007em] [font-size:clamp(min(16px,5.3cqw),5.72cqw,2.67cqh)] [@media(max-height:620px)]:[font-size:min(5.66cqw,2.76cqh)] [&_span]:block`}
          >
            <span>{WEDDING_DETAILS.closing.familySignOff}</span>
          </p>

          <Ornament
            markup={diamonds}
            className={`i25-diamonds ${centeredBlock} top-[72.6%] [width:min(10.5cqw,4.6cqh)] [&_svg]:w-full [&_svg]:h-auto`}
          />

          <div
            aria-hidden="true"
            className="i25-afterglow pointer-events-none absolute [inset:65%_30%_22%] bg-[radial-gradient(ellipse,#fff6ba9c,transparent_68%)] mix-blend-screen opacity-0"
          />

          {/* Brass Uruli, Lit Diya Flame, Water Ripples & Foreground Petals */}
          <div className="i25-altar pointer-events-none select-none absolute inset-0" aria-hidden="true">
            <div className="i25-bowl absolute bottom-[5.56%] inset-x-0 mx-auto [width:min(71.3cqw,32.2cqh)] aspect-[1350/488]">
              <div className="i25-contact absolute [inset:66%_-8%_-11%] bg-[radial-gradient(ellipse_40%_18%_at_50%_72%,#643116c7,transparent_85%),radial-gradient(ellipse_closest-side_at_50%_58%,#6c2d11e0,#8c41227a_54%,transparent_100%)]" />
              <img className="i25-urli relative h-full w-full" src={brassUrliUrl} alt="" draggable={false} />
              <div className="i25-reflections absolute inset-0">
                <div className="i25-brass-light absolute [inset:1%_18%_1%] bg-[radial-gradient(ellipse_20%_62%_at_center,#fff6a662,#ffd87233_64%,transparent_82%)] mix-blend-screen" />
                <div className="i25-water absolute left-1/2 [translate:-50%_0] top-[41%] w-[19%] h-[13%] overflow-hidden rounded-full mix-blend-screen">
                  <i className={`${waterBar} w-[28%]`} />
                  <i className={`${waterBar} w-[59%]`} />
                  <i className={`${waterBar} w-[42%]`} />
                </div>
              </div>
              <div className="i25-ignition absolute w-[3.42%] h-[35.2%] left-[48.34%] bottom-[71.2%] origin-bottom">
                <div className="i25-halo absolute w-[850%] aspect-square left-1/2 top-[56%] [translate:-50%_-50%] bg-[radial-gradient(circle,#fffad6_0%,#ffea76b3_10%,#ffb43561_29%,#ffbb3a21_48%,transparent_70%)] mix-blend-screen" />
                <img
                  className="i25-flame absolute h-full w-full [transform-origin:50%_98%]"
                  src={diyaFlameUrl}
                  alt=""
                  draggable={false}
                />
              </div>
            </div>
            <img
              className="i25-petals absolute [width:min(97cqw,43.85cqh)] [height:min(14.2cqw,6.22cqh)] left-1/2 [translate:-50%_0] bottom-[4.58%] [filter:drop-shadow(0_.35cqh_.22cqh_#913c2870)]"
              src={foregroundPetalsUrl}
              alt=""
              draggable={false}
            />
          </div>

          {lit && <LampLight />}
        </div>
      </div>

      {/* Confirmation toast after submitting a blessing via Countdown CTA */}
      <AnimatePresence>
        {submittedNote && (
          <motion.div
            role="status"
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            className="absolute left-1/2 bottom-[min(36cqw,16cqh)] z-30 -translate-x-1/2 w-[min(86%,320px)] rounded-xl border border-[#e3b868] bg-[#fff9ef]/95 px-3.5 py-2 text-[#5a1622] shadow-lg backdrop-blur-xs"
          >
            <p className="m-0 italic text-[14px] leading-snug">
              “{submittedNote.text}” — <span className="not-italic font-semibold">{submittedNote.author}</span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Blessing Composer Modal (opened via Countdown's SEND A BLESSING button) */}
      <AnimatePresence>
        {composerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setComposerOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#23060c]/75 p-4 backdrop-blur-sm"
          >
            <motion.form
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleSubmitBlessing}
              className="relative w-full max-w-[360px] rounded-2xl border border-[#f0c869] bg-[#fffaf0] p-5 text-left text-[#5a0f1e] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setComposerOpen(false)}
                aria-label="Close blessing composer"
                className="absolute right-3 top-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-[6px] border border-[#d4a243] text-[#5a0f1e]"
              >
                <X className="h-4 w-4" />
              </button>

              <h3 className="m-0 font-[family-name:var(--font-script)] text-[32px] leading-tight text-[#7b0d24]">
                Send a Blessing
              </h3>
              <p className="m-0 mt-0.5 font-[family-name:var(--font-serif-body)] text-[14px] italic text-[#7b433a]">
                Share your warm wishes for {WEDDING_DETAILS.couple.displayPair}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {QUICK_BLESSINGS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setBlessingInput(q)}
                    className="cursor-pointer rounded-[6px] border border-[#d4a243]/60 bg-[#fdf3df] px-2.5 py-1 text-left font-[family-name:var(--font-serif-body)] text-[12px] text-[#5a0f1e] hover:bg-[#f0c869]/30"
                  >
                    + {q.slice(0, 34)}…
                  </button>
                ))}
              </div>

              <label
                htmlFor="blessing-text"
                className="mt-3 block font-[family-name:var(--font-cinzel)] text-[10px] font-bold tracking-[0.16em] uppercase"
              >
                Your Blessing
              </label>
              <textarea
                id="blessing-text"
                rows={3}
                value={blessingInput}
                onChange={(e) => setBlessingInput(e.target.value)}
                placeholder="Write a heartfelt wish..."
                className="mt-1 w-full rounded-[8px] border border-[#d4a243]/80 bg-white px-3 py-2 font-[family-name:var(--font-serif-body)] text-[15px] text-[#5a0f1e] focus:border-[#8d1230] focus:outline-none"
              />

              <label
                htmlFor="blessing-author"
                className="mt-2.5 block font-[family-name:var(--font-cinzel)] text-[10px] font-bold tracking-[0.16em] uppercase"
              >
                Your Name
              </label>
              <input
                id="blessing-author"
                type="text"
                value={authorInput}
                onChange={(e) => setAuthorInput(e.target.value)}
                placeholder="e.g. Uncle Raj & Family"
                className="mt-1 w-full rounded-[8px] border border-[#d4a243]/80 bg-white px-3.5 py-2 font-[family-name:var(--font-serif-body)] text-[15px] text-[#5a0f1e] focus:border-[#8d1230] focus:outline-none"
              />

              <button
                type="submit"
                className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-[8px] border border-[#f0c869] bg-[#6e0b1e] px-4 py-2.5 font-[family-name:var(--font-cinzel)] text-[11px] font-bold tracking-[0.16em] text-[#fff3d6] uppercase shadow-sm hover:bg-[#821028]"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Send Blessing</span>
              </button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export const ThankYouSection = ClosingBlessingSection;
export default ClosingBlessingSection;
