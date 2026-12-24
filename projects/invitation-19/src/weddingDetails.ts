/*
  weddingDetails.ts — Complete bilingual (Tamil & English) content
  extracted verbatim from the couple's wedding invitation PDF.
*/

const IMG = '/invitation-19/assets/hk';

export const ASSETS = {
  logo: `${IMG}/hm-monogram.webp`,
  doorLeft: `${IMG}/door-left.webp`,
  doorRight: `${IMG}/door-right.webp`,
  archFrame: `${IMG}/arch-frame.webp`,
  opening: `${IMG}/opening.webp`,
  hero: `${IMG}/hero-mandapam.webp`,
  countdownPlaque: `${IMG}/countdown-plaque.webp`,
  message: `${IMG}/message.webp`,
  messageCouple: `${IMG}/message-couple.webp`,
  families: `${IMG}/families.webp`,
  familiesBg: `${IMG}/families-backdrop.webp`,
  familiesGroomCard: `${IMG}/families-card-groom.webp`,
  familiesBrideCard: `${IMG}/families-card-bride.webp`,
  details: `${IMG}/details-bg.webp`,
  hibiscusBranch: `${IMG}/hibiscus-branch.webp`,
  saptapadi: `${IMG}/saptapadi.webp`,
  rsvp: `${IMG}/rsvp.webp`,
  closing: `${IMG}/closing-meadow.webp`,
  preweddingBgTop: `${IMG}/prewedding-bg-top.webp`,
  preweddingBgMid: `${IMG}/prewedding-bg-mid.webp`,
  preweddingBgBot: `${IMG}/prewedding-bg-bot.webp`,
  preweddingCards: [
    `${IMG}/prewedding-card-1.webp`,
    `${IMG}/prewedding-card-2.webp`,
    `${IMG}/prewedding-card-3.webp`,
    `${IMG}/prewedding-card-4.webp`,
  ] as const,
};

export const COUPLE = {
  groom: {
    title: 'Mr.',
    name: 'Harikumar.S.K',
    shortName: 'Harikumar',
    nameTa: 'ஹரிகுமார்.செ',
    titleTa: 'திருவளர்செல்வன்',
    qualification: 'MBA',
    initialEn: 'H',
    initialTa: 'ஹ',
  },
  bride: {
    title: 'Dr.',
    name: 'Dr. Muvileswari.S.C',
    shortName: 'Dr. Muvileswari',
    nameTa: 'DR. முவிலேஸ்வரி.ச',
    titleTa: 'திருவளர்செல்வி',
    qualification: 'MBBS',
    initialEn: 'M',
    initialTa: 'மு',
  },
  short: 'Harikumar & Muvileswari',
  shortTa: 'ஹரிகுமார் & முவிலேஸ்வரி',
};

/** Wedding ceremony moment in Malaysia Time (UTC+08:00) */
export const WEDDING_DATE = '2027-03-10';
export const CEREMONY_START_ISO = '2027-03-10T10:15:00+08:00';
export const CEREMONY_TIME = '10:15 AM – 12:01 PM';
export const CEREMONY_TIME_TA = 'காலை நேரம் 10.15 க்கு மேல் 12.01 மணிக்குள்';

export const PANCHANGAM_TA =
  'நிகழும் மங்களகரமான பராபவ வருடம் மாசி மாதம் 26 ஆம் தேதி (ஆங்கிலம் 10.03.2027) புதன்கிழமை, சுக்கில பட்சமும் துவிதியை திதியும், உத்திரட்டாதி நட்சத்திரமும், சித்த யோகமும் கூடிய சுபயோக சுபதினத்தில் காலை நேரம் 10.15 க்கு மேல் 12.01 மணிக்குள் வரும் மேஷம் லக்னத்தில்';

