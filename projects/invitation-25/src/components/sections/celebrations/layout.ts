import type { CSSProperties } from 'react'
import grid from '../../../assets/celebrations/layout.json'

export const W = 941, H = 1672
export type Part = keyof typeof grid
const files = import.meta.glob<string>('../../../assets/celebrations/*.{webp,png}', {
  query: '?url', eager: true, import: 'default',
})
export const src = (name: Part) => files['../../../assets/celebrations/' + name + '.webp'] ?? files['../../../assets/celebrations/' + name + '.png']
export const cw = (n: number) => (100 * n / W) + 'cqw'
export const px = (n: number) => (100 * n / W) + '%'
export const py = (n: number) => (100 * n / H) + '%'
export function box(name: Part): CSSProperties {
  const [x, y, w, h] = grid[name]
  return { left: px(x), top: py(y), width: px(w), height: py(h) }
}
export function spread(n: number) {
  return 'calc((100% - ' + cw(H) + ') * ' + n + ')'
}
export const papers = ['sage-outer', 'rose-outer', 'sage-middle', 'rose-middle', 'sage-inner', 'rose-inner'] as const
export const glints = [
  [473, 396, 1.45], [262, 485, 2.16], [743, 562, 2.32], [585, 928, 3.56],
  [546, 1083, 3.94], [189, 1210, 4.20], [750, 1215, 4.33], [497, 1226, 4.92],
]
export const duration = 6.8
