import { useLayoutEffect, useRef, useState, type ReactNode, type CSSProperties } from 'react'
import { gsap } from 'gsap'
import { useReducedMotion } from 'framer-motion'
import { eveningStops as stops, eveningConfig, type EveningStep, type EveningConfig } from '../../config/wedding'
import { centre, ease, pop, prepareLights, swatchY } from './lights'

type Props = {
  children: ReactNode
  step: EveningStep
  config?: EveningConfig
  onNavigate?: (to: EveningStep) => void
  onEnd?: () => void
}

const files = {
  dinner: import.meta.env.BASE_URL + 'scenes/05-evening/garden-dinner.webp',
  sky: import.meta.env.BASE_URL + 'scenes/05-evening/palace-dusk.webp',
  leaves: import.meta.env.BASE_URL + 'scenes/05-evening/garden-edge.webp',
  gown: import.meta.env.BASE_URL + 'scenes/05-evening/rose-gown.webp',
  suit: import.meta.env.BASE_URL + 'scenes/05-evening/navy-tuxedo.webp',
  bulb: import.meta.env.BASE_URL + 'scenes/05-evening/bulb.svg',
  pin: import.meta.env.BASE_URL + 'scenes/05-evening/pin.svg',
  rule: import.meta.env.BASE_URL + 'scenes/05-evening/rule.svg',
}
const alpha = (e: HTMLElement, n: number) => { e.style.opacity = String(n) }
const shift = (e: HTMLElement, y: number, scale = 1) => { e.style.transform = 'translate3d(0,' + y + '%,0) scale(' + scale + ')' }
const rise = (el: HTMLElement, p: number) => { alpha(el, p); shift(el, 29 * (1 - p)) }