export const VENUE = {
  name: 'Sentul Chettiar Hall',
  nameTa: 'செந்தூல் செட்டியார் மண்டபம்',
  address: '332, Jalan Sultan Azlan Shah, (Formerly Jalan Ipoh), 51200 Kuala Lumpur, Federal Territory of Kuala Lumpur',
  addressTa: 'ஜாலான் ஈப்போ, 51100 கோலாலம்பூர்',
  mapQuery: 'Sentul Chettiar Hall, 332 Jalan Sultan Azlan Shah, 51200 Kuala Lumpur',
};

export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(VENUE.mapQuery)}`;
export const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(VENUE.mapQuery)}&output=embed`;

export const INVITATION_TEXT = {
  openingTa: 'உ சிவமயம்',
  bothFamiliesTa: 'இருவீட்டார்',
  headerTa: 'திருமண அழைப்புதழ்',
  headerEn: 'Wedding Invitation',
  salutationTa: 'அன்புடையீர்,',
  kuralTa: 'அன்பும் அறனும் உடைத்தாயின் இல்வாழ்க்கை\nபண்பும் பயனும் அது',
  kuralRefTa: '(குறள் - 45)',
  kuralEn: 'If family life possesses love and virtue, that is both its grace and its reward.',
  requestEn: 'We humbly request the honour of your presence to grace and bless the marriage of our beloved children',
  requestTa:
    'இவர்களது திருமண வைபவம் இறைவன் அருளாலும் பெரியோர்களால் நிச்சயிக்கப்பட்டு மேற்படி சுபமுகூர்த்தம் செந்தூல் செட்டியார் மண்டபம், ஜாலான் ஈப்போ, 51100 கோலாலம்பூர் - இல் நடைபெறுவதால் அவ்வமயம் தாங்கள் தங்கள் குடும்ப சகிதம் வருகை தந்து புதுமணத் தம்பதியரை வாழ்த்தி ஆசீர்வதிப்பதுடன் தொடர்ந்து நடைபெறும் விருந்து உபசரிப்பிலும் கலந்து சிறப்பிக்குமாறு அன்புடன் அழைக்கின்றோம்.',
  expectingTa: 'தங்கள் மேலான நல்வரவை அன்புடன் எதிர்பார்க்கும்:',
  relativesTa:
    'தாத்தா – பாட்டிமார்கள், தாய்மாமன் – அத்தைமார்கள், பெரியப்பாமார்கள் – பெரியம்மாமார்கள், சித்தப்பா – சித்தி / சின்னம்மாமார்கள், மாமா – அக்காமார்கள், அண்ணன் – அண்ணிமார்கள், தங்கமார்கள் – தம்பிமார்கள் மற்றும் உற்றார் உறவினர்கள் – நண்பர்கள்.',
};

export const FAMILIES = {
  groom: {
    titleEn: "Groom's Family",
    titleTa: 'மணமகன் வீட்டார்',
    parentsEn: 'Mr. Selvaraju & Mrs. Kamala Theavae',
    parentsTa: 'திரு. திருமதி. செல்வராஜு - கமலாதேவி',
    familyCardTa: 'திரு. திருமதி. செல்வராஜு - கமலாதேவி குடும்பத்தினர்',
    lineageRelationEn: 'Grandson of',
    lineageRelationTa: 'அவர்களின் பேரனும்,',
    sonRelationTa: 'தம்பதிகளின் குமாரன்,',
    address: 'No 71, Jalan SR 7/1, Taman Serdang Raya, 43300 Seri Kembangan, Selangor',
    grandparentsEn: [
      'Late Mr & Madam Ayavoo – Poomathu',
      'Late Mr & Madam Vellaiyan – Paarvathy',
    ],
    grandparentsTa: [
      'அமரர் திரு.திருமதி அய்யோவு - பூமது',
      'அமரர் திரு.திருமதி வேலையன் - பார்வதி',
    ],
  },
  bride: {
    titleEn: "Bride's Family",
    titleTa: 'மணமகள் வீட்டார்',
    parentsEn: 'Mr. Santhraseharan & Mrs. Chitradavi',
    parentsTa: 'திரு. திருமதி. சந்திரேசகரன் வன்னியர் கவுண்டர் - சித்திராதேவி',
    familyCardTa: 'திரு. திருமதி. சந்திரேசகரன் வன்னியர் கவுண்டர் - சித்திராதேவி குடும்பத்தினர்',
    lineageRelationEn: 'Granddaughter of',
    lineageRelationTa: 'அவர்களின் பேத்தியும்,',
    daughterRelationTa: 'தம்பதிகளின் குமாரி,',
    address: 'No 11, Jalan BP 10/16, Bandar Bukit Puchong 2, 47120 Puchong, Selangor',
    grandparentsEn: [
      'Late Mr & Mrs Ramalingam – Kuppu',
      'Late Mr Murugan & Madam Valliyammal',
    ],
    grandparentsTa: [
      'அமரர் திரு.திருமதி ராமலிங்கம் - குப்பு',
      'அமரர் திரு. முருகன் ஸ்ரீமதி திருமதி வள்ளியம்மாள்',
    ],
  },
};

