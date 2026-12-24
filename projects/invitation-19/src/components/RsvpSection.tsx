/**
 * RsvpSection.tsx — Royal Chettinad Illustrated RSVP Canvas
 * Frames interactive RSVP controls inside the uncropped 941:1671 artwork plate
 * (rsvp.webp: jasmine garland, temple bell arch, carved wooden pillar, and
 * wedding procession) with container-query proportional scaling (cqw).
 */
import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, ChevronDown, Phone, User } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useScrollReveal } from '../useGsap';
import { ASSETS, CONTACTS, RSVP_ENDPOINT } from '../weddingDetails';

const MAX_GUESTS = 10;
type SubmitState = 'idle' | 'sending' | 'sent' | 'missing' | 'failed';

/** Ornate golden lotus emblem with scrolling side tendrils & petal drops */
const RsvpLotusCrown: React.FC = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 220 56"
    className="h-full w-full overflow-visible select-none"
    fill="none"
  >
    <defs>
      <linearGradient id="rsvp-gold-lotus" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#e2b453" />
        <stop offset="50%" stopColor="#bc8629" />
        <stop offset="100%" stopColor="#8c5b11" />
      </linearGradient>
    </defs>

    {/* Flanking tapered leafy scrolls */}
    <path
      d="M 14,34 C 36,28 54,28 70,34 C 54,34 38,35 14,34 Z"
      fill="url(#rsvp-gold-lotus)"
      opacity="0.88"
    />
    <path
      d="M 206,34 C 184,28 166,28 150,34 C 166,34 182,35 206,34 Z"
      fill="url(#rsvp-gold-lotus)"
      opacity="0.88"
    />
    <path
      d="M 48,30 C 57,22 68,24 75,30"
      stroke="url(#rsvp-gold-lotus)"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M 172,30 C 163,22 152,24 145,30"
      stroke="url(#rsvp-gold-lotus)"
      strokeWidth="1.5"
      strokeLinecap="round"
    />

    {/* Central blooming lotus */}
    <path
      d="M 110,4 C 117,15 117,27 110,34 C 103,27 103,15 110,4 Z"
      fill="url(#rsvp-gold-lotus)"
    />
    <path
      d="M 106,34 C 95,27 89,17 92,9 C 99,14 105,23 106,34 Z"
      stroke="url(#rsvp-gold-lotus)"
      strokeWidth="1.6"
      fill="#faf1d9"
      fillOpacity="0.65"
    />
    <path
      d="M 114,34 C 125,27 131,17 128,9 C 121,14 115,23 114,34 Z"
      stroke="url(#rsvp-gold-lotus)"
      strokeWidth="1.6"
      fill="#faf1d9"
      fillOpacity="0.65"
    />
    <path
      d="M 101,35 C 86,33 77,25 76,17 C 87,18 96,25 101,35 Z"
      stroke="url(#rsvp-gold-lotus)"
      strokeWidth="1.5"
      fill="#faf1d9"
      fillOpacity="0.5"
    />
    <path
      d="M 119,35 C 134,33 143,25 144,17 C 133,18 124,25 119,35 Z"
      stroke="url(#rsvp-gold-lotus)"
      strokeWidth="1.5"
      fill="#faf1d9"
      fillOpacity="0.5"
    />

    {/* Three golden drops beneath lotus */}
    <circle cx="96" cy="43" r="1.9" fill="url(#rsvp-gold-lotus)" />
    <path d="M 110,38 L 114,44 L 110,50 L 106,44 Z" fill="url(#rsvp-gold-lotus)" />
    <circle cx="124" cy="43" r="1.9" fill="url(#rsvp-gold-lotus)" />
  </svg>
);

/** Graceful tapered golden calligraphy wave below "Kindly RSVP" */
const KindlyRsvpSwoosh: React.FC = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 220 14"
    className="h-full w-full overflow-visible select-none"
    fill="none"
  >
    <defs>
      <linearGradient id="rsvp-swoosh-g" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#b88428" stopOpacity="0.35" />
        <stop offset="40%" stopColor="#d9a544" />
        <stop offset="100%" stopColor="#9f6c19" stopOpacity="0.7" />
      </linearGradient>
    </defs>
    <path
      d="M 8,8 C 58,2 102,13 156,7 C 182,4 202,4 214,6 C 194,8 174,10 152,11 C 98,14 56,5 8,8 Z"
      fill="url(#rsvp-swoosh-g)"
    />
  </svg>
);

