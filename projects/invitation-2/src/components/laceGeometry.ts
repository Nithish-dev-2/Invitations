export function generateLaceGeometry(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  count: number,
  outwardSign: 1 | -1
) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  // Perpendicular outward normal
  const nx = -uy * outwardSign;
  const ny = ux * outwardSign;
  const step = len / count;

  const scallops: {
    outerD: string;
    innerD: string;
    eyeletX: number;
    eyeletY: number;
    picotX: number;
    picotY: number;
  }[] = [];

  // Lace mesh base band (approx 8px wide)
  const bandWidth = 8;
  const o0x = x0 + nx * bandWidth;
  const o0y = y0 + ny * bandWidth;
  const o1x = x1 + nx * bandWidth;
  const o1y = y1 + ny * bandWidth;
  const bandPath = `M ${x0.toFixed(1)} ${y0.toFixed(1)} L ${x1.toFixed(1)} ${y1.toFixed(1)} L ${o1x.toFixed(1)} ${o1y.toFixed(1)} L ${o0x.toFixed(1)} ${o0y.toFixed(1)} Z`;

  for (let i = 0; i < count; i++) {
    const s0x = x0 + ux * i * step;
    const s0y = y0 + uy * i * step;
    const s1x = x0 + ux * (i + 1) * step;
    const s1y = y0 + uy * (i + 1) * step;

    const mx = (s0x + s1x) / 2;
    const my = (s0y + s1y) / 2;

    const scallopHeight = step * 0.48;
    const peakX = mx + nx * scallopHeight;
    const peakY = my + ny * scallopHeight;

    const innerPeakX = mx + nx * (scallopHeight * 0.55);
    const innerPeakY = my + ny * (scallopHeight * 0.55);

    const eyeletX = mx + nx * (scallopHeight * 0.42);
    const eyeletY = my + ny * (scallopHeight * 0.42);

    const picotX = mx + nx * (scallopHeight + 1.8);
    const picotY = my + ny * (scallopHeight + 1.8);

    const outerD = `M ${s0x.toFixed(1)} ${s0y.toFixed(1)} Q ${peakX.toFixed(1)} ${peakY.toFixed(1)} ${s1x.toFixed(1)} ${s1y.toFixed(1)}`;
    const innerD = `M ${(s0x + nx * 2).toFixed(1)} ${(s0y + ny * 2).toFixed(1)} Q ${innerPeakX.toFixed(1)} ${innerPeakY.toFixed(1)} ${(s1x + nx * 2).toFixed(1)} ${(s1y + ny * 2).toFixed(1)}`;

    scallops.push({ outerD, innerD, eyeletX, eyeletY, picotX, picotY });
  }

  return { bandPath, scallops };
}
