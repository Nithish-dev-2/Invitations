// Responsive shoreline canvas entrance:
// - Adapts seamlessly to tall portrait phones with zero top/bottom letterbox gaps
// - Walks Sivan & Parvathy together, clasps hands, then crossfades into the single
//   Divine Couple Walking at Sunset artwork with subtle living ocean & sunset light

const urls = {
  beach: new URL('./assets/shoreline.webp', import.meta.url),
  joined: new URL('./assets/divine-couple-sunset.webp', import.meta.url),
  s: new URL('./assets/sivan-body.webp', import.meta.url),
  p: new URL('./assets/parvathy-body.webp', import.meta.url),
  sh: new URL('./assets/sivan-hand.webp', import.meta.url),
  ph: new URL('./assets/parvathy-hand.webp', import.meta.url),
  clasp: new URL('./assets/clasp.webp', import.meta.url),
};

const clamp = (n) => Math.max(0, Math.min(1, n));
const ease = (n) => {
  const u = clamp(n);
  return u * u * (3 - 2 * u);
};

// Sunlit specular glints along the ocean sun path & shallow surf
const OCEAN_GLINTS = [
  { xFrac: 0.545, yFrac: 0.185, s: 5.5, freq: 1.8, phase: 0.2 },
  { xFrac: 0.585, yFrac: 0.235, s: 6.2, freq: 2.2, phase: 1.1 },
  { xFrac: 0.515, yFrac: 0.275, s: 5.0, freq: 1.6, phase: 2.0 },
  { xFrac: 0.56, yFrac: 0.325, s: 6.8, freq: 2.0, phase: 0.6 },
  { xFrac: 0.61, yFrac: 0.365, s: 5.2, freq: 1.7, phase: 2.8 },
  { xFrac: 0.165, yFrac: 0.345, s: 5.4, freq: 1.9, phase: 0.9 },
  { xFrac: 0.095, yFrac: 0.455, s: 5.8, freq: 1.5, phase: 1.7 },
  { xFrac: 0.845, yFrac: 0.295, s: 5.0, freq: 2.1, phase: 2.4 },
  { xFrac: 0.54, yFrac: 0.615, s: 6.0, freq: 1.65, phase: 1.4 },
  { xFrac: 0.495, yFrac: 0.665, s: 5.2, freq: 1.9, phase: 0.3 },
];

// Gentle upward-drifting golden coastal breeze bokeh motes across sea, horizon, and sky
const BREEZE_MOTES = Array.from({ length: 18 }, (_, i) => ({
  xFrac: 0.06 + ((i * 0.173) % 0.88),
  yBaseFrac: 0.14 + ((i * 0.119) % 0.46),
  phase: (i * 0.23) % 1,
  speed: 0.042 + (i % 4) * 0.009,
  drift: 12 + (i % 4) * 5,
  size: 8.5 + (i % 4) * 2.6,
  alpha: 0.56 + (i % 3) * 0.14,
}));

