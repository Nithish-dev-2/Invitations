import { gsap } from 'gsap'
import type { MotionValue } from 'framer-motion'
import { runningTime } from './artwork'

// Coordinates on the invitation. Each glint travels only across its own ornament rim.
// Each glint shares its ornament's responsive vertical anchor.
export const glints = [
  [489, 144, 1.05, 0], [301, 298, 1.34, 0], [575, 220, 1.5, 0], [512, 350, 2.19, .15],
  [451, 764, 3.12, .53], [478, 964, 4.08, .70], [144, 1383, 4.39, 1], [768, 1385, 4.55, 1],
  [452, 1486, 5.36, 1], [388, 474, 5.96, .15],
]
export const bells = [
  ['bell-left-long',  '50.85%',  1,   1.64, .18],
  ['bell-left-short', '47.83%',  1,   1.40, .27],
  ['bell-right-short','52.17%', -1,   1.42, .29],
  ['bell-right-long', '48.28%', -1,   1.65, .21],
] as const

export function createSequence(root: HTMLElement, time: MotionValue<number>) {
  const find = gsap.utils.selector(root)
  const part = (name: string) => find('[data-part="' + name + '"]')[0] as HTMLElement
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
  const clock = { seconds: 0 }
  tl.to(clock, {
    seconds: runningTime, duration: runningTime, ease: 'none',
    onUpdate: () => time.set(clock.seconds),
  }, 0)

  // Two soft light trails follow the scalloped rim down from the finial.
  for (const path of root.querySelectorAll<SVGPathElement>('[data-trace]')) {
    const len = path.getTotalLength()
    const arch = path.dataset.trace === 'arch'
    const length = arch ? 144 : len * .52
    const at = arch ? .02 : 2.56
    const duration = arch ? 1.84 : .9
    tl.set(path, { strokeDasharray: length + ' ' + (len + length),
      strokeDashoffset: length, opacity: 0 }, 0)
      .to(path, { strokeDashoffset: -len, duration, ease: 'sine.inOut' }, at)
      .to(path, { opacity: .96, duration: .14 }, at)
      .to(path, { opacity: 0, duration: .30 }, at + duration - .30)
  }

  // Rigid pendulums swing around the pins. Longer chains swing more slowly.
  for (const [id, pin, side, period, start] of bells) {
    const el = part(id)
    const progress = { s: 0 }
    const swing = gsap.quickSetter(el, 'rotation', 'deg')
    const amplitude = period > 1.5 ? 5.6 : 5.1
    tl.set(el, { transformOrigin: pin + ' 0%', rotation: side * amplitude, opacity: 0 }, 0)
      .to(el, { opacity: 1, duration: .72 }, start)
      .to(progress, { s: 5.8, duration: 5.8, ease: 'none', onUpdate: () => {
        const s = progress.s
        swing(side * amplitude * Math.exp(-.88 * s) * Math.cos(2 * Math.PI * s / period) * Math.min(1, (5.8 - s) * 2))
      }}, start)
      .set(el, { rotation: 0 }, start + 5.8)
  }

  tl.fromTo(part('ganesha'), { opacity: 0 }, { opacity: 1, duration: 1.04, ease: 'sine.out' }, .14)
    .fromTo(part('monogram'), { opacity: 0, scale: .90 }, { opacity: 1, scale: 1, duration: 1.1 }, .82)
    .fromTo(part('lotus-divider'), { opacity: 0, scale: .83, transformOrigin: '50% 84%' },
      { opacity: 1, scale: 1, duration: .83 }, 2.51)

  // A single bottom flower anchors the two growth masks. No zoom on the card.
  tl.fromTo(part('lotus-center'), { opacity: 0, scale: .81, yPercent: 8, transformOrigin: '50% 91%' },
    { opacity: 1, scale: 1, yPercent: 0, duration: 1.40, ease: 'power2.out' }, .49)
  for (const side of ['left', 'right']) {
    tl.fromTo(part('lotus-' + side), { '--reach': '0%' }, { '--reach': '116%', duration: 3.46,
      ease: 'sine.inOut' }, side === 'left' ? .80 : .92)
  }

  function sheen(id: string, start: number, duration: number) {
    const light = part(id).querySelector('i')!
    tl.fromTo(light, { xPercent: -100, x: 0 }, { xPercent: 100, duration, ease: 'sine.inOut' }, start)
  }
  sheen('ganesha', .55, 1.19)
  sheen('lotus-divider', 2.85, .86)

  const stars = find('[data-spark]')
  glints.forEach(([, , start], i) => {
    tl.fromTo(stars[i], { opacity: 0, scale: .15, rotation: -25, xPercent: -50, yPercent: -50 },
      { opacity: .96, scale: 1, rotation: 0, duration: .29, ease: 'sine.out' }, start)
      .to(stars[i], { opacity: 0, scale: .38, rotation: 18, duration: .48, ease: 'sine.in' }, start + .29)
  })
  return tl
}