// Keep a single scene mounted. Step changes scrub one reversible clock:
// Welcome (0) → The Venue (1) → Dress Code (2).
export default function EveningSections({ step, children, config = eveningConfig, onNavigate, onEnd }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const clock = useRef<((s: EveningStep) => void) | null>(null)
  const reduce = useReducedMotion()
  const [settled, setSettled] = useState<EveningStep | null>(step)
  const route = config.directionsUrl.trim() || 'https://www.google.com/maps/dir/?api=1&destination=' +
    encodeURIComponent([config.venue, config.address, config.city].filter(Boolean).join(', '))

  useLayoutEffect(() => {
    const node = root.current!
    const find = (s: string) => node.querySelector<HTMLElement>(s)!
    const list = (s: string) => Array.from(node.querySelectorAll<HTMLElement>(s))
    const firstEl = find('.ev-date')
    const leaves = find('.ev-leaves'), dinner = find('.ev-dinner'), sky = find('.ev-sky')
    const supper = list('.ev-place > *'), dress = list('.ev-outfits > *')
    const gown = find('.ev-gown'), suit = find('.ev-suit')
    const dots = list('.ev-swatches > li'), palette = find('.ev-swatch-label')
    const outgoingCopy = Array.from(firstEl.querySelectorAll<HTMLElement>('[data-date-copy],[data-ev-fade]'))
    const light = prepareLights(find('.ev-canvas') as HTMLCanvasElement, find('.ev-glass') as HTMLImageElement)
    const state = { time: 0 }
    let running: gsap.core.Tween | undefined
    let active = true, serial = 0
    const staticMode = reduce || window.matchMedia('(prefers-reduced-motion: reduce)').matches

    function paint() {
      const t = state.time, s = t - stops[1]
      alpha(firstEl, 1 - ease(t, 1.15, 1.92))
      outgoingCopy.forEach(e => e.style.setProperty('--ev-copy-opacity', String(1 - ease(t, 0, .38))))
      alpha(sky, ease(t, .3, 1))
      const leafIn = ease(t, .07, .94)
      alpha(leaves, leafIn * (1 - ease(t, 1.43, 2.04)))
      shift(leaves, (1 - leafIn) * 78 + ease(t, 1.57, 2.22) * 66)
      const riseIn = ease(t, 1.28, 2.49), lower = ease(s, .07, 1.16)
      alpha(dinner, ease(t, 1.34, 2.11) * (1 - ease(s, .17, 1.08)))
      shift(dinner, 24 * (1 - riseIn) + 33 * lower, 1 + .038 * (1 - riseIn))
      supper.forEach((e, i) => {
        const p = ease(t, 1.82 + i * .118, 2.47 + i * .118)
        rise(e, p * (1 - ease(s, i * .022, .39 + i * .022)))
      })
      dress.forEach((e, i) => rise(e, ease(s, 2.76 + .092 * i, 3.47 + .092 * i)))
      dots.forEach((e, i) => {
        const amount = pop(s, i)
        e.style.top = (swatchY(s) * 100) + '%'
        alpha(e, amount)
        e.style.transform = 'translate(-50%,-50%) scale(' + (amount + .105 * Math.sin(Math.PI * amount)) + ')'
      })
      rise(palette, ease(s, 3.18, 3.79))
      ;[gown, suit].forEach((piece, i) => {
        const p = ease(s, 2.80 + .11 * i, 3.89 + .11 * i)
        alpha(piece, ease(p, 0, .68))
        const a = i ? 1 : -1
        piece.style.transform = 'translate3d(' + a * (1 - p) * 14 + '%,' + (1 - p) * 6 + '%,0) rotate(' + a * (1 - p) * 2 + 'deg)'
      })
      light.draw(t)
    }

    const rescale = () => { light.size(); paint() }
    rescale()
    const observer = new ResizeObserver(rescale)
    observer.observe(node)
    const decode = Array.from(node.querySelectorAll<HTMLImageElement>('img[data-ev-asset]')).map(img => img.decode())
    const ready = Promise.allSettled([...decode, document.fonts.ready])
    clock.current = (target) => {
      running?.kill()
      const id = ++serial, dest = stops[target]
      const done = () => { if (active && id === serial) setSettled(target) }
      if (staticMode || Math.abs(dest - state.time) < .005) {
        state.time = dest; paint(); done(); return
      }
      setSettled(null)
      ready.then(() => {
        if (!active || serial !== id) return
        const delta = dest - state.time
        running = gsap.to(state, {
          time: dest, duration: Math.abs(delta) / (delta < 0 ? 1.78 : 1),
          ease: 'none', overwrite: true, onUpdate: paint, onComplete: done
        })
      })
    }
    return () => {
      active = false
      running?.kill()
      clock.current = null
      outgoingCopy.forEach(e => e.style.removeProperty('--ev-copy-opacity'))
      observer.disconnect()
    }
  }, [reduce])

  useLayoutEffect(() => { clock.current?.(step) }, [step, reduce])

  return <div ref={root} className="ev-frame mx-auto w-full isolate overflow-hidden text-center text-[#fff0d1] [-webkit-tap-highlight-color:transparent]" data-settled={settled ?? 'moving'} aria-busy={settled === null}>
    <div className="ev-date absolute inset-0 isolate block h-full w-full max-w-none">{children}</div>
    <img data-ev-asset className="ev-sky ev-art pointer-events-none absolute inset-0 -z-10 block h-full w-full max-w-none opacity-0 select-none" src={files.sky} alt="" />
    <img data-ev-asset className="ev-leaves ev-art pointer-events-none absolute inset-x-0 -bottom-[0.3%] top-auto block h-[32%] w-full max-w-none opacity-0 select-none" src={files.leaves} alt="" />
    <img data-ev-asset className="ev-dinner ev-art pointer-events-none absolute inset-0 block h-full w-full max-w-none opacity-0 select-none" src={files.dinner} alt="" />
    <img data-ev-asset className="ev-glass pointer-events-none select-none" hidden src={files.bulb} alt="" />
    <canvas className="ev-canvas pointer-events-none absolute inset-0 block h-full w-full max-w-none" aria-hidden="true" />
    <section className="ev-place pointer-events-none absolute inset-0 block h-full w-full max-w-none" aria-label="The Venue" inert={settled !== 1} aria-hidden={settled !== 1}>
      <h2 className="absolute left-0 m-0 w-full p-0 text-center leading-[1.1] opacity-0">The Venue</h2>
      <img className="ev-rule pointer-events-none absolute left-1/2 -translate-x-1/2 -translate-y-1/2 h-auto select-none opacity-0" alt="" src={files.rule} />
      <p className="ev-venue-name absolute left-0 top-[22.8%] m-0 w-full p-0 text-center leading-[1.1] tracking-[-0.02em] opacity-0">{config.venue}</p>
      <p className="ev-address absolute left-0 top-[29.8%] m-0 w-full px-[7%] py-0 text-center leading-[1.1] tracking-[0.02em] text-[#f7e8ca] opacity-0">{config.address}</p>
      <p className="ev-city absolute left-0 top-[33.5%] m-0 w-full p-0 text-center indent-[0.19em] uppercase leading-[1.1] tracking-[0.19em] opacity-0">{config.city}</p>
      <a className="ev-route absolute left-1/2 top-[38.8%] flex w-max -translate-x-1/2 items-center justify-center rounded-full border border-[#ffdc99] bg-[#ffefce] text-center leading-none tracking-[-0.036em] text-[#101b39] no-underline shadow-[0_3px_13px_#120d281f] opacity-0 hover:bg-[#ffdda1] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#ffe4a3]" href={route} target="_blank" rel="noopener noreferrer">
        <img className="pointer-events-none h-auto select-none" src={files.pin} alt="" />Get Directions
      </a>
    </section>
    <section className="ev-dress pointer-events-none absolute inset-0 block h-full w-full max-w-none" aria-label="Dress Code" aria-hidden={settled !== 2} inert={settled !== 2}>
      <div className="ev-outfits pointer-events-none absolute inset-0 block h-full w-full max-w-none">
        <h2 className="absolute left-0 m-0 w-full p-0 text-center leading-[1.1] opacity-0">Dress Code</h2>
        <img className="ev-rule pointer-events-none absolute left-1/2 -translate-x-1/2 -translate-y-1/2 h-auto select-none opacity-0" alt="" src={files.rule} />
        <p className="absolute left-0 top-[23.4%] m-0 w-full p-0 text-center leading-[1.1] tracking-[-0.028em] opacity-0">{config.attire}</p>
      </div>
      <div className="ev-looks pointer-events-none absolute left-0 top-[30%] flex h-[40%] w-full origin-[50%_60%] items-end justify-center gap-[2%]">
        <img data-ev-asset className="ev-gown pointer-events-none block max-w-none origin-[50%_100%] object-fill opacity-0 select-none [filter:drop-shadow(0_3px_4px_#33151c29)]" src={files.gown} alt="Embroidered rose evening gown" />
        <img data-ev-asset className="ev-suit pointer-events-none block max-w-none origin-[50%_100%] object-fill opacity-0 select-none [filter:drop-shadow(0_3px_4px_#33151c29)]" src={files.suit} alt="Midnight navy tuxedo" />
      </div>
      <p className="ev-swatch-label absolute left-0 top-[73.1%] m-0 w-full p-0 text-center indent-[0.19em] font-semibold uppercase leading-[1.1] tracking-[0.19em] text-[#301b2d] opacity-0">Colour Palette</p>
      <ul className="ev-swatches pointer-events-none absolute inset-0 m-0 block h-full w-full max-w-none list-none p-0" aria-label="Suggested colours">
        {config.palette.map(({ hex, name }, i) => <li key={i} aria-label={name} className="pointer-events-none absolute aspect-square rounded-full border-[1.45px] border-[#ffe0a2] shadow-[0_1px_4px_#350f2821] opacity-0"
          style={{ left: centre(i) * 100 + '%', backgroundColor: hex } as CSSProperties} title={name} />)}
      </ul>
    </section>
    {onNavigate && settled === step && step > 0 && (step < 2 || onEnd) && <button type="button" className="ev-next pointer-events-auto absolute left-1/2 grid h-[46px] w-[46px] -translate-x-1/2 cursor-pointer place-items-center border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#ffe4a3]"
      onClick={() => step === 2 ? onEnd?.() : onNavigate(2)}
      aria-label={step === 1 ? 'Continue to Dress Code' : 'Continue to Send Love'}>
      <svg viewBox="0 0 24 14" className="w-5 fill-none stroke-current stroke-[1.45] [filter:drop-shadow(0_1px_3px_#0009)]"><path d="m3 3 9 8 9-8" /></svg></button>}
  </div>
}
