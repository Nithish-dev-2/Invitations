export interface TimelineEventItem {
  id: string;
  time: string;
  title: string;
  subtitle?: string;
  badgeSrc: string;
  badgeAlt: string;
}

export const WEDDING_TIMELINE_ASSETS = {
  background: '/invitation-23/images/wedding-timeline/timeline-bg.webp',
  badges: {
    arrival: '/invitation-23/images/wedding-timeline/badge-arrival.webp',
    ceremony: '/invitation-23/images/wedding-timeline/badge-ceremony.webp',
    photoshoot: '/invitation-23/images/wedding-timeline/badge-photoshoot.webp',
    reception: '/invitation-23/images/wedding-timeline/badge-reception.webp',
    cake: '/invitation-23/images/wedding-timeline/badge-cake.webp',
  },
} as const;

/**
 * Default schedule matching `media_1796725693846_1e78b239.jpg` and customizable via props.
 */
export const DEFAULT_TIMELINE_EVENTS: readonly TimelineEventItem[] = [
  {
    id: 'guest-arrival',
    time: '11 : 30 AM',
    title: 'Guest Arrival',
    badgeSrc: WEDDING_TIMELINE_ASSETS.badges.arrival,
    badgeAlt: 'Watercolor location heart pin on scalloped parchment medallion',
  },
  {
    id: 'wedding-ceremony',
    time: '12 : 00 PM',
    title: 'Wedding Ceremony',
    subtitle: "at St. Peter\u2019s Church",
    badgeSrc: WEDDING_TIMELINE_ASSETS.badges.ceremony,
    badgeAlt: 'Intertwined gold diamond wedding rings on floral medallion',
  },
  {
    id: 'photoshoot',
    time: '12 : 30 PM',
    title: 'Photoshoot',
    badgeSrc: WEDDING_TIMELINE_ASSETS.badges.photoshoot,
    badgeAlt: 'Vintage pastel camera illustration with blossoms on floral medallion',
  },
  {
    id: 'reception-dinner',
    time: '06 : 00 PM',
    title: 'Reception & Dinner',
    subtitle: 'at Veranda Banquet Hall',
    badgeSrc: WEDDING_TIMELINE_ASSETS.badges.reception,
    badgeAlt: 'Two champagne flutes toasting with pink silk bow on floral medallion',
  },
  {
    id: 'cake-cutting',
    time: '10 : 00 PM',
    title: 'Cake Cutting',
    badgeSrc: WEDDING_TIMELINE_ASSETS.badges.cake,
    badgeAlt: 'Two-tier floral wedding cake on golden pedestal stand on floral medallion',
  },
] as const;
