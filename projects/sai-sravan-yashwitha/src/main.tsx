import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { prepareHero } from './heroAssets';
import { installStableViewport } from './stableViewport';

// A reload always starts again at the welcome envelope: drop the #slide-N the page wrote while
// scrolling, before the hero assets and the app read it. A fresh visit to a #slide-N link still opens that page.
function isReload() {
  try {
    const entry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    if (entry) return entry.type === 'reload';
    return (performance as unknown as { navigation?: { type: number } }).navigation?.type === 1;
  } catch { return false; }
}
if (isReload() && /^#slide-\d+$/.test(window.location.hash)) {
  window.history.replaceState(null, '', window.location.pathname + window.location.search);
}

const viewport = installStableViewport();

// Keep the HTML loading screen until the first view's artwork is decoded and fonts are ready.
async function startInvitation() {
await prepareHero();
await viewport.lock();
// Tell the boot safety net in index.html that the app started, then tidy the URL
// if it was reloaded with a cache-busting ?v= parameter.
(window as unknown as { __inviteBooted?: boolean }).__inviteBooted = true;
try { sessionStorage.removeItem('invite-reload'); } catch { /* storage may be blocked */ }
document.getElementById('boot-fallback')?.setAttribute('hidden', '');
if (/[?&]v=\d+/.test(window.location.search)) {
  const params = new URLSearchParams(window.location.search); params.delete('v');
  const query = params.toString();
  window.history.replaceState(null, '', window.location.pathname + (query ? `?${query}` : '') + window.location.hash);
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
}

void startInvitation().catch(() => {
  // Leave the solid loading screen in place instead of showing broken or partial artwork.
  document.getElementById('boot-fallback')?.removeAttribute('hidden');
});
