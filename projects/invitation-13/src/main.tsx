import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
window.addEventListener('pageshow', () => {
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
});

const hideInitialLoader = () => {
  const loader = document.getElementById('initial-loader');
  if (!loader) return;
  loader.classList.add('is-ready');
  window.setTimeout(() => loader.remove(), 260);
};

if (document.readyState === 'complete') {
  window.requestAnimationFrame(hideInitialLoader);
} else {
  window.addEventListener('load', hideInitialLoader, { once: true });
}
window.setTimeout(hideInitialLoader, 5000);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
