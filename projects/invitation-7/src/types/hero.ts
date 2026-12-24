export interface HeroContentConfig {
  blessing?: string;
  groom: string;
  conjunction: string;
  bride: string;
  announcement?: string;
  scrollCue?: string;
}

export interface LayerPosition {
  xPercent: number; // percentage translation X (e.g. 7.0 = 7%)
  yPercent: number; // percentage translation Y (e.g. 20.0 = 20%)
  scale: number; // base uniform scale (e.g. 0.82)
  origin: string; // transform origin e.g. 'top left' or 'bottom center'
  zIndex: number;
}

export interface LayerParallaxRates {
  sky: number; // +0.30
  clouds: number; // +0.25
  typography: number; // +0.65
  church: number; // -0.10
  trees: number; // 0
  foreground: number; // -0.05
}

export interface HeroLayerConfig {
  id: string;
  name: string;
  src: string;
  alt: string;
  position: LayerPosition;
  anchor: 'fill' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'bottom-center';
}

export interface HeroCalibrationConfig {
  referenceWidth: number; // 941
  referenceHeight: number; // 1672
  mobileMaxWidth: number; // 480
  heroHeightPx: number; // e.g. 1350px for smooth 400-500px scrollable travel
  parallaxRates: LayerParallaxRates;
  layers: {
    sky: HeroLayerConfig;
    clouds: HeroLayerConfig;
    church: HeroLayerConfig;
    treeLeft: HeroLayerConfig;
    treeRight: HeroLayerConfig;
    foreground: HeroLayerConfig;
  };
  typography: {
    topPercent: number;
    zIndex: number;
  };
}

export interface WeddingHeroProps {
  content?: Partial<HeroContentConfig>;
  calibration?: Partial<HeroCalibrationConfig>;
  className?: string;
  onScrollDistance?: (pixels: number) => void;
  startReveal?: boolean;
}
