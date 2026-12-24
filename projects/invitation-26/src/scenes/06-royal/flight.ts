const base = import.meta.env.BASE_URL + 'scenes/06-royal/'
const dove = base + 'dove-flight.webp'
const band = base + 'band.webp'
const diamond = base + 'solitaire.webp'
const roses = base + 'petals.webp'

const clamp = (x: number) => Math.min(1, Math.max(0, x))
const smooth = (t: number) => {
  const x = clamp(t)
  return x * x * (3 - 2 * x)
}
const tau = 2 * Math.PI
export const landingTime = 3.55
const poses = [
  { x: 486, y: 687, left: 308, top: 646, width: 336, height: 332, start: 0, duration: 3.18, beats: 9 },
  {
    x: 720,
    y: 686,
    left: 550,
    top: 674,
    width: 323,
    height: 293,
    start: 0.18,
    duration: 3.37,
    beats: 10,
  },
]

// The drawing plane is 1184 × 1010. The beak is at (254,280) in EVERY
// 304 × 360 frame. Each ring rotates around that same contact in world space.
export function makeFlight(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!
  const [atlas, wide, stone, bed] = [dove, band, diamond, roses].map((url) => {
    const im = new Image()
    im.decoding = 'async'
    im.src = url
    return im
  })
  const ready = Promise.all([atlas, wide, stone, bed].map((img) => img.decode().catch(() => undefined)))
  let last = ''
  const draw = (seconds: number, exit: number) => {
    if (![atlas, wide, stone, bed].every((im) => im.complete && im.naturalWidth > 0)) return
    const key = seconds.toFixed(4) + '/' + exit.toFixed(4)
    if (key === last) return
    last = key
    ctx.setTransform(1, 0, 0, 1, 200, 200)
    ctx.clearRect(-200, -200, 1584, 1210)
    ctx.save()
    ctx.translate(596, 955)
    ctx.scale(390, 39)
    const shade = ctx.createRadialGradient(0, 0, 0, 0, 0, 1)
    shade.addColorStop(0, '#7c301397')
    shade.addColorStop(1, '#7c301300')
    ctx.fillStyle = shade
    ctx.fillRect(-1, -1, 2, 2)
    ctx.restore()
    ctx.drawImage(bed, 204, 890, 813, 110)
    const release = smooth(exit)
    const birds = poses.map((pose, i) => {
      const { start, duration, beats } = pose
      const t = clamp((seconds - start) / duration),
        side = i ? 1 : -1
      const approach = 1 - (1 - t) ** 2.32
      const brake = smooth((t - 0.72) / 0.28)
      // Ease into the high wing pose over the final 12% of the stroke sequence.
      const partial = t < 0.88 ? t : 0.88 + (t - 0.88) * (1 - (t - 0.88) / 0.24)
      const phase = (beats * partial) / 0.94 + exit * 2.45
      const beat = tau * phase
      const bob = (1 - brake) * (10 * Math.sin(beat - 0.7) + 3 * Math.sin(beat * 2))
      const x = pose.x + side * (715 * (1 - approach) + 27 * Math.sin(t * Math.PI))
      const y = pose.y - 259 * (1 - smooth(t)) - 52 * Math.sin(t * Math.PI) + bob
      const size = 0.65 + 0.35 * smooth(t)
      const sway =
        side *
        (0.235 * Math.exp(-2 * t) * Math.sin(t * 13 + 0.4) + 0.054 * Math.sin(beat - 0.8)) *
        (1 - brake)
      ctx.save()
      ctx.translate(i ? 721 : 438, i ? 954 : 958)
      ctx.scale(129, 21)
      const contact = ctx.createRadialGradient(0, 0, 0, 0, 0, 1)
      contact.addColorStop(0, 'rgba(59,17,4,' + 0.8 * brake + ')')
      contact.addColorStop(1, 'rgba(59,17,4,0)')
      ctx.fillStyle = contact
      ctx.beginPath()
      ctx.arc(0, 0, 1, 0, tau)
      ctx.fill()
      ctx.restore()
      // Rings never inherit take-off motion. No opacity swap at the handoff.
      ctx.save()
      ctx.translate(x, y)
      ctx.scale(size, size)
      ctx.rotate(sway)
      ctx.drawImage(i ? stone : wide, pose.left - pose.x, pose.top - pose.y, pose.width, pose.height)
      ctx.restore()
      return { x, y, size, phase, side, t }
    })
    if (exit < 1)
      birds.forEach(({ x, y, size, phase, side, t }, i) => {
        const frame = Math.round(phase * 32) % 32
        const rise = 1 - (1 - exit) ** 2
        ctx.save()
        ctx.globalAlpha = 1 - smooth((exit - 0.6) / 0.4)
        ctx.translate(x + side * (release * 490), y - (rise * 225 + release * 154))
        ctx.rotate(side * (0.35 * (1 - t) + 0.14 * Math.sin(t * Math.PI) - 0.29 * rise))
        const s = size * (1 - 0.3 * release)
        ctx.scale((i ? -1 : 1) * s, s)
        ctx.drawImage(
          atlas,
          (frame % 8) * 304,
          Math.floor(frame / 8) * 360,
          304,
          360,
          -635,
          -700,
          760,
          900,
        )
        ctx.restore()
      })
  }
  return { ready, draw }
}
