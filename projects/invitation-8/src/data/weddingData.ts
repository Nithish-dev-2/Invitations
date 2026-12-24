export interface TimelineEvent {
  id: string;
  time: string;
  title: string;
  description: string;
  iconName: 'users' | 'heart' | 'glass-water' | 'utensils' | 'music';
}

export interface DetailItem {
  id: string;
  time: string;
  title: string;
  location: string;
  description?: string;
  iconName: 'church' | 'camera' | 'utensils' | 'music';
}

export interface DressCodeColor {
  name: string;
  hex: string;
  textColor?: string;
}

export interface LocationFeatureItem {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'car' | 'bed' | 'compass';
}

export interface QuestionnaireQuestion {
  id: string;
  label: string;
  type: 'text' | 'textarea' | 'select' | 'radio';
  options?: string[];
  placeholder?: string;
  required?: boolean;
}

export interface WeddingData {
  couple: {
    groom: string;
    bride: string;
    combinedNames: string;
    hashtag: string;
  };
  event: {
    date: string;
    formattedDate: string;
    shortDate: string;
    year: string;
    time: string;
    venueName: string;
    venueSubtitle: string;
    venueDescription: string;
    address: string;
    mapUrl: string;
    rsvpDeadline: string;
  };
  invitation: {
    badge: string;
    heading: string;
    subheading: string;
    message: string;
    closingNote: string;
  };
  reception: {
    heading: string;
    subtitle: string;
    description: string;
  };
  dressCode: {
    heading: string;
    subtitle: string;
    note: string;
    colors: DressCodeColor[];
  };
  timeline: TimelineEvent[];
  details: DetailItem[];
  locationFeatures: LocationFeatureItem[];
  rsvpOptions: {
    attendance: Array<{ label: string; value: string }>;
    dietaryOptions: string[];
    maxGuests: number;
  };
  questionnaire: QuestionnaireQuestion[];
  assets: {
    heroCouple: string;
    venueCeremony: string;
    venueManor: string;
    receptionTable: string;
    floralTopLeft: string;
    floralTopRight: string;
    floralBottomLeft: string;
    floralBottomRight: string;
    floralDivider: string;
    paperTexture: string;
    sunsetWeddingAisle?: string;
  };
}

