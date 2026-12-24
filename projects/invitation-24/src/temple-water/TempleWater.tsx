import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  AUTO_SCROLL_REFLECTION_PROGRESS,
  ENTRANCE_SCROLL_VH,
  TOTAL_SCROLL_VH,
  WATER_SCROLL_VH,
  viewAt,
  smooth,
  clamp,
  type Shot,
} from './motion'
import { pond } from './pond'
import './temple-water.css'
import Welcome from '../welcome/Welcome'
import { entrance } from '../welcome/enter'
import CourtyardPanStage from '../families/CourtyardPanStage'
import CelebrationsStage from '../celebrations/CelebrationsSection'
import VenueAndThankYouStage from '../venue/VenueAndThankYou'

const plants = [
  'pads',
  'lotus-bud',
  'pads',
  'lotus',
  'petal',
  'petal',
  'petal',
  'petal',
  'petal',
  'petal',
  'lotus-bud',
  'pads',
  'petal',
  'petal',
  'petal',
] as const

// Each entry is an independent plane with its own center, depth and current.
// x and y are viewport fractions. Size is a fraction of the stage width.
export function floaters(els: HTMLImageElement[], s: Shot, w: number, h: number) {
  const { p, seconds: t } = s,
    drift = smooth(0, 0.285, p)
  const fade = smooth(0.02, 0.16, p)
  const draw = (
    i: number,
    x: number,
    y: number,
    width: number,
    angle = 0,
    opacity = 1,
    flip = 1,
    squash = 1,
  ) => {
    const el = els[i]
    if (opacity < 0.002 || y > 1.32 || x < -0.36 || x > 1.36) {
      el.style.visibility = 'hidden'
      return
    }
    el.style.visibility = 'visible'
    el.style.opacity = String(opacity)
    const a = t * 0.62 + i * 3.4
    if (i !== 9) {
      x += 0.009 * Math.sin(a)
      y += 0.003 * Math.cos(a * 0.81)
    }
    const sc = width * 10
    el.style.transform =
      'translate3d(' +
      x * w +
      'px,' +
      y * h +
      'px,0) translate(-50%,-50%) rotate(' +
      (angle + 1.6 * Math.sin(a * 0.67)) +
      'deg) scale(' +
      sc * flip +
      ',' +
      sc * squash +
      ')'
  }
  draw(0, 0.087 - 0.25 * drift, 0.012 + 0.37 * drift, 0.462, -13, 1 - smooth(0.105, 0.19, p))
  draw(1, 0.116 - 0.385 * drift, 0.106 + 0.255 * drift, 0.339 + drift * 0.03, 4, 1)
  draw(2, 0.998 + 0.16 * drift, 0.756 + 0.21 * drift, 0.348, -11, 1 - smooth(0.1, 0.235, p), -1)
  draw(
    3,
    0.758 - 0.138 * drift,
    0.867 + 0.223 * drift + 0.2 * smooth(0.238, 0.39, p),
    0.598 + drift * 0.033,
    -4,
    1,
    1,
    0.94,
  )
  draw(4, 0.159 - 0.22 * drift, 0.643 + 0.332 * drift, 0.091, 11 - 31 * drift)
  draw(5, 0.065 + 0.073 * drift, 0.685 + 0.453 * drift, 0.078, 21 + 16 * drift, 1, -1)
  draw(6, 0.44 - 0.205 * drift, 0.045 + 0.276 * drift, 0.08, 28 + 42 * drift, 1 - fade)
  draw(7, 0.58 + 0.148 * drift, 0.032 + 0.215 * drift, 0.065, 2 - 20 * drift, 1 - fade, -1)
  draw(8, 0.329 - 0.187 * drift, 0.874 + 0.39 * drift, 0.126, 1 - 20 * drift)
  // One falling petal settles on the surface at the same point as the wave.
  const fall = smooth(0.078, 0.16, p)
  draw(
    9,
    s.px - 0.206 * (1 - fall),
    s.py - 0.66 * (1 - fall),
    0.137 - 0.021 * fall,
    -67 + 76 * fall + 15 * s.ripple,
    smooth(0.084, 0.138, p),
    1,
    1 - 0.18 * fall,
  )
  const passage = smooth(0.27, 0.855, p)
  draw(
    10,
    0.025 + 0.12 * passage,
    0.906 + 0.036 * passage + 0.22 * smooth(0.75, 0.91, p),
    0.378 - 0.154 * passage,
    2,
    smooth(0.31, 0.458, p),
    -1,
  )
  draw(
    11,
    0.97 - 0.034 * passage,
    1.04 - 0.109 * Math.sin(Math.PI * passage),
    0.344 - 0.18 * passage,
    5,
    smooth(0.13, 0.246, p) * (1 - smooth(0.677, 0.805, p)),
  )
  const mid = smooth(0.162, 0.728, p)
  draw(12, 0.138 - 0.147 * mid, 0.617 + 0.485 * mid, 0.073, -8 - 11 * mid, smooth(0.16, 0.221, p), -1)
  draw(13, 0.88 + 0.039 * mid, 0.699 + 0.378 * mid, 0.087, 16 - 8 * mid, smooth(0.235, 0.34, p))
  draw(
    14,
    0.867 - 0.101 * mid,
    0.836 + 0.278 * mid,
    0.091,
    45 - 28 * mid,
    smooth(0.132, 0.229, p),
    -1,
  )
}

