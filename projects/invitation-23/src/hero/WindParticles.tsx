import React, { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';

interface WindParticlesProps {
  /** Container used for pixel bounds and IntersectionObserver visibility pausing. */
  stageRef: React.RefObject<HTMLDivElement | null>;
  /** True once the hero section is revealed and active. */
  isActive: boolean;
  /** Respects prefers-reduced-motion. */
  reducedMotion: boolean;
}

type DepthLayer = 'distant' | 'midground' | 'foreground';

interface ParticleConfig {
  id: number;
  layer: DepthLayer;
  src: string;
  /** Base sprite width in px on a 390px wide mobile screen. */
  baseSize390: number;
  /** Crossing duration across stage width in seconds. */
  crossDuration: number;
  /** Downward drift ratio relative to horizontal wind speed. */
  slope: number;
  curveAmp: number;
  curveFreq: number;
  flutterFreq: number;
  rotSpeed: number;
  baseOpacity: number;
  blurPx: number;
  seed: number;
  initialProgress: number;
}

interface ParticleState {
  cfg: ParticleConfig;
  x: number;
  y: number;
  rot: number;
  phase: number;
  sizePx: number;
  vx: number;
  vy: number;
  pad: number;
  el: HTMLImageElement | null;
}

const DISTANT_SPRITES = [
  '/invitation-23/assets/hero/petal-07.png',
  '/invitation-23/assets/hero/petal-09.png',
  '/invitation-23/assets/hero/petal-10.png',
  '/invitation-23/assets/hero/petal-05.png',
] as const;

const MIDGROUND_SPRITES = [
  '/invitation-23/assets/hero/flower-03.png',
  '/invitation-23/assets/hero/flower-06.png',
  '/invitation-23/assets/hero/petal-01.png',
  '/invitation-23/assets/hero/petal-02.png',
  '/invitation-23/assets/hero/petal-04.png',
  '/invitation-23/assets/hero/petal-05.png',
  '/invitation-23/assets/hero/petal-07.png',
  '/invitation-23/assets/hero/petal-08.png',
  '/invitation-23/assets/hero/petal-09.png',
  '/invitation-23/assets/hero/petal-10.png',
] as const;

const FOREGROUND_SPRITES = [
  '/invitation-23/assets/hero/petal-foreground.png',
  '/invitation-23/assets/hero/flower-03.png',
  '/invitation-23/assets/hero/petal-01.png',
] as const;

function createRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildParticleConfigs(): ParticleConfig[] {
  const configs: ParticleConfig[] = [];
  const rand = createRng(230516);
  let id = 0;

  // 6 Distant petals (10–17px on 390px, crossing 5–8s)
  for (let i = 0; i < 6; i++) {
    configs.push({
      id: id++,
      layer: 'distant',
      src: DISTANT_SPRITES[i % DISTANT_SPRITES.length],
      baseSize390: 10 + rand() * 7,
      crossDuration: 5.0 + rand() * 2.6,
      slope: 0.23 + rand() * 0.14,
      curveAmp: 14 + rand() * 14,
      curveFreq: 1.7 + rand() * 1.1,
      flutterFreq: 2.3 + rand() * 1.4,
      rotSpeed: (rand() > 0.5 ? 1 : -1) * (32 + rand() * 44),
      baseOpacity: 0.74 + rand() * 0.12,
      blurPx: 0,
      seed: Math.floor(rand() * 100000),
      initialProgress: 0.06 + (i / 6) * 0.82 + rand() * 0.06,
    });
  }

  // 13 Midground flowers & petals (20–37px on 390px, crossing 3–6s)
  for (let i = 0; i < 13; i++) {
    const sprite = MIDGROUND_SPRITES[i % MIDGROUND_SPRITES.length];
    const isFullFlower = sprite.includes('flower-03');
    configs.push({
      id: id++,
      layer: 'midground',
      src: sprite,
      baseSize390: isFullFlower ? 29 + rand() * 8 : 20 + rand() * 15,
      crossDuration: 3.0 + rand() * 2.6,
      slope: 0.25 + rand() * 0.16,
      curveAmp: 20 + rand() * 18,
      curveFreq: 2.0 + rand() * 1.3,
      flutterFreq: 2.8 + rand() * 1.7,
      rotSpeed: (rand() > 0.5 ? 1 : -1) * (44 + rand() * 68),
      baseOpacity: 0.9 + rand() * 0.08,
      blurPx: 0,
      seed: Math.floor(rand() * 100000),
      initialProgress: 0.05 + (i / 13) * 0.84 + rand() * 0.05,
    });
  }

  // 4 Foreground petals (46–72px on 390px, crossing 1.8–3.5s with restrained motion blur)
  for (let i = 0; i < 4; i++) {
    const fgSprite = FOREGROUND_SPRITES[i % FOREGROUND_SPRITES.length];
    const hasBakedBlur = fgSprite.includes('petal-foreground');
    configs.push({
      id: id++,
      layer: 'foreground',
      src: fgSprite,
      baseSize390: 46 + rand() * 26,
      crossDuration: 1.9 + rand() * 1.35,
      slope: 0.22 + rand() * 0.13,
      curveAmp: 24 + rand() * 20,
      curveFreq: 2.3 + rand() * 1.2,
      flutterFreq: 2.8 + rand() * 1.5,
      rotSpeed: (rand() > 0.5 ? 1 : -1) * (54 + rand() * 72),
      baseOpacity: 0.9 + rand() * 0.08,
      blurPx: hasBakedBlur ? 0.5 : 1.1,
      seed: Math.floor(rand() * 100000),
      initialProgress: 0.1 + (i / 4) * 0.74 + rand() * 0.08,
    });
  }

  return configs;
}

/**
 * Picks a spawn coordinate strictly beyond the right or upper-right edge.
 * Foreground petals stay in the lower half so they never block sky typography.
 * Distant/midground paths avoid crowding the 14%–34% text block.
 */
function pickOffscreenSpawn(
  layer: DepthLayer,
  stageW: number,
  stageH: number,
  pad: number,
  rand: () => number,
): { x: number; y: number } {
  if (layer === 'foreground') {
    return {
      x: stageW + pad + rand() * (stageW * 0.22),
      y: stageH * (0.36 + rand() * 0.48),
    };
  }

  // ~35% spawn just above top-right edge; ~65% spawn beyond right edge
  if (rand() < 0.35) {
    return {
      x: stageW * (0.42 + rand() * 0.68),
      y: -pad - rand() * 32,
    };
  }

  // Bias lanes above text (0..12%) or across the lower breeze path (32..78%)
  const laneRoll = rand();
  const yFrac =
    laneRoll < 0.22
      ? -0.06 + rand() * 0.15
      : laneRoll < 0.85
        ? 0.31 + rand() * 0.45
        : 0.12 + rand() * 0.18;

  return {
    x: stageW + pad + rand() * (stageW * 0.18),
    y: yFrac * stageH,
  };
}

/**
 * Fast, continuous coastal bougainvillea wind animation across 3 depth layers.
 * Uses GSAP ticker with delta-time, shared wind gusts, curved paths,
 * seamless offscreen recycling, IntersectionObserver pause, and full cleanup.
 */
export const WindParticles: React.FC<WindParticlesProps> = ({
  stageRef,
  isActive,
  reducedMotion,
}) => {
  const configs = useMemo(() => buildParticleConfigs(), []);
  const nodeRefs = useRef<(HTMLImageElement | null)[]>([]);
  const statesRef = useRef<ParticleState[]>([]);
  const boundsRef = useRef({ w: 390, h: 693 });

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || reducedMotion) return;

    const initMetrics = (w: number, h: number, preserveProgress: boolean) => {
      const scale = Math.max(0.75, Math.min(1.65, w / 390));
      boundsRef.current = { w, h };

      if (statesRef.current.length === 0) {
        statesRef.current = configs.map((cfg, idx) => {
          const rand = createRng(cfg.seed + 17);
          const sizePx = cfg.baseSize390 * scale;
          const pad = sizePx * 1.65 + 24;
          const totalTravelX = w + pad * 2.2;
          const vx = -totalTravelX / cfg.crossDuration;
          const vy = Math.abs(vx) * cfg.slope;

          // Stagger initial placement smoothly across the viewport so wind is already flowing at entry
          let x: number;
          let y: number;
          if (cfg.layer === 'foreground') {
            x = (0.22 + cfg.initialProgress * 0.92) * w;
            y = (0.44 + rand() * 0.42) * h;
          } else if (cfg.initialProgress < 0.82) {
            x = (0.04 + (cfg.initialProgress / 0.82) * 0.94) * w;
            const lane = rand();
            const yFrac =
              lane < 0.2
                ? 0.04 + rand() * 0.09
                : lane < 0.86
                  ? 0.34 + rand() * 0.48
                  : 0.14 + rand() * 0.18;
            y = yFrac * h;
          } else {
            const spawn = pickOffscreenSpawn(cfg.layer, w, h, pad, rand);
            x = spawn.x;
            y = spawn.y;
          }

          return {
            cfg,
            x,
            y,
            rot: rand() * 360,
            phase: rand() * Math.PI * 2,
            sizePx,
            vx,
            vy,
            pad,
            el: nodeRefs.current[idx] ?? null,
          };
        });
      } else if (!preserveProgress) {
        for (let i = 0; i < statesRef.current.length; i++) {
          const st = statesRef.current[i];
          st.sizePx = st.cfg.baseSize390 * scale;
          st.pad = st.sizePx * 1.65 + 24;
          const totalTravelX = w + st.pad * 2.2;
          st.vx = -totalTravelX / st.cfg.crossDuration;
          st.vy = Math.abs(st.vx) * st.cfg.slope;
          if (st.el) {
            st.el.style.width = `${st.sizePx.toFixed(1)}px`;
          }
        }
      }
    };

    const rect = stage.getBoundingClientRect();
    initMetrics(rect.width || 390, rect.height || 693, false);

    // Apply initial widths immediately
    for (let i = 0; i < statesRef.current.length; i++) {
      const st = statesRef.current[i];
      st.el = nodeRefs.current[i] ?? null;
      if (st.el) {
        st.el.style.width = `${st.sizePx.toFixed(1)}px`;
      }
    }

    let isInView = true;
    let isTabVisible = !document.hidden;
    let windTime = 0;
    let tickerAttached = false;

    const rngByParticle = configs.map((c) => createRng(c.seed + 991));

    const renderParticle = (st: ParticleState, t: number) => {
      const el = st.el;
      if (!el) return;

      const { h } = boundsRef.current;
      const flutter = 0.54 + 0.46 * Math.abs(Math.cos(t * st.cfg.flutterFreq + st.phase));
      const stretchX = 0.9 + 0.12 * Math.sin(t * st.cfg.flutterFreq * 0.72 + st.phase);

      // Softly attenuate distant/midground petals while passing behind the sky typography zone
      let op = st.cfg.baseOpacity;
      if (st.cfg.layer !== 'foreground') {
        const yPct = st.y / Math.max(1, h);
        if (yPct > 0.13 && yPct < 0.34) {
          op *= 0.58;
        }
      }

      el.style.transform = `translate3d(${st.x.toFixed(1)}px, ${st.y.toFixed(1)}px, 0) rotate(${st.rot.toFixed(1)}deg) scale(${stretchX.toFixed(3)}, ${flutter.toFixed(3)})`;
      el.style.opacity = op.toFixed(3);
    };

    const tick = (_time: number, deltaMs: number) => {
      const dt = Math.min(Math.max(deltaMs, 0) / 1000, 0.05);
      if (dt <= 0) return;

      windTime += dt;
      const { w, h } = boundsRef.current;

      // Shared coastal breeze gust curve (lulls ~0.6x to brisk surges ~1.45x)
      const gust =
        1.0 +
        0.27 * Math.sin(windTime * 0.85) +
        0.15 * Math.sin(windTime * 1.9 + 1.1) +
        0.07 * Math.cos(windTime * 3.1);

      const states = statesRef.current;
      for (let i = 0; i < states.length; i++) {
        const st = states[i];
        const cfg = st.cfg;

        const curVx = st.vx * (0.42 + 0.58 * gust);
        const waveDy = Math.sin(windTime * cfg.curveFreq + st.phase) * cfg.curveAmp * gust;
        const curVy = st.vy * (0.48 + 0.52 * gust) + waveDy;

        st.x += curVx * dt;
        st.y += curVy * dt;
        st.rot += cfg.rotSpeed * (0.75 + 0.34 * gust) * dt;

        // Recycle strictly outside left or bottom viewport boundary
        if (st.x < -st.pad || st.y > h + st.pad) {
          const spawn = pickOffscreenSpawn(cfg.layer, w, h, st.pad, rngByParticle[i]);
          st.x = spawn.x;
          st.y = spawn.y;
          st.rot = rngByParticle[i]() * 360;
        }

        renderParticle(st, windTime);
      }
    };

    // Draw initial staggered frame before ticker advances
    for (let i = 0; i < statesRef.current.length; i++) {
      renderParticle(statesRef.current[i], 0);
    }

    const syncTicker = () => {
      const shouldRun = isActive && isInView && isTabVisible && !reducedMotion;
      if (shouldRun && !tickerAttached) {
        gsap.ticker.add(tick);
        tickerAttached = true;
      } else if (!shouldRun && tickerAttached) {
        gsap.ticker.remove(tick);
        tickerAttached = false;
      }
    };

    syncTicker();

    const io = new IntersectionObserver(
      (entries) => {
        isInView = Boolean(entries[0]?.isIntersecting);
        syncTicker();
      },
      { threshold: 0.04 },
    );
    io.observe(stage);

    const ro = new ResizeObserver(() => {
      const r = stage.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        initMetrics(r.width, r.height, false);
      }
    });
    ro.observe(stage);

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      syncTicker();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      if (tickerAttached) {
        gsap.ticker.remove(tick);
      }
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [configs, isActive, reducedMotion, stageRef]);

  if (reducedMotion) {
    return null;
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {configs.map((cfg, idx) => {
        const zClass =
          cfg.layer === 'foreground'
            ? 'z-[12]'
            : cfg.layer === 'midground'
              ? 'z-[6]'
              : 'z-[4]';

        return (
          <img
            key={cfg.id}
            ref={(el) => {
              nodeRefs.current[idx] = el;
            }}
            src={cfg.src}
            alt=""
            draggable={false}
            decoding="async"
            className={`pointer-events-none absolute left-0 top-0 select-none will-change-[transform,opacity] ${zClass}`}
            style={{
              height: 'auto',
              opacity: 0,
              filter: cfg.blurPx > 0 ? `blur(${cfg.blurPx.toFixed(1)}px)` : undefined,
            }}
          />
        );
      })}
    </div>
  );
};
