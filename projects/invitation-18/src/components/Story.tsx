import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { STORY } from '../weddingDetails';
import { cinematic, sequence } from '../motion';

/*
  Our story, framed by burgundy velvet curtains and sheer drapes tied back with gold tassels over a
  champagne panel. One screen tall; the artwork (940 × 1672) is shown whole in a centred column,
  never stretched, with a blurred copy filling the sides on wide screens. Everything inside is
  sized to that column's width (cqw) so it always sits in the same place on the panel.
  One chapter at a time: a large framed photograph, then its date, title and words. Chapters slide
  on by themselves every few seconds; guests can swipe, use the arrows, or tap a thumbnail below.
*/

const BACKGROUND = '/invitation-18/Assests/cc/story-curtain-stage.webp';
const EASE = [0.16, 1, 0.3, 1] as const;
const AUTO_ADVANCE = 5500;

export const Story: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((step: number) => {
    setIndex((i) => (i + step + STORY.length) % STORY.length);
  }, []);

  const jump = (i: number) => setIndex(i);

  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => go(1), AUTO_ADVANCE);
    return () => window.clearTimeout(id);
  }, [index, paused, go]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -40) go(1);
    else if (info.offset.x > 40) go(-1);
  };

  const c = STORY[index];

  return (
    <section id="story" className="blend-soft relative isolate flex h-[100svh] w-full justify-center overflow-hidden bg-ivory-deep">
      <img src={BACKGROUND} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 -z-10 h-full w-full scale-110 object-cover blur-2xl" />
      <div className="relative h-[100svh] w-[56.25svh] shrink-0 overflow-hidden [container-type:inline-size]">
      <img
        src={BACKGROUND}
        alt="Burgundy velvet curtains with gold embroidery, tied back with gold tassels, framing a champagne panel"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-fill"
      />

      {/* Heading, between the curtains */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
        variants={sequence(0.12, 0.05)}
        className="absolute inset-x-0 top-[10%] flex flex-col items-center text-center"
      >
        <motion.p variants={cinematic} className="font-label text-[2.5cqw] font-semibold uppercase tracking-[0.34em] text-[#7a5420]">
          How it all began
        </motion.p>
        <motion.h2 variants={cinematic} className="mt-[1.6cqw] font-heading text-[7.6cqw] leading-none tracking-[0.01em] text-wine">
          Our Story
        </motion.h2>
        <motion.span variants={cinematic} aria-hidden="true" className="mt-[2cqw] flex items-center gap-[1.4cqw]">
          <span className="h-px w-[8cqw] bg-gradient-to-r from-transparent to-gold-deep" />
          <span className="h-[1cqw] w-[1cqw] rotate-45 bg-gold-deep" />
          <span className="h-px w-[8cqw] bg-gradient-to-l from-transparent to-gold-deep" />
        </motion.span>
      </motion.div>

      {/* The chapter, as a keepsake card resting on two more behind it */}
      <div
        className="absolute inset-x-0 top-[21.5%] flex flex-col items-center"
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
      >
        <div className="relative">
          {/* The stack behind */}
          <span aria-hidden="true" className="absolute inset-0 -rotate-[4deg] bg-[#f6ecd8] shadow-[0_1.5cqw_4cqw_rgba(74,11,24,0.16)]" />
          <span aria-hidden="true" className="absolute inset-0 rotate-[3deg] bg-[#faf3e4] shadow-[0_1.5cqw_4cqw_rgba(74,11,24,0.16)]" />

          <motion.article
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={onDragEnd}
            className="relative w-[60cqw] cursor-grab touch-pan-y bg-gradient-to-b from-[#fffbf3] to-[#f8eedb] px-[4cqw] pb-[3.6cqw] pt-[4cqw] shadow-[0_3cqw_8cqw_rgba(74,11,24,0.26),0_0.6cqw_1.4cqw_rgba(74,11,24,0.14)] active:cursor-grabbing"
          >
            {/* Double gold rule */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-[1.4cqw] border border-gold/70" />
            <span aria-hidden="true" className="pointer-events-none absolute inset-[2.2cqw] border border-gold/30" />

            {/* Photograph */}
            <div className="relative aspect-[4/4.1] w-full overflow-hidden shadow-[0_1cqw_2.4cqw_rgba(74,11,24,0.2)]">
              <AnimatePresence initial={false}>
                <motion.img
                  key={index}
                  src={c.photo.src}
                  alt={c.photo.alt}
                  draggable={false}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1, ease: EASE }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>

            {/* Words */}
            <div className="relative mt-[3cqw] h-[35cqw] text-center" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={index}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                  className="flex flex-col items-center"
                >
                  <p className="mr-[-0.3em] font-serif text-[2.4cqw] font-semibold uppercase tracking-[0.3em] text-[#7a5420]">{c.date}</p>
                  <h3 className="mt-[1cqw] whitespace-nowrap font-heading text-[4.6cqw] leading-tight text-wine">{c.title}</h3>
                  <span aria-hidden="true" className="mt-[1.4cqw] flex items-center gap-[1cqw]">
                    <span className="h-px w-[6cqw] bg-gradient-to-r from-transparent to-gold" />
                    <span className="h-[0.9cqw] w-[0.9cqw] rotate-45 bg-gold" />
                    <span className="h-px w-[6cqw] bg-gradient-to-l from-transparent to-gold" />
                  </span>
                  <p className="mt-[1.6cqw] text-balance font-serif text-[3.2cqw] font-medium leading-[1.45] text-ink/90">{c.text}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.article>

          {/* Arrows, resting on the card's edges beside the photograph */}
          {[
            { step: -1, Icon: ChevronLeft, cls: '-left-[3cqw]', label: 'Previous chapter' },
            { step: 1, Icon: ChevronRight, cls: '-right-[3cqw]', label: 'Next chapter' },
          ].map(({ step, Icon, cls, label }) => (
            <button
              key={step}
              type="button"
              aria-label={label}
              onClick={() => go(step)}
              className={`absolute top-[34%] ${cls} z-10 flex h-[8cqw] w-[8cqw] -translate-y-1/2 items-center justify-center rounded-full border border-gold-deep/50 bg-[#fffaf1] text-wine shadow-[0_1cqw_2.4cqw_rgba(74,11,24,0.2)]`}
            >
              <Icon className="h-[4cqw] w-[4cqw]" strokeWidth={1.5} />
            </button>
          ))}
        </div>

        {/* Chapter thumbnails: small round photographs joined by fine gold lines */}
        <div className="mt-[5cqw] flex items-center" role="tablist" aria-label="Chapters">
          {STORY.map((s, i) => (
            <React.Fragment key={s.title}>
              {i > 0 && <span aria-hidden="true" className="h-px w-[5cqw] bg-gradient-to-r from-gold/30 via-gold to-gold/30" />}
              <button
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Chapter ${i + 1}: ${s.title}`}
                onClick={() => jump(i)}
                className={`shrink-0 rounded-full transition-all duration-500 ${
                  i === index
                    ? 'p-[0.6cqw] shadow-[0_0_2.4cqw_rgba(184,147,90,0.55),0_1cqw_2cqw_rgba(74,11,24,0.2)]'
                    : 'p-[0.35cqw]'
                }`}
                style={{ background: i === index ? 'linear-gradient(160deg, #f6e3b4, #b8935a 45%, #f0d69e 65%, #8a6a35)' : 'rgba(184,147,90,0.55)' }}
              >
                <span className="block rounded-full bg-[#fffaf1] p-[0.35cqw]">
                  <img
                    src={s.photo.src}
                    alt=""
                    loading="lazy"
                    className={`block rounded-full object-cover transition-all duration-500 ${
                      i === index ? 'h-[9.5cqw] w-[9.5cqw]' : 'h-[7.5cqw] w-[7.5cqw] opacity-70 saturate-[.85]'
                    }`}
                  />
                </span>
              </button>
            </React.Fragment>
          ))}
        </div>
      </div>
      </div>
    </section>
  );
};