/** 4-petal golden flower rosette divider with fading hairline wings */
const FloralDivider: React.FC = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 260 22"
    className="h-full w-full overflow-visible select-none"
    fill="none"
  >
    <defs>
      <linearGradient id="rsvp-div-l" gradientUnits="userSpaceOnUse" x1="8" y1="0" x2="108" y2="0">
        <stop offset="0%" stopColor="#c79238" stopOpacity="0" />
        <stop offset="100%" stopColor="#b67f22" stopOpacity="0.95" />
      </linearGradient>
      <linearGradient id="rsvp-div-r" gradientUnits="userSpaceOnUse" x1="152" y1="0" x2="252" y2="0">
        <stop offset="0%" stopColor="#b67f22" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#c79238" stopOpacity="0" />
      </linearGradient>
    </defs>
    <line x1="8" y1="11" x2="112" y2="11" stroke="url(#rsvp-div-l)" strokeWidth="1.2" />
    <line x1="148" y1="11" x2="252" y2="11" stroke="url(#rsvp-div-r)" strokeWidth="1.2" />
    <circle cx="116" cy="11" r="1.4" fill="#c79238" opacity="0.85" />
    <circle cx="144" cy="11" r="1.4" fill="#c79238" opacity="0.85" />
    {/* Center 4-petal brass flower */}
    <path d="M 130,3 C 132.5,6.5 132.5,9 130,10.5 C 127.5,9 127.5,6.5 130,3 Z" fill="#b98124" />
    <path d="M 130,19 C 132.5,15.5 132.5,13 130,11.5 C 127.5,13 127.5,15.5 130,19 Z" fill="#b98124" />
    <path d="M 122,11 C 125.5,8.5 128,8.5 129.5,11 C 128,13.5 125.5,13.5 122,11 Z" fill="#b98124" />
    <path d="M 138,11 C 134.5,8.5 132,8.5 130.5,11 C 132,13.5 134.5,13.5 138,11 Z" fill="#b98124" />
    <circle cx="130" cy="11" r="1.6" fill="#f9eed2" stroke="#b98124" strokeWidth="0.9" />
  </svg>
);

/** Tiny gold 4-petal floret beside field labels */
const FieldLabelStar: React.FC = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" className="h-[3.1cqw] w-[3.1cqw] shrink-0" fill="#b87e22">
    <path d="M8 1.5C9.2 4.5 9.2 6.4 8 7.5C6.8 6.4 6.8 4.5 8 1.5Z" />
    <path d="M8 14.5C9.2 11.5 9.2 9.6 8 8.5C6.8 9.6 6.8 11.5 8 14.5Z" />
    <path d="M1.5 8C4.5 6.8 6.4 6.8 7.5 8C6.4 9.2 4.5 9.2 1.5 8Z" />
    <path d="M14.5 8C11.5 6.8 9.6 6.8 8.5 8C9.6 9.2 11.5 9.2 14.5 8Z" />
    <circle cx="8" cy="8" r="1.1" fill="#faf1da" />
  </svg>
);

