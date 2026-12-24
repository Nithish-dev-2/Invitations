/**
 * Central editable configuration for Abhishek & Kanika's wedding invitation.
 * Update couple names, family details, wedding date/time, venue, dress code,
 * and guest-wish form copy in this single file.
 */

export const coupleConfig = {
  first: 'Abhishek',
  second: 'Kanika',
  audioUrl: 'audio/background.mp3?v=2',
}

export const openingCopy = {
  line1: 'You’re',
  line2: 'Invited',
  button: 'Open Invitation',
  waiting: 'Opening…',
}

export const familyCopy = {
  title: 'Our Families',
  invitation: ['With love, our parents invite you', 'to celebrate our wedding.'],
  firstParents: 'Meera & Rajesh Kapoor', // Sample only — replace before publishing.
  secondParents: 'Anita & Vikram Mehta', // Sample only — replace before publishing.
  parentLabel: (name: string) => name + '’s parents',
}
export type FamiliesCopy = typeof familyCopy

export const welcomeText = {
  title: ['A little light', 'for you'],
  cue: 'Tap the lantern',
  heading: 'Welcome',
  message: [
    ['Some of our happiest memories', 'already have you in them.'],
    ['As we begin this new chapter,', 'your presence, love and blessings', 'mean the world to us.'],
    ['We can’t wait to celebrate and make', 'one more unforgettable memory', 'together on our wedding day.'],
  ],
  closing: 'With love,',
}

// Replace the sample venue, address and pin before publishing.
export const eveningConfig = {
  venue: 'Rose Courtyard',
  address: 'Bhawani Singh Road, Rambagh Circle',
  city: 'Jaipur, Rajasthan 302005',
  directionsUrl: '', // Paste confirmed HTTPS maps URL, or leave blank to auto-build by venue/address.
  attire: 'Evening formal',
  palette: [
    { name: 'Midnight navy', hex: '#101C38' },
    { name: 'Dusty mauve', hex: '#985E70' },
    { name: 'Antique rose', hex: '#BC5D5D' },
    { name: 'Coral peach', hex: '#FB8A62' },
    { name: 'Champagne', hex: '#FFD097' },
  ],
}
export const eveningStops = [0, 3, 7.1] as const
export type EveningStep = 0 | 1 | 2
export type EveningConfig = typeof eveningConfig

export type LoveNote = { name: string; message: string }
export type StoredLoveNote = LoveNote & { id: string; createdAt?: string }
/**
 * Save the Date + Send Love copy (06-royal).
 * Keep `date` and `isoDate` in sync.
 *
 * Note: This is a static Vite site with no backend API wired yet.
 * Pass `onSendLove` into <WeddingJourney onSendLove={saveNote} /> to persist
 * wishes server-side (and `wishes` to hydrate shared wishes from your backend).
 * When omitted, new submissions are stored only in this browser's localStorage
 * alongside the sample placeholder wishes below.
 */
export const royalCopy = {
  title: 'Save the Date',
  weekday: 'Sunday',
  date: '14 February 2027', // Sample only.
  isoDate: '2027-02-14', // Sample only. Format: YYYY-MM-DD.
  time: '06:30 PM onwards', // Sample only.
  firstLine: 'Join us as we say “I do”',
  secondLine: 'and dance the night away.',
  names: `${coupleConfig.first} & ${coupleConfig.second}`,
  loveTitle: 'Send Love',
  nameLabel: 'Your name',
  messageLabel: 'Your message',
  cta: 'Send with Love',
  skip: 'Skip',
  sending: 'Sending…',
  invalid: 'Please fill in both fields.',
  retry: 'Couldn’t send. Please try again.',
  thanks: 'Thank You',
  sent: 'We’ll carry your words with us.',
  skipped: 'We’re so glad you’re part of our story.',
  closing: 'With love,',
  demo: 'Preview only · Saved on this device',
  continueLabel: 'Go to Send Love',
  wishesButton: 'Love Messages',
  wishesTitle: 'Love Messages',
  wishesSubtitle: 'Warm wishes from family & friends',
  wishesClose: 'Close messages',
}

// Sample placeholder wishes shown until a shared backend feeds live entries.
export const sampleWishes: StoredLoveNote[] = [
  {
    id: 'sample-1',
    name: 'Riya Sharma',
    message: 'Wishing you both a lifetime filled with laughter, love, and endless sunset adventures together!',
  },
  {
    id: 'sample-2',
    name: 'Arjun & Priya',
    message: 'So happy to celebrate this beautiful new chapter with you two. May your home always glow with joy.',
  },
  {
    id: 'sample-3',
    name: 'Neha Verma',
    message: 'Sending all my love and warmest blessings for a magical wedding and a wonderful life ahead!',
  },
]

export const farewellCopy = {
  heading: 'Thank You',
  lines: [
    'We’re so glad you’re part of our story.',
    'Thank you for your love, laughter, and blessings as we begin this new chapter.',
    'Your presence means more than words can say, and we’ll treasure these memories with you forever.',
  ],
  closing: 'With love,',
  names: `${coupleConfig.first} & ${coupleConfig.second}`,
}
