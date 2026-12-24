import { HeroCalibrationConfig, HeroContentConfig } from '../types/hero';

export const DEFAULT_HERO_CONTENT: HeroContentConfig = {
  groom: 'Daniel',
  conjunction: 'weds',
  bride: 'Grace',
  scrollCue: 'SCROLL TO REVEAL',
};

export const DEFAULT_HERO_CALIBRATION: HeroCalibrationConfig = {
  referenceWidth: 941,
  referenceHeight: 1672,
  mobileMaxWidth: 480,
  heroHeightPx: 1450, // scrollable depth for the 350-450px parallax effect

  // Offsets on top of normal document scrolling:
  parallaxRates: {
    sky: 0.30, // +0.30 * s
    clouds: 0.25, // +0.25 * s
    typography: 0.65, // +0.65 * s (names move slower than page: -s + 0.65s = -0.35s)
    church: -0.10, // -0.10 * s (church moves faster than page: -s - 0.10s = -1.10s)
    trees: 0.0, // 0 — follows normal page scrolling (-s)
    foreground: -0.05, // -0.05 * s
  },

  layers: {
    sky: {
      id: 'layer-sky',
      name: 'Sky Background',
      src: '/invitation-7/assets/hero/sky.webp',
      alt: 'Seamless blue sky gradient',
      position: {
        xPercent: 0,
        yPercent: 0,
        scale: 1.0,
        origin: 'center top',
        zIndex: 10,
      },
      anchor: 'fill',
    },

    clouds: {
      id: 'layer-clouds',
      name: 'Drifting Clouds',
      src: '/invitation-7/assets/hero/clouds.webp',
      alt: 'Soft ethereal clouds drifting at the horizon',
      position: {
        xPercent: 0,
        yPercent: 0,
        scale: 1.0,
        origin: 'center top',
        zIndex: 20,
      },
      anchor: 'top-left',
    },

    church: {
      id: 'layer-church',
      name: 'Gothic Cathedral',
      src: '/invitation-7/assets/hero/church.webp',
      alt: 'Magnificent Gothic cathedral with soaring spires, rose window, and golden crosses',
      position: {
        xPercent: -2.8, // moved slightly left as requested
        yPercent: 19.0, // moved down further as requested
        scale: 1.0,
        origin: 'top center',
        zIndex: 40, // passes in front of typography (z-30)
      },
      anchor: 'top-left',
    },

    treeLeft: {
      id: 'layer-tree-left',
      name: 'Left Tree Foliage',
      src: '/invitation-7/assets/hero/tree-left.webp',
      alt: 'Lush leafy branches framing the cathedral from the left',
      position: {
        xPercent: -7.0, // moved further left as requested
        yPercent: 0,
        scale: 1.0,
        origin: 'top left',
        zIndex: 50,
      },
      anchor: 'top-left',
    },

    treeRight: {
      id: 'layer-tree-right',
      name: 'Right Tree Foliage',
      src: '/invitation-7/assets/hero/tree-right.webp',
      alt: 'Sunlit green tree leaves framing the cathedral from the right',
      position: {
        xPercent: 6.0, // moved little right
        yPercent: 3.5, // moved little bottom
        scale: 1.0,
        origin: 'top right',
        zIndex: 50,
      },
      anchor: 'top-right',
    },

    foreground: {
      id: 'layer-foreground',
      name: 'Foreground Floral Foliage',
      src: '/invitation-7/assets/hero/foreground.webp',
      alt: 'Sunlit white floral blossoms and lush green foliage framing the base',
      position: {
        xPercent: 2.5, // moved little right
        yPercent: 3.0, // moved little bottom
        scale: 1.05,
        origin: 'bottom center',
        zIndex: 60,
      },
      anchor: 'bottom-center',
    },
  },

  typography: {
    topPercent: 5.5,
    zIndex: 30, // behind church (z-40)
  },
};
