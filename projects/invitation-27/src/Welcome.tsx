import { useLayoutEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { gsap } from 'gsap'
import { art, invitation, welcomeTiming as times } from './invitation'
import { Countdown } from './Countdown'

import { WarmWelcome } from './WarmWelcome'
import { WeddingJourney } from './WeddingJourney'
import ThankYou from './ThankYou'

const heroPetals = [
  { left: '6%',  size: '3.6cqw', dur: 11.5, delay: -1.2, sway: 22, rot: 210, fill: '#f3b7b8', op: 0.85, blur: false },
  { left: '14%', size: '2.9cqw', dur: 14.0, delay: -6.4, sway: -18, rot: -175, fill: '#d66e74', op: 0.72, blur: true },
  { left: '22%', size: '4.1cqw', dur: 10.8, delay: -3.5, sway: 26, rot: 245, fill: '#fde4c2', op: 0.82, blur: false },
  { left: '34%', size: '2.7cqw', dur: 15.2, delay: -9.8, sway: -16, rot: 160, fill: '#eab2b3', op: 0.65, blur: true },
  { left: '47%', size: '3.3cqw', dur: 12.6, delay: -4.1, sway: 20, rot: -220, fill: '#f6d2c0', op: 0.74, blur: false },
  { left: '61%', size: '2.8cqw', dur: 13.8, delay: -7.5, sway: -22, rot: 190, fill: '#c85b62', op: 0.68, blur: true },
  { left: '72%', size: '3.9cqw', dur: 11.2, delay: -2.0, sway: 24, rot: -240, fill: '#f4c0c1', op: 0.86, blur: false },
  { left: '83%', size: '3.2cqw', dur: 13.1, delay: -8.3, sway: -20, rot: 205, fill: '#fbe0be', op: 0.78, blur: false },
  { left: '91%', size: '4.0cqw', dur: 10.4, delay: -5.1, sway: -18, rot: -190, fill: '#d97178', op: 0.82, blur: false },
  { left: '9%',  size: '3.0cqw', dur: 14.6, delay: -10.5, sway: 15, rot: 260, fill: '#e8a2a6', op: 0.7, blur: true },
  { left: '28%', size: '3.4cqw', dur: 12.1, delay: -11.4, sway: -24, rot: -165, fill: '#f7d5b9', op: 0.76, blur: false },
  { left: '54%', size: '3.1cqw', dur: 13.5, delay: -0.6, sway: 18, rot: 230, fill: '#d3656c', op: 0.74, blur: false },
  { left: '77%', size: '2.6cqw', dur: 15.8, delay: -12.1, sway: 14, rot: 170, fill: '#f9e3c6', op: 0.64, blur: true },
  { left: '95%', size: '3.5cqw', dur: 11.9, delay: -3.9, sway: -22, rot: -215, fill: '#edb0b2', op: 0.8, blur: false },
] as const

function FallingPetals() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-[5] overflow-hidden select-none">
      {heroPetals.map((p, i) => (
        <motion.span
          key={i}
          className={`absolute -top-[6%] block ${p.blur ? 'blur-[0.6px]' : ''}`}
          style={{ left: p.left, width: p.size }}
          initial={{ y: '-6vh', x: 0, rotate: 0, rotateX: 0, rotateY: 0, opacity: 0 }}
          animate={{
            y: '112vh',
            x: [0, p.sway, -p.sway * 0.65, p.sway * 0.45, 0],
            rotate: p.rot,
            rotateX: [0, 52, -38, 60, 0],
            rotateY: [0, -48, 44, -36, 0],
            opacity: [0, p.op, p.op, p.op * 0.85, 0],
          }}
          transition={{
            duration: p.dur,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
            x: { duration: p.dur, repeat: Infinity, ease: 'easeInOut' },
            rotateX: { duration: p.dur * 0.8, repeat: Infinity, ease: 'easeInOut' },
            rotateY: { duration: p.dur * 0.9, repeat: Infinity, ease: 'easeInOut' },
            opacity: { duration: p.dur, times: [0, 0.08, 0.65, 0.9, 1], repeat: Infinity, ease: 'linear' },
          }}
        >
          <svg viewBox="0 0 24 18" className="block h-auto w-full" fill="none">
            <path
              d="M2.2 10.6C1.4 6.2 5.4 1.8 11.4 1.6c5.3-.2 10.3 2.5 11.1 6.7.8 4.4-3.7 8.4-9.6 8.3-4.9-.1-9.9-1.7-10.7-6Z"
              fill={p.fill}
            />
            <path
              d="M6.4 9.5c2.2-2.6 6.2-3.7 10.1-2.5"
              stroke="#fff6ea"
              strokeOpacity="0.38"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          </svg>
        </motion.span>
      ))}
    </div>
  )
}

