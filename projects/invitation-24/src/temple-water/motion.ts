// Coordinates use the mobile stage with y increasing down.
export const clamp = (n: number) => Math.max(0, Math.min(1, n))
export function smooth(a: number, b: number, p: number) {
  const u = clamp((p - a) / (b - a))
  return u * u * (3 - 2 * u)
}

export const WATER_SCROLL_VH = 345
export const ENTRANCE_SCROLL_VH = 210
export const TOTAL_SCROLL_VH = WATER_SCROLL_VH + ENTRANCE_SCROLL_VH
// Slow auto-scroll stops at pondP = 0.255 (temple reflection & concentric petal rings)
export const AUTO_SCROLL_REFLECTION_PROGRESS = (0.255 * WATER_SCROLL_VH) / TOTAL_SCROLL_VH

// Cubic Hermite keys. The last value is dy/d(progress), keeping velocity
// continuous through the beats. Slow down at the full water reflection.
function curve(p: number, keys: number[][]) {
  for (let i = 1; i < keys.length; i++) {
    const [b, y1, v1] = keys[i]
    if (b < p) continue
    const [a, y0, v0] = keys[i - 1],
      s = b - a,
      u = clamp((p - a) / s)
    return y0 + (y1 - y0) * u * u * (3 - 2 * u) + s * u * (1 - u) * ((1 - u) * v0 - u * v1)
  }
  return keys[keys.length - 1][1]
}

export function viewAt(p: number, aspect: number, plateAspect: number, seconds: number) {
  const short = smooth(0.447, 0.575, aspect)
  const edge = curve(p, [
    [0, -0.834, 0],
    [0.034, -0.834, 0],
    [0.25, -0.034, 2.23],
    [0.5, 0.292, 1.19],
    [0.747, 0.602 + 0.061 * short, 0.18],
    [0.777, 0.607 + 0.061 * short, 0.28],
    [0.986, 0.882, 0],
    [1, 0.882, 0],
  ])
  const push = smooth(0.772, 0.99, p),
    approach = smooth(0.31, 0.74, p)
  const wideH = 0.603 + 0.087 * short
  const scaleH = 0.782 + (wideH - 0.782) * approach + (0.825 - wideH) * push
  const templeW = Math.min(1.205, Math.max(1.012, (scaleH * plateAspect) / aspect))
  // Compress the optical length as the pond is seen at a grazing angle.
  const mirrorH = curve(p, [
    [0, 0.764, 0],
    [0.25, 0.8, 0],
    [0.5, 0.66, -0.95],
    [0.741, 0.436 - 0.069 * short, 0],
    [0.778, 0.436 - 0.069 * short, 0],
    [0.984, 0.58, 0],
    [1, 0.58, 0],
  ])
  const ripple = smooth(0.14, 0.366, p)
  const px = 0.44 + 0.012 * Math.sin(0.67 * seconds) + 0.075 * ripple
  const py = 0.725 + 0.005 * Math.sin(0.85 * seconds) + 0.1 * ripple + 0.38 * smooth(0.35, 0.55, p)
  return { p, aspect, seconds, edge, templeW, scaleH, mirrorH, px, py, ripple }
}
export type Shot = ReturnType<typeof viewAt>
