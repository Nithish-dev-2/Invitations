export interface CelebrationEvent {
  id: string;
  name: string;
  label?: string;
  localDate?: string;
  displayDate: string;
  localTime?: string;
  displayTime: string;
  caption: string;
  image: string;
  imageAlt: string;
}

/** Simplified item shape for reusable celebration card integrations. */
export type CelebrationItem = {
  id: number;
  title: string;
  date: string;
  subtitle: string;
  image: string;
};

export interface CelebrationsManifest {
  timeZone?: string;
  events: CelebrationEvent[];
}

export const CELEBRATIONS_BASE = `${import.meta.env.BASE_URL}celebrations/`;
export const UNLOCK_STORAGE_KEY = 'inv24_celebrations_peeled';

export function celebrationAsset(fileName: string): string {
  return `${CELEBRATIONS_BASE}${fileName}`;
}

export function preloadImage(src: string): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
    if (typeof img.decode === 'function') {
      img.decode().then(
        () => resolve(true),
        () => resolve(false),
      );
    } else {
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
    }
  });
}

export async function loadCelebrationEvents(): Promise<CelebrationEvent[]> {
  const res = await fetch(celebrationAsset('events.json'));
  if (!res.ok) {
    throw new Error(`Failed to load events.json (${res.status})`);
  }
  const data = (await res.json()) as CelebrationsManifest;
  return Array.isArray(data.events) ? data.events : [];
}
