export interface GalleryPhoto {
  src: string;
  alt: string;
  cropPosition: string;
}

export interface WeddingDetails {
  groomName: string;
  brideName: string;
  invitedHeading: string;
  invitedSubheading: string;
  openButtonLabel: string;
  hero: {
    welcomeLabel: string;
    eyebrow: string;
    familyLine: string;
    weddingDateISO: string;
  };
  letter: {
    eyebrow: string;
    titlePrimary: string;
    titleJoiner: string;
    titleSecondary: string;
    messageLines: string[];
  };
  saveTheDate: {
    eyebrow: string;
    heading: string;
    subtitleLines: [string, string];
    weekday: string;
    fullDateLabel: string;
    timeLabel: string;
    venueLines: [string, string];
    venueCity: string;
    day: string;
    month: string;
    year: string;
    buttonLabel: string;
    savedLabel: string;
    mapButtonLabel: string;
    mapUrl: string;
    calendarTitle: string;
    calendarDescription: string;
    calendarLocation: string;
    calendarStart: string;
    calendarEnd: string;
  };
  gallery: {
    heading: string;
    subheading: string;
    photos: GalleryPhoto[];
  };
  thankYou: {
    heading: string;
    stanzaOne: string[];
    stanzaTwo: string[];
    signOffPrefix: string;
    closingLine: string;
    closingLines: [string, string];
  };
  assets: {
    openingBg: string;
    heroBg: string;
    letterBg: string;
    courtyardBg: string;
    calendarStack: string;
    galleryBg: string;
    thankYouBg: string;
    music: string;
  };
}

export const WEDDING_DETAILS: WeddingDetails = {
  groomName: 'Karthik',
  brideName: 'Meera',
  invitedHeading: "YOU'RE INVITED",
  invitedSubheading: 'to the wedding of',
  openButtonLabel: 'Open Invitation',
  hero: {
    welcomeLabel: 'Welcome Everyone',
    eyebrow: 'TO THE WEDDING OF',
    familyLine: 'Our families have saved you a seat.',
    weddingDateISO: '2026-12-22T19:22:00+05:30',
  },
  letter: {
    eyebrow: 'TO OUR DEAREST',
    titlePrimary: 'Family',
    titleJoiner: '&',
    titleSecondary: 'Friends',
    messageLines: [
      'Some moments become memories',
      'because of the people who share them.',
      'As we begin this new chapter,',
      'your presence would make',
      'our celebration complete.',
    ],
  },
  saveTheDate: {
    eyebrow: 'WE ARE GETTING MARRIED',
    heading: 'Save the Date',
    subtitleLines: ['Join us as we begin', 'a new chapter together'],
    weekday: 'Wednesday,',
    fullDateLabel: '10 March 2027',
    timeLabel: '10:15 AM – 12:01 PM',
    venueLines: ['Mayor Ramanathan', 'Chettiar Hall'],
    venueCity: 'R.A. Puram, Chennai',
    day: '10',
    month: 'MAR',
    year: '2027',
    buttonLabel: 'Add to Calendar',
    savedLabel: 'Saved to Calendar',
    mapButtonLabel: 'View on Map',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Mayor+Ramanathan+Chettiar+Hall,+R.A.+Puram,+Chennai',
    calendarTitle: 'Wedding of Karthik & Meera',
    calendarDescription:
      'Join our families to celebrate the wedding of Karthik & Meera at Mayor Ramanathan Chettiar Hall, R.A. Puram, Chennai.',
    calendarLocation: 'Mayor Ramanathan Chettiar Hall, R.A. Puram, Chennai',
    calendarStart: '20270310T101500',
    calendarEnd: '20270310T120100',
  },
  gallery: {
    heading: 'Our Gallery',
    subheading: 'Our story, frame by frame.',
    photos: [
      {
        src: '/invitation-20/assets/gallery-photo-1.webp',
        alt: 'Karthik and Meera smiling together with an acoustic guitar on a wooden dock by golden sunset waters',
        cropPosition: '50% 68%',
      },
      {
        src: '/invitation-20/assets/gallery-photo-2.webp',
        alt: 'Painted golden evening portrait of Karthik and Meera seated together facing a warm city skyline',
        cropPosition: '50% 62%',
      },
      {
        src: '/invitation-20/assets/gallery-photo-3.webp',
        alt: 'Warm silhouettes of Karthik and Meera watching the glowing orange sunset over the sea',
        cropPosition: '50% 80%',
      },
      {
        src: '/invitation-20/assets/gallery-photo-4.webp',
        alt: 'Editorial portrait of Karthik and Meera seated close against a deep crimson backdrop',
        cropPosition: '50% 54%',
      },
      {
        src: '/invitation-20/assets/gallery-photo-5.webp',
        alt: 'Candid motion-blurred closeup of Karthik and Meera walking hand in hand together',
        cropPosition: '50% 48%',
      },
      {
        src: '/invitation-20/assets/gallery-photo-6.webp',
        alt: 'Karthik and Meera running hand in hand across a sunlit golden meadow',
        cropPosition: '50% 50%',
      },
    ],
  },
  thankYou: {
    heading: 'Thank You',
    stanzaOne: [
      'For being a part of our journey,',
      'for your warmth, blessings and love.',
    ],
    stanzaTwo: [
      'Your presence made our celebration',
      'truly special.',
    ],
    signOffPrefix: 'With love,',
    closingLine: 'Looking forward to celebrating more special moments with you.',
    closingLines: [
      'Looking forward to',
      'celebrating more special moments with you.',
    ],
  },
  assets: {
    openingBg: '/invitation-20/assets/warm-tamil-village-wedding-scene.webp',
    heroBg: '/invitation-20/assets/garlanded-house-hero-bg.webp',
    letterBg: '/invitation-20/assets/vintage-letter-invitation.webp',
    courtyardBg: '/invitation-20/assets/courtyard-serenade-bg.webp',
    calendarStack: '/invitation-20/assets/vintage-hanging-calendar.webp',
    galleryBg: '/invitation-20/assets/gallery-wall-bg.webp',
    thankYouBg: '/invitation-20/assets/thank-you-ambassador-bg.webp',
    music: '/invitation-20/assets/aaha-kalyanam-instrumental.mp3',
  },
};
