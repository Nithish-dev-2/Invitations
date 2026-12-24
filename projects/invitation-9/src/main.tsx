import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { PhoneFrame } from './components/PhoneFrame';
import './index.css';

// The "Loading..." screen covers only the opening (ribbon) screen + first (hero) section.
// Everything below the hero lazy-loads behind, while the guest is already reading.
const FIRST_SCREEN_ASSETS = [
  '/invitation-9/assets/store-bg.webp',
  '/invitation-9/assets/emerald-draped-cloth.webp',
  '/invitation-9/assets/emerald-ribbon-horizontal.webp',
  '/invitation-9/assets/emerald-ribbon-vertical.webp',
  '/invitation-9/assets/emerald-bow-cutout.webp',
  '/invitation-9/assets/ziva-logo.webp',
  '/invitation-9/assets/ziva-storefront-bg.webp',
  '/invitation-9/assets/emerald-cloth-ziva.webp',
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

// Laptop/desktop/tablet (and not already inside the frame): show the invitation inside a phone frame.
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

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>{showPhoneFrame ? <PhoneFrame /> : <App />}</React.StrictMode>
);
