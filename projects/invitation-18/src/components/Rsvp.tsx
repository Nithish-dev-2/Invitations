import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Check, Minus, Plus } from 'lucide-react';
import { COUPLE } from '../weddingDetails';
import { postToSheet } from '../sheet';

/*
  RSVP: name, attending or not, and the number of guests — on an ornate ivory arch card against a sunlit
  chapel wall with a gothic cross window, lace drape, gold crucifix, candles and white lilies. One screen tall; the
  artwork (887 × 1774, 1 : 2) is shown whole in a centred column, never stretched.
*/

const MAX_GUESTS = 10;
const BACKGROUND = '/invitation-18/Assests/cc/rsvp-chapel-window.webp';
const CARD = '/invitation-18/Assests/cc/rsvp-arch-card.webp';
const label = 'block font-label text-[1svh] font-semibold uppercase tracking-[0.28em] text-[#7a5420]';
const field =
  'mt-[0.6svh] w-full border-0 border-b border-gold/60 bg-transparent px-0 pb-[0.8svh] text-center font-heading text-[1.9svh] italic text-wine placeholder:text-ink/35 focus:border-wine focus:outline-none';
const stepButton =
  'flex h-[3.2svh] w-[3.2svh] items-center justify-center rounded-full border border-gold text-wine transition-colors hover:bg-wine hover:text-ivory disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-wine';

const celebrate = () => {
  const colors = ['#6b1426', '#a8394c', '#e3c78f', '#b8935a', '#f8f1e3'];
  confetti({ colors, particleCount: 90, spread: 100, startVelocity: 40, origin: { y: 0.6 }, disableForReducedMotion: true });
};

