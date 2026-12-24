/*
  Every name, date, place and line of wording on the site lives here.
  Anything marked TODO is a placeholder still waiting for the couple's details.
*/

const IMG = '/invitation-18/Assests/cc';

export const COUPLE = {
  groom: { name: 'Clint' },
  bride: { name: 'Cynthy' },
  short: 'Clint & Cynthy',
};

export const MONOGRAM = `${IMG}/cc-monogram.png`;

export const BACKGROUNDS = {
  basilicaNight: `${IMG}/basilica-night.webp`,
  basilicaInterior: `${IMG}/basilica-interior.webp`,
  basilicaDome: `${IMG}/basilica-dome.webp`,
  budapest: `${IMG}/budapest-skyline.webp`,
};

/** Wedding day, used by the countdown and the save-the-date. */
export const WEDDING_DATE = '2026-12-23';
export const TIMEZONE = { name: 'Asia/Kolkata', offset: '+05:30' };
/** TODO: ceremony start time (24h, e.g. '10:30'). The countdown runs to midnight until this is set. */
export const CEREMONY_START: string | null = null;

export const VERSE = {
  text: 'The Lord has done great things for us, and we are filled with joy.',
  ref: 'Psalm 126:3',
};

export const WELCOME = {
  photo: { src: `${IMG}/photos/b10.webp`, alt: 'Clint and Cynthy seated beneath a floral arch with their CC monogram at their engagement' },
  message:
    "Welcome to our little corner of happiness! We're so glad you're here to share in our joy as we begin this beautiful new chapter together.",
};

export interface Person {
  name: string;
  /** e.g. 'Father of the groom', 'Best Man' */
  role: string;
  /** Optional photo path; the CC monogram stands in when empty. */
  photo?: string;
}

/** TODO: families' names and photos. */
export const FAMILIES: Record<'groom' | 'bride', { title: string; parents: string; members: Person[] }> = {
  groom: {
    title: "The Groom's Family",
    parents: "Mr. Groom's Father & Mrs. Groom's Mother",
    members: [
      { name: "Groom's Father", role: 'Father of the Groom' },
      { name: "Groom's Mother", role: 'Mother of the Groom' },
      { name: 'Best Man', role: 'Best Man' },
    ],
  },
  bride: {
    title: "The Bride's Family",
    parents: "Mr. Bride's Father & Mrs. Bride's Mother",
    members: [
      { name: "Bride's Father", role: 'Father of the Bride' },
      { name: "Bride's Mother", role: 'Mother of the Bride' },
      { name: 'Maid of Honour', role: 'Maid of Honour' },
    ],
  },
};

export interface Venue {
  kind: string;
  name: string;
  city: string;
  mapQuery: string;
}

export const VENUES: { wedding: Venue; reception: Venue } = {
  wedding: { kind: 'Holy Matrimony', name: "CSI St. John's Cathedral", city: 'Trichy', mapQuery: "CSI St. John's Cathedral, Tiruchirappalli" },
  reception: { kind: 'Reception', name: 'Crystal Convention Centre', city: 'Trichy', mapQuery: 'Crystal Convention Centre, Tiruchirappalli' },
};

export const mapLink = (v: Venue) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.mapQuery)}`;
export const mapEmbed = (v: Venue) => `https://www.google.com/maps?q=${encodeURIComponent(v.mapQuery)}&output=embed`;

export interface ItineraryEvent {
  title: string;
  /** TODO where null: shown as "Time to be announced". */
  time: string | null;
  venue: string;
  dressCode: string | null;
}

export interface ItineraryDay {
  label: string;
  date: string; // ISO
  title: string;
  events: ItineraryEvent[];
}

/** TODO: Day 1 date, venue and every time and dress code. */
export const ITINERARY: ItineraryDay[] = [
  {
    label: 'Day One',
    date: '2026-12-22',
    title: 'Pre-Wedding Celebration',
    events: [{ title: 'Pre-Wedding Celebration', time: null, venue: 'Venue to be announced', dressCode: null }],
  },
  {
    label: 'Day Two',
    date: '2026-12-23',
    title: 'The Wedding Day',
    events: [
      { title: 'Holy Matrimony', time: null, venue: `${VENUES.wedding.name}, ${VENUES.wedding.city}`, dressCode: null },
      { title: 'Reception', time: null, venue: `${VENUES.reception.name}, ${VENUES.reception.city}`, dressCode: null },
    ],
  },
];

