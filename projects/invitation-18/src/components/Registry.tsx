import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Gift } from 'lucide-react';
import { REGISTRY } from '../weddingDetails';
import { cinematic, sequence } from '../motion';

/*
  Wedding registry: a short, gentle note and the couple's UPI details for guests who wish to give,
  inside a fine gold arch on a champagne wall, with draped silk and baby's breath above and a gold
  cross, candle, lily and open Bible below. One screen tall; the artwork (887 × 1774, 1 : 2) is
  shown whole in a centred column, never stretched, with a blurred copy filling the sides.
*/

const BACKGROUND = '/invitation-18/Assests/cc/registry-bible-arch.webp';
/** Soft cream halo so the wording stays crisp over the sunlit wall and its shadows. */
const glow = '[text-shadow:0_0_12px_rgba(255,248,232,.95),0_0_2px_rgba(255,248,232,.9)]';

export const Registry: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(REGISTRY.upiId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable: the ID is still on screen to copy by hand */
    }
  };

  return (
    <section id="registry" className="blend-soft relative isolate flex h-[100svh] w-full justify-center overflow-hidden bg-ivory-deep text-center">
      <img src={BACKGROUND} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 -z-10 h-full w-full scale-110 object-cover blur-2xl" />

      <div className="relative h-[100svh] w-[50svh] shrink-0 overflow-hidden">
        <img
          src={BACKGROUND}
          alt="A fine gold arch on a champagne wall, with draped silk and baby's breath, a gold cross, a lit candle, a white lily and an open Bible"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-fill"
        />
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
        variants={sequence(0.12, 0.05)}
        className="absolute bottom-[31%] left-1/2 top-[18%] flex w-[min(33svh,78vw)] -translate-x-1/2 flex-col items-center justify-center"
      >
        <motion.p variants={cinematic} className={`mr-[-0.36em] font-label text-[min(1.15svh,2.5vw)] font-bold uppercase tracking-[0.36em] text-[#6b4515] ${glow}`}>
          With gratitude
        </motion.p>
        <motion.h2 variants={cinematic} className={`mt-[0.6svh] whitespace-nowrap font-heading text-[min(4.4svh,9vw)] leading-tight text-wine ${glow}`}>
          Wedding Registry
        </motion.h2>
        <motion.span variants={cinematic} aria-hidden="true" className="mt-[0.8svh] flex items-center gap-[0.8svh]">
          <span className="h-px w-[6svh] bg-gradient-to-r from-transparent to-gold-deep" />
          <span className="h-[0.5svh] w-[0.5svh] rotate-45 bg-gold-deep" />
          <span className="h-[0.75svh] w-[0.75svh] rotate-45 border border-wine" />
          <span className="h-[0.5svh] w-[0.5svh] rotate-45 bg-gold-deep" />
          <span className="h-px w-[6svh] bg-gradient-to-l from-transparent to-gold-deep" />
        </motion.span>

        <motion.p variants={cinematic} className={`mt-[2svh] text-balance font-heading text-[min(2.15svh,4.5vw)] italic leading-[1.5] text-wine ${glow}`}>
          Your love, prayers and presence are the greatest gifts we could ask for.
        </motion.p>
        <motion.p variants={cinematic} className={`mt-[1.2svh] text-balance font-serif text-[min(1.85svh,3.9vw)] font-medium leading-[1.55] text-[#3b2618] ${glow}`}>
          Should you wish to bless us with a gift as we begin our life together, you may send it here.
        </motion.p>

        {/* Wine card with a double gold border and a gold gift medallion resting on its top edge */}
        <motion.div
          variants={cinematic}
          className="relative mt-[4svh] w-[92%] rounded-[1.2svh] px-[2.4svh] pb-[2.4svh] pt-[3.6svh] shadow-[0_16px_34px_rgba(58,8,18,0.35)]"
          style={{ background: 'radial-gradient(ellipse at 50% 0%, #8a1f33 0%, #6b1426 45%, #4a0b18 100%)' }}
        >
          <span aria-hidden="true" className="pointer-events-none absolute inset-[0.6svh] rounded-[0.9svh] border border-gold-light/75" />
          <span aria-hidden="true" className="pointer-events-none absolute inset-[1.1svh] rounded-[0.6svh] border border-gold-light/30" />
          <span
            aria-hidden="true"
            className="absolute -top-[2.4svh] left-1/2 flex h-[4.8svh] w-[4.8svh] -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#fffaf1] text-burgundy shadow-[0_6px_14px_rgba(58,8,18,0.35)]"
            style={{ background: 'linear-gradient(180deg, #f6e3b4 0%, #e0c07f 55%, #c9a25e 100%)' }}
          >
            <Gift className="h-[2.1svh] w-[2.1svh]" strokeWidth={1.6} />
          </span>

          <p className="relative mr-[-0.32em] font-label text-[min(1.15svh,2.5vw)] font-bold uppercase tracking-[0.32em] text-gold-light">GPay &middot; UPI</p>
          <span aria-hidden="true" className="relative mx-auto mt-[0.9svh] block h-px w-[8svh] bg-gradient-to-r from-transparent via-gold-light/70 to-transparent" />

          {REGISTRY.qr && <img src={REGISTRY.qr} alt={`UPI QR code for ${REGISTRY.payeeName}`} className="relative mx-auto mt-[1.4svh] w-[16svh] rounded-md border border-gold-light/60 bg-white p-[0.8svh]" />}

          {REGISTRY.upiId ? (
            <>
              <p className="relative mt-[1.2svh] font-heading text-[min(2.1svh,4.4vw)] italic text-ivory">{REGISTRY.payeeName}</p>
              <button
                type="button"
                onClick={copy}
                className="relative mx-auto mt-[1.1svh] flex items-center gap-[0.8svh] rounded-full border border-gold-light/80 px-[2svh] py-[0.8svh] font-display text-[min(1.35svh,2.9vw)] tracking-[0.08em] text-gold-light transition-colors hover:bg-gold-light hover:text-burgundy"
              >
                {REGISTRY.upiId}
                {copied ? <Check className="h-[1.5svh] w-[1.5svh]" /> : <Copy className="h-[1.5svh] w-[1.5svh]" />}
              </button>
              <p className="relative mt-[0.6svh] h-[2svh] font-serif text-[min(1.6svh,3.4vw)] italic text-gold-light" aria-live="polite">
                {copied ? 'Copied' : ''}
              </p>
            </>
          ) : (
            <p className="relative mt-[1.2svh] text-balance font-heading text-[min(1.9svh,4vw)] italic leading-snug text-ivory">Details will be shared here soon.</p>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
};
