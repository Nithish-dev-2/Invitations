import { useId, useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import { gsap } from 'gsap'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { coupleConfig, eveningConfig, royalCopy as c, sampleWishes, type LoveNote, type StoredLoveNote } from '../../config/wedding'
import { centre } from '../05-evening/lights'
import { Rule, Frame, ButtonEdge } from './Details'

const STORAGE_KEY = 'ak-wedding-wishes-v1'
function loadLocalWishes(): StoredLoveNote[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (item): item is StoredLoveNote =>
        Boolean(item && typeof item.id === 'string' && typeof item.name === 'string' && typeof item.message === 'string')
    )
  } catch {
    return []
  }
}
function saveLocalWishes(list: StoredLoveNote[]) {
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list)) } catch { /* ignore quota / private mode */ }
}

const base = import.meta.env.BASE_URL + 'scenes/06-royal/'
const diagX = [.16, .31, .50, .69, .84]
const diagY = [.56, .48, .41, .34, .28]
const petalDestX = [.10, .89, .14]
const petalDestY = [.22, .37, .74]
const petalDestRot = [54, -18, 22]
const petalTints = [
  'hue-rotate(-14deg) saturate(.74) brightness(1.08)',
  'none',
  'hue-rotate(17deg) saturate(1.14) brightness(1.15)',
]
const mix = (a: number, b: number, t: number) => a + (b - a) * t

type Props = {
  active: boolean
  first?: string
  second?: string
  wishes?: StoredLoveNote[]
  onSend?: (note: LoveNote) => Promise<void>
  onContinue?: (guest: string | null) => void
  preview?: boolean
}

function Palace() {
  return (
    <div className="ak-scene pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <img className="ak-arch pointer-events-none block max-w-none select-none" src={base + 'arch.webp'} alt="" draggable={false} />
      <img className="ak-sky pointer-events-none block max-w-none select-none" src={base + 'sky.webp'} alt="" draggable={false} />
      <div className="ak-lake relative min-h-0 overflow-hidden">
        <img className="pointer-events-none block h-auto min-h-full w-full max-w-none select-none" src={base + 'lake.webp'} alt="" draggable={false} />
      </div>
      <img className="ak-lamp ak-left pointer-events-none absolute block h-auto max-w-none select-none" src={base + 'lamp-left.webp'} alt="" draggable={false} />
      <img className="ak-lamp ak-right pointer-events-none absolute block h-auto max-w-none select-none" src={base + 'lamp-right.webp'} alt="" draggable={false} />
    </div>
  )
}