/** Delicate botanical corner filigree nestled inside input/pill edges */
const CornerFiligree: React.FC<{ position: 'top-right' | 'bottom-right'; tint?: string }> = ({
  position,
  tint = '#c79238',
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 42 34"
    className={`pointer-events-none absolute right-[0.6cqw] h-[6.8cqw] w-[8.4cqw] opacity-55 ${position === 'top-right' ? 'top-[0.4cqw]' : 'bottom-[0.4cqw] -scale-y-100'
      }`}
    fill="none"
  >
    <path
      d="M 40,2 C 30,2 24,8 22,16 C 28,15 35,10 40,2 Z"
      stroke={tint}
      strokeWidth="1.05"
      fill={tint}
      fillOpacity="0.16"
    />
    <path
      d="M 40,2 C 33,10 34,20 40,28 C 36,21 37,12 40,2 Z"
      stroke={tint}
      strokeWidth="0.95"
      fill={tint}
      fillOpacity="0.14"
    />
    <path d="M 38,4 C 24,4 16,10 10,19" stroke={tint} strokeWidth="0.9" strokeLinecap="round" opacity="0.85" />
    <path d="M 27,8 C 23,5 18,6 15,9" stroke={tint} strokeWidth="0.85" strokeLinecap="round" opacity="0.7" />
    <circle cx="7" cy="21" r="1.1" fill={tint} opacity="0.7" />
  </svg>
);

/** Ornamental gold leaf wings flanking the crimson Confirm RSVP pill */
const PillWingFlourish: React.FC<{ side: 'left' | 'right' }> = ({ side }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 34 32"
    className={`h-[7.2cqw] w-[7.6cqw] shrink-0 select-none ${side === 'right' ? '-scale-x-100' : ''}`}
    fill="none"
  >
    <defs>
      <linearGradient id={`wing-g-${side}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#8d5c10" />
        <stop offset="50%" stopColor="#d7a444" />
        <stop offset="100%" stopColor="#f0ca75" />
      </linearGradient>
    </defs>
    <path
      d="M 31,16 C 23,16 17,12 13,5 C 17,9 21,11 26,11 C 21,7 22,3 26,2 C 25,8 28,12 31,16 Z"
      stroke={`url(#wing-g-${side})`}
      strokeWidth="1.2"
      fill={`url(#wing-g-${side})`}
      fillOpacity="0.35"
    />
    <path
      d="M 31,16 C 23,16 17,20 13,27 C 17,23 21,21 26,21 C 21,25 22,29 26,30 C 25,24 28,20 31,16 Z"
      stroke={`url(#wing-g-${side})`}
      strokeWidth="1.2"
      fill={`url(#wing-g-${side})`}
      fillOpacity="0.35"
    />
    <path d="M 31,16 L 6,16 C 10,13 13,13 15,16 C 13,19 10,19 6,16 Z" fill={`url(#wing-g-${side})`} />
    <circle cx="3" cy="16" r="1.5" fill="#c99337" />
  </svg>
);

export const RsvpSection: React.FC = () => {
  const [name, setName] = useState('');
  const [attending, setAttending] = useState<boolean>(true);
  const [guests, setGuests] = useState(2);
  const [guestMenuOpen, setGuestMenuOpen] = useState(false);
  const [state, setState] = useState<SubmitState>('idle');

  const cardRef = useScrollReveal<HTMLDivElement>('[data-rsvp-canvas]', {
    stagger: 0.08,
    y: 16,
    start: 'top 90%',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setState('missing');
      return;
    }
    setState('sending');
    try {
      if (RSVP_ENDPOINT) {
        await fetch(RSVP_ENDPOINT, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            attending,
            guests: attending ? guests : 0,
          }),
        });
      }
      setState('sent');
      if (attending) {
        confetti({
          particleCount: 105,
          spread: 72,
          origin: { y: 0.62 },
          colors: ['#c89238', '#ebd196', '#7a1624', '#145137', '#faf4e6'],
        });
      }
    } catch {
      setState('failed');
    }
  };

  return (
    <section
      id="rsvp"
      aria-label="RSVP — Confirm Your Attendance"
      className="relative isolate z-10 flex w-full justify-center overflow-hidden bg-transparent"
      style={{ marginTop: 'calc(-1 * min(7vw, 2.1rem))' }}
    >
      {/* Ambient blurred surround for desktop viewports (kept strictly below overlap band) */}
      <img
        src={ASSETS.rsvp}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full scale-110 object-cover blur-2xl brightness-75"
        style={{
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, transparent 4%, #000 7.5%, #000 100%)',
          maskImage: 'linear-gradient(to bottom, transparent 0%, transparent 4%, #000 7.5%, #000 100%)',
        }}
      />

      {/* Exact uncropped 941:1671 royal arch & procession portrait canvas */}
      <div
        ref={cardRef}
        data-rsvp-canvas
        className="relative w-full max-w-[30rem] shrink-0 overflow-hidden bg-transparent"
        style={{
          aspectRatio: '941 / 1671',
          containerType: 'inline-size',
        }}
      >
        {/* Solid warm parchment fallback below the feathered top edge so dark page bg never shows through */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[6%] bottom-0 -z-10 bg-[#f9eed4]"
        />

        <img
          src={ASSETS.rsvp}
          alt="Arch bordered by jasmine garlands, hanging golden temple bell, carved Chettinad pillar, and ceremonial wedding procession"
          loading="lazy"
          className="pointer-events-none block h-full w-full select-none"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.2) 1.6%, rgba(0,0,0,0.65) 3.8%, #000 6.2%, #000 100%)',
            maskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.2) 1.6%, rgba(0,0,0,0.65) 3.8%, #000 6.2%, #000 100%)',
          }}
        />

        {/* Gentle bottom edge feather into #f9eed4 so ClosingSection transitions seamlessly without a hard seam */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[3.8cqw]"
          style={{
            background: 'linear-gradient(180deg, transparent 0%, rgba(249, 238, 212, 0.65) 55%, #f9eed4 100%)',
          }}
        />

        {/* Interior Form / Confirmation Overlay strictly inside arch clear space (above procession) */}
        <div className="absolute inset-x-[9%] top-[8.9%] bottom-[22%] z-10 flex flex-col items-center">
          {/* Top Golden Lotus Crown */}
          <div className="h-[8.8cqw] w-[36%] shrink-0">
            <RsvpLotusCrown />
          </div>

          {/* Scripted Classic Serif Heading */}
          <h2 className="mt-[0.4cqw] text-center font-['Playfair_Display',serif] text-[10.8cqw] font-bold italic leading-[1] tracking-[-0.015em] text-[#6d0d1d] drop-shadow-[0_1px_0_rgba(255,248,225,0.6)]">
            Kindly RSVP
          </h2>

          {/* Tapered Golden Wave Swoosh */}
          <div className="mt-[0.5cqw] ml-[12%] h-[2.4cqw] w-[48%] shrink-0">
            <KindlyRsvpSwoosh />
          </div>

          {/* Warm Italic Subtitle */}
          <p className="mt-[1.4cqw] text-center font-['Cormorant_Garamond',serif] text-[4.15cqw] font-semibold italic leading-tight text-[#5e1420]">
            We look forward to celebrating with you
          </p>

          {/* Floral Diamond Divider */}
          <div className="mt-[1.6cqw] h-[3.6cqw] w-[66%] shrink-0">
            <FloralDivider />
          </div>

          <AnimatePresence mode="wait">
            {state !== 'sent' ? (
              <motion.form
                key="rsvp-form"
                onSubmit={handleSubmit}
                noValidate
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-[3.2cqw] flex w-full flex-col"
              >
                {/* 1. YOUR FULL NAME * */}
                <div>
                  <label
                    htmlFor="rsvp-name"
                    className="flex items-center gap-[1.5cqw] font-label text-[2.95cqw] font-bold uppercase tracking-[0.17em] text-[#6c111e]"
                  >
                    <FieldLabelStar />
                    <span>Your Full Name *</span>
                  </label>
                  <div
                    className={`relative mt-[1.5cqw] flex h-[10.6cqw] w-full items-center rounded-[2.2cqw] border-[0.3cqw] bg-gradient-to-b from-[#fffaf0]/95 to-[#fdefd4]/92 px-[3.2cqw] shadow-[0_3px_10px_rgba(95,55,15,0.08),inset_0_1px_1px_rgba(255,255,255,0.85)] transition-colors focus-within:border-[#7a1624] ${state === 'missing' && !name.trim() ? 'border-[#981829] ring-1 ring-[#981829]/30' : 'border-[#c8963e]'
                      }`}
                  >
                    <CornerFiligree position="top-right" />
                    <User
                      aria-hidden="true"
                      className="h-[4.4cqw] w-[4.4cqw] shrink-0 text-[#6e121f]"
                      strokeWidth={1.7}
                    />
                    <span aria-hidden="true" className="mx-[2.6cqw] h-[5.4cqw] w-[0.25cqw] shrink-0 bg-[#c8963e]/60" />
                    <input
                      id="rsvp-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (state === 'missing' || state === 'failed') setState('idle');
                      }}
                      placeholder="Enter your full name"
                      className="relative z-10 h-full w-full min-w-0 bg-transparent pr-[5cqw] font-['Outfit',sans-serif] text-[3.7cqw] font-normal text-[#382319] outline-none placeholder:text-[#5b483b]/85"
                    />
                  </div>
                </div>

                {/* 2. WILL YOU BE ATTENDING? */}
                <div className="mt-[3.4cqw]">
                  <span className="flex items-center gap-[1.5cqw] font-label text-[2.95cqw] font-bold uppercase tracking-[0.17em] text-[#6c111e]">
                    <FieldLabelStar />
                    <span>Will You Be Attending?</span>
                  </span>
                  <div
                    role="radiogroup"
                    aria-label="Will you be attending?"
                    className="mt-[1.5cqw] grid grid-cols-2 gap-[2.6cqw]"
                  >
                    {[
                      { top: 'Joyfully', bottom: 'Attending', val: true },
                      { top: 'Regretfully', bottom: 'Declining', val: false },
                    ].map((opt) => {
                      const active = attending === opt.val;
                      return (
                        <button
                          key={opt.top}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => {
                            setAttending(opt.val);
                            setGuestMenuOpen(false);
                          }}
                          className={`relative flex h-[13.2cqw] min-w-0 cursor-pointer items-center overflow-hidden rounded-[2.2cqw] border-[0.3cqw] px-[2.8cqw] text-left transition-all ${active
                            ? 'border-[#7a1624] bg-gradient-to-br from-[#f8dfdf] via-[#f5cfd1] to-[#f2c4c7] shadow-[0_4px_12px_rgba(122,22,36,0.16),inset_0_1px_1px_rgba(255,255,255,0.65)]'
                            : 'border-[#c8963e] bg-gradient-to-b from-[#fffaf0]/94 to-[#faecd0]/90 shadow-[0_3px_8px_rgba(95,55,15,0.08)] hover:border-[#7a1624]/65'
                            }`}
                        >
                          <CornerFiligree position="bottom-right" tint={active ? '#b86872' : '#c79238'} />
                          <span
                            aria-hidden="true"
                            className={`flex h-[4.5cqw] w-[4.5cqw] shrink-0 items-center justify-center rounded-full border-[0.35cqw] transition-colors ${active ? 'border-[#6c111e] bg-white/90' : 'border-[#6c111e]/75 bg-transparent'
                              }`}
                          >
                            {active && <span className="h-[2.3cqw] w-[2.3cqw] rounded-full bg-[#6c111e]" />}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`mx-[2.4cqw] h-[6.8cqw] w-[0.25cqw] shrink-0 ${active ? 'bg-[#8d333f]/35' : 'bg-[#c8963e]/55'
                              }`}
                          />
                          <span className="relative z-10 font-['Cormorant_Garamond',serif] text-[3.85cqw] font-semibold leading-[1.12] text-[#4c101b]">
                            {opt.top}
                            <br />
                            {opt.bottom}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. NUMBER OF GUESTS * */}
                <div className={`mt-[3.4cqw] transition-opacity duration-200 ${attending ? 'opacity-100' : 'pointer-events-none opacity-45'}`}>
                  <span className="flex items-center gap-[1.5cqw] font-label text-[2.95cqw] font-bold uppercase tracking-[0.17em] text-[#6c111e]">
                    <FieldLabelStar />
                    <span>Number of Guests *</span>
                  </span>
                  <div
                    className="relative mt-[1.5cqw]"
                    onBlur={(event) => {
                      if (
                        !(event.relatedTarget instanceof Node) ||
                        !event.currentTarget.contains(event.relatedTarget)
                      ) {
                        setGuestMenuOpen(false);
                      }
                    }}
                  >
                    <button
                      type="button"
                      role="combobox"
                      disabled={!attending}
                      aria-label="Number of guests"
                      aria-haspopup="listbox"
                      aria-expanded={guestMenuOpen}
                      aria-controls="rsvp-guest-options"
                      onClick={() => setGuestMenuOpen((open) => !open)}
                      onKeyDown={(event) => {
                        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                          event.preventDefault();
                          setGuestMenuOpen(true);
                        } else if (event.key === 'Escape') {
                          setGuestMenuOpen(false);
                        }
                      }}
                      className="flex h-[10.6cqw] w-full cursor-pointer items-center justify-between rounded-[2.2cqw] border-[0.3cqw] border-[#c8963e] bg-gradient-to-b from-[#fffaf0]/95 to-[#fdefd4]/92 px-[3.6cqw] text-left font-['Outfit',sans-serif] text-[3.75cqw] font-normal text-[#382319] shadow-[0_3px_10px_rgba(95,55,15,0.08),inset_0_1px_1px_rgba(255,255,255,0.85)] transition-colors hover:border-[#7a1624] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7a1624]"
                    >
                      <span>
                        {attending ? `${guests} ${guests === 1 ? 'Person' : 'Persons'}` : '0 Persons (Not Attending)'}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-[4.2cqw] w-[4.2cqw] text-[#6c111e] transition-transform ${guestMenuOpen ? 'rotate-180' : ''
                          }`}
                        strokeWidth={2}
                      />
                    </button>

                    <AnimatePresence>
                      {guestMenuOpen && attending && (
                        <motion.div
                          id="rsvp-guest-options"
                          role="listbox"
                          aria-label="Number of guests"
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 4 }}
                          className="absolute bottom-[calc(100%+1.2cqw)] left-0 right-0 z-30 max-h-[42cqw] overflow-y-auto rounded-[2cqw] border-[0.3cqw] border-[#c8963e] bg-[#fffaf0]/98 p-[1cqw] shadow-[0_12px_28px_rgba(44,24,16,0.28)] backdrop-blur-md"
                        >
                          {Array.from({ length: MAX_GUESTS }, (_, index) => index + 1).map((count) => {
                            const selected = guests === count;
                            return (
                              <button
                                key={count}
                                type="button"
                                role="option"
                                aria-selected={selected}
                                onClick={() => {
                                  setGuests(count);
                                  setGuestMenuOpen(false);
                                }}
                                className={`flex min-h-[7.5cqw] w-full cursor-pointer items-center justify-between rounded-[1.4cqw] px-[2.8cqw] py-[1cqw] text-left font-['Outfit',sans-serif] text-[3.5cqw] transition-colors ${selected
                                  ? 'bg-[#7a1624] font-semibold text-[#faf4e6] shadow-xs'
                                  : 'text-[#382319] hover:bg-[#f5e7c9]'
                                  }`}
                              >
                                <span>
                                  {count} {count === 1 ? 'Person' : 'Persons'}
                                </span>
                                {selected && <Check className="h-[3.5cqw] w-[3.5cqw] text-[#ebd196]" />}
                              </button>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Inline Validation Hint (compact fixed slot so procession is never pushed down) */}
                <div className="flex h-[4.6cqw] items-center justify-center">
                  {(state === 'missing' || state === 'failed') && (
                    <p role="alert" className="font-serif text-[3.1cqw] font-semibold italic text-[#7a1624]">
                      {state === 'failed'
                        ? 'Something went wrong. Please try again.'
                        : 'Please enter your full name to confirm.'}
                    </p>
                  )}
                </div>

                {/* 4. CONFIRM RSVP -> PILL WITH ORNAMENTAL GOLD WING FLOURISHES */}
                <div className="flex items-center justify-center gap-[1cqw]">
                  <PillWingFlourish side="left" />

                  <button
                    type="submit"
                    disabled={state === 'sending'}
                    className="group relative flex h-[10.8cqw] w-[62cqw] cursor-pointer items-center justify-center gap-[2.2cqw] overflow-hidden rounded-full border-[0.42cqw] border-[#e2b658] shadow-[0_8px_20px_rgba(79,11,21,0.34),0_0_0_0.25cqw_rgba(143,99,27,0.22),inset_0_1px_2px_rgba(255,232,182,0.5)] transition-transform active:scale-[0.98] disabled:opacity-65"
                    style={{
                      background: 'linear-gradient(180deg, #981829 0%, #760d1b 52%, #4a050f 100%)',
                    }}
                  >
                    <span className="relative font-['Cormorant_Garamond',serif] text-[5cqw] font-bold tracking-[0.02em] text-[#fff8ea]">
                      {state === 'sending' ? 'Confirming…' : 'Confirm RSVP'}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="relative h-[4.2cqw] w-[4.2cqw] text-[#fff8ea] transition-transform duration-200 group-hover:translate-x-[0.5cqw]"
                      strokeWidth={1.9}
                    />
                    <span
                      aria-hidden="true"
                      className="animate-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                    />
                  </button>

                  <PillWingFlourish side="right" />
                </div>
              </motion.form>
            ) : (
              /* Confirmation State + Family Contacts */
              <motion.div
                key="rsvp-sent"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-[4cqw] flex w-full flex-col items-center text-center"
              >
                <span className="flex h-[11cqw] w-[11cqw] items-center justify-center rounded-full border-[0.45cqw] border-[#145137] bg-[#fffaf0]/90 text-[#145137] shadow-sm">
                  <Check className="h-[5.5cqw] w-[5.5cqw]" strokeWidth={2.2} />
                </span>
                <h3 className="mt-[2.8cqw] font-['Playfair_Display',serif] text-[5.8cqw] font-bold italic text-[#6d0d1d]">
                  Thank You, {name.trim()}!
                </h3>
                <p className="tamil mt-[0.8cqw] text-[3.3cqw] font-semibold text-[#145137]">
                  நன்றி, உங்கள் வருகைக்கு!
                </p>
                <p className="mt-[1.8cqw] max-w-[74cqw] font-['Cormorant_Garamond',serif] text-[4cqw] font-semibold italic leading-snug text-[#4e1820]">
                  {attending
                    ? `We look forward to celebrating with you (${guests} ${guests === 1 ? 'Person' : 'Persons'}).`
                    : 'We will miss your presence. Thank you for your warm blessings.'}
                </p>

                <button
                  type="button"
                  onClick={() => setState('idle')}
                  className="mt-[3cqw] cursor-pointer font-label text-[2.5cqw] font-bold uppercase tracking-[0.2em] text-[#8f631b] underline-offset-4 hover:underline"
                >
                  Edit Response
                </button>

                {/* Quick Family Contacts on Confirmation View */}
                <div className="mt-[4.5cqw] w-full rounded-[2cqw] border-[0.28cqw] border-[#c8963e]/65 bg-[#fffaf0]/85 px-[3.2cqw] py-[2.4cqw]">
                  <p className="font-label text-[2.3cqw] font-bold uppercase tracking-[0.2em] text-[#6c111e]">
                    Family Contacts
                  </p>
                  <div className="mt-[1.6cqw] grid grid-cols-2 gap-[2.5cqw] text-left">
                    <div>
                      <p className="font-label text-[2cqw] font-bold uppercase tracking-wider text-[#6c111e]">
                        Groom&rsquo;s Side
                      </p>
                      <div className="mt-[0.8cqw] space-y-[0.7cqw]">
                        {CONTACTS.groom.map((c) => (
                          <a
                            key={c.name}
                            href={`tel:${c.phone.replace(/[^\d+]/g, '')}`}
                            className="flex items-center justify-between font-['Cormorant_Garamond',serif] text-[3.1cqw] font-bold text-[#382319] hover:text-[#7a1624]"
                          >
                            <span>{c.name}</span>
                            <span className="inline-flex items-center gap-[0.6cqw] text-[#145137]">
                              <Phone className="h-[2.3cqw] w-[2.3cqw]" />
                              {c.phone}
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="font-label text-[2cqw] font-bold uppercase tracking-wider text-[#145137]">
                        Bride&rsquo;s Side
                      </p>
                      <div className="mt-[0.8cqw] space-y-[0.7cqw]">
                        {CONTACTS.bride.map((c) => (
                          <a
                            key={c.name}
                            href={`tel:${c.phone.replace(/[^\d+]/g, '')}`}
                            className="flex items-center justify-between font-['Cormorant_Garamond',serif] text-[3.1cqw] font-bold text-[#382319] hover:text-[#145137]"
                          >
                            <span>{c.name}</span>
                            <span className="inline-flex items-center gap-[0.6cqw] text-[#6c111e]">
                              <Phone className="h-[2.3cqw] w-[2.3cqw]" />
                              {c.phone}
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
