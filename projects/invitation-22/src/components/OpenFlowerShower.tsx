import React, { useEffect, useRef } from 'react';

type FloralKind = 'sakura-bloom' | 'mist-petal' | 'blush-petal' | 'cream-bloom';

interface FallingFlower {
  id: number;
  kind: FloralKind;
  x: number;
  y: number;
  vy: number;
  driftBase: number;
  swayAmp: number;
  swayFreq: number;
  tiltFreq: number;
  rot: number;
  vRot: number;
  scale: number;
  alpha: number;
  phase: number;
  delay: number;
  retired: boolean;
}

const STEADY_COUNT = 7;
const INITIAL_COUNT = 20;

// Matches MountainMistHero's warm pearl-mist dawn & dusty sakura corner blossoms
const drawMistBlossom = (ctx: CanvasRenderingContext2D, r: number, isCream: boolean) => {
  for (let p = 0; p < 5; p++) {
    ctx.save();
    ctx.rotate((p * Math.PI * 2) / 5);
    const grad = ctx.createRadialGradient(0, -r * 0.32, r * 0.08, 0, -r * 0.72, r * 1.15);
    if (isCream) {
      grad.addColorStop(0, '#f6d6c8');
      grad.addColorStop(0.55, '#fdf0e8');
      grad.addColorStop(1, '#ffffff');
    } else {
      grad.addColorStop(0, '#e89ca2');
      grad.addColorStop(0.55, '#f9cfd2');
      grad.addColorStop(1, '#fff4f2');
    }
    ctx.fillStyle = grad;

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(r * 0.56, -r * 0.28, r * 0.62, -r * 1.08, 0.14 * r, -r * 1.18);
    ctx.quadraticCurveTo(0, -r * 1.02, -0.14 * r, -r * 1.18);
    ctx.bezierCurveTo(-r * 0.62, -r * 1.08, -r * 0.56, -r * 0.28, 0, 0);
    ctx.fill();

    ctx.strokeStyle = isCream ? 'rgba(218, 178, 158, 0.25)' : 'rgba(214, 134, 142, 0.28)';
    ctx.lineWidth = 0.55;
    ctx.stroke();
    ctx.restore();
  }

  // Soft golden pollen center matching corner blossoms
  const centerGrad = ctx.createRadialGradient(0, 0, 0.3, 0, 0, r * 0.26);
  centerGrad.addColorStop(0, '#fae08c');
  centerGrad.addColorStop(1, '#dfb158');
  ctx.fillStyle = centerGrad;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
  ctx.fill();
};

const drawMistPetal = (
  ctx: CanvasRenderingContext2D,
  r: number,
  palette: [string, string, string]
) => {
  const [base, mid, tip] = palette;
  const grad = ctx.createLinearGradient(0, r * 0.72, 0, -r * 1.05);
  grad.addColorStop(0, base);
  grad.addColorStop(0.55, mid);
  grad.addColorStop(1, tip);
  ctx.fillStyle = grad;

  ctx.beginPath();
  ctx.moveTo(0, r * 0.72);
  ctx.bezierCurveTo(r * 0.84, r * 0.3, r * 0.92, -r * 0.72, r * 0.16, -r * 0.98);
  ctx.quadraticCurveTo(0, -r * 0.84, -r * 0.16, -r * 0.98);
  ctx.bezierCurveTo(-r * 0.92, -r * 0.72, -r * 0.84, r * 0.3, 0, r * 0.72);
  ctx.fill();

  ctx.strokeStyle = 'rgba(138, 92, 92, 0.12)';
  ctx.lineWidth = 0.5;
  ctx.beginPath();
  ctx.moveTo(0, r * 0.56);
  ctx.quadraticCurveTo(r * 0.05, -r * 0.14, 0, -r * 0.72);
  ctx.stroke();
};

