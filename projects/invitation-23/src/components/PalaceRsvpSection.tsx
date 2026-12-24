import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Heart, Minus, Plus } from 'lucide-react';
import { WEDDING_DETAILS } from '../weddingDetails';
import { WhiteLilyDivider } from './SacredEmblems';

interface SavedRsvp {
  name: string;
  attending: 'yes' | 'no';
  guests: number;
  events: string[];
  wishes: string;
  submittedAt: string;
}

const STORAGE_KEY = 'invitation-23-noah-grace-rsvp';

const EVENT_OPTIONS = ['Welcome Soirée', 'Holy Matrimony', 'Terrace Reception'];

/**
 * Interactive Palace RSVP Card (#rsvp) with localStorage persistence.
 */
export const PalaceRsvpSection: React.FC = () => {
  const reduced = useReducedMotion();
  const [name, setName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guests, setGuests] = useState(2);
  const [events, setEvents] = useState<string[]>(EVENT_OPTIONS);
  const [wishes, setWishes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState<SavedRsvp | null>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedRsvp) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (saved) {
      setName(saved.name);
      setAttending(saved.attending);
      setGuests(saved.guests || 1);
      setEvents(saved.events?.length ? saved.events : EVENT_OPTIONS);
      setWishes(saved.wishes);
    }
  }, [saved]);

  const toggleEvent = (label: string) => {
    setEvents((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label],
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Please enter your name so Noah & Grace know who is replying.');
      return;
    }
    setError(null);
    const payload: SavedRsvp = {
      name: trimmed,
      attending,
      guests: attending === 'yes' ? guests : 0,
      events: attending === 'yes' ? events : [],
      wishes: wishes.trim(),
      submittedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage limits
    }
    setSaved(payload);
  };

  const handleReset = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage limits
    }
    setSaved(null);
  };

  return (
    <section
      id="rsvp"
      aria-label="RSVP and blessings"
      className="relative bg-gradient-to-b from-[#faf3ec] via-[#f7e7df] to-[#f4d7dd] px-5 pt-2 pb-12 sm:px-7"
    >
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 18 }}
        whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65 }}
        className="mx-auto max-w-[360px] rounded-[28px] border border-[#c9953c]/55 bg-[#fffbf7]/95 p-6 text-center shadow-[0_14px_40px_rgba(35,49,90,0.08)]"
      >
        <p className="font-['Cinzel',Georgia,serif] text-[10.5px] font-semibold uppercase tracking-[0.26em] text-[#9b2c54]">
          {WEDDING_DETAILS.rsvp.eyebrow}
        </p>
        <h2 className="font-display mt-2 text-[24px] font-semibold tracking-[0.02em] text-[#253159]">
          {WEDDING_DETAILS.rsvp.title}
        </h2>
        <p className="mt-1.5 text-[15px] text-[#523943]">
          {WEDDING_DETAILS.rsvp.subtitle}
        </p>

        <WhiteLilyDivider variant="gold" className="my-5" />

        {saved ? (
          <div className="rounded-2xl border border-[#253159]/20 bg-[#f4f7fc] px-5 py-6 text-center">
            <CheckCircle2
              className="mx-auto h-9 w-9 text-[#253159]"
              aria-hidden="true"
            />
            <h3 className="mt-3 font-['Cormorant_Garamond',Georgia,serif] text-[24px] font-semibold text-[#253159]">
              Thank You, {saved.name}
            </h3>
            <p className="mt-1.5 text-[15px] text-[#452b36]">
              {saved.attending === 'yes'
                ? `We look forward to celebrating with you (${saved.guests} ${
                    saved.guests === 1 ? 'guest' : 'guests'
                  }) beside Lake Pichola.`
                : 'Thank you for sending your warm blessings from afar.'}
            </p>
            {saved.wishes && (
              <p className="mt-3 rounded-xl border border-[#c9953c]/35 bg-[#fffaf5] px-3.5 py-2.5 text-[14.5px] italic text-[#5c2b3e]">
                &ldquo;{saved.wishes}&rdquo;
              </p>
            )}
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[#c9953c] bg-[#fffaf5] px-5 py-2 text-[13.5px] font-semibold text-[#381d2a] transition hover:bg-[#fdebf0] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#253159]"
            >
              Update Response
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-left" noValidate>
            <div>
              <label
                htmlFor="palace-guest-name"
                className="block font-['Cinzel',Georgia,serif] text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#523943]"
              >
                Your Full Name
              </label>
              <input
                id="palace-guest-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="e.g. Daniel & Hannah Thomas"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'palace-guest-error' : undefined}
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#c9953c]/50 bg-[#fffaf6] px-3.5 py-2 text-[16px] text-[#253159] placeholder:text-[#9c828b] focus:border-[#253159] focus:outline-none focus:ring-2 focus:ring-[#253159]/20"
              />
              {error && (
                <p
                  id="palace-guest-error"
                  role="alert"
                  className="mt-1.5 text-[13px] font-medium text-[#b5274e]"
                >
                  {error}
                </p>
              )}
            </div>

            <fieldset>
              <legend className="block font-['Cinzel',Georgia,serif] text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#523943]">
                Will You Attend?
              </legend>
              <div className="mt-1.5 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setAttending('yes')}
                  aria-pressed={attending === 'yes'}
                  className={`min-h-[44px] cursor-pointer rounded-xl border px-3 py-2 text-[14px] font-semibold transition focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#253159] ${
                    attending === 'yes'
                      ? 'border-[#253159] bg-[#253159] text-white shadow-sm'
                      : 'border-[#c9953c]/45 bg-[#fffaf6] text-[#381d2a] hover:bg-[#fdebf0]'
                  }`}
                >
                  Joyfully Attending
                </button>
                <button
                  type="button"
                  onClick={() => setAttending('no')}
                  aria-pressed={attending === 'no'}
                  className={`min-h-[44px] cursor-pointer rounded-xl border px-3 py-2 text-[14px] font-semibold transition focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#253159] ${
                    attending === 'no'
                      ? 'border-[#9b2c54] bg-[#9b2c54] text-white shadow-sm'
                      : 'border-[#c9953c]/45 bg-[#fffaf6] text-[#381d2a] hover:bg-[#fdebf0]'
                  }`}
                >
                  Sending Blessings
                </button>
              </div>
            </fieldset>

            {attending === 'yes' && (
              <>
                <div className="flex items-center justify-between rounded-xl border border-[#c9953c]/40 bg-[#fffaf6] px-4 py-2.5">
                  <span className="font-['Cinzel',Georgia,serif] text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#523943]">
                    Number of Guests
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.max(1, g - 1))}
                      aria-label="Decrease guest count"
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#c9953c]/60 bg-[#faf3ec] text-[#381d2a] transition hover:bg-[#ffe7a6]/55"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span
                      aria-live="polite"
                      className="min-w-[1.5ch] text-center font-['Cinzel',Georgia,serif] text-[17px] font-semibold tabular-nums text-[#253159]"
                    >
                      {guests}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setGuests((g) => Math.min(WEDDING_DETAILS.rsvp.maxGuests, g + 1))
                      }
                      aria-label="Increase guest count"
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#c9953c]/60 bg-[#faf3ec] text-[#381d2a] transition hover:bg-[#ffe7a6]/55"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div>
                  <span className="block font-['Cinzel',Georgia,serif] text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#523943]">
                    Celebrations Joining
                  </span>
                  <div className="mt-1.5 flex flex-wrap gap-2">
                    {EVENT_OPTIONS.map((evName) => {
                      const active = events.includes(evName);
                      return (
                        <button
                          key={evName}
                          type="button"
                          onClick={() => toggleEvent(evName)}
                          aria-pressed={active}
                          className={`min-h-[38px] cursor-pointer rounded-full border px-3.5 py-1 text-[13px] font-semibold transition ${
                            active
                              ? 'border-[#d84b7d] bg-[#fdebf0] text-[#7a1e43]'
                              : 'border-[#c9953c]/35 bg-[#fffaf6] text-[#6d4f58]'
                          }`}
                        >
                          {evName}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            <div>
              <label
                htmlFor="palace-guest-wishes"
                className="block font-['Cinzel',Georgia,serif] text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#523943]"
              >
                Blessings &amp; Note (Optional)
              </label>
              <textarea
                id="palace-guest-wishes"
                rows={3}
                value={wishes}
                onChange={(e) => setWishes(e.target.value)}
                placeholder="Share a warm blessing for Noah & Grace..."
                className="mt-1.5 w-full rounded-xl border border-[#c9953c]/50 bg-[#fffaf6] px-3.5 py-2.5 text-[15.5px] text-[#253159] placeholder:text-[#9c828b] focus:border-[#253159] focus:outline-none focus:ring-2 focus:ring-[#253159]/20"
              />
            </div>

            <motion.button
              type="submit"
              whileHover={reduced ? undefined : { scale: 1.01 }}
              whileTap={reduced ? undefined : { scale: 0.98 }}
              className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#d4a34c] bg-gradient-to-b from-[#ffe7a6] via-[#e4b565] to-[#d59d43] px-6 py-2.5 text-[15px] font-semibold text-[#2e1c0a] shadow-[0_6px_18px_rgba(46,28,10,0.16)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#253159]"
            >
              <Heart className="h-4 w-4 text-[#b5274e]" aria-hidden="true" />
              <span>Confirm Attendance</span>
            </motion.button>
          </form>
        )}
      </motion.div>
    </section>
  );
};