export const Rsvp: React.FC = () => {
  const [name, setName] = useState('');
  const [attending, setAttending] = useState<boolean | null>(null);
  const [guests, setGuests] = useState(1);
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed' | 'missing'>('idle');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (state === 'sending') return;
    if (!name.trim() || attending === null) return setState('missing');
    setState('sending');
    try {
      await postToSheet({
        type: 'rsvp',
        name: name.trim(),
        attending: attending ? 'Yes' : 'No',
        guests: attending ? guests : 0,
        event: `Wedding of ${COUPLE.short}`,
      });
      setState('sent');
      if (attending) celebrate();
    } catch {
      setState('failed');
    }
  };

  return (
    <section id="rsvp" className="blend-soft relative isolate flex h-[100svh] w-full justify-center overflow-hidden bg-ivory-deep">
      <img src={BACKGROUND} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 -z-10 h-full w-full scale-110 object-cover blur-2xl" />

      <div className="relative h-[100svh] w-[50svh] shrink-0 overflow-hidden">
        <img
          src={BACKGROUND}
          alt="A sunlit chapel wall with a gothic cross window, a lace drape and hanging gold censer, a gold crucifix beside candles, and white lilies with baby's breath"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-fill"
        />

        {/* The reply, on an ornate ivory arch card (852 × 1510, transparent around its edge) set on the
            open wall between the lace curtain and the cross window. Everything inside is placed in
            percentages of the card so it lines up with the artwork: the heading between the gold cross
            and the flourish (21–32%), the questions in the open cream (35–76%), and the button on the
            wine plaque (80–87%). */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute left-[49%] top-[18svh] aspect-[852/1510] w-[34svh] -translate-x-1/2 drop-shadow-[0_18px_30px_rgba(122,84,32,0.28)]"
        >
          <img src={CARD} alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full select-none" draggable={false} />

          <form onSubmit={submit} noValidate className="absolute inset-0">
            {/* Heading, beneath the gold cross and above the printed flourish */}
            <div className="absolute inset-x-[10%] top-[22%] flex h-[10%] flex-col items-center justify-end text-center">
              <p className="mr-[-0.34em] font-label text-[1.05svh] font-semibold uppercase tracking-[0.34em] text-[#7a5420]">Kindly reply</p>
              <h2 className="mt-[0.2svh] whitespace-nowrap font-heading text-[3.1svh] leading-tight text-wine">Will You Join Us?</h2>
            </div>

            {/* The questions, or the thank-you once sent */}
            <div className="absolute inset-x-[13%] bottom-[23.6%] top-[35.5%] flex flex-col justify-center text-center">
              <AnimatePresence mode="wait" initial={false}>
                {state !== 'sent' ? (
                  <motion.div key="fields" exit={{ opacity: 0, y: -10 }} className="flex flex-col gap-[1.3svh]">
                    <div>
                      <label htmlFor="rsvp-name" className="sr-only">
                        Your name
                      </label>
                      <input id="rsvp-name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name, as invited" className={field} />
                    </div>

                    <div>
                      <span id="rsvp-attend" className={label}>
                        Will you attend?
                      </span>
                      <div className="mt-[0.6svh] flex flex-col" role="radiogroup" aria-labelledby="rsvp-attend">
                        {[
                          { v: true, t: 'Joyfully accepts' },
                          { v: false, t: 'Regretfully declines' },
                        ].map((o, i) => {
                          const on = attending === o.v;
                          return (
                            <button
                              key={o.t}
                              type="button"
                              role="radio"
                              aria-checked={on}
                              onClick={() => setAttending(o.v)}
                              className={`flex items-center justify-center gap-[1.1svh] py-[0.55svh] font-heading text-[1.8svh] italic transition-colors ${i ? 'border-t border-gold/35' : ''} ${on ? 'text-wine' : 'text-ink/70'}`}
                            >
                              <span className={`h-[1svh] w-[1svh] rotate-45 border transition-colors ${on ? 'border-wine bg-wine' : 'border-gold'}`} />
                              {o.t}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {attending && (
                        <motion.div key="guests" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                          <span id="rsvp-guests" className={label}>Guests, including you</span>
                          <div className="mt-[0.8svh] flex items-center justify-center gap-[2svh]" role="group" aria-labelledby="rsvp-guests">
                            <button type="button" onClick={() => setGuests((g) => Math.max(1, g - 1))} disabled={guests <= 1} aria-label="Fewer guests" className={stepButton}>
                              <Minus className="h-[1.4svh] w-[1.4svh]" />
                            </button>
                            <span className="w-[3svh] text-center font-heading text-[2.6svh] leading-none text-wine" aria-live="polite">{guests}</span>
                            <button type="button" onClick={() => setGuests((g) => Math.min(MAX_GUESTS, g + 1))} disabled={guests >= MAX_GUESTS} aria-label="More guests" className={stepButton}>
                              <Plus className="h-[1.4svh] w-[1.4svh]" />
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ) : (
                  <motion.div key="thanks" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center">
                    <span className="flex h-[4.6svh] w-[4.6svh] items-center justify-center rounded-full border border-wine text-wine">
                      <Check className="h-[2svh] w-[2svh]" strokeWidth={2} />
                    </span>
                    <p className="mt-[1.4svh] font-heading text-[2.7svh] leading-tight text-wine">Thank you, {name.trim().split(' ')[0]}</p>
                    <p className="mt-[0.6svh] font-serif text-[1.8svh] italic leading-snug text-ink/80">
                      {attending ? 'We can’t wait to celebrate with you.' : 'You will be missed. Thank you for your prayers and blessings.'}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* A gentle note just above the plaque when something is missing or fails */}
            {(state === 'missing' || state === 'failed') && (
              <p role="alert" className="absolute inset-x-[12%] top-[76.4%] text-center font-serif text-[1.45svh] italic leading-tight text-wine">
                {state === 'failed' ? 'Something went wrong. Please try again.' : 'Please add your name and choose an answer.'}
              </p>
            )}

            {/* The button is the card's own wine plaque: it sends the reply, then offers to edit it */}
            <button
              type={state === 'sent' ? 'button' : 'submit'}
              onClick={state === 'sent' ? () => setState('idle') : undefined}
              disabled={state === 'sending'}
              className="group absolute left-[19%] right-[18.5%] top-[80%] flex h-[7.3%] items-center justify-center overflow-hidden rounded-[1svh] font-display text-[1.05svh] font-bold uppercase tracking-[0.2em] text-ivory transition-[filter] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:opacity-70"
            >
              <span className="mr-[-0.2em] drop-shadow-[0_1px_1px_rgba(0,0,0,0.35)]">
                {state === 'sending' ? 'Sending…' : state === 'sent' ? 'Edit response' : 'Send my reply'}
              </span>
              <span aria-hidden="true" className="animate-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};