export interface PreWeddingCeremony {
  id: string;
  titleEn: string;
  titleTa: string;
  timings: Array<{
    sideEn: string;
    sideTa: string;
    dateTime: string;
    subNoteEn?: string;
    subNoteTa?: string;
  }>;
}

export const PRE_WEDDING: PreWeddingCeremony[] = [
  {
    id: 'muhurthakaal',
    titleEn: 'Muhurthakaal Ceremony',
    titleTa: 'முகூர்த்தக்கால் விழா',
    timings: [
      { sideEn: 'Groom', sideTa: 'மணமகன் இல்லம்', dateTime: '8 Mar 2027 · 10:00 AM' },
      { sideEn: 'Bride', sideTa: 'மணமகள் இல்லம்', dateTime: '8 Mar 2027 · 10:00 AM' },
    ],
  },
  {
    id: 'bride-nallungu',
    titleEn: 'Thai Veettu, Akka Mamman & Annan Anni Nallungu',
    titleTa: 'தாய் வீட்டு, அக்கா மாமன் & அண்ணன் அண்ணி நலுங்கு',
    timings: [
      { sideEn: 'Bride', sideTa: 'மணமகள் இல்லம்', dateTime: '8 Mar 2027 · 11:00 AM' },
    ],
  },
  {
    id: 'groom-nallungu',
    titleEn: 'Thai Veettu & Akka Mamman Nallungu',
    titleTa: 'தாய் வீட்டு & அக்கா மாமன் நலுங்கு',
    timings: [
      { sideEn: 'Groom', sideTa: 'மணமகன் இல்லம்', dateTime: '8 Mar 2027 · 7:00 PM' },
    ],
  },
  {
    id: 'maaman-attai',
    titleEn: 'Maaman Attai Nallungu Ceremony',
    titleTa: 'மாமன் அத்தை நலுங்கு வைபவம்',
    timings: [
      { sideEn: 'Groom', sideTa: 'மணமகன் இல்லம்', dateTime: '9 Mar 2027 · 7:00 PM' },
      { sideEn: 'Bride', sideTa: 'மணமகள் இல்லம்', dateTime: '9 Mar 2027 · 7:00 PM' },
    ],
  },
];

export interface SaptapadiStep {
  step: number;
  en: string;
  ta: string;
  accent: string;
}

