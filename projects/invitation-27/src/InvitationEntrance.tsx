import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { gsap } from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { art, motionSettings as timing } from './invitation'
import { OpeningContent } from './OpeningCover'

gsap.registerPlugin(CustomEase)
const splitEase = CustomEase.create('doorSplit', '0.76,0,0.24,1')
const fadeEase = CustomEase.create('doorFade', '0.25,0.1,0.25,1')
const doorArt = import.meta.env.BASE_URL + 'opening/doors.webp'
const logoArt = import.meta.env.BASE_URL + 'opening/cs-02-vine.svg'

type Phase = 'loading' | 'closed' | 'opening' | 'open' | 'error'

type EntranceProps = {
  children: ReactNode
  onOpenStart?: () => void
  onOpened?: () => void
}

export function InvitationEntrance({ children, onOpenStart, onOpened }: EntranceProps) {
  const [phase, setPhase] = useState<Phase>('loading')
  const reduced = !!useReducedMotion()
  const scene = useRef<HTMLDivElement>(null)
  const complete = useRef(onOpened)
  complete.current = onOpened

  useEffect(() => {
    if (phase !== 'loading') return
    let cancelled = false
    const pictures = [doorArt, logoArt, art.temple]
    const ready = pictures.map(src => {
      const image = new Image()
      image.src = src
      return image.decode()
    })
    Promise.all([...ready, document.fonts.ready]).then(
      () => { if (!cancelled) setPhase('closed') },
      () => { if (!cancelled) setPhase('error') },
    )
    return () => { cancelled = true }
  }, [phase])

  useLayoutEffect(() => {
    if (phase !== 'opening') return
    // Both halves use the exact same composition. Transform the whole clipped
    // photograph so the architecture and foreground move together.
    let fallback: number
    const context = gsap.context(() => {
      const finish = () => {
        window.clearTimeout(fallback)
        setPhase('open')
        complete.current?.()
      }
      const tl = gsap.timeline({ onComplete: finish })
      // Complete the handoff even if a background tab throttles animation frames.
      fallback = window.setTimeout(() => tl.progress(1), (timing.splitAt + timing.doorDuration + 0.5) * 1000)
      if (reduced) {
        tl.to('[data-cover]', { opacity: 0, duration: 0.14 })
        return
      }
      tl.to('[data-veil]', { opacity: 0, duration: timing.veilDuration, ease: fadeEase }, timing.splitAt)
        .to('[data-panel]', {
          xPercent: (i: number) => (i === 0 ? -1 : 1) * timing.travelPercent,
          duration: timing.doorDuration,
          ease: splitEase,
          force3D: true,
        }, timing.splitAt)
    }, scene)
    return () => { window.clearTimeout(fallback); context.revert() }
  }, [phase, reduced])

  const opening = phase === 'opening'
  const opened = phase === 'open'

  return (
    <main className="grid h-screen h-[100dvh] w-full place-items-center overflow-hidden bg-[#efe0c6]">
      <div ref={scene} className="relative isolate h-full w-full max-w-[60dvh] overflow-hidden bg-[#54280c] [container-type:inline-size]">
        <div inert={!opened} className="absolute inset-0 overflow-hidden">
          {children}
        </div>

        {!opened && (
          <section data-cover aria-label="Wedding invitation" className="absolute inset-0 overflow-hidden">
            <div data-veil className="absolute inset-0 bg-[#54280c]" />
            {['[clip-path:inset(0_50%_0_0)]', '[clip-path:inset(0_0_0_50%)]'].map(clip => (
              <div key={clip} data-panel aria-hidden="true" className={`absolute inset-0 overflow-hidden will-change-transform ${clip}`}>
                <img src={doorArt} alt="" fetchPriority="high" draggable={false}
                  className="pointer-events-none absolute inset-0 block size-full select-none object-fill saturate-[0.92]" />
              </div>
            ))}
            {(phase === 'loading' || phase === 'error') && (
              <div className="absolute inset-0 grid place-items-center bg-[#f5ead8] font-roman text-sm tracking-widest text-[#54351c]">
                {phase === 'error'
                  ? <button className="rounded-full border border-current px-6 py-3" onClick={() => setPhase('loading')}>Retry loading</button>
                  : <p role="status">Loading…</p>}
              </div>
            )}
            {(phase === 'closed' || opening) && (
              <motion.div
                initial={false}
                animate={opening && !reduced ? { opacity: 0, y: -20, scale: 0.985 } : { opacity: 1, y: 0, scale: 1 }}
                transition={reduced ? { duration: 0 } : { duration: timing.copyExit, ease: [0.25, 0.1, 0.25, 1] }}
                className="absolute inset-0"
              >
                <OpeningContent
                  opening={opening}
                  onOpen={() => { if (phase === 'closed') { setPhase('opening'); onOpenStart?.() } }}
                />
              </motion.div>
            )}
          </section>
        )}
      </div>
    </main>
  )
}
