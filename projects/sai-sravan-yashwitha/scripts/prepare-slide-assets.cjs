// Builds the slide artwork in public/invitation/site from text-free captures of the
// reference sections (3x, 414px-wide layout) and the downloaded Canva assets.
// Usage: node scripts/prepare-slide-assets.cjs <captureDir>
// Each background is split into an optional top-anchored part and a bottom-anchored part, and
// each part's inner edge is faded into the slide's paper colour (baked in, so no CSS masks are
// needed and the PDF can embed the JPEGs directly). The paper colour fills extra height on tall screens.
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');
const cap = process.argv[2];
const out = 'public/invitation/site';
fs.mkdirSync(out, { recursive: true });
const names = JSON.parse(fs.readFileSync('tmp/canva-names.json', 'utf8'));
const canva = (i) => path.join('tmp/canva', names[i]);
const W = 900;

// Rows are in 414px layout units (captures are 3x). `x` crops columns (also layout units).
// fadeB/fadeT: share of the part's height faded into `paper` (bottom part fades at its top edge,
// top part at its bottom edge). `tint` is an extra SVG gradient laid over the bottom part.
const RECEPTION_TINT = '<stop offset="0" stop-color="#2c0a10"/><stop offset=".3" stop-color="#4a1119" stop-opacity=".9"/><stop offset=".5" stop-color="#5a1a1f" stop-opacity=".65"/><stop offset=".68" stop-color="#5a1a1f" stop-opacity="0"/>';
const slides = [
  { name: 'together', file: 'x-s0.png', top: [60, 440], bottom: [440, 674], paper: '#f2d0aa', fadeB: 0.22, fadeT: 0.12 },
  { name: 'parents', file: 'x-s1.png', bottom: [0, 648], paper: '#e9cba6', fadeB: 0.09 },
  { name: 'celebrations', file: 'x-s2.png', bottom: [0, 633], paper: '#efcf9e', fadeB: 0.09 },
  { name: 'wedding', file: 'x-s3.png', top: [0, 230], bottom: [230, 720], paper: '#f9b67f', fadeB: 0.07, fadeT: 0.1 },
  { name: 'reception', file: 'x-s4.png', x: [16, 397], bottom: [0, 615], paper: '#2c0a10', fadeB: 0.16, tint: RECEPTION_TINT },
  { name: 'closing', canva: 130, paper: '#540a09', fadeB: 0.06 },
];

async function part(src, scale, x, rows) {
  const m = await sharp(src).metadata();
  const left = Math.round(x[0] * scale), width = Math.round((x[1] - x[0]) * scale);
  const top = Math.round(rows[0] * scale), height = Math.min(m.height - top, Math.round((rows[1] - rows[0]) * scale));
  return sharp(await sharp(src).extract({ left, top, width, height }).resize({ width: W }).toBuffer());
}

// Fade an image's top (dir 'top') or bottom edge into `paper`, optionally under a tint, and save as JPEG.
async function bake(img, file, paper, fade, dir, tint) {
  const { height } = await img.metadata();
  const fadeStops = dir === 'top'
    ? `<stop offset="0" stop-color="${paper}"/><stop offset="${fade}" stop-color="${paper}" stop-opacity="0"/>`
    : `<stop offset="${1 - fade}" stop-color="${paper}" stop-opacity="0"/><stop offset="1" stop-color="${paper}"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${height}"><defs>
    <linearGradient id="f" x1="0" y1="0" x2="0" y2="1">${fadeStops}</linearGradient>
    ${tint ? `<linearGradient id="t" x1="0" y1="0" x2="0" y2="1">${tint}</linearGradient>` : ''}</defs>
    ${tint ? `<rect width="100%" height="100%" fill="url(#t)"/>` : ''}<rect width="100%" height="100%" fill="url(#f)"/></svg>`;
  await img.composite([{ input: Buffer.from(svg) }]).flatten({ background: paper }).jpeg({ quality: 80, mozjpeg: true }).toFile(file);
  return (height / W).toFixed(4);
}

(async () => {
  for (const s of slides) {
    let ratio, topRatio = '';
    if (s.canva !== undefined) {
      ratio = await bake(sharp(await sharp(canva(s.canva)).resize({ width: W }).toBuffer()), `${out}/${s.name}.jpg`, s.paper, s.fadeB, 'top');
    } else {
      const src = path.join(cap, s.file);
      const x = s.x || [0, 414];
      if (s.top) topRatio = await bake(await part(src, 3, x, s.top), `${out}/${s.name}-top.jpg`, s.paper, s.fadeT, 'bottom');
      ratio = await bake(await part(src, 3, x, s.bottom), `${out}/${s.name}.jpg`, s.paper, s.fadeB, 'top', s.tint);
    }
    console.log(s.name, 'bottom ratio', ratio, topRatio && `top ratio ${topRatio}`);
  }
  const icons = { ganesha: 124, 'icon-haldi': 150, 'icon-pellikoduku': 222, 'icon-pellikuthuru': 171, 'icon-toast': 145, 'divider-maroon': 11, 'divider-gold': 49, garland: 94, lamp: 87 };
  for (const [name, i] of Object.entries(icons)) await sharp(canva(i)).webp({ quality: 88, alphaQuality: 90 }).toFile(`${out}/${name}.webp`);
  // Logo: lift the artwork off its white paper so it sits on any background.
  const logo = await sharp('reference/WhatsApp Image 2026-11-27 at 2.58.09 PM (2).jpeg').resize({ width: 640 }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const rgba = Buffer.alloc(logo.info.width * logo.info.height * 4);
  for (let p = 0; p < logo.info.width * logo.info.height; p++) {
    const r = logo.data[p * 3], g = logo.data[p * 3 + 1], b = logo.data[p * 3 + 2];
    const a = Math.max(0, Math.min(1, (Math.max(255 - r, 255 - g, 255 - b) - 10) / 45));
    const un = (c) => (a > 0.01 ? Math.max(0, Math.min(255, (c - (1 - a) * 255) / a)) : 0);
    rgba[p * 4] = un(r); rgba[p * 4 + 1] = un(g); rgba[p * 4 + 2] = un(b); rgba[p * 4 + 3] = Math.round(a * 255);
  }
  await sharp(rgba, { raw: { width: logo.info.width, height: logo.info.height, channels: 4 } }).trim().webp({ quality: 86, alphaQuality: 90 }).toFile(`${out}/logo.webp`);
  for (const f of fs.readdirSync(out)) console.log(f, fs.statSync(`${out}/${f}`).size);
})();