export interface StoryChapter {
  date: string;
  title: string;
  text: string;
  photo: { src: string; alt: string };
}

/** TODO: the couple's own words for each chapter. */
export const STORY: StoryChapter[] = [
  {
    date: 'Where it began',
    title: 'Two paths, one story',
    text: 'What started as a simple hello slowly became the friendship we could not imagine life without.',
    photo: { src: `${IMG}/photos/b11.webp`, alt: 'Clint and Cynthy smiling together outdoors' },
  },
  {
    date: '08 · 04 · 2026',
    title: 'Our Engagement',
    text: 'Surrounded by family and blessings, we made a promise to walk the rest of our lives together.',
    photo: { src: `${IMG}/photos/b16.webp`, alt: 'Clint placing the engagement ring on Cynthy' },
  },
  {
    date: 'Budapest',
    title: 'Memories by the Danube',
    text: "Golden evenings beneath St. Stephen's Basilica and quiet walks by the river — a city that will always hold a piece of our hearts.",
    photo: { src: `${IMG}/photos/b14.webp`, alt: "Clint and Cynthy in front of St. Stephen's Basilica lit up at night" },
  },
  {
    date: '23 · 12 · 2026',
    title: 'Forever Begins',
    text: 'And now, with grateful hearts, we say “I do” — and we would love for you to be there.',
    photo: { src: `${IMG}/photos/b22.webp`, alt: 'Clint and Cynthy holding hands on the beach' },
  },
];

export interface Photo {
  src: string;
  alt: string;
}

const p = (n: number, alt: string): Photo => ({ src: `${IMG}/photos/b${n}.webp`, alt });

export const GALLERY: { key: string; label: string; photos: Photo[] }[] = [
  {
    key: 'engagement',
    label: 'Engagement',
    photos: [
      p(10, 'Seated beneath the floral arch with the CC monogram'),
      p(8, 'Standing beside the engagement welcome sign'),
      p(16, 'The ring ceremony'),
      p(19, 'A selfie beside the welcome sign'),
      p(20, 'Cynthy pointing to their names on the sign'),
      p(12, 'A happy selfie at the engagement'),
      p(21, 'Together in front of golden rings and flowers'),
    ],
  },
  {
    key: 'prewedding',
    label: 'Pre-Wedding',
    photos: [
      p(22, 'Holding hands on the beach'),
      p(9, 'Walking along the shore'),
      p(25, 'Laughing together on the sand'),
      p(7, 'A selfie on a palm-lined path'),
      p(11, 'Smiling together outdoors'),
    ],
  },
  {
    key: 'budapest',
    label: 'Budapest',
    photos: [
      p(14, "In front of St. Stephen's Basilica at night"),
      p(6, 'By the Danube at dusk'),
      p(18, 'An evening river cruise'),
      p(24, 'Bundled up by the lit Parliament'),
      p(13, 'Before the stained-glass windows'),
      p(17, 'At a great wooden door'),
      p(15, 'In a sunny castle garden'),
      p(23, 'Beside an old stone church'),
    ],
  },
];

export const CLOSING = {
  photo: p(22, 'Clint and Cynthy holding hands on the beach at sunset'),
  message: 'Thank you for being part of our story. Your love, prayers and presence mean the world to us.',
};

/** TODO: the couple's questions and answers. */
export const FAQS: { q: string; a: string }[] = [
  { q: 'What is the dress code?', a: 'We will share the dress code for each event here soon.' },
  { q: 'Is there parking at the venues?', a: 'Parking details for the cathedral and the reception will be added here shortly.' },
  { q: 'What time should I arrive?', a: 'Please see the itinerary above — we will confirm exact timings closer to the day.' },
];

/** TODO: UPI ID and QR image path (e.g. '/invitation-18/Assests/cc/upi-qr.webp'). */
export const REGISTRY = {
  upiId: '',
  payeeName: 'Clint & Cynthy',
  qr: '',
};

/**
 * Replies and wishes go to a Google Apps Script web app (see RSVP-SETUP.md).
 * Leave empty to keep the forms working on the page without saving anywhere.
 */
export const RSVP = { endpoint: '' };
