import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Heart, Minus, Plus } from 'lucide-react';
import { WEDDING_DETAILS } from '../weddingDetails';
import { CoastalDivider } from './CoastalDivider';

interface SavedRsvp {
  name: string;
  attending: 'yes' | 'no';
  guests: number;
  wishes: string;
  submittedAt: string;
}

const STORAGE_KEY = 'invitation-22-shoreline-rsvp';

/**
 * Accessible RSVP & Wishes card styled in warm peach-ivory & brushed sunrise gold.
 */
export const ShoreRsvpSection: React.FC = () => {
  const reduced = useReducedMotion();
  const [name, setName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guests, setGuests] = useState(2);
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
      setWishes(saved.wishes);
    }
  }, [saved]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Please enter your name so Arjun & Meera know who is replying.');
      return;
    }
    setError(null);
    const payload: SavedRsvp = {
      name: trimmed,
      attending,
      guests: attending === 'yes' ? guests : 0,
      wishes: wishes.trim(),
      submittedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage restrictions
    }
    setSaved(payload);
  };

  const handleReset = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage restrictions
    }
    setSaved(null);
  };

  return (
    <section
      id="rsvp"
      aria-label="RSVP and wedding wishes"
      className="relative bg-gradient-to-b from-[#f6e3d3] via-[#f4dac6] to-[#f0c6aa] px-5 py-10 sm:px-7"
    >
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 18 }}
        whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65 }}
        className="mx-auto rounded-[28px] border border-[#d3a359]/55 bg-[#fcf5ee]/95 p-6 text-center shadow-[0_14px_40px_rgba(41,32,54,0.08)]"
      >
        <p className="font-['Cinzel',Georgia,serif] text-[10px] font-semibold uppercase tracking-[0.24em] text-[#1d6b73]">
          {WEDDING_DETAILS.rsvp.eyebrow}
        </p>
        <h2 className="shore-heading-display mt-2 text-[24px] tracking-[0.04em] text-[#292036]">
          {WEDDING_DETAILS.rsvp.title}
        </h2>
        <p className="mt-1.5 text-[15px] text-[#544038]">{WEDDING_DETAILS.rsvp.subtitle}</p>

        <CoastalDivider className="my-5" />

        {saved ? (
          <div className="rounded-2xl border border-[#1d6b73]/30 bg-[#f0f7f7]/80 px-5 py-6 text-center">
            <CheckCircle2
              className="mx-auto h-9 w-9 text-[#1d6b73]"
              aria-hidden="true"
            />
            <h3 className="mt-3 font-['Cormorant_Garamond',Georgia,serif] text-[24px] font-semibold text-[#292036]">
              Thank You, {saved.name}
            </h3>
            <p className="mt-1.5 text-[15.5px] text-[#4b3838]">
              {saved.attending === 'yes'
                ? `We look forward to celebrating with you (${saved.guests} ${
                    saved.guests === 1 ? 'guest' : 'guests'
                  }) beside the shoreline.`
                : 'Thank you for sending your warm blessings from afar.'}
            </p>
            {saved.wishes && (
              <p className="mt-3 rounded-xl border border-[#d3a359]/30 bg-[#fffaf4] px-3.5 py-2.5 text-[14.5px] italic text-[#5e4635]">
                &ldquo;{saved.wishes}&rdquo;
              </p>
            )}
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[#d3a359] bg-[#fffaf4] px-5 py-2 text-[13.5px] font-semibold text-[#352113] transition hover:bg-[#ffe7a6]/45 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#39345c]"
            >
              Update Response
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-left" noValidate>
            <div>
              <label
                htmlFor="guest-name"
                className="block font-['Cinzel',Georgia,serif] text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#5e4635]"
              >
                Your Full Name
              </label>
              <input
                id="guest-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="e.g. Karthik & Ananya"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'guest-name-error' : undefined}
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#d3a359]/50 bg-[#fffaf5] px-3.5 py-2 text-[16px] text-[#292036] placeholder:text-[#9c8476] focus:border-[#1d6b73] focus:outline-none focus:ring-2 focus:ring-[#1d6b73]/25"
              />
              {error && (
                <p id="guest-name-error" role="alert" className="mt-1.5 text-[13px] font-medium text-[#b33a27]">
                  {error}
                </p>
              )}
            </div>

            <fieldset>
              <legend className="block font-['Cinzel',Georgia,serif] text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#5e4635]">
                Will You Join Us?
              </legend>
              <div className="mt-1.5 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setAttending('yes')}
                  aria-pressed={attending === 'yes'}
                  className={`min-h-[44px] cursor-pointer rounded-xl border px-3 py-2 text-[14.5px] font-semibold transition focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#39345c] ${
                    attending === 'yes'
                      ? 'border-[#1d6b73] bg-[#1d6b73] text-white shadow-sm'
                      : 'border-[#d3a359]/45 bg-[#fffaf5] text-[#352113] hover:bg-[#f9ede2]'
                  }`}
                >
                  Joyfully Attending
                </button>
                <button
                  type="button"
                  onClick={() => setAttending('no')}
                  aria-pressed={attending === 'no'}
                  className={`min-h-[44px] cursor-pointer rounded-xl border px-3 py-2 text-[14.5px] font-semibold transition focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#39345c] ${
                    attending === 'no'
                      ? 'border-[#292036] bg-[#292036] text-white shadow-sm'
                      : 'border-[#d3a359]/45 bg-[#fffaf5] text-[#352113] hover:bg-[#f9ede2]'
                  }`}
                >
                  Sending Blessings
                </button>
              </div>
            </fieldset>

            {attending === 'yes' && (
              <div className="flex items-center justify-between rounded-xl border border-[#d3a359]/40 bg-[#fffaf5] px-4 py-2.5">
                <span className="font-['Cinzel',Georgia,serif] text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#5e4635]">
                  Number of Guests
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    aria-label="Decrease guest count"
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#d3a359]/60 bg-[#fcf5ee] text-[#352113] transition hover:bg-[#ffe7a6]/55 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#39345c]"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span
                    aria-live="polite"
                    className="min-w-[1.5ch] text-center font-['Cinzel',Georgia,serif] text-[17px] font-semibold tabular-nums text-[#292036]"
                  >
                    {guests}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setGuests((g) => Math.min(WEDDING_DETAILS.rsvp.maxGuests, g + 1))
                    }
                    aria-label="Increase guest count"
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#d3a359]/60 bg-[#fcf5ee] text-[#352113] transition hover:bg-[#ffe7a6]/55 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#39345c]"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            <div>
              <label
                htmlFor="guest-wishes"
                className="block font-['Cinzel',Georgia,serif] text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#5e4635]"
              >
                Blessings &amp; Note (Optional)
              </label>
              <textarea
                id="guest-wishes"
                rows={3}
                value={wishes}
                onChange={(e) => setWishes(e.target.value)}
                placeholder="Share a blessing for Arjun & Meera..."
                className="mt-1.5 w-full rounded-xl border border-[#d3a359]/50 bg-[#fffaf5] px-3.5 py-2.5 text-[15.5px] text-[#292036] placeholder:text-[#9c8476] focus:border-[#1d6b73] focus:outline-none focus:ring-2 focus:ring-[#1d6b73]/25"
              />
            </div>

            <motion.button
              type="submit"
              whileHover={reduced ? undefined : { scale: 1.01 }}
              whileTap={reduced ? undefined : { scale: 0.98 }}
              className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#d3a359] bg-gradient-to-b from-[#ffe7a6] via-[#e4b565] to-[#d9a355] px-6 py-2.5 text-[15px] font-semibold text-[#352113] shadow-[0_6px_18px_rgba(53,33,19,0.14)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#39345c]"
            >
              <Heart className="h-4 w-4 text-[#c95f49]" aria-hidden="true" />
              <span>Confirm Attendance</span>
            </motion.button>
          </form>
        )}
      </motion.div>
    </section>
  );
};
