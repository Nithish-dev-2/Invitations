/**
 * Master wedding invitation wording, couple names, and scheduled events.
 * Update couple details or event schedule here; downstream sections read from this source.
 */

export const invitation = {
  groom: 'Karrthik',
  join: '&',
  bride: 'Kirbantnie',
  blessing: 'With the blessings of Lord Ganesha',
  families: 'and our families,',
  invitation: 'we request the honour',
  presence: 'of your presence at the wedding of',
  occasion: 'Wedding Ceremony & Dinner',
};

const { groom, bride, join, occasion } = invitation;
export const names = `${groom} ${join} ${bride}`;

export const celebrations = {
  title: 'Our Celebrations',
  subtitle: 'A story in four chapters',
  explore: 'Scroll to explore',
};

/** Local calendar dates (`YYYY-MM-DD`) and 24-hour times (`HH:mm`) in Penang (+08:00). */
export type EventInfo = {
  id: 'ceremony' | 'reception';
  chapter: number;
  title: string;
  date: string;
  start: string;
  end: string;
  venue: string;
  address: readonly [string, string];
  mapUrl: string;
  artworkAlt: string;
};

export const weddingEvents: readonly EventInfo[] = [
  {
    id: 'ceremony',
    chapter: 1,
    title: 'Wedding Ceremony',
    date: '2027-02-12',
    start: '17:00',
    end: '19:30',
    venue: 'Ramakrishna Ashrama Penang',
    address: ['37, Jalan Scotland, 10450 George Town,', 'Pulau Pinang, Malaysia'],
    mapUrl: '',
    artworkAlt: 'The golden dome, flower garlands and brass oil lamps at the wedding entrance.',
  },
  {
    id: 'reception',
    chapter: 2,
    title: 'Reception Dinner',
    date: '2027-02-13',
    start: '18:30',
    end: '23:00',
    venue: 'Penang Chinese Town Hall',
    address: ['22, Jalan Masjid Kapitan Keling,', '10200 George Town, Pulau Pinang, Malaysia'],
    mapUrl: '',
    artworkAlt: 'Lit windows and red columns of the town hall at dusk beneath a crescent moon.',
  },
];

export const eventLabels = {
  map: 'View on Map',
  replay: 'Replay',
  chapter: 'Chapter',
  timeSeparator: ' – ',
  utcOffset: '+08:00',
};

export const page = {
  title: `${names} | ${celebrations.title}`,
  description: `${groom} and ${bride} invite you to their ${occasion}.`,
};

export const labels = {
  invitation: 'Wedding invitation',
  replayInvitation: 'Replay wedding invitation',
  replayCelebrations: `Replay ${celebrations.title}`,
  portrait: `A front-facing portrait of ${groom} and ${bride} framed by pink flowers and two peacocks.`,
  playMusic: 'Play music',
  pauseMusic: 'Pause music',
  musicError: 'Music unavailable',
};
