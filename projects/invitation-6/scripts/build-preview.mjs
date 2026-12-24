import { createServer } from 'vite';
import { renderToStaticMarkup } from 'react-dom/server';
import React from 'react';
import fs from 'node:fs/promises';
import path from 'node:path';

// Run after npm run build. The preview is a standalone snapshot of the same
// component markup, artwork, fonts, and production CSS, with small DOM controls.
const root = process.cwd();
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
try {
  const { default: App } = await server.ssrLoadModule('/src/App.tsx');
  let markup = renderToStaticMarkup(React.createElement(App));
  markup = markup.replace(/<link\b[^>]*rel="preload"[^>]*>/g, '');
  const assetDirs = [
    path.join(root, 'public/assets/navy-vows'),
    path.join(root, 'public/assets/ivory-vows'),
    path.join(root, 'public/assets/timeline'),
    path.join(root, 'public/assets/gallery')
  ];
  for (const dir of assetDirs) {
    try {
      const dirName = path.basename(dir);
      for (const name of await fs.readdir(dir)) {
        if (!name.endsWith('.webp') && !name.endsWith('.png') && !name.endsWith('.jpg') && !name.endsWith('.svg')) continue;
        const bytes = await fs.readFile(path.join(dir, name));
        const mime = name.endsWith('.png') ? 'image/png' : (name.endsWith('.jpg') ? 'image/jpeg' : (name.endsWith('.svg') ? 'image/svg+xml' : 'image/webp'));
        markup = markup.replaceAll(`/assets/${dirName}/${name}`, `data:${mime};base64,${bytes.toString('base64')}`);
      }
    } catch (e) {
      // directory might not exist yet
    }
  }
  const built = await fs.readdir(path.join(root, 'dist/assets'));
  const cssFile = built.find(name => name.endsWith('.css'));
  if (!cssFile) throw new Error('Run npm run build before building the preview.');
  let css = await fs.readFile(path.join(root, 'dist/assets', cssFile), 'utf8');
  for (const name of built.filter(name => name.endsWith('.woff2') || name.endsWith('.ttf'))) {
    const bytes = await fs.readFile(path.join(root, 'dist/assets', name));
    const mime = name.endsWith('.woff2') ? 'data:font/woff2;base64' : 'data:font/truetype;base64';
    css = css.replaceAll(`/assets/${name}`, `${mime},${bytes.toString('base64')}`);
  }
  const script = `
    const hero = document.querySelector('.ivory-hero');
    const skip = document.querySelector('.ivory-skip');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let settle, cancelled = false;
    function finish() {
      clearTimeout(settle);
      hero.dataset.phase = 'complete';
      if (skip) skip.hidden = true;
    }
    function play() {
      clearTimeout(settle);
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (reduced.matches) { finish(); return; }
      hero.dataset.phase = 'loading';
      if (skip) skip.hidden = false;
      void hero.offsetWidth;
      hero.dataset.phase = 'playing';
      settle = setTimeout(finish, 4100);
    }
    if (skip) skip.addEventListener('click', () => { cancelled = true; finish(); });
    document.querySelector('.replay-button').addEventListener('click', play);
    reduced.addEventListener('change', () => { if (reduced.matches) finish(); });
    if (reduced.matches) finish();
    else Promise.race([
      Promise.all([...document.images].map(img => img.decode ? img.decode().catch(() => {}) : Promise.resolve())),
      new Promise(resolve => setTimeout(resolve, 3000))
    ]).then(() => { if (!cancelled) play(); });
  `;
  const html = `<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover"><meta name="theme-color" content="#f7f3eb"><title>Ivory Vows · Animated preview</title><style>${css}</style></head><body>${markup}<script>${script}</script></body></html>`;
  await fs.writeFile(path.join(root, 'preview.html'), html);
  console.log(`Saved standalone preview.html (${(Buffer.byteLength(html)/1024/1024).toFixed(2)} MiB).`);
} finally {
  await server.close();
}
