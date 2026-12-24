import { useCallback, useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { loadImages, makeScene, ramp, clamp } from './scene'
import lotus from './art/10-lotus.webp'
import CourtyardPanStage from '../families/CourtyardPanStage'
import './clouds.css'

type Props = {
  first?: string
  second?: string
  distance?: number
  welcome?: string
  cue?: boolean
  /** Scroll distance in dvh allocated to the Welcome -> Our Families courtyard turn (default 400). */
  panDistance?: number
}
const FLIGHT_SHARE = 0.87

export default function AboveClouds({
  first = 'Karthik',
  second = 'Ananya',
  distance = 6.6,
  welcome = 'Welcome',
  cue = true,
  panDistance = 4,
}: Props) {
  const root = useRef<HTMLElement>(null)
  const windowRef = useRef<HTMLDivElement>(null)
  const flightTriggerRef = useRef<HTMLDivElement>(null)

  const handlePanVisibilityChange = useCallback((active: boolean) => {
    windowRef.current?.classList.toggle('ac-in-pan', active)
  }, [])

  useLayoutEffect(() => {
    const el = root.current!
    const flightTrigger = flightTriggerRef.current!
    const target = el.querySelector('canvas')!
    const label = el.querySelector<HTMLElement>('.ac-caption')!
    const title = el.querySelector<HTMLElement>('.ac-title')!
    const greet = el.querySelector<HTMLElement>('.ac-greeting')!
    const body = el.querySelector<HTMLElement>('.ac-welcome-body')!
    const hint = el.querySelector<HTMLElement>('.ac-hint')
    let dead = false,
      clear: () => void = () => {}
    gsap.registerPlugin(ScrollTrigger)
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      dead = false
      let active = true
      loadImages()
        .then((images) => {
          if (!active || dead) return
          const scene = makeScene(target, images)
          const travel = { progress: 0 }
          function update() {
            const raw = clamp(travel.progress) * 100
            const p = Math.min(100, raw / FLIGHT_SHARE)
            scene.draw(p)
            const exit = ramp(0.6, 8, p)
            title.style.opacity = String(1 - exit)
            title.style.transform =
              'translate3d(0,' + -21 * exit + '%,0) scale(' + (1 + 0.043 * exit) + ')'
            label.style.opacity = String(1 - ramp(0, 5.8, p))
            if (hint) hint.style.opacity = String(1 - ramp(0, 3.5, p))
            const show = ramp(91, 98, p)
            greet.style.opacity = String(show)
            greet.style.transform = 'translateY(' + 12 * (1 - show) + '%)'
            const bodyShow = ramp(87.2, 97.5, raw)
            body.style.opacity = String(bodyShow)
            body.style.transform = 'translate3d(0,' + 18 * (1 - bodyShow) + 'px,0)'
          }
          const resize = () => {
            scene.resize()
            update()
          }
          el.classList.add('ac-active')
          resize()
          const tween = gsap.to(travel, {
            progress: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: flightTrigger,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.32,
              invalidateOnRefresh: true,
            },
            onUpdate: update,
          })
          const observer = new ResizeObserver(resize)
          observer.observe(target)
          clear = () => {
            observer.disconnect()
            tween.scrollTrigger?.kill()
            tween.kill()
          }
          ScrollTrigger.refresh()
        })
        .catch(() => {
          if (active) el.classList.remove('ac-active')
        })
      return () => {
        active = false
        clear()
        el.classList.remove('ac-active')
        windowRef.current?.classList.remove('ac-in-pan')
        for (const node of [label, title, greet, body, hint]) node?.removeAttribute('style')
      }
    })
    return () => {
      dead = true
      mm.revert()
    }
  }, [distance, cue, panDistance])

  const extendedRunSvh = (Math.max(3, distance) / FLIGHT_SHARE) * 100
  const panRunDvh = Math.max(0, panDistance) * 100
  return (
    <section
      className="ac-story"
      ref={root}
      aria-label="Wedding invitation"
      style={
        {
          '--ac-run': extendedRunSvh.toFixed(1) + 'svh',
          '--ac-pan-run': panRunDvh.toFixed(0) + 'dvh',
        } as React.CSSProperties
      }
    >
      <div className="ac-window" ref={windowRef}>
        <canvas aria-hidden="true" />
        <div className="ac-title">
          <p className="ac-caption">The wedding of</p>
          <h1>
            <span>{first}</span>
            <em>&amp;</em>
            <span>{second}</span>
          </h1>
        </div>
        {cue && (
          <div className="ac-hint" aria-hidden="true">
            Scroll
            <svg viewBox="0 0 24 14" width="16" height="9">
              <path d="M2 2l10 9 10-9" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </div>
        )}
        <div className="ac-ending">
          <div className="ac-greeting">
            <h2>{welcome}</h2>
            <img src={lotus} alt="" />
          </div>
          <div className="ac-welcome-body">
            <p className="ac-lead">
              When we picture our wedding day,
              <br />
              we see you there with us.
            </p>
            <p className="ac-message">
              With the blessings of our families,
              <br />
              we invite you to share in the rituals,
              <br />
              the laughter and the joy of our
              <br />
              first day as husband and wife.
            </p>
            <p className="ac-signoff">With love</p>
            <p className="ac-names">
              {first} <span>&amp;</span> {second}
            </p>
          </div>
        </div>
        {panRunDvh > 0 && (
          <CourtyardPanStage
            triggerSelector="#courtyard-pan-trigger"
            onPanVisibilityChange={handlePanVisibilityChange}
            first={first}
            second={second}
          />
        )}
      </div>
      {/* Non-intrusive scroll runway triggers keeping AboveClouds + Courtyard Pan under one sticky viewport */}
      <div ref={flightTriggerRef} className="ac-flight-trigger" aria-hidden="true" />
      {panRunDvh > 0 && (
        <div id="courtyard-pan-trigger" className="ac-pan-trigger" aria-hidden="true" />
      )}
    </section>
  )
}
