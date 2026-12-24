import React, { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, type PanInfo } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY } from '../weddingDetails';

/*
  Our moments: a picture wall inside a gilded oval frame on burgundy damask, with velvet curtains
  and red lilies at the edges. The section is a little taller than a screen; the artwork's top and
  bottom keep their true shape and only the straight middle of the frame grows. Everything inside
  is sized to the invitation's width (cqw).
  Each album hangs as a cluster of seven (or five) photographs in gilded frames with ivory mats, of different
  sizes and gentle tilts, each hung from a small gold nail on fine wires. Longer albums turn to
  their next set every few seconds (or with the gold dots). A tap opens a photograph full screen.
*/

const BACKGROUND = '/invitation-18/Assests/cc/gallery-gilded-oval.webp';
const EASE = [0.16, 1, 0.3, 1] as const;
const AUTO_ADVANCE = 6500;

type Slot = { left: number; top: number; w: number; h: number; tilt: number };

/** Where each frame hangs on the wall (percent of the wall) and its tilt: seven for fuller albums. */
const SLOTS_7: Slot[] = [
  { left: 2, top: 2, w: 56, h: 29, tilt: -1.5 },
  { left: 62, top: 0, w: 35, h: 15, tilt: 2 },
  { left: 63, top: 19, w: 34, h: 15, tilt: -1 },
  { left: 4, top: 37, w: 42, h: 20, tilt: 1.5 },
  { left: 51, top: 39, w: 46, h: 26, tilt: -2 },
  { left: 3, top: 62, w: 44, h: 16, tilt: -1 },
  { left: 18, top: 83, w: 64, h: 16, tilt: 1 },
];

/** Five for smaller albums. */
const SLOTS_5: Slot[] = [
  { left: 2, top: 2, w: 56, h: 32, tilt: -1.5 },
  { left: 62, top: 4, w: 35, h: 24, tilt: 2 },
  { left: 8, top: 40, w: 84, h: 22, tilt: -1 },
  { left: 3, top: 68, w: 44, h: 29, tilt: 1.5 },
  { left: 52, top: 70, w: 45, h: 27, tilt: -2 },
];

/** One gilded frame with an ivory mat, hung from a nail. */
const Frame: React.FC<{ src: string; alt: string; onOpen: () => void; tilt: number }> = ({ src, alt, onOpen, tilt }) => (
  <div className="relative h-full w-full" style={{ transform: `rotate(${tilt}deg)` }}>
    {/* Nail and hanging wires */}
    <svg aria-hidden="true" viewBox="0 0 100 20" preserveAspectRatio="none" className="absolute -top-[5cqw] left-1/2 h-[5.4cqw] w-[46%] -translate-x-1/2 overflow-visible text-gold-light/70">
      <path d="M50 3 L6 20 M50 3 L94 20" stroke="currentColor" strokeWidth="0.8" fill="none" vectorEffect="non-scaling-stroke" />
    </svg>
    <span aria-hidden="true" className="absolute -top-[5.6cqw] left-1/2 h-[1.7cqw] w-[1.7cqw] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#f6e3b4] to-[#8a6a35] shadow-[0_1px_2px_rgba(0,0,0,.6)]" />

    <button
      type="button"
      onClick={onOpen}
      aria-label={`View full screen: ${alt}`}
      className="group relative block h-full w-full p-[1.2cqw] shadow-[0_8px_18px_rgba(10,2,4,0.6),0_2px_4px_rgba(10,2,4,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
      style={{ background: 'linear-gradient(145deg, #f6e3b4 0%, #c9a25e 22%, #8a6a35 45%, #e3c78f 62%, #a77c3c 82%, #f0d69e 100%)' }}
    >
      {/* Inner moulding line */}
      <span className="block h-full w-full border border-[#5e3c10]/50 bg-[#fbf5e8] p-[1.5cqw]">
        <span className="relative block h-full w-full overflow-hidden shadow-[inset_0_0_0_1px_rgba(138,106,53,0.35)]">
          <img src={src} alt={alt} loading="lazy" draggable={false} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
        </span>
      </span>
    </button>
  </div>
);

