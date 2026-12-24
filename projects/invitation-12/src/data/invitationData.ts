export const WEDDING_DATA = {
  // Team / Perspective
  team: "BRIDE TEAM",
  invitationTitle: "WEDDING & NIKKAH INVITATION",
  cordialInvite: "TOGETHER WITH THEIR FAMILIES, WE CORDIALLY INVITE YOU TO CELEBRATE THE NIKKAH & WEDDING OF",

  // Upper Top Quotes
  upperTopQuotes: {
    bismillahArabic: "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
    bismillahTranslation: "In the name of Allah, the Most Gracious, the Most Merciful",
    quranVerseArabic: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
    quranVerseTranslation: "And among His signs is that He created for you mates from among yourselves that you may dwell in peace and tranquility with them, and He has put love and mercy between your hearts.",
    quranCitation: "SURAH AR-RUM (30:21)",
    referenceQuote: "From 'Qubool Hai' to forever.",
    customQuoteSlot: "xxxx", // Upper top quote slot per request
  },

  // Bride Details (Bride Team)
  bride: {
    fullName: "Amal Diya",
    shortName: "Amal",
    fatherName: "Muhammed Haneefa (bAsHi)",
    motherName: "Shahina",
    brotherName: "Aloof",
    houseName: "Palliparambil House",
    location: "Kizhuppillikra",
    contactMobile: "7994545452",
    parentsHonorific: "D/o Muhammed Haneefa (bAsHi)",
  },

  // Groom Details
  groom: {
    fullName: "Dr. Shafeeq",
    shortName: "Shafeeq",
    title: "Dr.",
    fatherName: "Aboobacker Sidhik",
    houseName: "Kulangarakkattil House",
    location: "Biyyam, Edappal",
    parentsHonorific: "S/o Aboobacker Sidhik",
  },

  // Date and Time
  eventDate: {
    formattedDate: "Saturday, 24th July 2027",
    dayWords: "SATURDAY",
    dateWords: "THE TWENTY-FOURTH OF JULY, TWO THOUSAND TWENTY-SEVEN",
    timingWords: "LUNCHTIME & NIKKAH CELEBRATION",
    nikkahTime: "12:30 PM",
    lunchTime: "1:00 PM Onwards",
    isoDate: "2027-07-24T12:30:00+05:30",
    calendarMonth: "JULY",
    calendarYear: "2027",
    calendarDay: 24,
  },

  // Venue Details
  venue: {
    name: "Majestic Ceremonials Convention Center",
    landmark: "Koprakalam",
    town: "Thalikulam",
    city: "Thrissur",
    state: "Kerala",
    fullAddress: "Majestic Ceremonials Convention Center, Koprakalam, Thalikulam, Thrissur, Kerala",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Majestic+Ceremonials+Convention+Center+Koprakalam+Thalikulam+Thrissur",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Majestic+Ceremonials+Convention+Center+Koprakalam+Thalikulam+Thrissur",
  },

  // Monogram & Badges
  monogram: "S & A",
  audioSrc: "/invitation-12/audio/background_music.mp3",

  // Timeline of Events
  timeline: [
    {
      time: "11:30 AM",
      title: "Guest Arrival & Welcome Drink",
      description: "Warm reception of families and honoured guests to the grand air-conditioned palace hall with welcome refreshments.",
      iconName: "music" as const,
    },
    {
      time: "12:30 PM",
      title: "Solemn Nikkah Ceremony",
      description: "Sacred Islamic marriage contract and auspicious prayer (Dua) solemnising the holy union in the presence of loved ones.",
      iconName: "rings" as const,
    },
    {
      time: "01:00 PM",
      title: "Royal Wedding Lunch Feast",
      description: "Traditional Malabar gourmet wedding luncheon feast served with love and hospitality for all our guests.",
      iconName: "feast" as const,
    },
    {
      time: "02:15 PM",
      title: "Stage Photos & Congratulations",
      description: "Greeting the newly married couple Dr. Shafeeq & Amal Diya on stage, capture photographs and share blessings.",
      iconName: "camera" as const,
    },
    {
      time: "03:30 PM",
      title: "Warm Farewell & Sweet Favours",
      description: "Parting blessings, sweet wedding favours, and cherished memories to take home.",
      iconName: "sparkles" as const,
    },
  ],

  // Contact / RSVP Details
  contact: {
    host: "Bride Family",
    contactPerson: "Aloof (Brother)",
    phone: "7994545452",
    whatsappLink: "https://wa.me/917994545452?text=Heartiest%20congratulations%20on%20the%20wedding%20of%20Dr.%20Shafeeq%20and%20Amal%20Diya!%20We%20are%20delighted%20to%20attend.",
    callLink: "tel:+917994545452",
  },
} as const;

