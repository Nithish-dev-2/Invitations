/**
 * weddingDetails.ts
 * Canonical source of truth for Invitation 23 — Noah & Grace.
 */

export interface PalaceCeremony {
  id: 'soiree' | 'matrimony' | 'reception';
  eyebrow: string;
  title: string;
  dateLabel: string;
  dateISO: string;
  timeRange: string;
  venueName: string;
  venueAddress: string;
  attireNote: string;
  mapUrl: string;
  calendarUrl: string;
}

export interface PaletteSwatch {
  name: string;
  hex: string;
}

export const WEDDING_DETAILS = {
  couple: {
    groomName: 'Noah',
    brideName: 'Grace',
    displayPair: 'Noah & Grace',
    monogram: 'N & G',
    hashtag: '#NoahAndGrace',
  },
  opening: {
    titleScript: "You're invited.",
    subtitle: 'TO OUR WEDDING.',
    pullPrompt: 'PULL\nTO\nOPEN',
    releasePrompt: 'RELEASE\nTO\nOPEN',
  },
  hero: {
    invitedLabel: 'YOU’RE INVITED',
    subPrefix: 'TO THE WEDDING OF',
    groomName: 'Noah',
    brideName: 'Grace',
    faithLine: 'A celebration of love, faith & forever',
    scrollCta: 'Begin Our Celebration',
  },
  welcome: {
    eyebrow: 'Lake Pichola Terrace · Udaipur',
    heading: 'United in Grace, Love & Devotion',
    paragraphs: [
      'Walking hand in hand beneath vaulted marble arches and twilight waters, our hearts overflow with gratitude to God and to every loved one who walks alongside us.',
      'We joyfully invite you to join our families for two unforgettable days of prayer, music, and lakeside celebration as we covenant our lives together.',
    ],
    scriptureQuote:
      '“Above all, clothe yourselves with love, which binds us all together in perfect harmony.” — Colossians 3:14',
    signOff: 'With grateful hearts, Noah & Grace',
  },
  families: {
    eyebrow: 'With the Blessings of Our Parents',
    heading: 'Two Families, One Covenant',
    groom: {
      role: 'Son of',
      names: 'David & Sarah Mitchell',
      city: 'Bengaluru, Karnataka',
    },
    bride: {
      role: 'Daughter of',
      names: 'Thomas & Miriam Jacob',
      city: 'Kochi & Udaipur',
    },
    verse:
      'May the Lord who brought our paths together beneath one horizon guard our home in peace, steadfast kindness, and joy.',
  },
  weddingDateISO: '2027-05-16T16:30:00+05:30',
  dateDisplay: {
    dayOfWeek: 'Sunday',
    dayNumber: '16',
    monthYear: 'May 2027',
    timeLabel: '4:30 PM',
    weekendLabel: 'May 15 – 16, 2027 · Lake Pichola',
    calendarUrl:
      'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Noah+%26+Grace+%E2%80%94+Holy+Matrimony+%26+Terrace+Reception&dates=20270516T110000Z/20270516T163000Z&details=Nuptial+Service+%26+Sunset+Lakeside+Terrace+Reception+for+Noah+%26+Grace.&location=Lake+Pichola+Palace+Terrace%2C+Udaipur%2C+Rajasthan',
  },
  ceremonies: [
    {
      id: 'soiree',
      eyebrow: 'Day 1 · Twilight Welcome',
      title: 'Lantern Courtyard Choir & Soirée',
      dateLabel: 'Saturday, May 15, 2027',
      dateISO: '2027-05-15T18:30:00+05:30',
      timeRange: '6:30 PM – 10:00 PM',
      venueName: 'Bougainvillea Palace Lawn',
      venueAddress: 'City Palace Waterfront, Udaipur, Rajasthan 313001',
      attireNote: 'Soft pastel linens, blush silk & summery formal wear',
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=City+Palace+Udaipur+Rajasthan',
      calendarUrl:
        'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Noah+%26+Grace+%E2%80%94+Welcome+Lantern+Soiree&dates=20270515T130000Z/20270515T163000Z&details=Acoustic+choir%2C+hymns+%26+welcome+dinner+under+the+palace+lanterns.&location=City+Palace%2C+Udaipur%2C+Rajasthan',
    },
    {
      id: 'matrimony',
      eyebrow: 'Day 2 · Sacred Vows',
      title: 'Holy Matrimony & Nuptial Mass',
      dateLabel: 'Sunday, May 16, 2027',
      dateISO: '2027-05-16T16:30:00+05:30',
      timeRange: '4:30 PM – 6:00 PM',
      venueName: 'Lakeside Stone Chapel Pavilion',
      venueAddress: 'Lake Pichola Promenade, Udaipur, Rajasthan 313001',
      attireNote: 'Formal ivory, navy tailoring & pastel floral hues',
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=Lake+Pichola+Udaipur+Rajasthan',
      calendarUrl:
        'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Noah+%26+Grace+%E2%80%94+Holy+Matrimony&dates=20270516T110000Z/20270516T123000Z&details=Sacred+marriage+covenant+and+choral+blessing.&location=Lake+Pichola%2C+Udaipur%2C+Rajasthan',
    },
    {
      id: 'reception',
      eyebrow: 'Day 2 · Sunset Celebration',
      title: 'Grand Marble Terrace Reception',
      dateLabel: 'Sunday, May 16, 2027',
      dateISO: '2027-05-16T18:30:00+05:30',
      timeRange: '6:30 PM – 11:00 PM',
      venueName: 'Dreamy Sunset Palace Terrace',
      venueAddress: 'Jagmandir & Bansi Ghat Waterside, Udaipur',
      attireNote: 'Twilight navy suits, champagne lace & bougainvillea rose',
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=Jagmandir+Island+Palace+Udaipur',
      calendarUrl:
        'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Noah+%26+Grace+%E2%80%94+Lakeside+Terrace+Reception&dates=20270516T130000Z/20270516T173000Z&details=Sunset+toasts%2C+first+dance+%26+candlelit+banquet+by+the+lake.&location=Jagmandir+Island+Palace%2C+Udaipur',
    },
  ] satisfies PalaceCeremony[],
  venue: {
    eyebrow: 'Venue & Arrival',
    title: 'Lake Pichola Palace Terrace',
    jettyNote:
      'Electric heritage boats depart every 15 minutes from Bansi Ghat Jetty to the marble terrace steps ahead of each service.',
    dressTitle: 'Terrace Sunset Palette',
    dressNote:
      'We invite you to dress in midnight navy, Chantilly ivory, bougainvillea pink, warm marble stone, and burnished gold.',
    swatches: [
      { name: 'Midnight Navy', hex: '#253263' },
      { name: 'Chantilly Ivory', hex: '#f8f0e4' },
      { name: 'Bougainvillea', hex: '#e25b8c' },
      { name: 'Blush Silk', hex: '#f7bfd2' },
      { name: 'Lantern Gold', hex: '#e0ae52' },
    ] satisfies PaletteSwatch[],
  },
  rsvp: {
    eyebrow: 'Kindly Respond',
    title: 'Share in Our Joy',
    subtitle: 'Kindly confirm your attendance & travel notes by April 15, 2027.',
    maxGuests: 6,
  },
  closing: {
    eyebrow: 'Love, Faith & Forever',
    message:
      'Thank you for praying over our union and traveling beside us to celebrate beneath the palace sunset.',
    signOff: 'With Love & Grace, Noah & Grace',
  },
} as const;
