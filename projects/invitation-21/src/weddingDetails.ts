/**
 * weddingDetails.ts
 * Canonical source of truth for Invitation 21 (J. Luke Fernando & S. Esther Philominal).
 * All client-provided names, parents, ceremonies, times, and venues are marked here
 * so subsequent sections can consume them directly.
 */

export interface ParentPair {
  father: string;
  mother: string;
  formatted: string;
}

export interface CeremonyEvent {
  id: 'reception' | 'marriage';
  title: string;
  dateLabel: string;
  shortDateLabel: string;
  timeLabel: string;
  timePeriod: string;
  venueName: string;
  venueLocality: string;
  fullAddress: string;
  mapQuery: string;
  /** Optional ISO timestamp once the client confirms the year (kept clean for future sections). */
  notes?: string;
}

export interface OpeningPlaqueCopy {
  familyIntroLines: [string, string];
  requestLines: [string, string];
  celebrationLines: [string, string];
  scriptTitleLines: [string, string];
  tapPromptLines: [string, string];
  sealAriaLabel: string;
}

export interface HeroSectionCopy {
  familyIntroLines: [string, string];
  invitationLines: [string, string];
}

export interface FamiliesSectionCopy {
  eyebrow: string;
  heading: string;
  blessingLines: [string, string];
  groomRoleLabel: string;
  groomRelationLabel: string;
  brideRoleLabel: string;
  brideRelationLabel: string;
}

export interface JourneyChapter {
  chapterLabel: string;
  title: string;
  descriptionLines: [string, string];
  /** Container-relative coordinates matching the dark velvet top pill tab of journey-ribbon-bg.webp */
  badgeBox: {
    left: string;
    width: string;
    top: string;
    height: string;
  };
  /** Container-relative coordinates matching inner flat cream zones of journey-ribbon-bg.webp */
  box: {
    left: string;
    width: string;
    top: string;
    height: string;
  };
  alignSide: 'left' | 'right';
}

export interface JourneySectionCopy {
  eyebrow: string;
  heading: string;
  leadLine: string;
  subLines: [string, string];
  chapters: JourneyChapter[];
}

export interface ReceptionSectionCopy {
  eyebrow: string;
  heading: string;
  sentimentLines: [string, string];
  dateLabel: string;
  timeRangeLabel: string;
  venueName: string;
  addressLines: [string, string, string];
  mapUrl: string;
}

export interface MarriageSectionCopy {
  crestKicker: string;
  crestTitle: string;
  dateLabel: string;
  timeCaption: string;
  timeValue: string;
  venueCaption: string;
  venueName: string;
  localityLine: string;
  mapUrl: string;
  directionsUrl: string;
  directionButtonLabel: string;
  calendarUrl: string;
  calendarButtonLabel: string;
}

const buildUpcomingMarriageCalendarUrl = (): string => {
  const now = new Date();
  const year =
    now.getMonth() > 1 || (now.getMonth() === 1 && now.getDate() > 8)
      ? now.getFullYear() + 1
      : now.getFullYear();
  // 11:00 AM - 12:00 PM IST == 05:30Z - 06:30Z
  const dates = `${year}0208T053000Z/${year}0208T063000Z`;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: 'Marriage Ceremony — J. Luke Fernando & S. Esther Philominal',
    dates,
    details:
      'Join us in prayer and celebration for the Marriage Ceremony of J. Luke Fernando & S. Esther Philominal at Peter & Paul Church (11:00 AM to 12:00 PM).',
    location: 'Peter & Paul Church, R.C. Chattipati, Omalur, Salem, Tamil Nadu',
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
};

export interface ThankYouSectionCopy {
  eyebrow: string;
  heading: string;
  gratitudeLines: [string, string];
  calendarEyebrow: string;
  calendarMonth: string;
  calendarYear: string;
  signOffLabel: string;
  coupleSignature: string;
  backToTopLabel: string;
  footerHashtag: string;
  footerTagline: string;
  footerSubline: string;
}