export const Gallery: React.FC = () => {
  const [tab, setTab] = useState(0);
  const [wall, setWall] = useState(0);
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const photos = GALLERY[tab].photos;
  const SLOTS = photos.length >= 7 ? SLOTS_7 : SLOTS_5;
  const walls = Math.ceil(photos.length / SLOTS.length);
  const onWall = SLOTS.map((_, i) => (wall * SLOTS.length + i) % photos.length);

  const chooseTab = (t: number) => {
    setTab(t);
    setWall(0);
  };

  // Turn to the next set of frames now and then
  useEffect(() => {
    if (paused || open !== null || walls < 2) return;
    const id = window.setTimeout(() => setWall((w) => (w + 1) % walls), AUTO_ADVANCE);
    return () => window.clearTimeout(id);
  }, [wall, walls, paused, open]);

  const go = useCallback((step: number) => setOpen((i) => (i === null ? i : (i + step + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, go]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -50) go(1);
    else if (info.offset.x > 50) go(-1);
  };

  const current = open !== null ? photos[open] : null;

  return (
    <section id="gallery" className="blend-soft relative isolate h-[125svh] w-full overflow-hidden bg-burgundy-deep [container-type:inline-size]">
      {/*
        The gilded oval drawn with border-image in three parts: the top (ornament and the curve of
        the oval) and the bottom (ornament, curve and lilies) keep their true shape; only the
        straight middle of the frame grows taller.
      */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          borderStyle: 'solid',
          borderWidth: '51.6cqw 0 86.7cqw 0',
          borderImage: `url(${BACKGROUND}) 450 0 757 0 fill / 51.6cqw 0 86.7cqw 0 stretch`,
        }}
      />

        <div
          className="absolute inset-x-[11%] bottom-[30cqw] top-[29cqw] flex flex-col items-center text-center"
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
        >
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="flex flex-col items-center"
          >
            <p className="mr-[-0.36em] font-label text-[2.6cqw] font-semibold uppercase tracking-[0.36em] text-gold-light">Captured with love</p>
            <h2 className="mt-[1.6cqw] font-heading text-[9cqw] leading-tight text-ivory">Our Moments</h2>
          </motion.div>

          {/* Albums */}
          <div role="tablist" aria-label="Albums" className="mt-[3cqw] flex items-center gap-[1cqw] rounded-full border border-gold-light/45 bg-burgundy-deep/40 p-[1cqw]">
            {GALLERY.map((g, i) => (
              <button
                key={g.key}
                type="button"
                role="tab"
                aria-selected={tab === i}
                onClick={() => chooseTab(i)}
                className={`relative whitespace-nowrap rounded-full px-[3.2cqw] py-[1.8cqw] font-label text-[2.5cqw] uppercase tracking-[0.1em] transition-colors ${tab === i ? 'text-burgundy' : 'text-gold-light'}`}
              >
                {tab === i && (
                  <motion.span
                    layoutId="album-pill"
                    className="absolute inset-0 rounded-full"
                    style={{ background: 'linear-gradient(180deg, #f6e3b4 0%, #e0c07f 55%, #c9a25e 100%)' }}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative font-semibold">{g.label}</span>
              </button>
            ))}
          </div>

          {/* The picture wall */}
          <div className="relative mt-[7cqw] w-full flex-1">
            <AnimatePresence initial={false}>
              <motion.div
                key={`${tab}-${wall}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: EASE }}
                className="absolute inset-0"
              >
                {SLOTS.map((slot, i) => {
                  const p = photos[onWall[i]];
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.1 * i, ease: EASE }}
                      className="absolute"
                      style={{ left: `${slot.left}%`, top: `${slot.top}%`, width: `${slot.w}%`, height: `${slot.h}%` }}
                    >
                      <Frame src={p.src} alt={p.alt} tilt={slot.tilt} onOpen={() => setOpen(onWall[i])} />
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Sets */}
          {walls > 1 && (
            <div className="mt-[4cqw] flex items-center gap-[2.4cqw]" role="tablist" aria-label="Photo sets">
              {Array.from({ length: walls }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === wall}
                  aria-label={`Set ${i + 1}`}
                  onClick={() => setWall(i)}
                  className="flex h-[5cqw] w-[5cqw] items-center justify-center"
                >
                  <span className={`rotate-45 transition-all duration-500 ${i === wall ? 'h-[2.2cqw] w-[2.2cqw] bg-gold-light' : 'h-[1.6cqw] w-[1.6cqw] border border-gold-light/70'}`} />
                </button>
              ))}
            </div>
          )}
        </div>

      {/* Full-screen view, rendered on <body> */}
      {createPortal(
        <AnimatePresence>
          {current && open !== null && (
            <motion.div
              key="lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setOpen(null)}
              role="dialog"
              aria-modal="true"
              aria-label={current.alt}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-burgundy-deep/92 p-4 backdrop-blur-sm"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.img
                  key={current.src}
                  src={current.src}
                  alt={current.alt}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.4}
                  onDragEnd={onDragEnd}
                  onClick={(e) => e.stopPropagation()}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  className="max-h-[80svh] max-w-full touch-pan-y rounded-[6px] border-[5px] border-ivory object-contain shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
                />
              </AnimatePresence>
              <p className="absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-0 right-0 text-center font-label text-[10px] uppercase tracking-[0.3em] text-gold-light">
                {open + 1} / {photos.length}
              </p>
              {[
                { step: -1, Icon: ChevronLeft, cls: 'left-2', label: 'Previous photo' },
                { step: 1, Icon: ChevronRight, cls: 'right-2', label: 'Next photo' },
              ].map(({ step, Icon, cls, label }) => (
                <button
                  key={step}
                  type="button"
                  aria-label={label}
                  onClick={(e) => {
                    e.stopPropagation();
                    go(step);
                  }}
                  className={`absolute top-1/2 ${cls} flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gold-light/50 bg-burgundy/60 text-gold-light`}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                </button>
              ))}
              <button
                type="button"
                onClick={() => setOpen(null)}
                aria-label="Close photo"
                className="absolute right-4 top-[max(1rem,env(safe-area-inset-top))] flex h-10 w-10 items-center justify-center rounded-full border border-gold-light/50 text-gold-light"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </section>
  );
};