const makeFlower = (id: number, w: number, h: number): FallingFlower => {
  const kinds: FloralKind[] = ['blush-petal', 'sakura-bloom', 'mist-petal', 'cream-bloom', 'blush-petal'];
  // Scatter a handful organically across the upper sky on launch while others follow naturally
  const preSeeded = id < 8;
  return {
    id,
    kind: kinds[id % kinds.length],
    x: (0.06 + Math.random() * 0.88) * w,
    y: preSeeded ? Math.random() * h * 0.34 : -18 - Math.random() * 90,
    vy: 68 + Math.random() * 42, // natural graceful fall (68–110 px/s)
    driftBase: (Math.random() - 0.5) * 18,
    swayAmp: 16 + Math.random() * 20,
    swayFreq: 1.05 + Math.random() * 0.75,
    tiltFreq: 1.45 + Math.random() * 0.95,
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 1.25,
    scale: 0.74 + Math.random() * 0.34,
    alpha: 0.78 + Math.random() * 0.16,
    phase: Math.random() * Math.PI * 2,
    delay: preSeeded ? Math.random() * 0.2 : 0.15 + Math.random() * 1.0,
    retired: false,
  };
};

interface OpenFlowerShowerProps {
  isActive: boolean;
}

export const OpenFlowerShower: React.FC<OpenFlowerShowerProps> = ({ isActive }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!isActive) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const getSize = () => ({
      w: canvas.clientWidth || 390,
      h: canvas.clientHeight || 693,
    });

    const syncSize = () => {
      const { w, h } = getSize();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(canvas);

    const { w: initW, h: initH } = getSize();
    const flowers: FallingFlower[] = Array.from({ length: INITIAL_COUNT }, (_, i) =>
      makeFlower(i, initW, initH)
    );

    const start = performance.now();
    let last = start;
    let rafId = 0;

    const render = (now: number) => {
      const elapsed = (now - start) / 1000;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const { w, h } = getSize();
      ctx.clearRect(0, 0, w, h);

      for (const fl of flowers) {
        if (fl.retired || elapsed < fl.delay) continue;

        const activeTime = elapsed - fl.delay;
        fl.y += fl.vy * dt;
        fl.x += (fl.driftBase + Math.cos(activeTime * fl.swayFreq + fl.phase) * fl.swayAmp) * dt;
        fl.rot += fl.vRot * dt;

        // Dissolve completely around half-screen mist; keep only STEADY_COUNT looping softly
        const dissolveEnd = h * 0.62;
        const dissolveStart = h * 0.34;
        if (fl.y > dissolveEnd) {
          if (fl.id < STEADY_COUNT) {
            fl.y = -18 - Math.random() * 36;
            fl.x = (0.08 + Math.random() * 0.84) * w;
            fl.phase = Math.random() * Math.PI * 2;
            fl.rot = Math.random() * Math.PI * 2;
          } else {
            fl.retired = true;
          }
          continue;
        }

        const fadeIn = Math.min(1, activeTime / 0.45);
        const linearFade = Math.max(
          0,
          Math.min(1, (dissolveEnd - fl.y) / Math.max(1, dissolveEnd - dissolveStart))
        );
        // Smooth ease-out dissolve as blossoms melt into the mid-screen clouds
        const fadeOut = linearFade * linearFade * (3 - 2 * linearFade);
        const finalAlpha = fl.alpha * fadeIn * fadeOut;
        if (finalAlpha <= 0.01) continue;

        const pitchScale = 0.45 + 0.55 * Math.abs(Math.cos(activeTime * fl.tiltFreq + fl.phase));
        const baseR = 8.6 * fl.scale * (0.86 + 0.14 * fadeOut);

        ctx.save();
        ctx.globalAlpha = finalAlpha;
        ctx.translate(fl.x, fl.y);
        ctx.rotate(fl.rot);
        ctx.scale(1, pitchScale);

        switch (fl.kind) {
          case 'sakura-bloom':
            drawMistBlossom(ctx, baseR * 0.94, false);
            break;
          case 'cream-bloom':
            drawMistBlossom(ctx, baseR * 0.9, true);
            break;
          case 'blush-petal':
            drawMistPetal(ctx, baseR * 0.95, ['#e89ca2', '#f9cfd2', '#fff4f2']);
            break;
          case 'mist-petal':
            drawMistPetal(ctx, baseR * 0.9, ['#f6d6c8', '#fdf0e8', '#ffffff']);
            break;
        }

        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [isActive]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
    />
  );
};

export default OpenFlowerShower;
