import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { RSVP } from '../weddingDetails';
import { fetchWishes, postToSheet, type Wish } from '../sheet';

/*
  Wedding wishes: guests leave a wish, prayer or blessing. Wishes are saved to the Google Sheet
  and read back for everyone; a guest's own wishes are also kept in their browser so they show
  straight away. One screen tall, on a sunlit wall between a leaded window and a wine velvet
  curtain; the artwork (887 × 1774, 1 : 2) is shown whole in a centred column, never stretched,
  and the list of wishes scrolls within the open wall.
*/

const LOCAL_KEY = 'cc-wishes';
const BACKGROUND = '/invitation-18/Assests/cc/wishes-velvet-window.webp';

const loadLocal = (): Wish[] => {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]');
  } catch {
    return [];
  }
};

const field =
  'mt-[0.9svh] w-full border-0 border-b border-gold/60 bg-transparent px-0 pb-[0.9svh] text-center font-heading text-[2.1svh] italic text-wine placeholder:text-ink/40 focus:border-wine focus:outline-none';
const label = 'block font-label text-[1.1svh] font-semibold uppercase tracking-[0.28em] text-[#7a5420]';
const FRAME = '/invitation-18/Assests/cc/wishes-ivory-frame.webp';

export const Guestbook: React.FC = () => {
  const [wishes, setWishes] = useState<Wish[]>(loadLocal);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'missing' | 'thanks'>('idle');

  useEffect(() => {
    let alive = true;
    fetchWishes().then((remote) => {
      if (!alive || remote.length === 0) return;
      // Merge, dropping local copies already in the sheet
      setWishes((local) => {
        const seen = new Set(remote.map((w) => `${w.name}|${w.message}`));
        return [...local.filter((w) => !seen.has(`${w.name}|${w.message}`)), ...remote].sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
      });
    });
    return () => {
      alive = false;
    };
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return setState('missing');
    setState('sending');
    const wish: Wish = { name: name.trim(), message: message.trim(), submittedAt: new Date().toISOString() };
    try {
      await postToSheet({ type: 'wish', name: wish.name, message: wish.message });
    } catch {
      /* still kept locally below */
    }
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify([wish, ...loadLocal()]));
    } catch {
      /* storage unavailable */
    }
    setWishes((w) => [wish, ...w]);
    setMessage('');
    setState('thanks');
  };

  return (
    <section id="wishes" className="blend-soft relative isolate flex h-[100svh] w-full justify-center overflow-hidden bg-ivory-deep">
      <img src={BACKGROUND} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 -z-10 h-full w-full scale-110 object-cover blur-2xl" />

      <div className="relative h-[100svh] w-[50svh] shrink-0 overflow-hidden">
        <img
          src={BACKGROUND}
          alt="A sunlit champagne wall beside a leaded window with a climbing vine, wine velvet drapes, red and ivory roses in a gold urn, and candles on old books"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-fill"
        />

        {/* The card and the wishes are centred together on the open wall, between the window and vine (left) and the
            velvet curtain (right), above the drape; the wishes list scrolls only once it outgrows the space. */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-[18%] left-[15%] right-[14%] top-[8%] flex flex-col items-center justify-center"
        >
          {/* Heading and form on an ivory card in a gold frame (867 × 1339, transparent around its
              edge), with a gold-and-wine fleur-de-lis crest at the top and foot and embossed leaves in
              each corner. The content sits between the two crests. */}
          <form
            onSubmit={submit}
            noValidate
            className="relative aspect-[867/1339] w-full shrink-0 drop-shadow-[0_18px_30px_rgba(122,84,32,0.3)]"
          >
            <img src={FRAME} alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full select-none" draggable={false} />

            <div className="absolute inset-x-[14%] bottom-[14%] top-[20%] flex flex-col items-center justify-center text-center">
              <p className="mr-[-0.22em] whitespace-nowrap font-label text-[1.05svh] font-semibold uppercase tracking-[0.22em] text-[#7a5420]">Wishes, prayers &amp; blessings</p>
              <h2 className="mt-[0.8svh] whitespace-nowrap font-heading text-[3.7svh] leading-tight text-wine">Wedding Wishes</h2>
              <span aria-hidden="true" className="mt-[1.1svh] flex items-center gap-[0.8svh]">
                <span className="h-px w-[5svh] bg-gradient-to-r from-transparent to-gold" />
                <span className="h-[0.55svh] w-[0.55svh] rotate-45 bg-wine" />
                <span className="h-px w-[5svh] bg-gradient-to-l from-transparent to-gold" />
              </span>

            <div className="mt-[2.6svh] flex w-full flex-col gap-[2.4svh]">
              <div>
                <label htmlFor="wish-name" className={label}>Your name</label>
                <input id="wish-name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="as on the invitation" className={field} />
              </div>
              <div>
                <label htmlFor="wish-message" className={label}>Your wish</label>
                <textarea id="wish-message" rows={2} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="a prayer or blessing for us…" className={`${field} resize-none leading-snug`} />
              </div>
              {state === 'missing' && <p className="-mt-[0.6svh] font-serif text-[1.7svh] italic text-wine">Please add your name and a few words.</p>}
              {state === 'thanks' && <p className="-mt-[0.6svh] font-serif text-[1.7svh] italic text-wine">Thank you for your beautiful words!</p>}
              <button
                type="submit"
                disabled={state === 'sending'}
                className="relative mx-auto mt-[0.4svh] inline-flex items-center justify-center gap-[0.9svh] overflow-hidden rounded-full border border-gold-light/70 px-[4svh] py-[1.4svh] font-display text-[1.25svh] font-bold uppercase tracking-[0.26em] text-ivory shadow-[0_8px_18px_rgba(74,11,24,0.3)] transition-transform hover:-translate-y-px disabled:opacity-60"
                style={{ background: 'linear-gradient(180deg, #8a1f33 0%, #6b1426 55%, #4a0b18 100%)' }}
              >
                <Heart className="h-[1.5svh] w-[1.5svh]" strokeWidth={1.8} fill="currentColor" />
                <span className="mr-[-0.26em]">{state === 'sending' ? 'Sending…' : 'Send wishes'}</span>
                <span aria-hidden="true" className="animate-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
              </button>
            </div>
            </div>
          </form>

          {/* The wishes: scroll within the wall so the artwork is never pushed out of place */}
          <div className="wishes-scroll mt-[1.6svh] min-h-0 w-full shrink overflow-y-auto overscroll-contain px-[0.4svh] pt-[1.6svh] [mask-image:linear-gradient(to_bottom,transparent,#000_1.6svh,#000_calc(100%-2.4svh),transparent)]">
            <div className="flex flex-col gap-[2.2svh] pb-[2.4svh]">
              <AnimatePresence initial={false}>
                {wishes.map((w) => (
                  <motion.figure
                    key={`${w.submittedAt}-${w.name}`}
                    layout
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative rounded-[1svh] border border-gold/50 bg-[#fffaf1]/80 px-[2svh] pb-[1.6svh] pt-[2svh] text-center shadow-[0_8px_20px_rgba(122,84,32,0.16)]"
                  >
                    <span aria-hidden="true" className="absolute -top-[1.4svh] left-1/2 -translate-x-1/2 font-script text-[3.4svh] leading-none text-gold">&ldquo;</span>
                    <blockquote className="font-serif text-[min(1.7svh,3.6vw)] italic leading-relaxed text-ink/90">{w.message}</blockquote>
                    <figcaption className="mr-[-0.24em] mt-[1svh] font-label text-[min(0.95svh,2.1vw)] font-semibold uppercase tracking-[0.24em] text-wine">— {w.name}</figcaption>
                  </motion.figure>
                ))}
              </AnimatePresence>
              {wishes.length === 0 && (
                <div className="flex flex-col items-center text-center">
                  <span aria-hidden="true" className="flex items-center gap-[0.7svh]">
                    <span className="h-px w-[3svh] bg-gradient-to-r from-transparent to-gold" />
                    <span className="h-[0.7svh] w-[0.7svh] rotate-45 border border-gold" />
                    <span className="h-px w-[3svh] bg-gradient-to-l from-transparent to-gold" />
                  </span>
                  <p className="mt-[0.8svh] font-serif text-[1.65svh] italic text-[#7a5420] [text-shadow:0_0_8px_rgba(255,250,241,.9)]">
                    {RSVP.endpoint ? 'Be the first to leave a wish.' : 'Your wishes will appear here.'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
