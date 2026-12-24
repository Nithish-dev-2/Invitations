export interface VenueTourConfig {
  headingLabel: string;
  titleLineOne: string;
  titleLineTwoItalic: string;
  venueName: string;
  addressLine: string;
  mapsLabel: string;
  /**
   * Verified HTTPS Google Maps share URL for the wedding mandap.
   * Leave empty until verified so "Open in Maps" stays cleanly disabled instead of inventing a pin.
   */
  mapsUrl: string;
}

export const VENUE_TOUR_CONFIG: VenueTourConfig = {
  headingLabel: 'THE WEDDING VENUE',
  titleLineOne: 'Meet us at',
  titleLineTwoItalic: 'the mandap',
  venueName: 'Sri Temple Wedding Mandapam',
  addressLine: 'Temple Road, Tamil Nadu, India',
  mapsLabel: 'Open in Maps',
  // Paste the owner-verified HTTPS Google Maps URL below before publishing:
  mapsUrl: '',
};

const BASE = import.meta.env.BASE_URL;

export const VENUE_TOUR_ASSETS = {
  mandap: `${BASE}venue/assets/mandap.webp`,
  jasmine: `${BASE}venue/assets/jasmine.webp`,
  directionsIcon: `${BASE}venue/assets/directions.svg`,
  doorway: `${BASE}pond/assets/doorway.webp`,
  pond: `${BASE}pond/assets/temple-pond.webp`,
  lettering: `${BASE}pond/assets/lettering.webp`,
  lotus: `${BASE}pond/assets/lotus.svg`,
  flourish: `${BASE}pond/assets/flourish.svg`,
} as const;

export interface LayoutLineMetrics {
  text: string;
  x: number;
  y: number;
  size: number;
  spacing: number;
  lift: number;
  italic: boolean;
}

export interface VenueArtboardLayout {
  w: number;
  h: number;
  s: number;
  iw: number;
  ih: number;
  left: number;
  artTop: number;
  landscape: boolean;
  bx: number;
  by: number;
  bw: number;
  bh: number;
  footerOpacity: number;
  footerTop: number;
  glowLeft: number;
  glowTop: number;
  glowWidth: number;
  glowHeight: number;
  text: LayoutLineMetrics[];
}

const VENUE_LINES = [
  [VENUE_TOUR_CONFIG.headingLabel, 153, 188, 32, 0.227, 14, false],
  [VENUE_TOUR_CONFIG.titleLineOne, 138, 314, 110, -0.018, 35, false],
  [VENUE_TOUR_CONFIG.titleLineTwoItalic, 137, 415, 111, -0.014, 38, true],
  [VENUE_TOUR_CONFIG.venueName, 93, 1513, 44, 0.012, 24, false],
  [VENUE_TOUR_CONFIG.addressLine, 93, 1569, 43, 0.008, 22, false],
] as const;

const clamp = (x: number, min = 0, max = 1) => Math.min(max, Math.max(min, x));

/** Responsive 899 × 1750 portrait / landscape artboard layout matching the approved Venue kit. */
export function computeVenueLayout(
  w: number,
  h: number,
  topSafe = 0,
  bottomSafe = 0,
): VenueArtboardLayout {
  if (w / h > 1 && h < 540) {
    const s = Math.min(w / 1610, h / 1040);
    const inset = Math.max(0.065 * w, 22);
    const bh = Math.max(44, 96 * s);
    const by = h - Math.max(18, bottomSafe + 8) - bh;
    const iw = 0.675 * w;
    const ih = (iw * 1750) / 899;
    const left = w - iw;
    const artTop = h * 0.47 - ih * 0.475;
    const start = Math.max(0.17 * h, topSafe + 15);
    const baselines = [start, start + 128 * s, start + 234 * s, by - 98 * s, by - 36 * s];
    return {
      w,
      h,
      s,
      iw,
      ih,
      left,
      artTop,
      landscape: true,
      bx: inset,
      by,
      bw: Math.min(w * 0.4, Math.max(145, 425 * s)),
      bh,
      footerOpacity: 1,
      footerTop: 0,
      glowLeft: left + iw * 0.646,
      glowTop: ih * 0.551 + artTop,
      glowWidth: iw * 0.11,
      glowHeight: iw * 0.115,
      text: VENUE_LINES.map(([text, , , size, spacing, lift, italic], i) => ({
        text,
        x: inset,
        y: baselines[i],
        size: Math.max(i === 0 ? 10 : 14, size * s),
        spacing,
        lift: lift * s,
        italic,
      })),
    };
  }

  const u = w / 899;
  const v = h / 1750;
  const s = Math.min(u, v * 1.055);
  const iw = Math.max(w, 899 * v);
  const ih = (iw * 1750) / 899;
  const left = Math.min(0, w - iw * 0.864);
  const bh = Math.max(44, 89 * s);
  const by = Math.min(1650 * v - bh / 2, h - bh - Math.max(12, bottomSafe + 8));
  const shift = Math.min(0, by - Math.max(11, 32 * s) - 1569 * v);
  const topOffset = clamp(topSafe + 9 - 150 * v, 0, 4 * v);
  const text = VENUE_LINES.map(([label, x, y, size, spacing, lift, italic], i) => ({
    text: label,
    x: x * u,
    y: y * v + (i < 3 ? topOffset : shift),
    size: size * s,
    spacing,
    lift: lift * s,
    italic,
  }));

  return {
    w,
    h,
    s,
    iw,
    ih,
    left,
    artTop: 0,
    landscape: false,
    bx: 86 * u,
    by,
    bw: Math.min(w * 0.79, Math.max(166, 408 * s)),
    bh,
    footerOpacity: clamp(Math.max((w / h - 0.513) * 20, (-shift / h) * 19)),
    footerTop: Math.min(h * 0.712, text[3].y - 203 * s),
    glowLeft: left + iw * 0.646,
    glowTop: ih * 0.551,
    glowWidth: iw * 0.11,
    glowHeight: iw * 0.115,
    text,
  };
}