export default function SendLoveBalcony({
  active, first = coupleConfig.first, second = coupleConfig.second, wishes: externalWishes, onSend, onContinue, preview
}: Props) {
  const root = useRef<HTMLDivElement>(null)
  const ctrl = useRef<((on: boolean) => void) | null>(null)
  const finished = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const blocked = useRef(false)
  const reduce = useReducedMotion()
  const id = useId()
  const [guest, setGuest] = useState<string | null | undefined>()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [wishesOpen, setWishesOpen] = useState(false)
  const [localWishes, setLocalWishes] = useState<StoredLoveNote[]>(() =>
    externalWishes ? [] : loadLocalWishes()
  )
  const allWishes = externalWishes ?? [...localWishes, ...sampleWishes]
  const marqueeSet = allWishes.length > 0 && allWishes.length < 4 ? [...allWishes, ...allWishes] : allWishes
  const marqueeDuration = Math.max(24, marqueeSet.length * 6.5)
  const done = guest !== undefined
  const names = `${first} & ${second}`
  const openWishes = () => setWishesOpen(true)
  const closeWishes = () => {
    setWishesOpen(false)
    requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }))
  }

  useLayoutEffect(() => {
    const node = root.current!
    const love = node.querySelector<HTMLElement>('.ak-love')!
    const palace = node.querySelector<HTMLElement>('.ak-scene')!
    const heading = node.querySelector<HTMLElement>('.ak-title')!
    const form = node.querySelector<HTMLElement>('.ak-stack')!
    const bloom = node.querySelector<HTMLElement>('.ak-bloom')!
    const petals = Array.from(node.querySelectorAll<HTMLElement>('.ak-petal'))
    const paths = Array.from(node.querySelectorAll<SVGPathElement>('.ak-frame>g:first-child path'))
    const bridgeWrap = node.querySelector<HTMLElement>('.ak-bridge')!
    const tokens = Array.from(bridgeWrap.querySelectorAll<HTMLElement>('.ak-token'))
    const discs = tokens.map(t => t.querySelector<HTMLElement>('.ak-disc')!)
    const tokenPetals = tokens.map(t => t.querySelector<HTMLImageElement>('.ak-token-petal'))
    const phase = { p: 0 }
    let tween: gsap.core.Tween | undefined

    const unit = (v: number) => Math.min(1, Math.max(0, v))
    const ease = (a: number, b: number, p: number) => {
      const n = unit((p - a) / (b - a))
      return n * n * (3 - 2 * n)
    }

    const syncDress = (p: number) => {
      const parent = node.parentElement
      if (!parent) return
      const dress = parent.querySelector<HTMLElement>('.ev-dress')
      const swatches = parent.querySelector<HTMLElement>('.ev-swatches')
      const outfits = parent.querySelector<HTMLElement>('.ev-outfits')
      const looks = parent.querySelector<HTMLElement>('.ev-looks')
      const label = parent.querySelector<HTMLElement>('.ev-swatch-label')
      if (!dress) return
      if (p <= 0.0001) {
        if (swatches) swatches.style.removeProperty('opacity')
        if (outfits) { outfits.style.removeProperty('opacity'); outfits.style.removeProperty('transform') }
        if (looks) { looks.style.removeProperty('opacity'); looks.style.removeProperty('transform') }
        if (label) { label.style.removeProperty('filter') }
        return
      }
      // Lift Dress Code text & outfits gently away while our 5 bridge circles take flight.
      if (swatches) swatches.style.opacity = '0'
      const out = ease(0, .24, p)
      const liftY = -13 * out
      const shrink = 1 - .10 * out
      if (outfits) {
        outfits.style.opacity = String(1 - out)
        outfits.style.transform = 'translate3d(0,' + liftY.toFixed(2) + '%,0) scale(' + shrink.toFixed(3) + ')'
      }
      if (looks) {
        looks.style.opacity = String(1 - ease(0, .26, p))
        looks.style.transform = 'translate3d(0,' + (-11 * out).toFixed(2) + '%,0) scale(' + (1 - .14 * out).toFixed(3) + ')'
      }
      if (label) {
        label.style.filter = 'opacity(' + (1 - ease(0, .18, p)).toFixed(3) + ')'
      }
    }

    const paint = () => {
      const p = phase.p
      syncDress(p)

      // 5 palette circles lift into a diagonal, flip into matching petals, & morph into the palace balcony.
      bridgeWrap.style.opacity = p > 0.0001 ? '1' : '0'
      if (p > 0.0001) {
        tokens.forEach((tok, i) => {
          const disc = discs[i], pImg = tokenPetals[i]
          const start = .02 + (4 - i) * .014
          const liftP = ease(start, .35, p)
          let x = mix(centre(i), diagX[i], liftP)
          let y = mix(.811, diagY[i], liftP)
          let rot = liftP * (i * 12 - 20)
          let sc = 1 + .30 * liftP
          let op = 1

          if (i === 0) {
            // Midnight navy circle expands & rounds into the emerging balcony card veil.
            const morph = ease(.32, .62, p)
            x = mix(x, .50, morph)
            y = mix(y, .46, morph)
            sc = mix(sc, 3.6, morph)
            rot = mix(rot, 0, morph)
            disc.style.borderRadius = mix(50, 14, ease(.32, .54, p)).toFixed(1) + '%'
            disc.style.opacity = '1'
            disc.style.transform = ''
            op = 1 - ease(.46, .66, p)
          } else if (i === 4) {
            // Champagne circle glides upward into the right brass lantern & dissolves into golden bloom.
            const morph = ease(.32, .62, p)
            x = mix(x, .91, morph)
            y = mix(y, .33, morph)
            sc = mix(sc, 2.2, morph)
            rot = mix(rot, -18, morph)
            disc.style.borderRadius = '50%'
            disc.style.opacity = '1'
            disc.style.transform = ''
            op = 1 - ease(.44, .64, p)
          } else {
            // Middle three circles flip edge-on into drifting tinted rose petals framing the arch.
            const squeeze = ease(.14 + i * .014, .24 + i * .014, p)
            const discFade = 1 - ease(.225 + i * .014, .258 + i * .014, p)
            const petalIn = ease(.230 + i * .014, .310 + i * .014, p)
            const drift = ease(.34, .92, p)
            disc.style.borderRadius = '50%'
            disc.style.transform = 'scaleY(' + mix(1, .055, squeeze).toFixed(3) + ') rotate(' + (-28 * squeeze).toFixed(1) + 'deg)'
            disc.style.opacity = String(discFade)
            if (pImg) {
              pImg.style.transform = 'scaleY(' + petalIn.toFixed(3) + ')'
              pImg.style.opacity = String(petalIn)
            }
            x = mix(x, petalDestX[i - 1], drift)
            y = mix(y, petalDestY[i - 1], drift)
            rot = mix(rot, petalDestRot[i - 1], drift)
            sc = mix(sc, .96, drift)
            // Keep petals floating softly right around the arch corners; fade out gently only if needed.
            op = 1 - ease(.82, 1.0, p) * .25
          }
          tok.style.left = (x * 100).toFixed(3) + '%'
          tok.style.top = (y * 100).toFixed(3) + '%'
          tok.style.transform = 'translate(-50%,-50%) scale(' + sc.toFixed(4) + ') rotate(' + rot.toFixed(2) + 'deg)'
          tok.style.opacity = String(op)
        })
      }

      // Palace arch balcony emerges seamlessly through the golden bloom & sweeping petals.
      const sky = ease(.30, .74, p)
      const edge = ease(.52, .88, p)
      const card = ease(.58, .96, p)
      love.style.opacity = String(sky)
      love.inert = p < .90
      palace.style.transform = 'scale(' + (1 + .18 * (1 - ease(.28, .96, p))) + ')'
      heading.style.opacity = String(edge)
      heading.style.transform = 'translate3d(0,' + -22 * (1 - edge) + '%,0)'
      heading.style.filter = edge >= 1 ? '' : 'blur(' + ((1 - edge) * 4).toFixed(2) + 'px)'
      form.style.opacity = String(card)
      form.style.transform = 'translate3d(0,' + 8 * (1 - card) + '%,0)'
      for (const path of paths) path.style.strokeDashoffset = String(1 - ease(.48, .90, p))
      bloom.style.opacity = String(Math.pow(Math.sin(Math.PI * ease(.24, .78, p)), 2) * .72)
      petals.forEach((petal, i) => {
        const s = unit((p - .16 - .022 * i) / .68)
        petal.style.opacity = String((1 - ease(.72, 1, s)) * ease(0, .26, s))
        const y = -((i < 3 ? 58 : 87) * s * node.clientHeight) / 100
        const x = 26 * Math.sin(s * 6 + i * .74) + s * (i % 2 ? 29 : -27)
        petal.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) rotate(' + (i * 108 + 290 * s) + 'deg) rotateY(' + (s * 340) + 'deg)'
      })
    }

    paint()
    ctrl.current = (on) => {
      tween?.kill()
      if (reduce || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        phase.p = on ? 1 : 0
        paint()
        node.dataset.moving = 'false'
        return
      }
      if (!on && phase.p <= 0.001) {
        node.dataset.moving = 'false'
        return
      }
      node.dataset.moving = 'true'
      const target = on ? 1 : 0
      const dist = Math.abs(target - phase.p)
      tween = gsap.to(phase, {
        p: target,
        duration: on ? Math.max(.40, 2.35 * dist) : Math.max(.30, 1.55 * dist),
        ease: 'sine.inOut',
        onUpdate: paint,
        onComplete: () => {
          node.dataset.moving = 'false'
          if (on) heading.focus({ preventScroll: true })
        },
      })
    }
    return () => {
      tween?.kill()
      syncDress(0)
      ctrl.current = null
    }
  }, [reduce])

  useLayoutEffect(() => { ctrl.current?.(active) }, [active, reduce])

  function finish(who: string | null) {
    blocked.current = true
    setBusy(false)
    setGuest(who)
    requestAnimationFrame(() => finished.current?.focus({ preventScroll: true }))
    onContinue?.(who)
  }

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (blocked.current) return
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    if (!name || !message) {
      setError(c.invalid)
      return
    }
    blocked.current = true
    setBusy(true)
    setError('')
    try {
      if (onSend) await onSend({ name, message })
    } catch {
      blocked.current = false
      setBusy(false)
      setError(c.retry)
      return
    }
    const entry: StoredLoveNote = {
      id: 'wish-' + Date.now(),
      name,
      message,
      createdAt: new Date().toISOString(),
    }
    setLocalWishes(prev => {
      const next = [entry, ...prev]
      if (!externalWishes) saveLocalWishes(next)
      return next
    })
    finish(name)
  }

  return (
    <div ref={root} className="ak-story ak-love-wrap absolute inset-0 overflow-hidden text-center text-[#fff2d7]"
      data-active={active} data-moving="false">
      <div className="ak-stage relative mx-auto h-full w-full isolate overflow-hidden">
        <section className="ak-love absolute inset-0 overflow-hidden opacity-0" aria-labelledby={id + 'h'}>
          <Palace />
          <div className="ak-title absolute left-0 w-full outline-none" tabIndex={-1}>
            <h2 id={id + 'h'} className="whitespace-nowrap">{done ? c.thanks : c.loveTitle}</h2>
            <Rule />
          </div>
          <div className="ak-stack absolute left-[14%] w-[72%]">
            <div className="ak-card relative">
              <Frame />
              {!done ? (
                <form
                  className="ak-fields absolute text-left"
                  onInput={() => { if (error) setError('') }}
                  onSubmit={send}
                  aria-busy={busy}
                >
                  <label htmlFor={id + 'n'} className="self-end">{c.nameLabel}</label>
                  <input
                    required
                    id={id + 'n'}
                    name="name"
                    autoComplete="name"
                    maxLength={60}
                    readOnly={busy}
                    className="w-full min-w-0 min-h-0 resize-none appearance-none rounded-none bg-transparent text-inherit outline-none touch-auto"
                  />
                  <label htmlFor={id + 'm'} className="self-end">{c.messageLabel}</label>
                  <textarea
                    required
                    id={id + 'm'}
                    name="message"
                    rows={2}
                    maxLength={300}
                    readOnly={busy}
                    className="w-full min-w-0 min-h-0 resize-none appearance-none rounded-none bg-transparent text-inherit outline-none touch-auto"
                  />
                  <span role="alert" className="ak-error self-center whitespace-nowrap text-center text-[#ffe4b1]">
                    {error}
                  </span>
                  <motion.button
                    type="submit"
                    disabled={busy}
                    className="ak-submit relative grid h-full min-h-11 w-[93%] cursor-pointer place-items-center self-center justify-self-center appearance-none rounded-none border-0 bg-transparent p-0 text-inherit shadow-none touch-manipulation disabled:cursor-wait disabled:opacity-70"
                    whileTap={reduce ? undefined : { scale: 0.97 }}
                  >
                    <ButtonEdge />
                    <span className="relative z-[1] whitespace-nowrap">{busy ? c.sending : c.cta}</span>
                  </motion.button>
                </form>
              ) : (
                <motion.div
                  className="ak-result absolute flex flex-col items-center justify-center outline-0"
                  role="status"
                  tabIndex={-1}
                  ref={finished}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: reduce ? 0 : 0.4 }}
                >
                  <p>{guest ? <><bdi>{guest}</bdi>, we’ll carry your words with us.</> : c.skipped}</p>
                  <p>{c.closing}</p>
                  <strong className="whitespace-nowrap">{names}</strong>
                  {preview && <small>{c.demo}</small>}
                </motion.div>
              )}
            </div>
            <div className="ak-actions flex flex-wrap items-center justify-center">
              {!done ? (
                <button
                  type="button"
                  className="ak-skip grid min-h-11 min-w-[52px] cursor-pointer place-items-center border-0 bg-transparent p-0 text-inherit underline underline-offset-[0.19em] touch-manipulation disabled:cursor-wait disabled:opacity-70"
                  disabled={busy}
                  onClick={() => { if (!blocked.current) finish(null) }}
                >
                  {c.skip}
                </button>
              ) : (
                <button
                  type="button"
                  className="ak-skip grid min-h-11 min-w-[68px] cursor-pointer place-items-center border-0 bg-transparent p-0 text-inherit underline underline-offset-[0.19em] touch-manipulation"
                  onClick={() => onContinue?.(guest)}
                >
                  {c.thanks}
                </button>
              )}
              <button
                ref={triggerRef}
                type="button"
                className="ak-wishes-trigger flex cursor-pointer items-center justify-center gap-1.5 rounded-full text-[#ffefd0] touch-manipulation"
                onClick={openWishes}
                aria-haspopup="dialog"
                aria-expanded={wishesOpen}
              >
                <svg viewBox="0 0 24 24" className="h-[13px] w-[13px] shrink-0 fill-[#ffda87]" aria-hidden="true">
                  <path d="M12 20.6l-1.45-1.32C5.4 14.62 2 11.53 2 7.75 2 4.66 4.42 2.25 7.5 2.25c1.74 0 3.41.81 4.5 2.09a5.99 5.99 0 0 1 4.5-2.09C19.58 2.25 22 4.66 22 7.75c0 3.78-3.4 6.87-8.55 11.54L12 20.6z" />
                </svg>
                <span>{c.wishesButton}</span>
                <span className="sd-num opacity-85">({allWishes.length})</span>
              </button>
            </div>
          </div>
          {marqueeSet.length > 0 && (
            <div className="ak-marquee absolute z-[2] overflow-hidden" aria-label={c.wishesTitle}>
              <div
                className="ak-marquee-track flex w-max"
                style={{ animationDuration: `${marqueeDuration}s` }}
              >
                {[0, 1].map(copy => (
                  <div key={copy} className="ak-marquee-group flex shrink-0 items-stretch" aria-hidden={copy === 1}>
                    {marqueeSet.map((wish, idx) => (
                      <button
                        key={`${copy}-${wish.id}-${idx}`}
                        type="button"
                        tabIndex={copy === 1 ? -1 : 0}
                        className="ak-wish-chip flex shrink-0 cursor-pointer flex-col justify-between rounded-xl text-left text-[#fff2d7] touch-manipulation"
                        onClick={openWishes}
                      >
                        <span className="ak-wish-chip-msg line-clamp-2">“{wish.message}”</span>
                        <span className="ak-wish-chip-meta flex items-center gap-1.5">
                          <span className="ak-wish-chip-dot shrink-0" aria-hidden="true" />
                          <span className="truncate"><bdi>{wish.name}</bdi></span>
                        </span>
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
        <AnimatePresence>
          {wishesOpen && (
            <motion.div
              data-wishes-modal=""
              className="ak-wishes-backdrop absolute inset-0 z-30 flex items-center justify-center p-4"
              role="dialog"
              aria-modal="true"
              aria-label={c.wishesTitle}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : .26 }}
              onClick={closeWishes}
              onKeyDown={e => { if (e.key === 'Escape') { e.stopPropagation(); closeWishes() } }}
            >
              <motion.div
                className="ak-wishes-panel relative flex w-full max-w-[380px] flex-col overflow-hidden rounded-2xl text-center text-[#fff2d7]"
                initial={reduce ? false : { opacity: 0, y: 20, scale: .96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: 14, scale: .97 }}
                transition={{ duration: reduce ? 0 : .32, ease: [.22, 1, .36, 1] }}
                onClick={e => e.stopPropagation()}
              >
                <button
                  type="button"
                  autoFocus
                  className="ak-wishes-close absolute right-3 top-3 grid h-9 w-9 cursor-pointer place-items-center rounded-full border-0 bg-transparent p-0 text-[#ffda87] touch-manipulation"
                  aria-label={c.wishesClose}
                  onClick={closeWishes}
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
                <h3 className="ak-wishes-heading">{c.wishesTitle}</h3>
                <p className="ak-wishes-sub text-[#ffda87cc]">{c.wishesSubtitle}</p>
                <Rule />
                <ul className="ak-wishes-list list-none overflow-y-auto text-center">
                  {allWishes.map((wish, idx) => (
                    <li key={wish.id} className="ak-wish-item">
                      {idx > 0 && <div className="ak-wish-sep" aria-hidden="true" />}
                      <p className="ak-wish-msg">“{wish.message}”</p>
                      <span className="ak-wish-name">— <bdi>{wish.name}</bdi></span>
                    </li>
                  ))}
                </ul>
                {!externalWishes && <small className="ak-wishes-note text-[#ffda87b3]">{c.demo}</small>}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="ak-bloom pointer-events-none absolute inset-0 overflow-hidden opacity-0" aria-hidden="true" />
        <div className="ak-petals pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => (
            <img key={i} className="ak-petal pointer-events-none absolute block max-w-none select-none opacity-0" src={base + 'petal.webp'} alt="" draggable={false} />
          ))}
        </div>
        <div className="ak-bridge pointer-events-none absolute inset-0 overflow-hidden opacity-0" aria-hidden="true">
          {eveningConfig.palette.map(({ hex }, i) => (
            <div key={hex} className="ak-token pointer-events-none absolute aspect-square"
              style={{ left: centre(i) * 100 + '%', top: '81.1%', transform: 'translate(-50%,-50%)' }}>
              <span className="ak-disc absolute inset-0 block rounded-full border-[1.45px] border-[#ffe0a2] shadow-[0_1px_4px_#350f2821]"
                style={{ backgroundColor: hex }} />
              {i > 0 && i < 4 && (
                <img className="ak-token-petal pointer-events-none absolute inset-0 h-full w-full max-w-none object-contain opacity-0 select-none"
                  src={base + 'petal.webp'} alt="" draggable={false}
                  style={{ filter: petalTints[i - 1] }} />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