export function mountShoreline(canvas) {
  const ctx = canvas.getContext('2d');
  const stage = canvas.parentElement;
  if (!ctx || !stage) {
    if (stage) stage.dataset.fallback = '';
    return () => {};
  }

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let disposed = false;
  let visible = true;
  let frame = 0;
  let previous = null;
  let elapsed = 0;
  let images = null;

  let W = 900;
  let H = 1600;
  let masksBuiltForH = 0;

  const footprintsLayer = document.createElement('canvas');
  footprintsLayer.width = 900;
  footprintsLayer.height = 1600;

  const foreground = document.createElement('canvas');
  foreground.width = 900;
  foreground.height = 831;
  const fg = foreground.getContext('2d');

  const waterLayer = document.createElement('canvas');
  const surfLayer = document.createElement('canvas');

  // Pre-rendered glowing golden bokeh sprite for smooth zero-allocation breeze motes
  const moteSprite = document.createElement('canvas');
  moteSprite.width = 32;
  moteSprite.height = 32;
  const mc = moteSprite.getContext('2d');
  if (mc) {
    const g = mc.createRadialGradient(16, 16, 1, 16, 16, 16);
    g.addColorStop(0, 'rgba(255, 252, 232, 1)');
    g.addColorStop(0.28, 'rgba(255, 238, 178, 0.72)');
    g.addColorStop(0.65, 'rgba(255, 214, 130, 0.22)');
    g.addColorStop(1, 'rgba(255, 214, 130, 0)');
    mc.fillStyle = g;
    mc.fillRect(0, 0, 32, 32);
  }

  function buildMaskedLayers() {
    if (!images) return;

    // 1. Footprints & wet-sand reflection band from joined artwork
    const fp = footprintsLayer.getContext('2d');
    fp.clearRect(0, 0, 900, 1600);
    fp.globalCompositeOperation = 'source-over';
    fp.drawImage(images.joined, 0, 0, 900, 1600);
    const fgGrad = fp.createLinearGradient(0, 0, 0, 1600);
    fgGrad.addColorStop(0, 'rgba(0,0,0,0)');
    fgGrad.addColorStop(0.575, 'rgba(0,0,0,0)');
    fgGrad.addColorStop(0.605, 'rgba(0,0,0,1)');
    fgGrad.addColorStop(0.71, 'rgba(0,0,0,1)');
    fgGrad.addColorStop(0.75, 'rgba(0,0,0,0)');
    fgGrad.addColorStop(1, 'rgba(0,0,0,0)');
    fp.globalCompositeOperation = 'destination-in';
    fp.fillStyle = fgGrad;
    fp.fillRect(0, 0, 900, 1600);

    const bgScale = H / 1600;
    const bgW = 900 * bgScale;
    const bgX = (W - bgW) / 2;

    // 2. Ocean wave shimmer layer built strictly from couple-free shoreline plate
    waterLayer.width = W;
    waterLayer.height = H;
    const wc = waterLayer.getContext('2d');
    wc.clearRect(0, 0, W, H);
    wc.globalCompositeOperation = 'source-over';
    wc.drawImage(images.beach, bgX, 0, bgW, H);
    const wg = wc.createLinearGradient(0, 0, 0, H);
    wg.addColorStop(0, 'rgba(0,0,0,0)');
    wg.addColorStop(0.15, 'rgba(0,0,0,0)');
    wg.addColorStop(0.2, 'rgba(0,0,0,1)');
    wg.addColorStop(0.41, 'rgba(0,0,0,1)');
    wg.addColorStop(0.48, 'rgba(0,0,0,0)');
    wg.addColorStop(1, 'rgba(0,0,0,0)');
    wc.globalCompositeOperation = 'destination-in';
    wc.fillStyle = wg;
    wc.fillRect(0, 0, W, H);
    wc.globalCompositeOperation = 'destination-out';
    for (const ox of [-6, 0, 6]) {
      wc.drawImage(images.s, bgX + ox, 100 * bgScale, bgW, 831 * bgScale);
      wc.drawImage(images.p, bgX + ox, 100 * bgScale, bgW, 831 * bgScale);
      wc.drawImage(images.clasp, bgX + ox, 100 * bgScale, bgW, 831 * bgScale);
    }

    // 3. Left shoreline surf wash layer built strictly from couple-free shoreline plate
    surfLayer.width = W;
    surfLayer.height = H;
    const sc = surfLayer.getContext('2d');
    sc.clearRect(0, 0, W, H);
    sc.globalCompositeOperation = 'source-over';
    sc.drawImage(images.beach, bgX, 0, bgW, H);
    const sgV = sc.createLinearGradient(0, 0, 0, H);
    sgV.addColorStop(0, 'rgba(0,0,0,0)');
    sgV.addColorStop(0.26, 'rgba(0,0,0,0)');
    sgV.addColorStop(0.35, 'rgba(0,0,0,1)');
    sgV.addColorStop(0.62, 'rgba(0,0,0,1)');
    sgV.addColorStop(0.69, 'rgba(0,0,0,0)');
    sgV.addColorStop(1, 'rgba(0,0,0,0)');
    sc.globalCompositeOperation = 'destination-in';
    sc.fillStyle = sgV;
    sc.fillRect(0, 0, W, H);
    const sgH = sc.createLinearGradient(0, 0, W, 0);
    sgH.addColorStop(0, 'rgba(0,0,0,1)');
    sgH.addColorStop(0.24, 'rgba(0,0,0,1)');
    sgH.addColorStop(0.39, 'rgba(0,0,0,0)');
    sgH.addColorStop(1, 'rgba(0,0,0,0)');
    sc.fillStyle = sgH;
    sc.fillRect(0, 0, W, H);
    sc.globalCompositeOperation = 'destination-out';
    for (const ox of [-6, 0, 6]) {
      sc.drawImage(images.s, bgX + ox, 100 * bgScale, bgW, 831 * bgScale);
    }
  }

  function updateStageSize(forceRebuild = false) {
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nextH = Math.min(2400, Math.max(1600, Math.round((900 * rect.height) / rect.width)));
    if (nextH !== H || canvas.width !== 900 || canvas.height !== nextH) {
      H = nextH;
      canvas.width = W;
      canvas.height = H;
    }
    if (images && (forceRebuild || masksBuiltForH !== H)) {
      buildMaskedLayers();
      masksBuiltForH = H;
    }
  }

  function draw(t, isStatic = false) {
    if (!images) return;
    const bgScale = H / 1600;
    const bgW = 900 * bgScale;
    const bgX = (W - bgW) / 2;

    // 1. Sunrise beach base + ocean wave/surf animation behind walking entrance
    ctx.drawImage(images.beach, bgX, 0, bgW, H);

    const seaStart = Math.round(0.16 * H);
    const seaEnd = Math.round(0.46 * H);
    const strips = 6;
    const stripH = (seaEnd - seaStart) / strips;
    const tidePhase = Math.sin(t * 0.95);
    const surfDx = tidePhase * (5.5 * bgScale);
    const surfDy = -tidePhase * (2.2 * bgScale);
    const surfAlpha = 0.34 + 0.14 * Math.max(0, tidePhase);

    function drawOceanMotion(weight) {
      if (isStatic || weight <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = 0.38 * weight;
      for (let i = 0; i < strips; i++) {
        const sy = seaStart + i * stripH;
        const dx = Math.sin(t * 1.45 + i * 1.15) * (4.2 * bgScale);
        const dy = Math.cos(t * 1.1 + i * 0.9) * (1.4 * bgScale);
        ctx.drawImage(waterLayer, 0, sy, W, stripH, dx, sy + dy, W, stripH);
      }
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = surfAlpha * weight;
      ctx.drawImage(surfLayer, surfDx, surfDy, W, H);
      ctx.restore();
    }

    // 2. Couple walk-in entrance -> clasp -> smooth crossfade into single Divine Couple artwork
    const a = ease((t - 0.1) / 1.7);
    const b = ease((t - 0.25) / 1.6);
    const join = ease((t - 2) / 0.25);
    const settled = isStatic ? 1 : ease((t - 2.2) / 0.48);

    if (settled < 0.999) {
      drawOceanMotion(1 - settled);

      fg.clearRect(0, 0, 900, 831);
      function actor(key, p, side) {
        fg.save();
        const foot = side < 0 ? 276 : 565;
        const rise = 2.6 * Math.sin(Math.PI * p * 3) ** 2 * Math.sin(Math.PI * p);
        fg.translate(foot + side * (1 - p) * 214, 823 - rise);
        fg.rotate(side * 0.009 * Math.sin(p * Math.PI * 3) * Math.sin(Math.PI * p));
        fg.translate(-foot, -823);
        fg.globalAlpha = ease(p / 0.16) * (1 - join);
        fg.drawImage(images[key + 'h'], 0, 0);
        fg.globalAlpha = ease(p / 0.16);
        fg.drawImage(images[key], 0, 0);
        fg.restore();
      }
      actor('s', a, -1);
      actor('p', b, 1);
      fg.globalAlpha = join;
      fg.drawImage(images.clasp, 0, 0);
      fg.globalAlpha = 1;

      // Wet-sand reflection mirroring the walking couple cleanly at bgScale
      ctx.save();
      ctx.translate(bgX, 923 * bgScale);
      ctx.scale(1, -0.24);
      ctx.globalAlpha = 0.14;
      ctx.drawImage(foreground, 0, 610, 900, 213, 0, -213 * bgScale, bgW, 213 * bgScale);
      ctx.restore();

      ctx.drawImage(footprintsLayer, bgX, 0, bgW, H);
      ctx.drawImage(foreground, bgX, 100 * bgScale, bgW, 831 * bgScale);
    }

    // Crossfade smoothly into the single unified Divine Couple Walking at Sunset plate
    if (settled > 0.001) {
      ctx.save();
      ctx.globalAlpha = settled;
      ctx.drawImage(images.joined, bgX, 0, bgW, H);
      ctx.restore();
      drawOceanMotion(settled);
    }

    // 3. Minimal coastal light & breeze accents (sand glow, star glints, clasp warmth, sunbeams, motes)
    if (!isStatic) {
      // Subtle liquid-gold shimmer across the wet-sand sunset reflection
      const sandWave = Math.sin(t * 1.15);
      const sandRad = ctx.createRadialGradient(
        bgX + 0.56 * bgW + sandWave * 6 * bgScale,
        0.62 * H,
        12 * bgScale,
        bgX + 0.56 * bgW,
        0.64 * H,
        175 * bgScale
      );
      sandRad.addColorStop(0, `rgba(255, 240, 185, ${(0.12 + 0.08 * (0.5 + 0.5 * sandWave)).toFixed(3)})`);
      sandRad.addColorStop(0.55, `rgba(255, 214, 138, ${(0.05 + 0.04 * (0.5 + 0.5 * sandWave)).toFixed(3)})`);
      sandRad.addColorStop(1, 'rgba(255, 214, 138, 0)');
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = sandRad;
      ctx.beginPath();
      ctx.ellipse(bgX + 0.56 * bgW, 0.63 * H, 165 * bgScale, 110 * bgScale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Glowing 4-point ocean sun glints & sunlit specular wave flashes
      for (let i = 0; i < OCEAN_GLINTS.length; i++) {
        const g = OCEAN_GLINTS[i];
        const pulse = Math.max(0, Math.sin(t * g.freq + g.phase)) ** 2;
        if (pulse < 0.06) continue;
        const gx = bgX + g.xFrac * bgW;
        const gy = g.yFrac * H;
        const sz = g.s * bgScale * (0.65 + 0.55 * pulse);

        ctx.save();
        ctx.translate(gx, gy);
        // Horizontal sunlight streak across wave crest
        ctx.fillStyle = `rgba(255, 246, 206, ${(0.52 * pulse).toFixed(3)})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, sz * 1.8, sz * 0.32, 0, 0, Math.PI * 2);
        ctx.fill();

        // Crisp 4-point sunlight star peak
        if (pulse > 0.25) {
          ctx.fillStyle = `rgba(255, 252, 232, ${(0.84 * pulse).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(0, -sz);
          ctx.quadraticCurveTo(0, 0, sz, 0);
          ctx.quadraticCurveTo(0, 0, 0, sz);
          ctx.quadraticCurveTo(0, 0, -sz, 0);
          ctx.quadraticCurveTo(0, 0, 0, -sz);
          ctx.fill();
        }
        ctx.restore();
      }

      // Soft warm clasp blessing glow pulsing gently around their joined hands
      const auraEase = ease((t - 2.3) / 0.8);
      if (auraEase > 0.02) {
        const auraPulse = 0.7 + 0.3 * Math.sin((t - 2.3) * 1.5);
        const gx = bgX + 446 * bgScale;
        const gy = 548 * bgScale;
        const rad = ctx.createRadialGradient(gx, gy, 4, gx, gy, 92 * bgScale);
        rad.addColorStop(0, `rgba(255, 242, 192, ${(0.24 * auraEase * auraPulse).toFixed(3)})`);
        rad.addColorStop(0.55, `rgba(255, 214, 130, ${(0.1 * auraEase * auraPulse).toFixed(3)})`);
        rad.addColorStop(1, 'rgba(255, 214, 130, 0)');
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.fillStyle = rad;
        ctx.beginPath();
        ctx.arc(gx, gy, 92 * bgScale, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Soft sunset sunbeams breathing gently down across the ocean mist from the setting sun
      const rayPulse = 0.65 + 0.35 * Math.sin(t * 0.8);
      const sunX = bgX + 0.78 * bgW;
      const sunY = 0.075 * H;
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (const ray of [
        { tx: 0.38, ty: 0.48, w1: 110, w2: 24, a: 0.11 },
        { tx: 0.66, ty: 0.52, w1: 85, w2: 18, a: 0.085 },
      ]) {
        const rx = bgX + ray.tx * bgW;
        const ry = ray.ty * H;
        const rg = ctx.createLinearGradient(sunX, sunY, rx, ry);
        rg.addColorStop(0, `rgba(255, 244, 198, ${(ray.a * rayPulse).toFixed(3)})`);
        rg.addColorStop(0.55, `rgba(255, 224, 160, ${(ray.a * 0.45 * rayPulse).toFixed(3)})`);
        rg.addColorStop(1, 'rgba(255, 224, 160, 0)');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.moveTo(sunX - ray.w2 * bgScale, sunY);
        ctx.lineTo(sunX + ray.w2 * bgScale, sunY);
        ctx.lineTo(rx + ray.w1 * bgScale, ry);
        ctx.lineTo(rx - ray.w1 * bgScale, ry);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Warm golden bokeh motes rising serenely in the sunset sea breeze
      for (let i = 0; i < BREEZE_MOTES.length; i++) {
        const m = BREEZE_MOTES[i];
        const f = (m.phase + t * m.speed) % 1;
        const envelope = Math.sin(Math.PI * f) ** 2;
        const alpha = m.alpha * envelope;
        if (alpha <= 0.02) continue;

        const mx = bgX + m.xFrac * bgW + Math.sin(t * 0.9 + i * 1.4) * m.drift * bgScale;
        const my = (m.yBaseFrac - f * 0.14) * H;
        const ms = m.size * bgScale * (0.85 + 0.25 * Math.sin(t * 1.8 + i));
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.globalAlpha = alpha;
        ctx.drawImage(moteSprite, mx - ms, my - ms, ms * 2, ms * 2);
        ctx.restore();
      }
    }
  }

  function tick(now) {
    frame = 0;
    if (disposed || !visible || document.hidden || reduced.matches || !images) return;
    if (previous !== null) elapsed += Math.min((now - previous) / 1000, 0.08);
    previous = now;
    draw(elapsed, false);
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    cancelAnimationFrame(frame);
    previous = null;
    if (!images || disposed) {
      canvas.style.opacity = '0';
      return;
    }
    canvas.style.opacity = '1';
    if (reduced.matches) {
      draw(4.0, true);
      return;
    }
    if (visible && !document.hidden) {
      frame = requestAnimationFrame(tick);
    }
  }

  const obs = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  obs.observe(canvas);

  const ro =
    typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => {
          updateStageSize();
          if (images) draw(reduced.matches ? 4.0 : elapsed, reduced.matches);
        })
      : null;
  ro?.observe(stage);

  const onWindowResize = () => {
    updateStageSize();
    if (images) draw(reduced.matches ? 4.0 : elapsed, reduced.matches);
  };
  window.addEventListener('resize', onWindowResize);
  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);

  Promise.all(
    Object.keys(urls).map(async (key) => {
      const img = new Image();
      img.src = urls[key].href;
      await img.decode();
      return [key, img];
    })
  )
    .then((entries) => {
      if (disposed) return;
      images = Object.fromEntries(entries);
      updateStageSize(true);
      draw(reduced.matches ? 4.0 : 0, reduced.matches);
      sync();
    })
    .catch(() => {
      if (!disposed) stage.dataset.fallback = '';
    });

  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    obs.disconnect();
    ro?.disconnect();
    window.removeEventListener('resize', onWindowResize);
    reduced.removeEventListener('change', sync);
    document.removeEventListener('visibilitychange', sync);
  };
}