export const weddingData: WeddingData = {
  couple: {
    groom: 'Arjun',
    bride: 'Kiara',
    combinedNames: 'Arjun & Kiara',
    hashtag: '#ArjunKiaraForever',
  },
  event: {
    date: '28 August 2025',
    formattedDate: 'Thursday, August 28, 2025',
    shortDate: '28 AUG 2025',
    year: '2025',
    time: '5:00 PM BST',
    venueName: 'Rosewood Manor Estate',
    venueSubtitle: 'Whispering Pines Way, Surrey, UK',
    venueDescription:
      'A graceful country manor framed by botanical gardens and tranquil waters, creating a romantic setting for our celebration.',
    address: '1248 Whispering Pines Way, Surrey, GU24 8HN',
    mapUrl: 'https://maps.google.com/?q=Rosewood+Manor+Estate%2C+1248+Whispering+Pines+Way%2C+Surrey+GU24+8HN',
    rsvpDeadline: '28 July 2025',
  },
  invitation: {
    badge: 'TOGETHER WITH OUR FAMILIES',
    heading: "You're Invited",
    subheading: 'A NEW CHAPTER BEGINS',
    message:
      'We are so thrilled to share this special chapter of our lives with the people who mean the most to us. Join us for a day of love, laughter and a lifetime of memories.',
    closingNote: "WE CAN'T WAIT TO CELEBRATE WITH YOU",
  },
  reception: {
    heading: 'A Celebration of Love',
    subtitle: 'AN INTIMATE EVENING UNDER CANDLELIGHT',
    description:
      'As twilight falls across the estate gardens, please join us in the Grand Ballroom for an evening of artisanal cuisine, heartfelt toasts, candlelight, and dancing under the stars until late.',
  },
  dressCode: {
    heading: 'Dress Code',
    subtitle: 'FORMAL & ELEGANT',
    note: "We'd love to see you in formal attire that complements our warm romantic palette.",
    colors: [
      { name: 'Burgundy', hex: '#6F2335' },
      { name: 'Rose', hex: '#B86670' },
      { name: 'Blush', hex: '#D7B5AF' },
      { name: 'Champagne', hex: '#D8B17C' },
    ],
  },
  timeline: [
    {
      id: '1',
      time: '17:00',
      title: 'Guest Arrival',
      description: 'Welcome drinks & light refreshments',
      iconName: 'users',
    },
    {
      id: '2',
      time: '17:30',
      title: 'Ceremony',
      description: 'Exchange of vows',
      iconName: 'heart',
    },
    {
      id: '3',
      time: '18:30',
      title: 'Cocktail Hour',
      description: 'Drinks, canapés & celebration',
      iconName: 'glass-water',
    },
    {
      id: '4',
      time: '20:00',
      title: 'Reception Dinner',
      description: 'A night of good food, heartfelt moments',
      iconName: 'utensils',
    },
    {
      id: '5',
      time: '23:00',
      title: 'Party & Dancing',
      description: "Let's make unforgettable memories",
      iconName: 'music',
    },
  ],
  details: [
    {
      id: 'd1',
      time: '17:00',
      title: 'Ceremony',
      location: 'Sunset Garden, The Manor',
      description: 'Outdoor ceremony on the stone terrace overlooking the lake.',
      iconName: 'church',
    },
    {
      id: 'd2',
      time: '18:30',
      title: 'Cocktails',
      location: 'Terrace & Gardens',
      description: 'Canapés and celebratory drinks with sunset views.',
      iconName: 'camera',
    },
    {
      id: 'd3',
      time: '20:00',
      title: 'Reception Dinner',
      location: 'Grand Ballroom',
      description: 'Four-course dinner followed by heartfelt family speeches.',
      iconName: 'utensils',
    },
    {
      id: 'd4',
      time: '23:00',
      title: 'Party & Dancing',
      location: 'Until late',
      description: 'DJ sets, champagne fountain, midnight treats, and dancing.',
      iconName: 'music',
    },
  ],
  locationFeatures: [
    {
      id: 'f1',
      title: 'Easy Access & Parking',
      subtitle: 'Complimentary valet parking & EV charging stations on site.',
      iconName: 'car',
    },
    {
      id: 'f2',
      title: 'Nearby Accommodation',
      subtitle: 'Boutique guest suites reserved at the Estate & partner luxury hotels.',
      iconName: 'bed',
    },
    {
      id: 'f3',
      title: 'Scenic Surroundings',
      subtitle: '300 acres of manicured heritage gardens, fountains, and tranquil lakes.',
      iconName: 'compass',
    },
  ],
  rsvpOptions: {
    attendance: [
      { label: 'Joyfully Accept with Pleasure', value: 'attending' },
      { label: 'Regretfully Decline with Love', value: 'declining' },
    ],
    dietaryOptions: ['No Restrictions', 'Vegetarian', 'Vegan', 'Gluten-Free', 'Halal', 'Kosher', 'Nut Allergy'],
    maxGuests: 4,
  },
  questionnaire: [
    {
      id: 'q1',
      label: 'What song will definitely get you out on the dance floor?',
      type: 'text',
      placeholder: 'Song Title & Artist',
      required: false,
    },
    {
      id: 'q2',
      label: 'Will you need shuttle transport between the hotel and estate?',
      type: 'select',
      options: ['No, I have my own transport', 'Yes, for Ceremony arrival & late departure', 'Undecided yet'],
      required: true,
    },
    {
      id: 'q3',
      label: 'A favorite memory or warm wish for Arjun & Kiara?',
      type: 'textarea',
      placeholder: 'Share your warm thoughts or advice for the couple...',
      required: false,
    },
  ],
  assets: {
    heroCouple: '/invitation-8/assets/hero-couple.webp',
    venueCeremony: '/invitation-8/assets/venue-ceremony.webp',
    venueManor: '/invitation-8/assets/venue-manor.webp',
    receptionTable: '/invitation-8/assets/reception-table.webp',
    floralTopLeft: '/invitation-8/assets/floral-top-left.png',
    floralTopRight: '/invitation-8/assets/floral-top-right.png',
    floralBottomLeft: '/invitation-8/assets/floral-bottom-left.png',
    floralBottomRight: '/invitation-8/assets/floral-bottom-right.png',
    floralDivider: '/invitation-8/assets/floral-divider.png',
    paperTexture: '/invitation-8/assets/paper-texture.webp',
    sunsetWeddingAisle: '/invitation-8/assets/sunset-wedding-aisle-venue.webp',
  },
};
