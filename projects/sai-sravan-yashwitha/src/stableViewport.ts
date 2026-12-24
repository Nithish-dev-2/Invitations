export function measureViewport(innerWidth: number, innerHeight: number, visualHeight?: number, smallHeight?: number) {
  const heights = [innerHeight, visualHeight, smallHeight].filter((value): value is number => typeof value === 'number' && Number.isFinite(value) && value > 0);
  return { width: Math.round(innerWidth), height: Math.floor(Math.min(...heights)) };
}

// Measure behind the loader, then preserve a safe mobile height when browser chrome moves.
export function installStableViewport() {
  let loading = true;
  let lastChange = performance.now();
  let size = { width: 0, height: 0 };
  let timer = 0;
  const read = () => {
    const probe = document.createElement('div');
    probe.style.cssText = 'position:fixed;top:0;left:0;width:0;height:100svh;visibility:hidden;pointer-events:none';
    document.body.appendChild(probe);
    const smallHeight = probe.getBoundingClientRect().height;
    probe.remove();
    return measureViewport(window.innerWidth, window.innerHeight, window.visualViewport?.height, smallHeight);
  };
  const update = () => {
    const next = read();
    if (next.width === size.width && Math.abs(next.height - size.height) <= 1) return;
    size = next;
    lastChange = performance.now();
    document.documentElement.style.setProperty('--browser-height', `${size.height}px`);
    document.documentElement.style.setProperty('--screen-height', `${size.height}px`);
  };
  const resize = () => {
    if (loading) { update(); return; }
    const mobilePortrait = window.innerWidth < 600 && window.innerHeight > window.innerWidth;
    if (mobilePortrait && Math.abs(window.innerWidth - size.width) <= 1) return;
    window.clearTimeout(timer);
    timer = window.setTimeout(update, 180);
  };
  update();
  window.addEventListener('resize', resize);
  window.addEventListener('orientationchange', resize);
  window.visualViewport?.addEventListener('resize', resize);
  return {
    async lock() {
      update();
      const started = performance.now();
      await new Promise<void>((resolve) => {
        const settle = () => {
          const now = performance.now();
          if (now - lastChange >= 180 || now - started >= 1500) { loading = false; resolve(); }
          else window.requestAnimationFrame(settle);
        };
        window.requestAnimationFrame(settle);
      });
    },
    cleanup() {
      window.clearTimeout(timer);
      window.removeEventListener('resize', resize);
      window.removeEventListener('orientationchange', resize);
      window.visualViewport?.removeEventListener('resize', resize);
    },
  };
}
