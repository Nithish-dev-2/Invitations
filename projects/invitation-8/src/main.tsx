import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { PhoneFrame } from './components/PhoneFrame';
import './index.css';

// The "Loading..." screen covers only the opening screen + first (hero) section.
// Everything below the hero lazy-loads behind, while the guest is already reading.
const FIRST_SCREEN_ASSETS = [
  '/invitation-8/assets/burgundy-floral-gold-frame.webp',
  '/invitation-8/assets/envelope-clean-only.webp',
  '/invitation-8/assets/hero-bg-arch.webp',
  '/invitation-8/assets/hero-couple-cutout.webp',
  '/invitation-8/assets/hero-watercolor-splash-cropped.webp',
  '/invitation-8/assets/hero-botanical-corner.webp',
  '/invitation-8/assets/hero-botanical-sprig-right.webp',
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
  setTimeout(() => loader.remove(), 420);
};

// Tablet/desktop (and not already inside the frame): show the invitation inside a phone frame.
const isFramed = window.self !== window.top;
const wideQuery = window.matchMedia('(min-width: 640px)');
const showPhoneFrame = !isFramed && wideQuery.matches;
if (!isFramed) wideQuery.addEventListener('change', () => window.location.reload());
if (isFramed) document.documentElement.classList.add('is-framed');

if (showPhoneFrame) {
  hideLoader(); // the framed invitation shows its own loader
} else {
  Promise.race([
    Promise.all([...FIRST_SCREEN_ASSETS.map(loadImage), document.fonts.ready]),
    new Promise((r) => setTimeout(r, 8000)), // never block longer than 8s on slow networks
  ]).then(hideLoader);
}

const rootElement = document.getElementById('root');

if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>{showPhoneFrame ? <PhoneFrame /> : <App />}</React.StrictMode>
  );
}
