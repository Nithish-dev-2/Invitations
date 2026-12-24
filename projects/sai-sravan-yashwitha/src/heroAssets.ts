const folder = '/sai-sravan-yashwitha/invitation/site/';
const pages: Record<number, string[]> = {
  1: ['together-top.webp', 'together.webp', 'logo-transparent.webp', 'divider-maroon.webp'],
  2: ['parents-mobile-v2.webp', 'ganesha.webp', 'divider-maroon.webp'],
  3: ['celebrations-festive-mobile-v6.webp', 'ganesha.webp', 'divider-maroon.webp'],
  4: ['wedding-top.webp', 'wedding.webp', 'divider-maroon.webp'],
  5: ['reception-mobile-v2.webp', 'ganesha.webp', 'icon-toast.webp', 'divider-gold.webp'],
  6: ['closing.webp', 'ganesha.webp', 'garland.webp', 'lamp.webp', 'message-card-generated.webp'],
};

export function heroAssets(hash: string, framed: boolean) {
  const match = hash.match(/^#slide-([1-6])$/);
  const assets = match ? pages[Number(match[1])].map((file) => folder + file) : ['/sai-sravan-yashwitha/invitation/intro-envelope-sacred.webp', ...pages[1].map((file) => folder + file)];
  return framed ? [...assets, folder + 'phone-surround.webp'] : assets;
}

export function loadImages(urls: string[], createImage: () => HTMLImageElement = () => new Image()) {
  return Promise.all(urls.map((url) => new Promise<void>((resolve, reject) => {
    const image = createImage();
    image.onload = () => {
      if (!image.naturalWidth) { reject(new Error(`Image unavailable: ${url}`)); return; }
      if (image.decode) void image.decode().then(resolve, reject);
      else resolve();
    };
    image.onerror = () => reject(new Error(`Image unavailable: ${url}`));
    image.src = url;
  })));
}

export async function prepareHero() {
  const framed = window.matchMedia('(min-width: 600px), (orientation: landscape)').matches;
  const fonts = document.fonts ? Promise.all([
    document.fonts.load('400 16px Script'),
    document.fonts.load('400 16px OpeningSerif'),
    document.fonts.load('400 16px InvitationSerif'),
    document.fonts.load('400 16px Caps'),
  ]) : Promise.resolve();
  await Promise.all([loadImages(heroAssets(window.location.hash, framed)), fonts]);
}
