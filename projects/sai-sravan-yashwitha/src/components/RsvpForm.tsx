import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { createPortal } from 'react-dom';

// Dummy RSVP: validates on the device and shows a thank-you note; nothing is sent anywhere.
// The sheet is portalled into the invitation frame so it stays inside the phone frame on wider screens.
type Answer = 'yes' | 'no' | '';

export function RsvpForm() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [answer, setAnswer] = useState<Answer>('');
  const [guests, setGuests] = useState('1');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const trigger = useRef<HTMLButtonElement>(null);
  const firstField = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    firstField.current?.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, [open]);

  const close = () => { setOpen(false); trigger.current?.focus({ preventScroll: true }); };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) { setError('Please enter your name.'); return; }
    if (!answer) { setError('Please let us know if you can attend.'); return; }
    if (phone.trim() && phone.replace(/\D/g, '').length < 7) { setError('Please enter a valid phone number.'); return; }
    setError('');
    setSent(true);
  };
  const reset = () => { setSent(false); setName(''); setPhone(''); setAnswer(''); setGuests('1'); setNote(''); setError(''); };

  const host = typeof document !== 'undefined' ? document.querySelector('.invitation-app') : null;
  const sheet = open && host ? createPortal(
    <div className="rsvp-overlay" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="rsvp-sheet" role="dialog" aria-modal="true" aria-labelledby="rsvp-title">
        <button type="button" className="rsvp-close" aria-label="Close RSVP form" onClick={close}>×</button>
        {sent ? <div className="rsvp-done" role="status">
          <p className="caps small">Thank you</p>
          <h2 id="rsvp-title" className="rsvp-title">{answer === 'yes' ? 'See you there!' : 'You will be missed'}</h2>
          <p className="rsvp-lede">{answer === 'yes'
            ? `Dear ${name.trim()}, we can't wait to celebrate with you.`
            : `Dear ${name.trim()}, thank you for your blessings and wishes.`}</p>
          <button type="button" className="rsvp-submit" onClick={() => { reset(); close(); }}>Close</button>
        </div> : <form className="rsvp-form" onSubmit={submit} noValidate>
          <p className="caps small">Kindly reply</p>
          <h2 id="rsvp-title" className="rsvp-title">RSVP</h2>
          <p className="rsvp-lede">Saturday, December 19, 2026 · SDP Palace, Bangalore</p>
          <label className="rsvp-field"><span>Your name</span>
            <input ref={firstField} type="text" name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
          <label className="rsvp-field"><span>Phone (optional)</span>
            <input type="tel" name="phone" autoComplete="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </label>
          <fieldset className="rsvp-choice">
            <legend>Will you attend?</legend>
            <label><input type="radio" name="attend" value="yes" checked={answer === 'yes'} onChange={() => setAnswer('yes')} /><span>Joyfully accept</span></label>
            <label><input type="radio" name="attend" value="no" checked={answer === 'no'} onChange={() => setAnswer('no')} /><span>Regretfully decline</span></label>
          </fieldset>
          {answer === 'yes' && <label className="rsvp-field"><span>Number of guests</span>
            <select name="guests" value={guests} onChange={(e) => setGuests(e.target.value)}>
              {Array.from({ length: 10 }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
            </select>
          </label>}
          <label className="rsvp-field"><span>Wishes for the couple (optional)</span>
            <textarea name="message" rows={3} value={note} onChange={(e) => setNote(e.target.value)} />
          </label>
          {error && <p className="rsvp-error" role="alert">{error}</p>}
          <button type="submit" className="rsvp-submit">Send RSVP</button>
        </form>}
      </div>
    </div>, host) : null;

  return <>
    <button ref={trigger} type="button" className="location gold rsvp-open" aria-haspopup="dialog" onClick={() => setOpen(true)}>RSVP <span aria-hidden="true">›</span></button>
    {sheet}
  </>;
}
