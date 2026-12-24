import { media } from '../../lib/media'
import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { gsap } from 'gsap'
import RoyalArrival from '../02-hero/RoyalArrival'
import { cameraLength, sunsetCamera } from './sunsetCamera'
import { openingCopy } from '../../config/wedding'

export { openingCopy }
const base = import.meta.env.BASE_URL
type Props = { first?: string; second?: string; onStart?: () => void; onOpened?: () => void; onArrived?: () => void; showOpeningCopy?: boolean }

export default function WeddingOpening({ first, second, onStart, onOpened, onArrived, showOpeningCopy = true }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const [done, setDone] = useState(false)
  const [loading, setLoading] = useState(false)
  const [running, setRunning] = useState(false)
  const click = useRef<() => void>(() => {})
  const events = useRef({ onStart, onOpened, onArrived })
  events.current = { onStart, onOpened, onArrived }
  const reduce = useReducedMotion()

  useLayoutEffect(() => {
    if (done) return
    const html = document.documentElement, body = document.body, el = root.current!
    const old = [html.style.overflow, body.style.overflow, html.style.overscrollBehavior]
    const historyMode = history.scrollRestoration
    history.scrollRestoration = 'manual'
    html.style.overflow = body.style.overflow = 'hidden'
    html.style.overscrollBehavior = 'none'
    window.scrollTo({ top: 0, behavior: 'instant' })
    let live = true, ready = false, pending = false, begun = false, finished = false
    let deadline = 0, show = 0
    const rig = sunsetCamera(el)
    const playhead = { seconds: 0 }
    const finish = () => {
      if (!live || finished) return
      finished = true
      rig.paint(cameraLength)
      setDone(true)
      events.current.onOpened?.()
      events.current.onArrived?.()
    }
    const tl = gsap.timeline({ paused: true, onComplete: finish })
    tl.to(playhead, { seconds: cameraLength, duration: cameraLength, ease: 'none',
      onUpdate: () => rig.paint(playhead.seconds) }, 0)
    function launch(fallback = false) {
      if (!live || begun || !pending) return
      begun = true
      window.clearTimeout(show); window.clearTimeout(deadline)
      setLoading(false); setRunning(true)
      el.dataset.initial = 'false'
      if (fallback || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { finish(); return }
      tl.play()
    }
    click.current = () => {
      if (pending || begun || !live) return
      pending = true
      events.current.onStart?.()
      if (ready) launch()
      else {
        show = window.setTimeout(() => { if (live && !begun) setLoading(true) }, 240)
        deadline = window.setTimeout(() => launch(true), 7000)
      }
    }
    const photos = Array.from(el.querySelectorAll('img'))
    const rims = ['front', 'rear'].map(r => { const i = new Image(); i.src = media(base + 'scenes/02-hero/' + r + '-disc.webp'); return i })
    const preload = [...photos, ...rims].map(i => i.decode())
    if (document.fonts) {
      preload.push(document.fonts.load('64px Chandia').then(() => {}))
      preload.push(document.fonts.load('24px RoyalBodoni').then(() => {}))
    }
    Promise.allSettled(preload).then(() => {
      if (!live) return
      ready = true; rig.prepare(); rig.resize()
      el.dataset.initial = 'false'
      if (pending) launch()
    })
    const pref = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => { if (pref.matches && begun) { tl.pause(); finish() } }
    pref.addEventListener('change', update)
    return () => {
      live = false
      pref.removeEventListener('change', update)
      window.clearTimeout(show); window.clearTimeout(deadline)
      tl.kill(); rig.dispose()
      html.style.overflow = old[0]; body.style.overflow = old[1]
      html.style.overscrollBehavior = old[2]; history.scrollRestoration = historyMode
    }
  }, [done])

  return <div className="wo-root relative mx-auto w-full isolate overflow-hidden bg-[#182445]" data-running={running && !done} data-initial={!done && !running ? 'true' : 'false'} ref={root}>
    <div inert={!done}><RoyalArrival first={first} second={second} /></div>
    {!done && <>
      <div className="sp-view pointer-events-none absolute inset-0 isolate h-full w-full max-w-none overflow-hidden select-none" aria-hidden="true">
        <img alt="" className="sp-terrace pointer-events-none absolute inset-0 h-full w-full max-w-none object-cover [object-position:50%_84%] select-none" src={media(base + 'scenes/01-opening/first-frame.webp')} fetchPriority="high" />
        <canvas className="sp-sky pointer-events-none absolute inset-0 h-full w-full max-w-none select-none" />
        <img alt="" className="sp-stone hidden" hidden src={media(base + 'scenes/01-opening/stone-map.webp')} fetchPriority="high" />
      </div>
      <div className="sp-ui absolute inset-0 h-full w-full max-w-none text-center text-[#fff0d0] select-none" data-clean={!showOpeningCopy}>
        {showOpeningCopy && <div className="sp-title-wrap pointer-events-none absolute left-0 w-full will-change-[transform,opacity,filter]">
          <p className="sp-title m-0 w-full p-0">
            <motion.span className="sp-line sp-line-1 block origin-[50%_60%] text-[0.94em] -translate-x-[0.08em] will-change-[transform,opacity,filter,clip-path]"
              initial={reduce ? false : { opacity: 0, y: 12, scale: .96, filter: 'blur(7px)', clipPath: 'inset(-34% 112% -34% -14%)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', clipPath: 'inset(-34% -14% -34% -14%)' }}
              transition={reduce ? { duration: 0 } : { duration: 1.15, delay: .14, ease: [.22, 1, .36, 1] }}>
              {openingCopy.line1}
            </motion.span>{' '}
            <motion.span className="sp-line sp-line-2 block origin-[50%_60%] translate-x-[0.32em] will-change-[transform,opacity,filter,clip-path]"
              initial={reduce ? false : { opacity: 0, y: 14, scale: .96, filter: 'blur(7px)', clipPath: 'inset(-34% 112% -34% -14%)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', clipPath: 'inset(-34% -14% -34% -14%)' }}
              transition={reduce ? { duration: 0 } : { duration: 1.25, delay: .46, ease: [.22, 1, .36, 1] }}>
              {openingCopy.line2}
            </motion.span>
          </p>
          <motion.div className="sp-flourish flex w-[54%] max-w-[240px] origin-center items-center justify-center" aria-hidden="true"
            initial={reduce ? false : { opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={reduce ? { duration: 0 } : { duration: 1.0, delay: .92, ease: [.22, 1, .36, 1] }}>
            <i className="block h-[5px] w-[5px] rotate-45 bg-[#ffe0a3] shadow-[0_0_8px_#ffda88b8]" />
          </motion.div>
        </div>}
        <div className="sp-open-wrap pointer-events-none will-change-[transform,opacity]">
          <motion.button type="button" aria-label={loading ? openingCopy.waiting : openingCopy.button} className="sp-open pointer-events-auto m-0 block cursor-pointer border-0 bg-transparent p-0 text-[#fff2d4] touch-manipulation [-webkit-tap-highlight-color:transparent] focus-visible:rounded-[10px] focus-visible:outline-2 focus-visible:outline-offset-[6px] focus-visible:outline-[#fff3ce]" disabled={running || loading}
            onClick={() => click.current()}
            initial={reduce || !showOpeningCopy ? false : { opacity: 0, y: 18, scale: .93 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={reduce || !showOpeningCopy ? { duration: 0 } : { duration: 1.05, delay: .78, ease: [.22, 1, .36, 1] }}
            whileHover={reduce || !showOpeningCopy ? undefined : { scale: 1.025 }}
            whileTap={reduce ? undefined : { scale: .96 }}>
            {showOpeningCopy ? <>
              <span className="sp-open-frame pointer-events-none absolute inset-0 block" aria-hidden="true">
                <img className="sp-open-bg block h-full w-full max-w-none object-contain select-none" src={media(base + 'scenes/01-opening/open-button.webp')} alt="" draggable={false} />
                <span className="sp-open-sheen pointer-events-none absolute inset-0 block mix-blend-screen" />
              </span>
              <span className="sp-open-label pointer-events-none absolute left-1/2 top-[55.5%] w-[72%] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap tracking-[0.035em] text-[#fff1cf] [text-shadow:0_1px_6px_rgba(4,8,22,.82)]">{loading ? openingCopy.waiting : openingCopy.button}</span>
            </> : null}
          </motion.button>
        </div>
      </div>
    </>}
  </div>
}