function Name({ name, who }: { name: string; who: 'groom' | 'bride' }) {
  return (
    <span data-name={who} className="block whitespace-nowrap [perspective:600px]">
      {Array.from(name).map((letter, i) => (
        <span key={i} className="inline-block origin-bottom">{letter === ' ' ? '\u00a0' : letter}</span>
      ))}
    </span>
  )
}

type WelcomeProps = {
  eventsOnly?: boolean
  active: boolean
  playing: boolean
  toggleMusic: () => void
}

export function Welcome({ eventsOnly = false, active, playing, toggleMusic }: WelcomeProps) {
  const stage = useRef<HTMLElement>(null)
  const pages = useRef<HTMLDivElement>(null)
  const reduce = !!useReducedMotion()

  useLayoutEffect(() => {
    if (eventsOnly || !active || reduce) return
    const context = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('[data-temple-bg]', { scale: 1.045, duration: 2.2, ease: 'power2.out', clearProps: 'transform' }, 0.35)
        .from('[data-intro]', { y: 18, opacity: 0, filter: 'blur(6px)', duration: 0.98, clearProps: 'opacity,transform,filter' }, times.message)
        .from('[data-diamond]', { scale: 0, opacity: 0, duration: 0.56, ease: 'back.out(1.6)', clearProps: 'opacity,transform' }, times.divider - 0.08)
        .from('[data-line-l]', { scaleX: 0, duration: 0.72, ease: 'power2.out', clearProps: 'transform' }, times.divider)
        .from('[data-line-r]', { scaleX: 0, duration: 0.72, ease: 'power2.out', clearProps: 'transform' }, times.divider)
        .from('[data-weds]', { scale: 0.78, opacity: 0, filter: 'blur(5px)', duration: 0.96, clearProps: 'opacity,transform,filter' }, times.weds + 0.16)
        .from('[data-tile]', {
          opacity: 0, y: 20, scale: 0.92, duration: 0.76, stagger: 0.1, clearProps: 'opacity,transform',
        }, times.tiles)
        .from('[data-scroll]', { opacity: 0, y: 10, duration: 0.76, clearProps: 'opacity,transform' }, times.scroll + 0.1)
        .from('[data-audio]', { opacity: 0, scale: 0.84, duration: 0.45, clearProps: 'opacity,transform' }, 1.47)

      // Keep the reveal length stable even when the full names change.
      for (const who of ['groom', 'bride'] as const) {
        tl.from(`[data-name="${who}"] > span`, {
          opacity: 0, y: '0.42em', rotationX: -68, filter: 'blur(2px)',
          transformOrigin: '50% 100%',
          stagger: { amount: times.letterSpread }, duration: 0.78, ease: 'power4.out',
          clearProps: 'opacity,transform,filter',
        }, times[who])
      }
    }, stage)
    return () => context.revert()
  }, [active, reduce, eventsOnly])

  function move() {
    const message = document.getElementById('warm-welcome')
    message?.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth', block: 'start' })
    message?.focus({ preventScroll: true })
  }

  return (
    <section ref={stage} aria-label="Wedding welcome" className="relative h-full text-center text-[#49231b]">
      <div ref={pages} data-pages className="h-full snap-y snap-proximity touch-pan-y overflow-y-auto overscroll-contain bg-[#45200f] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {!eventsOnly && <>
        <div className="relative h-full overflow-hidden isolate">
          <img data-temple-bg src={art.temple} fetchPriority="high" draggable={false} alt=""
            className="pointer-events-none absolute inset-0 -z-20 h-[100svh] w-full select-none object-cover object-center" />
          {!eventsOnly && active && !reduce && <FallingPetals />}
          <div className={active ? '' : 'invisible'}>
            <div className="absolute inset-x-0 top-[17.5%] -translate-y-1/2">
              <p data-intro className="whitespace-nowrap font-script text-[3.95cqw] font-semibold italic leading-[1.28] tracking-[0.015em] text-[#48281e] [text-shadow:0_1px_6px_#fff3d088]">
                {invitation.openingLines[0]}<br />{invitation.openingLines[1]}
              </p>
            </div>
            <div aria-hidden="true" className="absolute inset-x-0 top-[22%] flex items-center justify-center gap-[1.65cqw] text-[#a36e25]">
              <span data-line-l className="h-px w-[6.8cqw] origin-right bg-current" />
              <span data-diamond className="size-[1cqw] rotate-45 bg-current" />
              <span data-line-r className="h-px w-[6.8cqw] origin-left bg-current" />
            </div>
            <h1 id="welcome" tabIndex={-1} aria-label={`${invitation.groom} weds ${invitation.bride}`}
              className="font-display text-[8.85cqw] leading-[1.05] tracking-[-0.02em] outline-none">
              <span aria-hidden="true" className="absolute inset-x-0 top-[26.6%] -translate-y-1/2">
                <Name who="groom" name={invitation.groom} />
              </span>
              <span aria-hidden="true" className="absolute inset-x-0 top-[31.8%] -translate-y-1/2">
                <span data-weds className="block font-vows text-[7.5cqw] leading-none tracking-[0.01em] text-[#8c471c]">Weds</span>
              </span>
              <span aria-hidden="true" className="absolute inset-x-0 top-[36.8%] -translate-y-1/2">
                <Name who="bride" name={invitation.bride} />
              </span>
            </h1>

            <div className="absolute inset-x-0 bottom-[max(9.3%,calc(env(safe-area-inset-bottom)+6.5%))]">
              <Countdown active={active} />
            </div>
            <div data-scroll className="absolute inset-x-0 bottom-[max(1.1%,env(safe-area-inset-bottom))] flex justify-center">
              <button type="button" onClick={move} aria-controls="warm-welcome"
                className="flex h-[7.5dvh] min-h-10 flex-col items-center justify-center gap-[0.8cqw] px-5 font-roman text-[2.7cqw] font-bold uppercase leading-none tracking-[0.17em] text-[#fff8e7] [text-shadow:0_1px_4px_#361203] focus-visible:outline focus-visible:outline-1">
                Scroll down
                <motion.span className="block" animate={reduce ? { y: 0 } : { y: [0, 4, 0] }}
                  transition={{ duration: 1.8, ease: 'easeInOut', repeat: Infinity }}>
                  <svg aria-hidden="true" viewBox="0 0 18 14" className="w-[3cqw] fill-none stroke-current stroke-2">
                    <path d="m2 1 7 6 7-6M2 7l7 6 7-6" />
                  </svg>
                </motion.span>
              </button>
            </div>
          </div>
        </div>

        <WarmWelcome />
        </>}
        <WeddingJourney pages={pages} standalone={eventsOnly} />
        {!eventsOnly && <ThankYou />}
      </div>

      {active && (
        <button data-audio type="button" aria-pressed={playing} aria-label={playing ? 'Pause music' : 'Play music'} onClick={toggleMusic}
          className="absolute right-[max(0px,calc(6.63cqw_-_max(22px,4.5cqw)))] top-[max(calc(6.85cqw_-_max(22px,4.5cqw)),env(safe-area-inset-top))] z-20 grid size-[max(44px,9cqw)] place-items-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-50">
          <span aria-hidden="true" className="flex size-[max(30px,7.96cqw)] items-center justify-center gap-[0.75cqw] rounded-full bg-[#fff4dc]/95 text-[#a0661d] shadow-md">
            {[0, 1, 2].map(i => (
              <motion.span key={i} className="h-[3.7cqw] w-[0.46cqw] rounded-full bg-current"
                animate={{ scaleY: playing ? (reduce ? [0.65, 1, 0.7][i] : [0.45, 1, 0.45]) : [0.58,1,0.58][i] }}
                transition={playing && !reduce ? { duration: 0.85, delay: i * 0.2, repeat: Infinity } : { duration: 0 }} />
            ))}
          </span>
        </button>
      )}
    </section>
  )
}