export interface WeddingDetails {
  couple: {
    groomFullName: string;
    brideFullName: string;
    groomDisplayName: string;
    brideDisplayName: string;
    displayPair: string;
  };
  parents: {
    groom: ParentPair;
    bride: ParentPair;
  };
  events: {
    reception: CeremonyEvent;
    marriage: CeremonyEvent;
  };
  opening: OpeningPlaqueCopy;
  hero: HeroSectionCopy;
  families: FamiliesSectionCopy;
  journey: JourneySectionCopy;
  reception: ReceptionSectionCopy;
  marriage: MarriageSectionCopy;
  thankYou: ThankYouSectionCopy;
  assets: {
    openingPlaqueBg: string;
    openingWaxSeal: string;
    heroChapelBg: string;
    familiesArchBg: string;
    journeyBg: string;
    journeyCardsOverlay: string;
    receptionBg: string;
    marriageSanctuaryBg: string;
    marriageCrest: string;
    marriageSprig: string;
    thankYouBg: string;
    music: string;
  };
}

export const WEDDING_DETAILS: WeddingDetails = {
  couple: {
    groomFullName: 'J. Luke Fernando',
    brideFullName: 'S. Esther Philominal',
    groomDisplayName: 'Luke Fernando',
    brideDisplayName: 'Esther Philominal',
    displayPair: 'J. Luke Fernando & S. Esther Philominal',
  },
  parents: {
    groom: {
      father: 'A. Julian Raj',
      mother: 'S. Agustha Mary',
      formatted: 'A. Julian Raj & S. Agustha Mary',
    },
    bride: {
      father: 'S. Sagayanathan',
      mother: 'S. Amalorpava Mary',
      formatted: 'S. Sagayanathan & S. Amalorpava Mary',
    },
  },
  events: {
    reception: {
      id: 'reception',
      title: 'Reception',
      dateLabel: 'February 7',
      shortDateLabel: 'Feb 7',
      timeLabel: '7:30 PM – 9:00 PM',
      timePeriod: 'Evening',
      venueName: 'Police Community Hall',
      venueLocality: 'Omalur, Tamil Nadu',
      fullAddress:
        '22A6-1, Mettur Main Rd, near Rathana Mahal Thirumana Mandapam, Kurinji Nagar, Omalur, Tamil Nadu 636455',
      mapQuery:
        'Police Community Hall, 22A6-1, Mettur Main Rd, near Rathana Mahal Thirumana Mandapam, Kurinji Nagar, Omalur, Tamil Nadu 636455',
    },
    marriage: {
      id: 'marriage',
      title: 'Marriage',
      dateLabel: 'February 8',
      shortDateLabel: 'Feb 8',
      timeLabel: '11:00 AM – 12:00 PM',
      timePeriod: 'Morning',
      venueName: 'Peter & Paul Church',
      venueLocality: 'R.C. Chattipati, Omalur, Salem Dt.',
      fullAddress: 'Peter & Paul Church, R.C. Chattipati, Omalur, Salem Dt., Tamil Nadu',
      mapQuery: 'Peter & Paul Church, R.C. Chattipati, Omalur, Salem, Tamil Nadu',
    },
  },
  opening: {
    familyIntroLines: ['TOGETHER WITH', 'THEIR FAMILIES'],
    requestLines: ['REQUEST THE HONOUR', 'OF YOUR PRESENCE'],
    celebrationLines: ['AT THE CELEBRATION', 'OF THEIR'],
    scriptTitleLines: ['Wedding', 'Invitation'],
    tapPromptLines: ['TAP THE SEAL', 'TO OPEN'],
    sealAriaLabel:
      'Tap the burgundy wax seal to open the wedding invitation for J. Luke Fernando and S. Esther Philominal',
  },
  hero: {
    familyIntroLines: ['TOGETHER WITH', 'OUR FAMILIES'],
    invitationLines: ['WE JOYFULLY INVITE YOU', 'TO THE CELEBRATION OF OUR'],
  },
  families: {
    eyebrow: 'OUR FAMILIES',
    heading: 'Two Families, One Blessing',
    blessingLines: [
      'Raised in faith and surrounded by love,',
      'we begin with our parents’ blessings.',
    ],
    groomRoleLabel: 'THE GROOM',
    groomRelationLabel: 'Beloved son of',
    brideRoleLabel: 'THE BRIDE',
    brideRelationLabel: 'Beloved daughter of',
  },
  journey: {
    eyebrow: 'OUR JOURNEY',
    heading: 'A Story of Us',
    leadLine: 'Different days, same grace.',
    subLines: ['A journey filled with faith,', 'friendship and so much love.'],
    chapters: [
      {
        chapterLabel: 'CHAPTER 01',
        title: 'First Conversation',
        descriptionLines: ['A simple hello that changed', 'everything.'],
        badgeBox: { left: '39.96%', width: '32.52%', top: '29.67%', height: '2.81%' },
        box: { left: '29.2%', width: '54.4%', top: '33.1%', height: '11.2%' },
        alignSide: 'left',
      },
      {
        chapterLabel: 'CHAPTER 02',
        title: 'Growing Together',
        descriptionLines: ['Friendship grew into love,', 'with faith guiding every step.'],
        badgeBox: { left: '40.06%', width: '32.52%', top: '49.82%', height: '2.81%' },
        box: { left: '29.2%', width: '54.4%', top: '53.2%', height: '11.2%' },
        alignSide: 'right',
      },
      {
        chapterLabel: 'CHAPTER 03',
        title: 'A Beautiful Today',
        descriptionLines: ['With grateful hearts, we begin', 'our forever.'],
        badgeBox: { left: '40.38%', width: '31.99%', top: '69.32%', height: '3.05%' },
        box: { left: '29.6%', width: '54.0%', top: '72.9%', height: '11.6%' },
        alignSide: 'left',
      },
    ],
  },
  reception: {
    eyebrow: 'AN EVENING OF CELEBRATION',
    heading: 'Reception',
    sentimentLines: ['An evening to celebrate our new', 'beginning with the people we love.'],
    dateLabel: 'Feb 7',
    timeRangeLabel: '( 7.30 PM to 9.00 PM )',
    venueName: 'Police Community Hall',
    addressLines: [
      '22A6-1, Mettur Main Rd, near Rathana Mahal',
      'Thirumana mandapam, Kurinji Nagar,',
      'Omalur, Tamil Nadu 636455',
    ],
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Police+Community+Hall,+22A6-1,+Mettur+Main+Rd,+Kurinji+Nagar,+Omalur,+Tamil+Nadu+636455',
  },
  marriage: {
    crestKicker: 'THE',
    crestTitle: 'Marriage Ceremony',
    dateLabel: 'Feb 8',
    timeCaption: 'Marriage Time',
    timeValue: '11 AM to 12 PM',
    venueCaption: 'Marriage Venue',
    venueName: 'Peter & Paul Church',
    localityLine: '( R.C. Chattipati, Omalur, Salem Dt. )',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Peter+%26+Paul+Church,+R.C.+Chattipati,+Omalur,+Salem,+Tamil+Nadu',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Peter+%26+Paul+Church,+R.C.+Chattipati,+Omalur,+Salem,+Tamil+Nadu',
    directionButtonLabel: 'VIEW DIRECTION',
    calendarUrl: buildUpcomingMarriageCalendarUrl(),
    calendarButtonLabel: 'ADD TO CALENDAR',
  },
  thankYou: {
    eyebrow: 'WITH GRATEFUL HEARTS',
    heading: 'Thank You',
    gratitudeLines: [
      'Your love, prayers, and presence',
      'mean the world as we begin in Christ.',
    ],
    calendarEyebrow: 'SAVE THE DATE',
    calendarMonth: 'February',
    calendarYear: '2027',
    signOffLabel: 'WITH LOVE & BLESSINGS',
    coupleSignature: 'Luke Fernando & Esther Philominal',
    backToTopLabel: 'Back to Top',
    footerHashtag: '#LukeAndEsther',
    footerTagline: 'With Love & Prayers',
    footerSubline: 'With Gratitude • Omalur, Salem',
  },
  assets: {
    openingPlaqueBg: '/invitation-21/assets/gothic-plaque-opening.webp',
    openingWaxSeal: '/invitation-21/assets/burgundy-wax-seal.webp',
    heroChapelBg: '/invitation-21/assets/bougainvillea-chapel-hero.webp',
    familiesArchBg: '/invitation-21/assets/families-arch-frame.webp',
    journeyBg: '/invitation-21/assets/journey-ribbon-bg.webp',
    journeyCardsOverlay: '/invitation-21/assets/journey-linked-cards.webp',
    receptionBg: '/invitation-21/assets/reception-template-bg.webp',
    marriageSanctuaryBg: '/invitation-21/assets/marriage-sanctuary-bg.webp',
    marriageCrest: '/invitation-21/assets/marriage-parchment-crest.webp',
    marriageSprig: '/invitation-21/assets/marriage-floral-sprig.webp',
    thankYouBg: '/invitation-21/assets/thank-you-sanctuary-bg.webp',
    music: '/invitation-21/assets/sentimental-marriage-music.mp3',
  },
};

export const mapLink = (event: CeremonyEvent): string =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.mapQuery)}`;
