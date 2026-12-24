/**
 * weddingDetails.ts
 * Canonical source of truth for Invitation 22 — Arjun & Meera.
 * Update placeholder dates, parent names, venues, and timings below as needed.
 */

export interface CeremonyDetail {
  id: 'sangeet' | 'muhurtham';
  eyebrow: string;
  title: string;
  dateLabel: string;
  dateISO: string;
  timeRange: string;
  venueName: string;
  venueAddress: string;
  dressNote: string;
  mapUrl: string;
  calendarUrl: string;
}

export interface PaletteSwatch {
  name: string;
  hex: string;
}

export const WEDDING_DETAILS = {
  couple: {
    groomName: 'Arjun',
    brideName: 'Meera',
    displayPair: 'Arjun & Meera',
    hashtag: '#ArjunWedsMeera',
  },
  blessing: {
    invocation: 'With the Divine Grace of Shiva & Parvathy',
    eyebrow: 'Together With Their Families',
    headline: 'We Invite You to Celebrate Our Union',
    verse:
      'Where sunrise meets the quiet tide and sacred temple bells welcome a new dawn, join us as two hearts step hand in hand into forever.',
  },
  parents: {
    groom: {
      role: 'Son of',
      names: 'Raghavan & Lakshmi',
    },
    bride: {
      role: 'Daughter of',
      names: 'Subramanian & Kavitha',
    },
  },
  weddingDateISO: '2027-05-16T06:30:00+05:30',
  weddingDateDisplay: 'Sunday, May 16, 2027',
  weddingLocationSummary: 'Mahabalipuram Coast, Tamil Nadu',
  venue: {
    eyebrow: 'The Venue · Bengaluru',
    nameLine1: 'Windsong Estate',
    addressLines: [
      '42, Lotus Pavilion Road',
      'Sadashivanagar, Near Sankey Tank',
      'Bengaluru, Karnataka, India',
    ] as const,
    cityLabel: 'Bengaluru',
    ctaLabel: 'Get Directions',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Windsong+Estate+Wedding+Center+Sadashivanagar+Bengaluru+Karnataka+India',
  },
  ceremonies: [
    {
      id: 'sangeet',
      eyebrow: 'Evening by the Sea',
      title: 'Nalangu & Sunset Sangeet',
      dateLabel: 'Saturday, May 15, 2027',
      dateISO: '2027-05-15T18:30:00+05:30',
      timeRange: '6:30 PM – 10:00 PM',
      venueName: 'Bayfront Lawn Pavilion',
      venueAddress: 'East Coast Road, Mahabalipuram, Tamil Nadu 603104',
      dressNote: 'Breezy coastal pastels & festive florals',
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=Mahabalipuram+Beach+Resort+East+Coast+Road+Tamil+Nadu',
      calendarUrl:
        'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Arjun+%26+Meera+%E2%80%94+Nalangu+%26+Sunset+Sangeet&dates=20270515T130000Z/20270515T163000Z&details=Evening+celebrations+by+the+sea+for+Arjun+%26+Meera.&location=East+Coast+Road%2C+Mahabalipuram%2C+Tamil+Nadu',
    },
    {
      id: 'muhurtham',
      eyebrow: 'Sacred Sunrise Muhurtham',
      title: 'The Wedding Ceremony',
      dateLabel: 'Sunday, May 16, 2027',
      dateISO: '2027-05-16T06:30:00+05:30',
      timeRange: '6:30 AM – 8:00 AM',
      venueName: 'Shore Temple Courtyard Mandapam',
      venueAddress: 'Shore Temple Road, Mahabalipuram, Tamil Nadu 603104',
      dressNote: 'Coral silk, ivory weaves & brushed gold',
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=Shore+Temple+Mahabalipuram+Tamil+Nadu',
      calendarUrl:
        'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Arjun+%26+Meera+%E2%80%94+Wedding+Ceremony&dates=20270516T010000Z/20270516T023000Z&details=Sacred+Sunrise+Muhurtham+for+Arjun+%26+Meera+followed+by+Wedding+Sadhya.&location=Shore+Temple+Road%2C+Mahabalipuram%2C+Tamil+Nadu',
    },
  ] satisfies CeremonyDetail[],
  attire: {
    eyebrow: 'Coastal Palette & Attire',
    title: 'Sunrise Silks',
    description:
      'We warmly welcome traditional silks, airy linens, and soft coastal hues inspired by dawn on the shore.',
    swatches: [
      { name: 'Coral Silk', hex: '#d96850' },
      { name: 'Peach Sand', hex: '#f0c6aa' },
      { name: 'Sunrise Gold', hex: '#e4b565' },
      { name: 'Sea Turquoise', hex: '#1d6b73' },
      { name: 'Twilight Plum', hex: '#292036' },
    ] satisfies PaletteSwatch[],
  },
  rsvp: {
    eyebrow: 'Kindly Respond',
    title: 'Bless Us With Your Presence',
    subtitle: 'Please share your attendance & blessings by April 20, 2027.',
    maxGuests: 6,
  },
  closing: {
    eyebrow: 'Thank You',
    message: [
      'Your love and blessings mean the world to us.',
      'We can’t wait to celebrate with you.',
    ],
    signOff: 'With love,',
  },
} as const;