type Props = {
  first?: string
  second?: string
  assetBase?: string
  revealReady?: boolean
  /** Scroll distance in dvh allocated to the Welcome -> Our Families 2D courtyard turn (default 400). */
  panDistance?: number
  /** Scroll distance in dvh allocated to the Plumeria Passage transition (default 220). */
  celebrationsDistance?: number
  /** Scroll distance in dvh allocated to the rightward pan into Venue & Thank You pond pullback. */
  venueDistance?: number
}
export default function TempleWater({
  first = 'Karthik',
  second = 'Ananya',
  assetBase = import.meta.env.BASE_URL + 'temple-water/',
  revealReady = true,
  panDistance = 1.1,
  celebrationsDistance = 1.1,
  venueDistance = 1.35,
}: Props) {
  const wrap = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const flightTriggerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<ScrollTrigger | undefined>(undefined)
  const revealPlayedRef = useRef(false)
  const [stageReady, setStageReady] = useState(false)
  const handlePanVisibilityChange = useCallback((active: boolean) => {
    stageRef.current?.classList.toggle('tw-in-pan', active)
  }, [])
  const url = (key: string) => assetBase.replace(/\/?$/, '/') + key + '.webp'
  const heartUrl = import.meta.env.BASE_URL.replace(/\/?$/, '/') + 'assets/opening/heart-swoosh.webp'
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const root = wrap.current!
    const stage = root.querySelector<HTMLElement>('.tw-stage')!
    const travel = entrance(stage)
    const [canvas, spare] = root.querySelectorAll('canvas')
    const title = root.querySelector<HTMLElement>('.tw-title')!
    const leaves = root.querySelector<HTMLElement>('.tw-leaves')!
    const bell = root.querySelector<HTMLElement>('.tw-bell')!
    const hint = root.querySelector<HTMLElement>('.tw-hint')!
    const flowers = [...root.querySelectorAll<HTMLImageElement>('.tw-floating')]
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let alive = true,
      visible = false,
      raf = 0,
      clock = 0,
      last = 0,
      target = 0,
      progress = 0
    let width = 0,
      height = 0,
      painted = false
    let compositor: ReturnType<typeof pond> | undefined, trigger: ScrollTrigger | undefined
    const tile = new Image(),
      pondWater = new Image(),
      heartImg = new Image()
    tile.src = url('temple')
    pondWater.src = url('water')
    heartImg.src = heartUrl
    function layout() {
      width = stage.clientWidth
      height = stage.clientHeight
      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2.25,
        Math.sqrt(1450000 / Math.max(1, width * height)),
      )
      for (const layer of [canvas, spare]) {
        layer.width = Math.round(width * dpr)
        layer.height = Math.round(height * dpr)
      }
      if (compositor && width && height) paint(progress, clock)
    }
    function paint(position: number, t: number) {
      if (!compositor || !width || !height) return
      const p = clamp((position * TOTAL_SCROLL_VH) / WATER_SCROLL_VH)
      const next = clamp((position * TOTAL_SCROLL_VH - WATER_SCROLL_VH) / ENTRANCE_SCROLL_VH)
      const s = viewAt(p, width / height, tile.naturalWidth / tile.naturalHeight, t)
      travel(next, s.templeW)
      if (next < 0.62) compositor.draw(s)
      floaters(flowers, s, width, height)
      const vanish = smooth(0.036, 0.141, p)
      title.style.opacity = String(1 - vanish)
      title.style.transform =
        'translate3d(-50%,' + (-50 + vanish * 17) + '%,0) scale(' + (1 - 0.048 * vanish) + ')'
      hint.style.opacity = String((1 - smooth(0.008, 0.046, p)) * (0.76 + 0.21 * Math.cos(t * 2)))
      const frame = smooth(0.753, 0.982, p)
      leaves.style.transform = 'translate3d(0,' + (frame - 1) * 0.64 * width + 'px,0)'
      bell.style.transform = 'rotate(' + ((1 - frame) * -7.5 + 1.25 * Math.sin(t * 1.54)) + 'deg)'
      if (!painted) {
        stage.dataset.ready = 'true'
        painted = true
        setStageReady(true)
      }
    }
    function render(time: number) {
      raf = 0
      if (!alive || !visible || document.hidden || !compositor) return
      const dt = last ? Math.min(0.08, (time - last) / 1000) : 0.016
      // Limit ambient idle work. Active scroll uses the display cadence, and pause offscreen once past 0.84.
      if (!motion.matches && Math.abs(target - progress) < 0.0001 && last && dt < 0.032) {
        wake()
        return
      }
      last = time
      if (!motion.matches) clock += dt
      progress = motion.matches ? 0 : progress + (target - progress) * (1 - Math.exp(-dt * 15))
      if (Math.abs(target - progress) < 0.0001 || motion.matches)
        progress = motion.matches ? 0 : target
      paint(progress, clock)
      if (!motion.matches && (progress < 0.84 || Math.abs(target - progress) > 0.00001)) wake()
    }
    function wake() {
      if (!raf && alive && visible && !document.hidden && compositor)
        raf = requestAnimationFrame(render)
    }
    function sync() {
      trigger?.kill()
      trigger = undefined
      triggerRef.current = undefined
      if (!motion.matches) {
        trigger = ScrollTrigger.create({
          trigger: flightTriggerRef.current ?? root,
          start: 'top top',
          end: 'bottom bottom',
          onUpdate: (self) => {
            target = clamp(self.progress)
            wake()
          },
          onRefresh: (self) => {
            target = clamp(self.progress)
            wake()
          },
        })
        triggerRef.current = trigger
        target = trigger.progress
      } else target = 0
      progress = target
      layout()
      wake()
    }
    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting
        if (visible) {
          last = 0
          wake()
        }
      },
      { rootMargin: '48px 0px' },
    )
    observer.observe(stage)
    const resize = new ResizeObserver(() => layout())
    resize.observe(stage)
    motion.addEventListener('change', sync)
    document.addEventListener('visibilitychange', wake)
    Promise.all([tile.decode(), pondWater.decode(), heartImg.decode().catch(() => undefined)])
      .then(() => {
        if (!alive) return
        compositor = pond(canvas, spare, tile, pondWater)
        sync()
      })
      .catch(() => {
        if (alive) {
          root.dataset.still = 'true'
          trigger?.kill()
          triggerRef.current = undefined
          setStageReady(true)
        }
      })
    return () => {
      alive = false
      cancelAnimationFrame(raf)
      resize.disconnect()
      observer.disconnect()
      motion.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', wake)
      trigger?.kill()
      triggerRef.current = undefined
      travel.dispose()
      compositor?.dispose()
    }
  }, [assetBase, heartUrl])

  useEffect(() => {
    if (!revealReady) {
      revealPlayedRef.current = false
      const titleEl = wrap.current?.querySelector<HTMLElement>('.tw-title')
      if (titleEl) titleEl.dataset.reveal = 'pending'
      return
    }
    if (!stageReady || revealPlayedRef.current) return
    revealPlayedRef.current = true

    const root = wrap.current
    if (!root) return
    const title = root.querySelector<HTMLElement>('.tw-title')
    const glow = root.querySelector<HTMLElement>('.tw-title-glow')
    const kickerLines = [...root.querySelectorAll<HTMLElement>('.tw-kicker-line')]
    const firstReveal = root.querySelector<HTMLElement>('.tw-name-reveal--first')
    const heartReveal = root.querySelector<HTMLElement>('.tw-heart-reveal')
    const secondReveal = root.querySelector<HTMLElement>('.tw-name-reveal--second')
    if (!title) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches || window.scrollY > 12) {
      title.dataset.reveal = 'active'
      gsap.set([glow, ...kickerLines, firstReveal, heartReveal, secondReveal].filter(Boolean), {
        clearProps: 'all',
        opacity: 1,
      })
      return
    }

    let cancelled = false
    let autoTween: gsap.core.Tween | undefined
    const cancelOnKey = (ev: KeyboardEvent) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Space', 'Home', 'End', ' '].includes(ev.key)) {
        cancelAutoScroll()
      }
    }
    const cancelAutoScroll = () => {
      if (cancelled) return
      cancelled = true
      autoTween?.kill()
      autoTween = undefined
      cleanupListeners()
    }
    const cleanupListeners = () => {
      window.removeEventListener('wheel', cancelAutoScroll)
      window.removeEventListener('touchstart', cancelAutoScroll)
      window.removeEventListener('keydown', cancelOnKey)
    }

    window.addEventListener('wheel', cancelAutoScroll, { passive: true })
    window.addEventListener('touchstart', cancelAutoScroll, { passive: true })
    window.addEventListener('keydown', cancelOnKey, { passive: true })

    title.dataset.reveal = 'active'
    const tl = gsap.timeline()

    if (glow) {
      tl.fromTo(
        glow,
        { opacity: 0, scale: 0.66 },
        { opacity: 1, scale: 1, duration: 1.25, ease: 'power2.out' },
        0,
      )
    }
    if (kickerLines.length) {
      tl.fromTo(
        kickerLines,
        { opacity: 0, y: 14, scaleX: 1.05, filter: 'blur(5px)' },
        {
          opacity: 1,
          y: 0,
          scaleX: 1,
          filter: 'blur(0px)',
          duration: 0.85,
          stagger: 0.16,
          ease: 'power3.out',
        },
        0.06,
      )
    }
    if (firstReveal) {
      tl.fromTo(
        firstReveal,
        {
          opacity: 0,
          x: -20,
          y: 24,
          scale: 0.9,
          rotation: -2.2,
          filter: 'blur(7px)',
          clipPath: 'inset(-28% 100% -28% -24%)',
        },
        {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          rotation: 0,
          filter: 'blur(0px)',
          clipPath: 'inset(-28% -24% -28% -24%)',
          duration: 0.96,
          ease: 'power3.out',
        },
        0.24,
      )
    }
    if (heartReveal) {
      tl.fromTo(
        heartReveal,
        {
          opacity: 0,
          y: 18,
          scale: 0.44,
          rotation: -9,
          filter: 'blur(5px)',
          clipPath: 'inset(-24% 100% -24% -24%)',
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotation: 0,
          filter: 'blur(0px)',
          clipPath: 'inset(-24% -24% -24% -24%)',
          duration: 0.92,
          ease: 'back.out(1.38)',
        },
        0.56,
      )
    }
    if (secondReveal) {
      tl.fromTo(
        secondReveal,
        {
          opacity: 0,
          x: 20,
          y: 24,
          scale: 0.9,
          rotation: 2.2,
          filter: 'blur(7px)',
          clipPath: 'inset(-28% -24% -28% 100%)',
        },
        {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          rotation: 0,
          filter: 'blur(0px)',
          clipPath: 'inset(-28% -24% -28% -24%)',
          duration: 0.96,
          ease: 'power3.out',
        },
        0.72,
      )
    }

    // Brief beat after names reveal cleanly, then slowly drift to the full temple water reflection (~25.5%)
    tl.to({}, { duration: 0.9 })
    tl.call(() => {
      if (cancelled || motion.matches || window.scrollY > 12) {
        cleanupListeners()
        return
      }
      const reflectionProgress = AUTO_SCROLL_REFLECTION_PROGRESS
      const activeTrigger = triggerRef.current
      const destY = activeTrigger
        ? activeTrigger.start + (activeTrigger.end - activeTrigger.start) * reflectionProgress
        : (() => {
            const rect = root.getBoundingClientRect()
            const top = rect.top + window.scrollY
            const targetBox = flightTriggerRef.current ?? root
            const travel = Math.max(0, targetBox.offsetHeight - window.innerHeight)
            return top + travel * reflectionProgress
          })()
      const proxy = { y: window.scrollY }
      let lastAutoY = proxy.y
      autoTween = gsap.to(proxy, {
        y: destY,
        duration: 5.2,
        ease: 'sine.inOut',
        onUpdate: () => {
          if (cancelled) return
          if (Math.abs(window.scrollY - lastAutoY) > 18) {
            cancelAutoScroll()
            return
          }
          window.scrollTo({ top: proxy.y, left: 0, behavior: 'instant' as ScrollBehavior })
          lastAutoY = window.scrollY
        },
        onComplete: () => {
          autoTween = undefined
          cleanupListeners()
        },
      })
    })

    return () => {
      tl.kill()
      autoTween?.kill()
      cleanupListeners()
    }
  }, [revealReady, stageReady])

  const panRunDvh = Math.max(0, panDistance) * 100
  const celebRunDvh = Math.max(0, celebrationsDistance) * 100
  const venueRunDvh = Math.max(0, venueDistance) * 100
  return (
    <section
      ref={wrap}
      className="tw-story"
      aria-label="Wedding invitation"
      style={
        {
          '--tw-pan-run': `${panRunDvh}dvh`,
          '--tw-celeb-run': `${celebRunDvh}dvh`,
          '--tw-venue-run': `${venueRunDvh}dvh`,
        } as React.CSSProperties
      }
    >
      <div
        ref={stageRef}
        className="tw-stage"
        style={{ backgroundImage: 'url("' + url('water') + '")' }}
      >
        <div className="cw-exterior">
          <canvas aria-hidden="true" />
          <canvas aria-hidden="true" hidden />
          <div aria-hidden="true" className="tw-depth">
            {plants.map((item, i) => (
              <img
                className="tw-floating"
                key={i}
                src={url(item)}
                alt=""
                draggable={false}
                decoding="async"
                fetchPriority={
                  item === 'lotus' || item === 'lotus-bud' || item === 'pads' ? 'high' : 'low'
                }
              />
            ))}
          </div>
          <header className="tw-title" data-reveal="pending">
            <div className="tw-title-glow" aria-hidden="true" />
            <p>
              <span className="tw-kicker-line tw-reveal-item">You&rsquo;re invited to</span>
              <span className="tw-kicker-line tw-reveal-item">the wedding of</span>
            </p>
            <h1>
              <span className="tw-name-line tw-name-line--first">
                <span className="tw-name-reveal tw-name-reveal--first tw-reveal-item">{first}</span>
              </span>
              <span className="tw-heart-row" role="img" aria-label="and">
                <span className="tw-heart-reveal tw-reveal-item">
                  <img className="tw-heart-img" src={heartUrl} alt="" aria-hidden="true" draggable={false} />
                </span>
              </span>
              <span className="tw-name-line tw-name-line--second">
                <span className="tw-name-reveal tw-name-reveal--second tw-reveal-item">{second}</span>
              </span>
            </h1>
          </header>
          <div className="tw-leaves" aria-hidden="true">
            <img className="tw-bell" src={url('bell')} alt="" />
            <img className="tw-left" src={url('branch-left')} alt="" />
            <img className="tw-right" src={url('branch-right')} alt="" />
          </div>
          <div className="tw-hint" aria-hidden="true">
            Scroll
            <svg viewBox="0 0 28 17" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M4 3l10 9L24 3" />
            </svg>
          </div>
        </div>
        <div className="cw-portal">
          <Welcome first={first} second={second} />
        </div>
        {panRunDvh > 0 && (
          <CourtyardPanStage
            triggerSelector="#courtyard-pan-trigger"
            onPanVisibilityChange={handlePanVisibilityChange}
            first={first}
            second={second}
          />
        )}
        {panRunDvh > 0 && celebRunDvh > 0 && (
          <CelebrationsStage
            triggerSelector="#celebrations-trigger"
            hostStageRef={stageRef}
          />
        )}
        {panRunDvh > 0 && celebRunDvh > 0 && venueRunDvh > 0 && (
          <VenueAndThankYouStage
            triggerSelector="#venue-tour-trigger"
            hostStageRef={stageRef}
          />
        )}
      </div>
      <div ref={flightTriggerRef} className="tw-flight-trigger" aria-hidden="true" />
      {panRunDvh > 0 && (
        <div id="courtyard-pan-trigger" className="tw-pan-trigger" aria-hidden="true" />
      )}
      {panRunDvh > 0 && celebRunDvh > 0 && (
        <div id="celebrations-trigger" className="tw-celeb-trigger" aria-hidden="true" />
      )}
      {panRunDvh > 0 && celebRunDvh > 0 && venueRunDvh > 0 && (
        <div id="venue-tour-trigger" className="tw-venue-trigger" aria-hidden="true" />
      )}
      <img
        className="tw-reduced"
        src={url('temple')}
        alt="A sunlit golden temple with pink bougainvillea and brass lamps beside the steps."
      />
      <div className="cw-no-motion">
        <Welcome first={first} second={second} flat />
      </div>
    </section>
  )
}
