import { gsap } from 'gsap'

type Select = (selector: string) => Element[]

// The overlaid, narrow highlight travels along the same paths as the gold.
// Path lengths in the SVG are normalized to 1000, including mirrored uses.
function sheen(q: Select) {
  const band = q('[data-sheen]')
  const sweep = gsap.timeline()
  sweep.fromTo(band, { opacity: 0 }, { opacity: 0.55, duration: 0.25 }, 0)
  const phases = [
    ['crown', 0, 0.56],
    ['shoulder', 0.25, 0.78],
    ['side', 0.8, 1.08],
  ] as const
  for (const [part, time, duration] of phases) {
    sweep.fromTo(
      q(`[data-glint="${part}"]`),
      { strokeDashoffset: 60 },
      { strokeDashoffset: -1002, duration, ease: 'none' },
      time,
    )
  }
  return sweep.to(band, { opacity: 0, duration: 0.36 }, 1.53)
}

function entrance(q: Select) {
  const t = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } })
  t.from(q('.i25-silk'), { scale: 1.03, duration: 1.15, ease: 'sine.out' }, 0)
    .from(q('.i25-sunlight'), { opacity: 0, duration: 1.05 }, 0.08)

  // Inherit one animated dash pattern across all metal and shadow layers.
  const draw = (part: string, at: number, duration: number) => {
    const paths = q(`[data-thread="${part}"]`)
    t.fromTo(
      paths,
      { strokeDasharray: '1000 1002', strokeDashoffset: 1000, opacity: 0 },
      { strokeDashoffset: 0, opacity: 1, duration, ease: 'power1.inOut' },
      at,
    )
  }
  draw('crown', 0.24, 0.56)
  draw('shoulder', 0.52, 0.82)
  draw('side', 1.22, 0.82)
  // Each group contains a symmetric pair. Follow the tip of the thread.
  const pearls = q('[data-pearl]')
  for (const [start, end, at, step] of [
    [0, 10, 0.42, 0.042],
    [10, 22, 0.86, 0.047],
    [22, pearls.length, 1.44, 0.038],
  ]) {
    t.from(pearls.slice(start, end), { opacity: 0, duration: 0.18, stagger: step }, at)
  }
  t.from(q('.i25-tassel'), { opacity: 0, y: -4, duration: 0.44 }, 1.98).add(sheen(q), 2.09)

  const phrase = (target: string, time: number, lift: number) => {
    t.fromTo(
      q(target),
      { clipPath: 'inset(0% 100% 0% 0%)', y: lift, opacity: 0 },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power2.out',
        clearProps: 'clipPath',
      },
      time,
    )
  }
  const rule = (target: string, time: number) => {
    t.fromTo(
      q(target),
      { clipPath: 'inset(0% 50% 0% 50%)', opacity: 0 },
      { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 0.56, clearProps: 'clipPath' },
      time,
    )
  }
  phrase('.i25-title span', 1.36, 12)
  rule('.i25-first', 1.94)
  t.from(q('.i25-message span'), { opacity: 0, y: 7, duration: 0.57, stagger: 0.12 }, 2.18)
  rule('.i25-second', 2.84)
  t.from(q('.i25-love span'), { opacity: 0, y: 5, duration: 0.58 }, 3.09)
  phrase('.i25-names span', 3.36, 7)
  t.from(q('.i25-families span'), { opacity: 0, y: 4, duration: 0.58 }, 3.87)
    .from(q('[data-stone]'), { opacity: 0, duration: 0.4, stagger: 0.105 }, 4.1)
    .to(q('.i25-afterglow'), { opacity: 0.83, duration: 0.45, yoyo: true, repeat: 1 }, 4.24)
    .from(q('.i25-bowl'), { opacity: 0, y: 15, duration: 0.85 }, 4.04)
    .from(q('.i25-petals'), { opacity: 0, duration: 0.75 }, 4.4)
    .from(q('.i25-ignition'), { opacity: 0, scaleY: 0.08, scaleX: 0.45, duration: 0.69 }, 4.82)
    .from(q('.i25-halo, .i25-reflections'), { opacity: 0, duration: 0.8 }, 4.91)
  return t
}

