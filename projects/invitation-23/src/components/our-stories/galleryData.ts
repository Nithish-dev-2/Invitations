export interface StoryPhoto {
  id: string;
  image: string;
  thumbnail: string;
  title: string;
  story: string;
  alt: string;
  /** Optional crop focal point inside the Polaroid square opening. */
  objectPosition?: string;
}

export interface CollageSlotSpec {
  slotIndex: number;
  /** Left position in cqw relative to the 393px container. */
  leftCqw: number;
  /** Top position in cqw relative to the collage stage. */
  topCqw: number;
  /** Square Vintage Polaroid width in cqw. */
  widthCqw: number;
  /** Base scrapbook tilt angle (degrees). */
  baseRotation: number;
  /** Initial staggered scroll-entrance X offset in px. */
  entranceX: number;
  /** Initial staggered scroll-entrance Y offset in px. */
  entranceY: number;
  /** Continuous whisper-subtle sway amplitude (degrees around tape anchor). */
  swingDeltaDeg: number;
  /** Sway cycle duration in seconds. */
  swingDuration: number;
  /** Stagger delay in seconds. */
  swingDelay: number;
  /** Layer depth matching overlapping scrapbook cards. */
  zIndex: number;
}

export const OUR_STORIES_ASSETS = {
  background: '/invitation-23/images/our-stories/blush-garden-bg.webp',
  polaroidTapeFrame: '/invitation-23/images/our-stories/vintage-polaroid-tape.webp',
} as const;

/**
 * 3 cascading overlapping taped Polaroid collage slots matching `media_1796725422503_993a84c9.jpg`:
 * Top-Left (-5.5deg, z13) -> Mid-Right (+5.2deg over top-left corner, z14) -> Bottom-Left (-4.2deg foreground, z15).
 */
export const COLLAGE_SLOTS: readonly CollageSlotSpec[] = [
  {
    slotIndex: 0,
    leftCqw: 1.5,
    topCqw: -7.0,
    widthCqw: 58.0,
    baseRotation: -5.5,
    entranceX: -24,
    entranceY: -22,
    swingDeltaDeg: 0.85,
    swingDuration: 5.2,
    swingDelay: 0.0,
    zIndex: 13,
  },
  {
    slotIndex: 1,
    leftCqw: 47.2,
    topCqw: 25.5,
    widthCqw: 54.5,
    baseRotation: 5.2,
    entranceX: 26,
    entranceY: -12,
    swingDeltaDeg: -0.9,
    swingDuration: 5.8,
    swingDelay: 0.45,
    zIndex: 14,
  },
  {
    slotIndex: 2,
    leftCqw: 5.5,
    topCqw: 56.5,
    widthCqw: 56.0,
    baseRotation: -4.2,
    entranceX: -16,
    entranceY: 24,
    swingDeltaDeg: 0.8,
    swingDuration: 5.5,
    swingDelay: 0.9,
    zIndex: 15,
  },
] as const;

/**
 * Custom faceless romantic Christian wedding stories (rear-views, lakeside silhouette,
 * heirloom rings, and interlaced hands) sized cleanly for 1:1 taped Polaroid framing.
 */
export const STORY_PHOTOS: readonly StoryPhoto[] = [
  {
    id: 'lakeside-embrace',
    image: '/invitation-23/images/our-stories/photos/lakeside-embrace.webp',
    thumbnail: '/invitation-23/images/our-stories/photos/lakeside-embrace-thumb.webp',
    title: 'Beneath Golden Grace',
    story:
      'Hand in hand by the sunlit water, watching the quiet lake reflect every prayer we carried into forever.',
    alt: 'Rear view of the bride with baby breath flowers in her hair and sheer veil embracing the groom overlooking a sunlit chapel lake',
    objectPosition: '50% 45%',
  },
  {
    id: 'rings-lace',
    image: '/invitation-23/images/our-stories/photos/rings-lace.webp',
    thumbnail: '/invitation-23/images/our-stories/photos/rings-lace-thumb.webp',
    title: 'Circles of Grace',
    story:
      'Two simple bands of gold resting upon heirloom lace — a lifelong covenant sealed before family and heaven.',
    alt: 'Two golden wedding bands resting side by side on vintage ivory lace beside white chamomile daisies and blush rose petals',
    objectPosition: '50% 50%',
  },
  {
    id: 'chapel-walk',
    image: '/invitation-23/images/our-stories/photos/chapel-walk.webp',
    thumbnail: '/invitation-23/images/our-stories/photos/chapel-walk-thumb.webp',
    title: 'Steps Toward Forever',
    story:
      'Walking together beneath sunlit bougainvillea toward the sanctuary doors, ready for every tomorrow hand in hand.',
    alt: 'Rear view of bride in flowing lace gown and veil holding hands with groom walking along a floral pathway toward a stone chapel',
    objectPosition: '50% 48%',
  },
  {
    id: 'hands-bouquet',
    image: '/invitation-23/images/our-stories/photos/hands-bouquet.webp',
    thumbnail: '/invitation-23/images/our-stories/photos/hands-bouquet-thumb.webp',
    title: 'A Quiet Promise',
    story:
      'Just outside the sanctuary doors, clasped fingers and whispered blessings turned nervous joy into peace.',
    alt: 'Close detail of the bride and groom fingers interlaced gently around a white and blush bridal bouquet',
    objectPosition: '50% 50%',
  },
];
