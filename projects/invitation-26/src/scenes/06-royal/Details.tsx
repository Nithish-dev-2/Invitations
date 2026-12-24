import { useId } from 'react'

export function Rule() {
  const id = 'akrule' + useId().replace(/[^a-z0-9]/gi, '')
  return (
    <svg className="ak-rule pointer-events-none mx-auto block max-w-none select-none" aria-hidden="true" viewBox="0 0 180 14">
      <defs>
        <linearGradient id={id + 'l'} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="currentColor" stopOpacity="0" />
          <stop offset="1" stopColor="currentColor" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={id + 'r'} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="currentColor" stopOpacity="1" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path fill={`url(#${id}l)`} d="M0 6.4 79 6v2L0 7.6Z" />
      <path fill={`url(#${id}r)`} d="M101 6 180 6.4v1.2L101 8Z" />
      <path fill="currentColor" d="M90 0l7 7-7 7-7-7Z" />
    </svg>
  )
}

const edge =
  'M210 3 Q204 17 176 17 H29 Q27 38 4 42 V344 Q25 346 29 369 H391 Q395 346 416 344 V42 Q393 38 391 17 H244 Q216 17 210 3Z'

function leaf(x: number, y: number, dx: number, dy: number) {
  return (
    <g transform={`translate(${x} ${y}) scale(${dx} ${dy})`} fill="currentColor">
      <path
        d="M0 26 Q3 12 28 0 M8 13 l0 -10 M13 10 l11 -1"
        stroke="currentColor"
        fill="none"
        strokeWidth="1.1"
      />
      <path d="M1 24Q-3 16 4 13Q7 17 1 24M8 13Q1 4 9 2Q13 4 8 13M15 10Q22 5 27 11Q19 14 15 10M16 5Q19-4 29 0Q24 5 16 5" />
    </g>
  )
}

export function Frame() {
  return (
    <svg className="ak-frame pointer-events-none absolute inset-0 block h-full w-full max-w-none select-none" aria-hidden="true" viewBox="0 0 420 373" preserveAspectRatio="none">
      <g fill="none" stroke="currentColor">
        <path pathLength="1" strokeWidth="2.1" d={edge} />
        <path pathLength="1" d={edge} transform="translate(5 5) scale(.976 .973)" strokeWidth="1.5" />
      </g>
      {leaf(19, 31, 1, 1)}
      {leaf(401, 31, -1, 1)}
      {leaf(19, 355, 1, -1)}
      {leaf(401, 355, -1, -1)}
    </svg>
  )
}

export function ButtonEdge() {
  const d = 'M17 2H313Q314 15 328 17V45Q314 47 313 60H17Q16 47 2 45V17Q15 16 17 2Z'
  return (
    <svg className="pointer-events-none absolute inset-0 block h-full w-full max-w-none select-none" aria-hidden="true" viewBox="0 0 330 62" preserveAspectRatio="none">
      <path d={d} fill="#0a1c3a" strokeWidth="2" stroke="currentColor" />
      <path
        d={d}
        transform="translate(4 4) scale(.976 .871)"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  )
}