function ambient(q: Select) {
  // All loops are children of one paused timeline, including the brief glints.
  const loops = gsap.timeline({ paused: true, defaults: { ease: 'sine.inOut' } })
  const flame = q('.i25-flame')
  const flicker = gsap.timeline({ repeat: -1, defaults: { ease: 'sine.inOut' } })
  for (const [rotation, scaleY, scaleX, duration] of [
    [-1.6, 0.96, 1.03, 0.31],
    [1, 1.03, 0.98, 0.19],
    [0.4, 1, 1.01, 0.33],
    [2.1, 0.94, 1.04, 0.23],
    [-0.8, 1.04, 0.96, 0.26],
    [0.7, 0.985, 1, 0.16],
    [-1, 1.015, 1.01, 0.41],
    [0, 1, 1, 0.29],
  ]) {
    flicker.to(flame, { rotation, scaleY, scaleX, duration })
  }
  loops
    .add(flicker, 0)
    .to(q('.i25-halo'), { opacity: 0.77, duration: 0.84, repeat: -1, yoyo: true }, 0)
    .to(q('.i25-brass-light'), { opacity: 0.56, duration: 1.19, repeat: -1, yoyo: true }, 0)

  q('.i25-water i').forEach((line, index) => {
    loops.to(
      line,
      {
        scaleX: 0.46 + index * 0.1,
        xPercent: index === 1 ? -14 : 12,
        opacity: 0.4,
        duration: 0.83 + index * 0.32,
        yoyo: true,
        repeat: -1,
      },
      0.12 * index,
    )
  })
  q('.i25-tassel').forEach((tassel, i) => {
    const swing = i ? -1.85 : 1.92
    const duration = i ? 3.93 : 3.32
    loops
      .to(tassel, { rotation: swing, duration: duration / 2, ease: 'sine.out' }, 0)
      .to(tassel, { rotation: -swing, duration, repeat: -1, yoyo: true }, duration / 2)
  })
  const sparkle = gsap.timeline({ repeat: -1, repeatDelay: 10.5 })
  sparkle.add(sheen(q), 0).to(
    q('[data-pearl]').filter((_, i) => i % 5 === 1),
    {
      opacity: 0.74,
      duration: 0.3,
      repeat: 1,
      yoyo: true,
      stagger: 0.17,
    },
    0.08,
  )
  loops.add(sparkle, 7.4)
  return loops
}

export function animateThankYou(
  root: HTMLElement,
  ready: boolean,
  showParticles: (visible: boolean) => void,
  scroller?: Element | string,
) {
  showParticles(false)
  const media = gsap.matchMedia()
  const q: Select = (selector) => Array.from(root.querySelectorAll(selector))
  let disposed = false

  media.add('(prefers-reduced-motion: no-preference)', () => {
    const reveal = entrance(q)
    const loops = ambient(q)
    let complete = false
    let inView = false
    let hasRevealed = false

    const sync = () => {
      const visible = ready && inView && !document.hidden
      if (visible) hasRevealed = true
      const playingReveal = (visible || hasRevealed) && ready && !document.hidden && !complete
      const runningAmbient = visible && complete
      reveal.paused(!playingReveal)
      loops.paused(!runningAmbient)
      if (!disposed) showParticles(runningAmbient)
    }

    reveal.eventCallback('onComplete', () => {
      complete = true
      sync()
    })

    const scrollRoot =
      typeof scroller === 'string'
        ? document.querySelector(scroller)
        : scroller instanceof Element
          ? scroller
          : null

    const observer =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            ([entry]) => {
              inView = entry.isIntersecting && (entry.intersectionRatio >= 0.18 || hasRevealed)
              sync()
            },
            { root: scrollRoot, threshold: [0, 0.18, 0.5] },
          )
        : undefined

    if (observer) {
      observer.observe(root)
    } else {
      inView = true
    }

    document.addEventListener('visibilitychange', sync)
    sync()

    return () => {
      observer?.disconnect()
      document.removeEventListener('visibilitychange', sync)
      if (!disposed) showParticles(false)
    }
  }, root)

  return () => {
    disposed = true
    media.revert()
  }
}