// Exact 7 vows from PDF Page 1
export const SAPTAPADI: SaptapadiStep[] = [
  {
    step: 1,
    en: 'To nourish each other',
    ta: 'ஒருவருக்கொருவர் ஊட்டமளிக்க',
    accent: '#506849',
  },
  {
    step: 2,
    en: 'To grow together in strength',
    ta: 'வலிமையில் ஒன்றாக வளர',
    accent: '#6E473B',
  },
  {
    step: 3,
    en: 'To remain friends lifelong',
    ta: 'என்றென்றும் நண்பர்களாக இருக்க வேண்டும்',
    accent: '#B8545C',
  },
  {
    step: 4,
    en: 'To be together forever',
    ta: 'என்றென்றும் ஒன்றாக இருக்க வேண்டும்',
    accent: '#D9821E',
  },
  {
    step: 5,
    en: 'To preserve wealth',
    ta: 'செல்வத்தை பாதுகாக்க',
    accent: '#7A1624',
  },
  {
    step: 6,
    en: 'To share joy and sorrow',
    ta: 'இன்ப துன்பங்களை பகிர்ந்து கொள்ள',
    accent: '#4F6B56',
  },
  {
    step: 7,
    en: 'To take care of children and parents',
    ta: 'குழந்தைகளையும் பெற்றோரையும் கவனித்துக் கொள்ள வேண்டும்',
    accent: '#A94452',
  },
];

export const CONTACTS = {
  groom: [
    { name: 'Kavinash', phone: '014-933 4898' },
    { name: 'Dinesh', phone: '012-388 9451' },
  ],
  bride: [
    { name: 'Mugelan', phone: '012-764 2551' },
    { name: 'Tamilvanan', phone: '010 205 2454' },
  ],
};

export interface GalleryPhoto {
  src: string;
  alt: string;
  captionEn: string;
  captionTa: string;
  category: 'portraits' | 'tradition';
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    src: `${IMG}/gallery-1.webp`,
    alt: 'Harikumar and Dr. Muvileswari standing together beneath jasmine garlands',
    captionEn: 'Two souls, one sacred path',
    captionTa: 'இரு உள்ளங்கள், ஓர் இனிய பயணம்',
    category: 'portraits',
  },
  {
    src: `${IMG}/gallery-2.webp`,
    alt: 'Harikumar and Dr. Muvileswari laughing together on a traditional Chettinad swing',
    captionEn: 'Laughter & timeless grace',
    captionTa: 'மகிழ்ச்சியும் இனிமையும்',
    category: 'portraits',
  },
  {
    src: `${IMG}/gallery-3.webp`,
    alt: 'Close-up of couple holding hands with henna beside glowing brass lamps',
    captionEn: 'Hand in hand forever',
    captionTa: 'கைகோர்த்து என்றும் ஒன்றாக',
    category: 'tradition',
  },
  {
    src: `${IMG}/gallery-4.webp`,
    alt: 'Couple walking along a sunlit temple courtyard',
    captionEn: 'Walk in strength & love',
    captionTa: 'வலிமையும் அன்பும் நிறைந்த நடை',
    category: 'portraits',
  },
  {
    src: `${IMG}/gallery-5.webp`,
    alt: 'Dr. Muvileswari in emerald silk saree smiling in the courtyard',
    captionEn: 'Radiant in heritage silk',
    captionTa: 'பாரம்பரிய எழில்',
    category: 'portraits',
  },
  {
    src: `${IMG}/gallery-6.webp`,
    alt: 'Brass kuthuvilakku oil lamp, floating lotus uruli and pulli kolam',
    captionEn: 'Sacred lamps & auspicious blessings',
    captionTa: 'மங்கள தீபமும் நல்வாழ்த்தும்',
    category: 'tradition',
  },
];

export const HONORIFICS = ['Dato & Datin', 'Dr.', 'Mr & Mrs', 'Mr', 'Mrs', 'Miss'] as const;

export const CLOSING = {
  headingEn: 'Thank You',
  headingTa: 'நன்றி',
  messageEn:
    'With heartfelt gratitude, we thank you for your presence, prayers, love and blessings that made our wedding day truly special and unforgettable.',
  messageLinesEn: [
    'With heartfelt gratitude,',
    'we thank you for your presence, prayers,',
    'love and blessings that made our wedding day',
    'truly special and unforgettable.',
  ],
  messageTa:
    'தங்கள் வருகையும் அன்பான ஆசீர்வாதமும் எங்கள் புதிய இல்லற வாழ்விற்கு பெரும் வரமாகும்.',
};

export const RSVP_ENDPOINT = '';
