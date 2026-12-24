import type { CSSProperties } from 'react'
import positions from '../../../assets/invitation/layout.json'
import kkOriginalUrl from '../../../assets/celebrations/kk-original.webp'

export type Layer = keyof typeof positions
const files = import.meta.glob<string>('../../../assets/invitation/*.{png,webp}', {
  eager: true, query: '?url', import: 'default',
})
export function url(id: Layer) {
  if (id === 'monogram') return kkOriginalUrl
  return files['../../../assets/invitation/' + id + (id === 'paper' ? '.webp' : '.png')]
}
// Fraction of the additional vertical space above each piece. All sizes use width.
export const offset: Record<Layer, number> = {
  paper: 0, ganesha: 0,
  'bell-left-long': 0, 'bell-left-short': 0, 'bell-right-short': 0, 'bell-right-long': 0,
  monogram: .15,
  'lotus-divider': .53,
  'lotus-left': 1, 'lotus-right': 1, 'lotus-center': 1,
}
// 1 cqw is one percent of the rendered card width. The parent fills the card.
export function vertical(y: number, weight: number) {
  return 'calc(' + y / 9 + 'cqw + (100% - 177.77777778cqw) * ' + weight + ')'
}
export function box(id: Layer): CSSProperties {
  if (id === 'paper') return { inset: 0 }
  const [x, y, w, h] = positions[id]
  return {
    left: x / 9 + '%', top: vertical(y, offset[id]),
    width: w / 9 + '%', height: h / 9 + 'cqw',
  }
}
export const runningTime = 6.8
