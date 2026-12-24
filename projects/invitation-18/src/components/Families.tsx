import React from 'react';
import { motion } from 'framer-motion';
import { FAMILIES } from '../weddingDetails';
import { cinematic, sequence } from '../motion';

/*
  Our families, beneath a carved stone arch with the basilica rising out of the morning mist.
  One screen tall; the artwork (887 × 1774, 1 : 2) is shown whole in a centred column, never
  stretched, with a blurred copy filling the sides on wide screens. The basilica stays clear at the
  top and the cross ornament at the foot. Between the pillars, each family rests on an ivory panel
  with a gold double border and a wine ribbon label: the parents, then three names (the groom's
  parents and the Best Man; the bride's parents and the Maid of Honour) between fine gold lines.
*/

const BACKGROUND = '/invitation-18/Assests/cc/families-arch-basilica.webp';

/** Small gold scroll used either side of the ribbon and between the panels. */
const Scroll: React.FC<{ flip?: boolean; className?: string }> = ({ flip = false, className = '' }) => (
  <svg aria-hidden="true" viewBox="0 0 40 12" className={`h-[1.2svh] w-auto text-gold ${flip ? '-scale-x-100' : ''} ${className}`} fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
    <path d="M0 6 H22" />
    <path d="M22 6 C 27 6, 29 1.5, 33 2.5 C 37 3.5, 36.5 9, 33 9 C 30.5 9, 30.5 5.5, 33 6" />
    <path d="M17 6 l2.5 -2.5 l2.5 2.5 l-2.5 2.5 z" fill="currentColor" stroke="none" />
  </svg>
);

/** One family on an ivory panel with a gold double border and a wine ribbon label. */
const Family: React.FC<{ side: 'groom' | 'bride' }> = ({ side }) => {
  const f = FAMILIES[side];
  return (
    <motion.div variants={cinematic} className="relative w-full pt-[2.2svh]">
      {/* The panel */}
      <div className="relative rounded-[1.2svh] border border-gold/70 bg-[#fffaf1]/70 px-[min(1.6svh,3vw)] pb-[2svh] pt-[3.4svh] shadow-[0_8px_22px_rgba(74,11,24,0.12)] backdrop-blur-[2px]">
        <span aria-hidden="true" className="pointer-events-none absolute inset-[0.5svh] rounded-[0.9svh] border border-gold/35" />
        {/* Corner ornaments */}
        {['left-[0.2svh] top-[0.2svh]', 'right-[0.2svh] top-[0.2svh]', 'left-[0.2svh] bottom-[0.2svh]', 'right-[0.2svh] bottom-[0.2svh]'].map((pos) => (
          <span key={pos} aria-hidden="true" className={`absolute ${pos} h-[0.8svh] w-[0.8svh] rotate-45 bg-gold`} />
        ))}

        <p className="text-balance text-center font-serif text-[min(1.8svh,3.8vw)] italic leading-snug text-ink/85">{f.parents}</p>
        <span aria-hidden="true" className="mx-auto mt-[1svh] flex w-fit items-center gap-[0.6svh]">
          <span className="h-px w-[5svh] bg-gradient-to-r from-transparent to-gold" />
          <span className="h-[0.5svh] w-[0.5svh] rotate-45 bg-wine" />
          <span className="h-px w-[5svh] bg-gradient-to-l from-transparent to-gold" />
        </span>

        <div className="mt-[1.6svh] grid grid-cols-3">
          {f.members.map((m, i) => (
            <div key={m.role} className={`flex flex-col items-center px-[0.6svh] text-center ${i ? 'border-l border-gold/50' : ''}`}>
              <p className="text-balance font-heading text-[min(2.1svh,4.4vw)] font-semibold italic leading-[1.1] text-wine">{m.name}</p>
              <p className="mr-[-0.2em] mt-[0.8svh] text-balance font-label text-[min(0.95svh,2.1vw)] uppercase leading-snug tracking-[0.2em] text-[#7a5420]">{m.role}</p>
            </div>
          ))}
        </div>
      </div>

      {/* The ribbon label, resting on the panel's top edge */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-center gap-[0.8svh]">
        <Scroll flip />
        <span
          className="rounded-[0.6svh] border border-gold-light/70 px-[2.4svh] py-[0.7svh] font-heading text-[min(2.2svh,4.6vw)] italic leading-none text-ivory shadow-[0_4px_10px_rgba(74,11,24,0.3)] [clip-path:polygon(6%_0,94%_0,100%_50%,94%_100%,6%_100%,0_50%)]"
          style={{ background: 'linear-gradient(180deg, #8a1f33 0%, #6b1426 55%, #4a0b18 100%)' }}
        >
          {f.title}
        </span>
        <Scroll />
      </div>
    </motion.div>
  );
};

export const Families: React.FC = () => (
  <section id="families" className="blend-soft relative isolate flex h-[100svh] w-full justify-center overflow-hidden bg-ivory-deep">
    <img src={BACKGROUND} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 -z-10 h-full w-full scale-110 object-cover blur-2xl" />

    <div className="relative h-[100svh] w-[50svh] shrink-0 overflow-hidden">
      <img
        src={BACKGROUND}
        alt="A carved stone arch framing a basilica rising from soft morning mist, with lilies and a gold cross below"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-fill"
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
        variants={sequence(0.12, 0.05)}
        className="absolute inset-x-[max(12%,calc(25svh_-_42vw))] bottom-[15%] top-[24%] flex flex-col items-center justify-center text-center"
      >
        {/* Heading */}
        <motion.p variants={cinematic} className="mr-[-0.36em] font-label text-[min(1.15svh,2.5vw)] font-semibold uppercase tracking-[0.36em] text-[#7a5420]">
          With love from
        </motion.p>
        <motion.h2 variants={cinematic} className="mt-[0.8svh] font-heading text-[min(4.2svh,8.6vw)] leading-tight text-wine">
          Our Families
        </motion.h2>
        <motion.span variants={cinematic} aria-hidden="true" className="mt-[0.8svh] flex items-center gap-[0.7svh]">
          <span className="h-px w-[4svh] bg-gradient-to-r from-transparent to-gold-deep" />
          <span className="h-[0.5svh] w-[0.5svh] rotate-45 bg-gold-deep" />
          <span className="h-px w-[4svh] bg-gradient-to-l from-transparent to-gold-deep" />
        </motion.span>

        <div className="mt-[2.4svh] w-full">
          <Family side="groom" />
        </div>

        {/* Gold flourish between the panels */}
        <motion.div variants={cinematic} aria-hidden="true" className="my-[1.2svh] flex items-center gap-[0.6svh]">
          <Scroll flip />
          <span className="h-[0.8svh] w-[0.8svh] rotate-45 border border-gold" />
          <Scroll />
        </motion.div>

        <Family side="bride" />
      </motion.div>
    </div>
  </section>
);
