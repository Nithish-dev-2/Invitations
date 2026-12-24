export interface ScheduleItem {
  time: string;
  title: string;
  description: string;
  tag: string;
  iconName: string;
}

export interface PrivilegeItem {
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  icon: string;
}

export interface WishItem {
  id: string;
  name: string;
  relation: string;
  message: string;
  timeAgo: string;
  likes: number;
}

export interface ColorSwatch {
  name: string;
  hex: string;
  textColor: string;
  description: string;
}

export const EVENT_DATA = {
  storeName: "ZIVA",
  storeTagline: "Fine Jewellery • Gold & Diamonds",
  eventTitle: "The Grand Inauguration & Ribbon Cutting",
  subtitle: "Curated Haute Diamonds, Polki, Bespoke Gold & Solitaires",
  dateString: "Friday, December 18, 2026",
  eventDateISO: "2026-12-18T18:00:00",
  timeString: "6:00 PM onwards (GMT+8)",
  locationName: "ZIVA Flagship Boutique",
  address: "No. 42 Boulevard de Royale, Luxury Quarter",
  city: "Kuala Lumpur 50450",
  landmark: "Opposite Royal Palm Fountain • Adjacent to Grand Palace Avenue",
  phone: "+60 3-2188 9800",
  email: "concierge@zivajewellery.com",
  instagram: "@zivafinejewellery",
  googleMapsUrl: "https://maps.google.com/?q=Pavilion+Kuala+Lumpur",
  wazeUrl: "https://waze.com/ul?q=Pavilion+Kuala+Lumpur",
  vipCode: "ZIVA-VIP-2026",
  initialAttendeeCount: 148,
};

export const SCHEDULE_ITEMS: ScheduleItem[] = [
  {
    time: "10:00 AM",
    title: "Red Carpet Arrival & Welcome Champagne",
    description: "Guests arrive to live classical harp melodies, complimentary Moët & Chandon reception, and red carpet photo-call at the floral entrance arch.",
    tag: "Welcome Reception",
    iconName: "Sparkles",
  },
  {
    time: "10:30 AM",
    title: "Auspicious Ribbon-Cutting & Lamp Lighting",
    description: "The ceremonial cutting of the emerald silk ribbon by Founders Camille Laurent & Christian Vance, accompanied by auspicious blessings.",
    tag: "Ceremony",
    iconName: "Scissors",
  },
  {
    time: "11:15 AM",
    title: "First Look & Exclusive Store Walkthrough",
    description: "Private guided tour of the atelier, previewing the Debut Autumn/Winter Collection and bespoke fragrance distillation laboratory.",
    tag: "Curated Tour",
    iconName: "Eye",
  },
  {
    time: "01:00 PM",
    title: "Gourmet High Tea & Canapé Soirée",
    description: "Handcrafted savory canapés, French macaron tower by Ladurée Paris, and artisan single-origin pour-over coffee bar.",
    tag: "Gastronomy",
    iconName: "Utensils",
  },
  {
    time: "03:30 PM",
    title: "Bespoke Scent-Blending Masterclass",
    description: "Interactive session with resident master perfumers to formulate your very own custom eau de parfum vial to take home.",
    tag: "Interactive Experience",
    iconName: "FlaskConical",
  },
  {
    time: "06:00 PM",
    title: "Sunset Jazz Soirée & VIP Lucky Draw",
    description: "Live quartet jazz performance, announcement of the Grand Opening Bespoke Trunk winner ($2,500 value), and luxury gift hampers presentation.",
    tag: "Celebration",
    iconName: "Gift",
  },
];

export const PRIVILEGES_DATA: PrivilegeItem[] = [
  {
    title: "Exclusive Welcome Hamper",
    subtitle: "For First 100 Guests",
    description: "A handcrafted emerald gift box containing our signature miniature perfume, hand-poured soy candle, and brass key talisman.",
    badge: "Limited Edition",
    icon: "Gift",
  },
  {
    title: "25% Opening Privilege",
    subtitle: "Opening Weekend Special",
    description: "Enjoy an inaugural 25% VIP savings across all bespoke fashion, curated jewelry, and home fragrance collections.",
    badge: "VIP Savings",
    icon: "Percent",
  },
  {
    title: "Complimentary Scent Profiling",
    subtitle: "By Resident Perfumer",
    description: "Personalized olfactive consultation to find or formulate your signature fragrance notes in our private atelier bar.",
    badge: "Complimentary",
    icon: "Flame",
  },
  {
    title: "Grand Inaugural Lucky Draw",
    subtitle: "Prize Value $2,500",
    description: "Every confirmed RSVP receives an entry into our celebratory draw for an artisanal monogrammed leather travel trunk.",
    badge: "Lucky Draw",
    icon: "Trophy",
  },
];

export const COLOR_SWATCHES: ColorSwatch[] = [
  {
    name: "Imperial Emerald",
    hex: "#0D2B24",
    textColor: "#FAF6EF",
    description: "Our signature house hue representing prosperity, nature, and enduring luxury.",
  },
  {
    name: "Champagne Gold",
    hex: "#D4AF37",
    textColor: "#0A1E18",
    description: "Radiant golden accents echoing the warm brass fixtures and festive joy.",
  },
  {
    name: "Ivory Silk",
    hex: "#FAF6EF",
    textColor: "#19221D",
    description: "Soft, breathable cream tones representing timeless minimalism.",
  },
  {
    name: "Velvet Noir",
    hex: "#141916",
    textColor: "#FAF6EF",
    description: "Classic deep black tailoring for refined, modern evening elegance.",
  },
];

export const INITIAL_WISHES: WishItem[] = [
  {
    id: "w-1",
    name: "Elena Rostova",
    relation: "Longtime Patron & Friend",
    message: "Dearest Camille & Christian, witnessing your vision come alive in this breathtaking space brings tears of joy! Can't wait to raise a glass on the 14th! 🥂✨",
    timeAgo: "2 hours ago",
    likes: 19,
  },
  {
    id: "w-2",
    name: "Marcus & Valerie Sterling",
    relation: "Sterling Design Studio",
    message: "A true architectural and sensory triumph. The city has been waiting for an atelier of this caliber. Immense congratulations on the Grand Opening!",
    timeAgo: "4 hours ago",
    likes: 24,
  },
  {
    id: "w-3",
    name: "Dato' Sri Harith & Datin Maya",
    relation: "Family Friends",
    message: "Wishing Maison Étoile everlasting abundance, prosperous beginnings, and endless creative triumphs. We will be there with all our blessings! 🌿🕊️",
    timeAgo: "Yesterday",
    likes: 31,
  },
];
