// All camera coordinates are fractions of the portrait viewport. Art is imported
// by Vite, so subpath deployments and an offline single-file build both work.
import sky from './art/01-sky.webp'
import cloud from './art/02-cloud.webp'
import hills from './art/03-hills.webp'
import aerial from './art/04-aerial.webp'
import turn from './art/05-turn.webp'
import facade from './art/06-temple.webp'
import gate from './art/07-portal.webp'
import court from './art/08-courtyard.webp'
import leaf from './art/09-plumeria.webp'
import petal from './art/11-petal.webp'
import swift from './art/12-swift.svg'

const sources = { sky, cloud, hills, aerial, turn, facade, gate, court, leaf, petal, swift }
type Images = Record<keyof typeof sources, HTMLImageElement>
export async function loadImages() {
  const images = {} as Images
  await Promise.all(
    (Object.keys(sources) as (keyof Images)[]).map(async (id) => {
      const image = new Image()
      image.decoding = 'async'
      image.src = sources[id]
      await image.decode()
      images[id] = image
    }),
  )
  return images
}
const mix = (a: number, b: number, t: number) => a + (b - a) * t
export const clamp = (x: number) => Math.max(0, Math.min(1, x))
export function ramp(a: number, b: number, v: number) {
  const t = clamp((v - a) / (b - a))
  return t * t * (3 - 2 * t)
}
// Monotone cubic interpolation. Changes in tilt and speed have no sudden corners.
function track(points: number[][]) {
  const sec = points.slice(1).map(([x, y], i) => (y - points[i][1]) / (x - points[i][0]))
  const slopes = points.map((_, i) => {
    const a = sec[i - 1],
      b = sec[i]
    return a * b > 0 ? (2 * a * b) / (a + b) : 0
  })
  return (p: number) => {
    const j = points.findIndex((a) => a[0] > p)
    if (j <= 0) return points[j === 0 ? 0 : points.length - 1][1]
    const [x, y] = points[j - 1],
      d = points[j][0] - x,
      u = (p - x) / d
    return (
      mix(y, points[j][1], u * u * (3 - 2 * u)) +
      d * u * (1 - u) * ((1 - u) * slopes[j - 1] - u * slopes[j])
    )
  }
}
// Measured distance from highest finial to doorway sill, in screen heights.
// Changing the camera picture does not reset this distance.
const tower = track([
  [6, 0.062],
  [15, 0.113],
  [23, 0.19],
  [30, 0.288],
  [38, 0.41],
  [45, 0.484],
  [53, 0.566],
  [60, 0.606],
  [63, 0.612],
])
const doorX = track([
  [6, 0.482],
  [15, 0.464],
  [30, 0.362],
  [39, 0.418],
  [46, 0.452],
  [54, 0.488],
  [59, 0.501],
])
const sill = track([
  [6, 0.88],
  [15, 0.65],
  [30, 0.616],
  [38, 0.647],
  [45, 0.674],
  [53, 0.706],
  [60, 0.73],
])
const zoomLog = track([
  [60, 0],
  [63, 0.01],
  [68, 0.28],
  [74, 1.06],
  [80, 1.78],
  [83, 1.91],
  [86, 2.1],
  [91, 2.53],
  [95, 2.63],
])
const skyTop = track([
  [0, 0],
  [4, -0.043],
  [9, -0.253],
  [15, -0.451],
])
const flight = track([
  [0, 0.652],
  [5, 0.577],
  [10, 0.355],
  [16, 0.127],
  [20, -0.05],
])
const courtWidth = track([
  [60, 0.098],
  [69, 0.185],
  [74, 0.418],
  [80, 0.768],
  [85, 0.91],
  [89, 1.008],
  [95, 1.062],
  [100, 1.07],
])
// Feather only peripheral pixels. These surfaces are built once, never per scroll.
function feather(image: HTMLImageElement, edgeX: number, edgeY: number) {
  const c = document.createElement('canvas')
  const w = (c.width = image.naturalWidth),
    h = (c.height = image.naturalHeight)
  const d = c.getContext('2d')!
  d.drawImage(image, 0, 0)
  d.globalCompositeOperation = 'destination-in'
  for (const [x, y, e] of [
    [w, 0, edgeX],
    [0, h, edgeY],
  ]) {
    const g = d.createLinearGradient(0, 0, x, y)
    for (const [pos, a] of [
      [0, 0],
      [e * 0.5, 0.38],
      [e, 1],
      [1 - e, 1],
      [1 - e * 0.5, 0.38],
      [1, 0],
    ])
      g.addColorStop(pos, 'rgba(0,0,0,' + a + ')')
    d.fillStyle = g
    d.fillRect(0, 0, w, h)
  }
  return c
}
export function makeScene(canvas: HTMLCanvasElement, im: Images) {
  const context = canvas.getContext('2d', { alpha: false })!
  const island = feather(im.aerial, 0.13, 0.32)
  // Edge extensions keep the principal building in register when switching lenses.
  const bleed = 0.18
  function padded(image: HTMLImageElement) {
    const c = document.createElement('canvas')
    const w = image.naturalWidth,
      h = image.naturalHeight
    c.width = Math.round(w * (1 + 2 * bleed))
    c.height = Math.round(h * (1 + 2 * bleed))
    const ctx = c.getContext('2d')!
    const x = Math.round(w * bleed),
      y = Math.round(h * bleed)
    const dx = Math.round(0.105 * w),
      dy = Math.round(0.115 * h)
    ctx.drawImage(image, x, y)
    ctx.drawImage(image, 0, 0, dx, h, 0, y, x + dx, h)
    ctx.drawImage(image, w - dx, 0, dx, h, x + w - dx, y, c.width - x - w + dx, h)
    ctx.drawImage(c, 0, y, c.width, dy, 0, 0, c.width, y + dy)
    ctx.drawImage(c, 0, y + h - dy, c.width, dy, 0, y + h - dy, c.width, c.height - y - h + dy)
    return c
  }
  const mid = padded(im.turn)
  const near = padded(im.facade)
  const dissolve = document.createElement('canvas')
  const reveal = dissolve.getContext('2d')!
  // A spatial reveal follows the foreground mist. Only a thin band ever
  // overlaps the two perspectives. This also works when scrolling back.
  function revealPlate(
    img: HTMLCanvasElement,
    x: number,
    y: number,
    w: number,
    h: number,
    t: number,
    diagonal: boolean,
  ) {
    if (t <= 0) return
    if (t >= 1) {
      paint(img, x, y, w, h)
      return
    }
    const W = dissolve.width,
      H = dissolve.height
    reveal.clearRect(0, 0, W, H)
    reveal.drawImage(img, x * W, y * H, w * W, h * H)
    const g = diagonal
      ? reveal.createLinearGradient(0, 0, 1.62 * W, 1.62 * W * 0.23)
      : reveal.createLinearGradient(0, H, W * 0.3, -H * 0.085)
    const middle = t * (diagonal ? 1.42 : 1.44) - 0.21
    const radius = diagonal ? 0.12 : 0.125
    g.addColorStop(clamp(middle - radius), 'black')
    g.addColorStop(clamp(middle + radius), 'transparent')
    reveal.globalCompositeOperation = 'destination-in'
    reveal.fillStyle = g
    reveal.fillRect(0, 0, W, H)
    reveal.globalCompositeOperation = 'source-over'
    paint(dissolve, 0, 0, 1, 1)
  }
  const skyVeil = document.createElement('canvas')
  skyVeil.width = im.sky.naturalWidth
  skyVeil.height = im.sky.naturalHeight
  const skyBrush = skyVeil.getContext('2d')!
  skyBrush.drawImage(im.sky, 0, 0)
  const gradient = skyBrush.createLinearGradient(0, 0, 0, skyVeil.height)
  gradient.addColorStop(0, 'black')
  gradient.addColorStop(0.64, 'black')
  gradient.addColorStop(0.79, 'rgba(0,0,0,.59)')
  gradient.addColorStop(0.988, 'transparent')
  skyBrush.globalCompositeOperation = 'destination-in'
  skyBrush.fillStyle = gradient
  skyBrush.fillRect(0, 0, skyVeil.width, skyVeil.height)
  let width = 0,
    height = 0
  function resize() {
    const box = canvas.getBoundingClientRect()
    const scale = Math.min(2, window.devicePixelRatio || 1, 1280 / Math.max(box.height, 1))
    width = canvas.width = Math.max(1, Math.round(box.width * scale))
    height = canvas.height = Math.max(1, Math.round(box.height * scale))
    dissolve.width = width
    dissolve.height = height
    context.imageSmoothingEnabled = true
    context.imageSmoothingQuality = 'medium'
  }
  function paint(
    src: CanvasImageSource,
    x: number,
    y: number,
    w: number,
    h: number,
    opacity = 1,
  ) {
    if (opacity <= 0.001) return
    context.globalAlpha = clamp(opacity)
    context.drawImage(src, x * width, y * height, w * width, h * height)
  }
  function puff(
    centerX: number,
    centerY: number,
    size: number,
    alpha: number,
    flip = false,
    tilt = 0,
  ) {
    if (alpha <= 0) return
    context.save()
    context.translate(centerX * width, centerY * height)
    context.rotate(tilt)
    if (flip) context.scale(-1, 1)
    const h = (size * width) / (3 * height)
    paint(im.cloud, -size / 2, -h / 2, size, h, alpha)
    context.restore()
  }
  function bird(x: number, y: number, bank: number, span: number, p: number) {
    context.save()
    context.translate(x * width, y * height)
    context.rotate(bank)
    const h = ((span * width) / height) * (0.35 + 0.11 * Math.sin(p * 1.2 + x))
    paint(im.swift, -span / 2, -h / 2, span, h, 0.89 * (1 - ramp(15, 19, p)))
    context.restore()
  }
  function draw(p: number) {
    const aspect = width / height
    const factor = Math.max(1, 0.45 / aspect)
    const tx = doorX(p),
      ty = sill(p)
    // A downward tilt first. The hills lag the title and the foreground cloud banks.
    if (p < 35) {
      const s = 1.004 + 0.099 * ramp(11, 35, p)
      const y = 0.447 + skyTop(p) - 0.065 * ramp(15, 35, p)
      context.globalAlpha = 1
      if (y > 0) {
        const grad = context.createLinearGradient(0, 0, 0, y * height)
        grad.addColorStop(0, '#4888e5')
        grad.addColorStop(1, '#86bbff')
        context.fillStyle = grad
        context.fillRect(0, 0, width, Math.ceil(y * height) + 1)
      }
      paint(im.hills, (1 - s * factor) / 2, y, s * factor, s)
      if (p < 14) {
        const size = 1.006
        paint(
          skyVeil,
          (1 - size * factor) / 2,
          skyTop(p),
          size * factor,
          size,
          1 - ramp(7, 15, p),
        )
        paint(
          im.sky,
          (1 - size * factor) / 2,
          skyTop(p),
          size * factor,
          size,
          1 - ramp(0.2, 2.2, p),
        )
      }
    }
    if (p > 7 && p < 41) {
      const h = tower(p) / 0.278,
        w = h * factor
      const x = tx - 0.361 * w,
        y = ty - 0.616 * h
      paint(island, x, y, w, h, ramp(7, 14, p))
      paint(im.aerial, x, y, w, h, ramp(30.5, 34.7, p))
    }
    if (p >= 37 && p < 56) {
      const h = tower(p) / 0.462,
        w = h * factor * (1 - 0.105 * (1 - ramp(37, 46, p)))
      const x = tx - 0.445 * w,
        y = ty - 0.666 * h
      revealPlate(
        mid,
        x - bleed * w,
        y - bleed * h,
        w * 1.36,
        h * 1.36,
        clamp((p - 37.25) / 3.55),
        false,
      )
      paint(im.turn, x, y, w, h, ramp(46, 49, p))
    }
    if (p >= 50) {
      // Match the screen-space door centre and zoom into it on a logarithmic track.
      const z = Math.exp(zoomLog(p))
      const h = (tower(p) / 0.594) * z
      const w = h * Math.max(1, 0.455 / aspect)
      const x = tx - 0.501 * w
      const cy = mix(ty - 0.096 * h, 0.5, ramp(60, 75, p))
      const y = cy - 0.638 * h
      const gw = 0.174 * w,
        gh = 0.188 * h
      const gateX = tx - 0.5 * gw,
        gateY = cy - 0.5 * gh
      if (p < 82) {
        revealPlate(
          near,
          x - bleed * w,
          y - bleed * h,
          w * 1.36,
          h * 1.36,
          clamp((p - 51) / 4.1),
          true,
        )
        paint(im.facade, x, y, w, h, ramp(60, 62, p))
      }
      if (p >= 61) {
        // The portal is an independently scaled real alpha layer.
        // The courtyard is drawn at a slower speed behind its opening.
        const open = ramp(61, 66, p)
        const cx = tx,
          centerY = cy + 0.037 * gh
        const cw = courtWidth(p)
        const ch = cw * 0.975
        const top = mix(centerY - 0.555 * ch, 0.5 - 0.5 * ch, ramp(81, 91, p))
        context.save()
        context.beginPath()
        context.rect(gateX * width, gateY * height, gw * width, gh * height)
        context.clip()
        paint(im.court, cx - cw / 2, top, cw, ch, open)
        if (p < 92) {
          paint(im.gate, gateX, gateY, gw, gh, open)
          const shade = (1 - ramp(67, 82, p)) * 0.32 * open
          context.globalAlpha = shade
          context.fillStyle = '#341c08'
          context.fillRect(0, 0, width, height)
        }
        context.restore()
        if (p >= 89) {
          const f = ramp(89, 98, p)
          paint(im.leaf, -0.25 + 0.22 * f, -0.095 + 0.096 * f, 0.22, 0.185 * aspect, f)
          const t = ramp(89, 100, p)
          context.save()
          context.translate(width * (0.87 + 0.048 * Math.sin(8 * t)), height * (0.08 + 0.48 * t))
          context.rotate(5 * t)
          paint(
            im.petal,
            -0.021,
            -0.018 * aspect,
            0.042,
            0.036 * aspect,
            Math.sin(Math.PI * t) * 0.91,
          )
          context.restore()
        }
      }
    }
    if (p < 34) {
      const a = ramp(0, 4, p) * (1 - ramp(20, 34, p))
      const f = ramp(1, 16, p)
      const split = ramp(5, 15, p),
        spread = ramp(15, 31, p)
      puff(0.35 - 1.226 * split - 0.66 * spread, 1.06 - 0.4 * f, 2.45, a * 0.93, true, -0.08)
      puff(0.67 + 1.206 * split + 0.57 * spread, 1.08 - 0.483 * f, 2.3, a * 0.86, false, 0.09)
      puff(0.145 - 0.5 * spread, 1.025 - 0.173 * ramp(0, 9, p), 2.65, a, false, 0.085)
      puff(0.93 + 0.61 * spread, 1.04 - 0.173 * ramp(0, 12, p), 2.35, a, true, -0.19)
      const bx = 0.475 + 0.27 * ramp(0, 18, p)
      if (p < 19) {
        bird(bx, flight(p), 0.18 + 0.2 * Math.sin(p * 0.45), 0.042, p)
        bird(bx + 0.055, flight(p) + 0.018, -0.19 + 0.23 * Math.cos(p * 0.4), 0.033, p)
      }
    }
    if (p > 36.9 && p < 41.4) {
      const t = clamp((p - 37.25) / 3.55)
      const level = 1.26 - 1.48 * t
      const opacity = ramp(36.9, 37.9, p) * (1 - ramp(40.2, 41.4, p))
      puff(-0.34 + 0.22 * t, level + 0.05, 4.1, opacity * 0.8, true, -0.14)
      puff(1.49 - 0.07 * t, level - 0.072, 3.98, opacity * 0.88, false, -0.14)
    }
    if (p > 48 && p < 58) {
      // A soft near-lens glint passes as the axis settles on the door.
      const t = (p - 48) / 10
      const light = context.createRadialGradient(
        (-0.84 + 2.75 * t) * width,
        0.34 * height,
        0,
        (-0.84 + 2.75 * t) * width,
        0.34 * height,
        0.85 * width,
      )
      light.addColorStop(0, 'rgba(255,244,210,.66)')
      light.addColorStop(1, 'rgba(255,218,150,0)')
      context.globalAlpha = Math.sin(Math.PI * t) ** 2
      context.fillStyle = light
      context.fillRect(0, 0, width, height)
    }
  }
  return { resize, draw }
}
