import { Fragment, useId, useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useReducedMotion } from 'framer-motion'
import { coupleConfig, royalCopy as c } from '../../config/wedding'
import { Rule } from './Details'
import { makeFlight, landingTime } from './flight'

type Props = {
  active: boolean
  interactive?: boolean
  first?: string
  second?: string
  onNext?: () => void
}

function withTimesNumbers(text: string) {
  return text.split(/(\d[\d:]*)/g).map((part, i) =>
    /^\d/.test(part) ? <span key={i} className="sd-num text-[0.9em] tracking-[0.01em]">{part}</span> : <Fragment key={i}>{part}</Fragment>
  )
}

export default function SaveTheDateDoves({
  active, interactive = active, first = coupleConfig.first, second = coupleConfig.second, onNext
}: Props) {
  const root = useRef<HTMLDivElement>(null)
  const ctrl = useRef<((on: boolean) => void) | null>(null)
  const reduce = useReducedMotion()
  const id = useId()
  const names = `${first} & ${second}`

  useLayoutEffect(() => {
    const node = root.current!
    const canvas = node.querySelector('canvas')!
    const dateHead = node.querySelector<HTMLElement>('.ak-details')!
    const signature = node.querySelector<HTMLElement>('.ak-signature')!
    const glint = node.querySelector<HTMLElement>('.ak-glint')!
    const jump = node.querySelector<HTMLElement>('.ak-next')!
    const flight = makeFlight(canvas)
    const phase = { time: 0 }
    let disposed = false, decoded = false, isOn = false, started = false
    const unit = (v: number) => Math.min(1, Math.max(0, v))
    const ease = (a: number, b: number, p: number) => {
      const n = unit((p - a) / (b - a))
      return n * n * (3 - 2 * n)
    }
    const paint = () => {
      const sec = phase.time
      flight.draw(sec, 0)
      glint.style.opacity = String(Math.pow(Math.max(0, Math.sin(Math.PI * unit((sec - 3.41) / 0.45))), 2))
      const headP = ease(0, 0.54, sec)
      const sigP = ease(1.36, 2.55, sec)
      dateHead.style.opacity = String(headP)
      signature.style.opacity = String(sigP)
      signature.style.transform = 'translate3d(0,' + (14 * (1 - sigP)) + '%,0)'
      jump.style.opacity = String(ease(2.8, 3.54, sec))
      jump.style.pointerEvents = isOn && sec > 2.6 ? 'auto' : 'none'
    }
    const intro = gsap.to(phase, {
      time: landingTime + 0.36,
      duration: landingTime + 0.36,
      ease: 'none',
      paused: true,
      onUpdate: paint,
    })
    const run = () => {
      if (!decoded || !isOn || disposed) return
      if (!started) { started = true; paint() }
      if (intro.progress() < 1) intro.play()
    }
    flight.ready.then(() => {
      if (disposed) return
      decoded = true
      if (reduce || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        phase.time = landingTime + 0.36
        paint()
      } else {
        run()
      }
    })
    paint()
    ctrl.current = (on) => {
      isOn = on
      if (!on) {
        intro.pause()
        jump.style.pointerEvents = 'none'
        return
      }
      if (reduce || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        phase.time = landingTime + 0.36
        paint()
      } else {
        run()
      }
    }
    return () => {
      disposed = true
      ctrl.current = null
      intro.kill()
    }
  }, [reduce])

  useLayoutEffect(() => { ctrl.current?.(active) }, [active, reduce])

  return (
    <div ref={root} className="ak-story ak-doves-wrap absolute inset-0 overflow-hidden text-center text-[#fff2d7]"
      data-active={active}>
      <div className="ak-stage relative mx-auto h-full w-full isolate overflow-hidden bg-[#081c3c]">
        <section className="ak-date absolute inset-0 overflow-hidden" aria-labelledby={id} inert={!interactive}>
          <div className="ak-details absolute left-0 w-full">
            <h2 id={id} className="whitespace-nowrap">{c.title}</h2>
            <Rule />
            <p className="ak-weekday uppercase">{c.weekday}</p>
            <time dateTime={c.isoDate} className="whitespace-nowrap">{withTimesNumbers(c.date)}</time>
            <p className="ak-time">{withTimesNumbers(c.time)}</p>
          </div>
          <div
            className="ak-flight pointer-events-none absolute left-0 right-0 mx-auto"
            role="img"
            aria-label="Two doves place the wedding rings on rose petals."
          >
            <canvas width="1584" height="1210" aria-hidden="true" className="pointer-events-none block max-w-none select-none" />
            <span className="ak-glint" />
          </div>
          <div className="ak-signature absolute left-0 w-full text-[#081c3c]" data-date-copy="">
            <p>
              {c.firstLine}
              <br />
              {c.secondLine}
            </p>
            <strong className="block whitespace-nowrap">{names}</strong>
          </div>
          <button className="ak-next absolute left-1/2 grid h-12 w-[60px] -translate-x-1/2 cursor-pointer place-items-center border-0 bg-transparent p-0 text-[#fff9e6] touch-manipulation"
            data-date-copy="" type="button" aria-label="Continue to The Venue" onClick={() => onNext?.()}>
            <svg aria-hidden="true" viewBox="0 0 24 14" className="pointer-events-none block max-w-none select-none">
              <path d="M2 2l10 10L22 2" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>
        </section>
      </div>
    </div>
  )
}
