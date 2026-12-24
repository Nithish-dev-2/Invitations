export const WEDDING_DATA = {
  // Groom details
  groomFullName: "MISTER SUTHAPARAN ANTHONYTHAS YOGESHPARAN",
  groomShortName: "Suthaparan",
  groomParents: "MR. AND MRS. ANTHONYTHAS YOGESHPARAN",
  groomParentsTitle: "REQUEST THE HONOR OF YOUR PRESENCE AT THE NUPTIAL MASS UNITING THEIR SON",

  // Bride details
  brideFullName: "MISS KRISHOBANA ALOYSIUS SANDRASURES",
  brideShortName: "Krishobana",
  brideParents: "MR. AND MRS. ALOYSIUS SANDRASURES",
  brideParentsRelation: "DAUGHTER OF MR. AND MRS. ALOYSIUS SANDRASURES",

  // Sacred Sacrament
  sacramentTitle: "IN THE SACRAMENT OF HOLY MATRIMONY",
  
  // Date and Time
  dateWords: "MONDAY, THE SEVENTH DAY OF JUNE IN THE YEAR TWO THOUSAND TWENTY-SEVEN",
  timeWords: "NINE THIRTY IN THE MORNING",
  dateFormatted: "Monday, 7th June 2027",
  timeFormatted: "9:30 AM",
  isoDate: "2027-06-07T09:30:00+05:30", // Monday June 7, 2027 9:30 AM

  // Venue - Nuptial Mass Ceremony
  venueName: "IMMACULATE HEART OF MARY PARISH",
  venueAddress: "131 Birchmount Road, Scarborough, ON, M1N 3J7",
  venueShortAddress: "131 Birchmount Rd, Scarborough",
  venueMapUrl: "https://www.google.com/maps/search/?api=1&query=Immaculate+Heart+of+Mary+Parish,+131+Birchmount+Rd,+Scarborough,+ON+M1N+3J7",
  venueDirectionsUrl: "https://www.google.com/maps/dir/?api=1&destination=131+Birchmount+Rd,+Scarborough,+ON+M1N+3J7",

  // Reception Details
  receptionTitle: "RECEPTION TO FOLLOW",
  receptionTimeWords: "SIX O'CLOCK IN THE EVENING",
  receptionTimeFormatted: "6:00 PM",
  receptionVenueName: "SCARBOROUGH CONVENTION CENTER",
  receptionAddress: "20 Torham Place, Scarborough, ON, M1X 0B3",
  receptionShortAddress: "20 Torham Pl, Scarborough",
  receptionMapUrl: "https://www.google.com/maps/search/?api=1&query=Scarborough+Convention+Centre,+20+Torham+Pl,+Scarborough,+ON+M1X+0B3",
  receptionDirectionsUrl: "https://www.google.com/maps/dir/?api=1&destination=20+Torham+Pl,+Scarborough,+ON+M1X+0B3",
  
  // Monogram
  monogram: "S & K",

  // Scripture Verse
  bibleVerse: {
    verse: "Therefore what God has joined together, let no one separate.",
    citation: "MARK 10:9"
  },
  secondaryVerse: {
    verse: "Love is patient, love is kind. It does not envy, it does not boast, it is not proud... It always protects, always trusts, always hopes, always perseveres. Love never fails.",
    citation: "1 CORINTHIANS 13:4-8"
  },

  // Timeline
  timeline: [
    {
      time: "09:00 AM",
      title: "Assembly & Organ Prelude",
      description: "Arrival of family and honoured guests into the sacred sanctuary amidst peaceful hymns.",
      iconName: "music"
    },
    {
      time: "09:30 AM",
      title: "The Nuptial Mass & Sacred Processional",
      description: "Solemn entrance of the bridal party, liturgy of the word, and holy celebration.",
      iconName: "church"
    },
    {
      time: "10:15 AM",
      title: "Sacrament of Holy Matrimony & Exchange of Vows",
      description: "Solemn consent, blessing and exchange of wedding rings before God and His altar.",
      iconName: "rings"
    },
    {
      time: "10:45 AM",
      title: "Solemn Nuptial Blessing & Signing of the Register",
      description: "The bridal couple receives the apostolic nuptial blessing, joined by family witnesses.",
      iconName: "cross"
    },
    {
      time: "11:15 AM",
      title: "Recessional & Confetti Shower",
      description: "Joyous exit of the newly married couple as husband and wife to church bells.",
      iconName: "camera"
    },
    {
      time: "06:00 PM",
      title: "Reception to Follow & Celebration",
      description: "Dinner, celebratory toasts, dancing, and evening festivities at Scarborough Convention Center.",
      iconName: "wine"
    }
  ],

  // Attire & Details
  dressCode: {
    title: "Cathedral Formal & Elegant",
    description: "Modest cathedral formal attire. Gentlemen in classic suits or elegant traditional; ladies in refined formal gowns or traditional sarees in warm pastel and champagne gold tones.",
    palette: [
      { name: "Champagne Gold", hex: "#D8C5A0" },
      { name: "Warm Alabaster", hex: "#FAF9F6" },
      { name: "Antique Bronze", hex: "#7B5C28" },
      { name: "Blush Rose", hex: "#E8C5BE" },
      { name: "Royal Cathedral Plum", hex: "#2E102C" }
    ]
  }
} as const;

