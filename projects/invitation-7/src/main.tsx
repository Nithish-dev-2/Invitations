import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { App } from './App';
import { PhoneFrame } from './components/PhoneFrame';

// Hide the "Loading..." screen once the opening-screen artwork and fonts are ready.
const OPENING_ASSETS = [
  '/invitation-7/assets/opening/opening-background.webp',
  '/invitation-7/assets/opening/opening-clouds.webp',
  '/invitation-7/assets/opening/opening-seal.webp',
  '/invitation-7/assets/opening/opening-flowers-left.webp',
  '/invitation-7/assets/opening/opening-flowers-right.webp',
  '/invitation-7/assets/opening/opening-ribbon-left-v2.webp',
  '/invitation-7/assets/opening/opening-ribbon-right-v2.webp',
  '/invitation-7/assets/opening/opening-leaves-top-left.webp',
  '/invitation-7/assets/opening/opening-leaves-bottom-right.webp',
  // First section (hero) — the loader covers only these two screens; later sections lazy-load behind.
  '/invitation-7/assets/hero/sky.webp',
  '/invitation-7/assets/hero/clouds.webp',
  '/invitation-7/assets/hero/church.webp',
  '/invitation-7/assets/hero/tree-left.webp',
  '/invitation-7/assets/hero/tree-right.webp',
  '/invitation-7/assets/hero/foreground.webp',
];

const loadImage = (src: string) =>
  new Promise<void>((resolve) => {
    const img = new Image();
    img.onload = img.onerror = () => resolve();
    img.src = src;
  });

const hideLoader = () => {
  const loader = document.getElementById('initial-loader');
  if (!loader) return;
  loader.classList.add('is-ready');
  setTimeout(() => loader.remove(), 320);
};

// Tablet/desktop (not already framed): show the site inside a phone frame instead.
const isFramed = window.self !== window.top;
const wideQuery = window.matchMedia('(min-width: 600px)');
const showPhoneFrame = !isFramed && wideQuery.matches;
if (!isFramed) wideQuery.addEventListener('change', () => window.location.reload());
if (isFramed) document.documentElement.classList.add('is-framed');

if (showPhoneFrame) {
  hideLoader(); // the framed site shows its own loader
} else {
  Promise.race([
    Promise.all([...OPENING_ASSETS.map(loadImage), document.fonts.ready]),
    new Promise((r) => setTimeout(r, 8000)), // never block longer than 8s on slow networks
  ]).then(hideLoader);
}

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>{showPhoneFrame ? <PhoneFrame /> : <App />}</StrictMode>
  );
}
