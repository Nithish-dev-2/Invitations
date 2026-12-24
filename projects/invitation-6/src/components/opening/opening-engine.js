/** One-shot opening choreography. No animation library or timers required. */
export function mountOpening(root, options = {}) {
  const button = root.querySelector('[data-seal-button]');
  const seal = root.querySelector('[data-seal-motion]');
  const flowers = [...root.querySelectorAll('[data-flower]')];
  const leaves = [...root.querySelectorAll('[data-leaves]')];
  const cloths = [...root.querySelectorAll('[data-cloth]')];
  const fades = [...root.querySelectorAll('[data-fade]')];
  const channels = [...root.querySelectorAll('[data-dissolve-channel]')];
  if (!button || !seal) throw new Error('Opening markup is incomplete.');
  const reduced = options.reducedMotion ?? window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const maskSupported = CSS.supports('mask-image', 'linear-gradient(black,transparent)') || CSS.supports('-webkit-mask-image', 'linear-gradient(black,transparent)');
  const clamp = v => Math.max(0, Math.min(1, v));
  const phase = (t, start, duration) => clamp((t - start) / duration);
  const ease = v => v * v * (3 - 2 * v);
  let raf = 0, start = 0, running = false, finished = false, destroyed = false, loaded = false;
  function paint(t) {
    root.hidden = false;
    const fall = ease(phase(t, 400, 1750));
    const dissolve = ease(phase(t, 1150, 1000));
    const glow = Math.sin(Math.PI * phase(t, 0, 700));
    seal.style.transform = `perspective(800px) translate(${Math.sin(fall * Math.PI * 3) * 7}%,${105 * fall}%) rotateX(${Math.sin(fall * Math.PI * 2) * 18}deg) rotateY(${Math.sin(fall * Math.PI * 3) * 22}deg) rotateZ(${17 * fall - Math.sin(fall * Math.PI * 2) * 12}deg)`;
    seal.style.filter = `brightness(${1 + .28 * glow}) saturate(${1 - .12 * glow}) drop-shadow(0 0 ${3 + 22 * glow}px rgba(255,214,139,${.12 + .62 * glow}))`;
    seal.style.opacity = String(1 - phase(t, 1650, 500));
    channels.forEach(channel => channel.setAttribute('intercept', String(1 - 11 * dissolve)));
    flowers.forEach((node, i) => {
      const p = ease(phase(t, 570 + i * 80, 1000));
      const dir = node.dataset.side === 'left' ? -1 : 1;
      node.style.transform = `translate(${dir * 14 * p}%,${8 * p}%) rotate(${dir * (22 + i * 3) * p}deg) scale(${1 - .06 * p})`;
      node.style.opacity = String(1 - phase(p, .18, .82));
    });
    leaves.forEach((node, i) => {
      const p = ease(phase(t, 700 + i * 60, 1000));
      const dir = node.dataset.side === 'left' ? -1 : 1;
      node.style.transform = `translate(${dir * 10 * p}%,${5 * p}%) rotate(${dir * 16 * p}deg)`;
      node.style.opacity = String(1 - p);
    });
    cloths.forEach(node => {
      const p = ease(phase(t, 1100, 1250));
      const dir = node.dataset.side === 'left' ? -1 : 1;
      node.style.transform = `translateX(${dir * 122 * p}%) rotate(${dir * 3 * p}deg)`;
      node.style.opacity = String(1 - phase(p, .12, .88));
    });
    fades.forEach(node => { node.style.opacity = String(1 - ease(phase(t, 1550, 950))); });
    const lift = ease(phase(t, 1800, 1700));
    root.style.opacity = String(1 - .12 * lift);
    if (maskSupported) {
      const edge = 100 - 108 * lift;
      const mask = lift <= 0 ? 'linear-gradient(black,black)' : lift >= 1 ? 'linear-gradient(transparent,transparent)' : `linear-gradient(to bottom,black 0%,black ${edge}%,transparent ${edge + 7}%,transparent 100%)`;
      root.style.maskImage = mask;
      root.style.webkitMaskImage = mask;
      root.style.clipPath = 'none';
    } else root.style.clipPath = `inset(0 0 ${lift * 100}% 0)`;
    root.dataset.time = String(Math.round(t));
  }
  function finish() {
    if (finished || destroyed) return;
    finished = true;
    running = false;
    root.hidden = true;
    root.setAttribute('aria-hidden', 'true');
    root.dataset.state = 'opened';
    options.onOpenComplete?.();
  }
  function tick(now) {
    if (destroyed) return;
    const t = now - start;
    if (reduced) root.style.opacity = String(1 - clamp(t / 180));
    else paint(t);
    if (t >= (reduced ? 180 : 3500)) finish();
    else raf = requestAnimationFrame(tick);
  }
  function open() {
    if (!loaded || running || finished || destroyed) return false;
    running = true;
    button.disabled = true;
    root.dataset.state = 'opening';
    options.onOpenStart?.();
    start = performance.now();
    raf = requestAnimationFrame(tick);
    return true;
  }
  function reset() {
    cancelAnimationFrame(raf);
    running = false;
    finished = false;
    root.removeAttribute('aria-hidden');
    root.dataset.state = loaded ? 'ready' : 'loading';
    button.disabled = !loaded;
    paint(0);
  }
  const images = [...root.querySelectorAll('img')].map(img => img.decode().catch(() => false));
  if (options.waitFor) images.push(Promise.resolve(options.waitFor).catch(() => false));
  const sealImage = new Image();
  sealImage.src = button.dataset.sealSrc;
  images.push(sealImage.decode().catch(() => false));
  button.disabled = true;
  button.addEventListener('click', open);
  root.dataset.state = 'loading';
  paint(0);
  const ready = Promise.all(images).then(results => {
    if (destroyed) return { failed: 0 };
    loaded = true;
    button.disabled = false;
    root.dataset.state = 'ready';
    const failed = results.filter(v => v === false).length;
    root.dataset.assets = failed ? 'partial' : 'ready';
    return { failed };
  });
  return {
    ready, open, reset,
    /** Review a timestamp in ms without starting playback or firing the callback. */
    seek(t) { cancelAnimationFrame(raf); running = false; paint(Math.max(0, Math.min(3500, t))); },
    destroy() { destroyed = true; cancelAnimationFrame(raf); button.removeEventListener('click', open); }
  };
}
