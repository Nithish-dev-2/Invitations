import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { motion, useInView, useMotionValue, useTransform } from 'framer-motion'
import { gsap } from 'gsap'
import { box, cw, duration, glints, H, papers, px, py, spread, src, type Part } from './layout'
import { FitText, loadType } from '../../common/FitText'
import { celebrations, labels } from '../../../config/content'
import { makeTimeline } from './motion'
import music from '../../../assets/audio/wedding-theme.mp3'

type Props = {
  onExplore?: () => void
  nextId?: string
  audioSrc?: string | false
  className?: string
}
const reduceQuery = '(prefers-reduced-motion: reduce)'
function Piece({ name }: { name: Part }) {
  const bloom = name === 'bougainvillea'
    ? ' [--bloom:123%] [mask-image:linear-gradient(to_bottom_left,#000_calc(var(--bloom)-22%),transparent_var(--bloom))]'
    : ''
  const petalShadow = name === 'petal-left' || name === 'petal-right'
    ? ' drop-shadow-[0_0.73cqw_0.53cqw_#a33f343e]'
    : ''
  return <img data-piece={name} src={src(name)} alt="" draggable={false}
    className={`absolute select-none pointer-events-none [-webkit-user-drag:none]${bloom}${petalShadow}`}
    style={box(name)} />
}
function Bell({ side }: { side: 'left' | 'right' }) {
  return <div data-bell={side} className="absolute top-0 drop-shadow-[0_0.92cqw_0.82cqw_#85360a42]" style={{
    left: px(side === 'left' ? 32 : 789), width: px(118),
    height: 'calc(' + cw(292) + ' + ' + spread(.155) + ')'
  }}>
    <span className="absolute top-0 left-1/2 -translate-x-1/2" style={{
      bottom: cw(291), width: cw(25), backgroundImage: 'url("' + src('pearls') + '")',
      backgroundSize: '100% ' + cw(60), backgroundRepeat: 'repeat-y', backgroundPosition: '50% 100%'
    }} />
    <img className="absolute bottom-0 w-full select-none pointer-events-none [-webkit-user-drag:none]" style={{ height: cw(292) }} alt="" src={src('bell-' + side as Part)} />
  </div>
}

export function Portrait({ effects = false }: { effects?: boolean }) {
  return <div data-stack="" className="absolute inset-0 drop-shadow-[0_1.45cqw_1.18cqw_#92342542]" aria-hidden="true">
    {papers.map(name => <Piece name={name} key={name} />)}
    <Piece name="ivory-mandala" />
    <Piece name="bougainvillea" />
    <Piece name="couple" />
    <Piece name="peacock-left" />
    <Piece name="peacock-right" />
    {effects && (['peacock-left', 'peacock-right'] as const).map(name =>
      <span key={name} className="absolute overflow-hidden" style={{
        ...box(name),
        maskImage: 'url("' + src(name) + '")', maskSize: '100% 100%', maskRepeat: 'no-repeat'
      }}>
        <span data-tail-light="" className="block w-full h-full -translate-x-[120%] bg-[linear-gradient(114deg,transparent_27%,#fff0bd38_43%,#fff6c597_51%,#fff0bd44_56%,transparent_72%)]" />
      </span>)}
    <Piece name="seal" />
    <Piece name="kk-original" />
    {effects && glints.map(([x, y], i) => <span key={i} data-fleck=""
      className="absolute w-[4.3%] aspect-square opacity-0 bg-[radial-gradient(circle,white_0_5%,#fff3b9b5_14%,#ffce6b64_30%,transparent_68%)] before:content-[''] before:absolute before:inset-[4%] before:bg-[#fffdf1] before:[clip-path:polygon(50%_0,56%_42%,100%_50%,56%_56%,50%_100%,44%_56%,0_50%,44%_42%)]"
      style={{ left: px(x), top: py(y) }} />)}
  </div>
}
function MusicButton({ track }: { track: string }) {
  const audio = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  async function toggle() {
    const a = audio.current
    if (!a) return
    setFailed(false)
    if (!a.paused) { a.pause(); return }
    a.volume = .5
    try { await a.play() } catch { setFailed(true) }
  }
  return <>
    <audio ref={audio} src={track} loop preload="none" onPlaying={() => setPlaying(true)}
      onPause={() => setPlaying(false)} onError={() => setFailed(true)} />
    <motion.button type="button"
      className="absolute grid place-items-center rounded-full cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#8c2421] focus-visible:outline-offset-2 text-[#870e17] right-[max(5.5%,env(safe-area-inset-right))] bottom-[max(4.2%,env(safe-area-inset-bottom))] w-[clamp(40px,11.2cqw,72px)] [@media(max-height:500px)]:w-[32px] [@media(max-height:500px)]:right-[2.8%] aspect-square border border-[#fffaea] bg-[radial-gradient(circle_at_40%_20%,#fff5dc,#ffe4bc)] shadow-[0_0.64cqw_1.16cqw_#96462e55,inset_0_0_0_1px_#ffefcf]"
      aria-label={playing ? labels.pauseMusic : labels.playMusic} aria-pressed={playing} onClick={toggle}
      whileTap={{ scale: .95 }}>
      <svg viewBox="0 0 32 32" className="w-[47%]" aria-hidden="true" fill="none"
        stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2">
        {playing ? <path d="M11 7v18M21 7v18" strokeWidth="4" /> :
          <><path d="M11 24V7L26 3v17" /><ellipse cx="7.5" cy="24" rx="3.5" ry="3.2" />
            <ellipse cx="22.5" cy="20" rx="3.5" ry="3.2" /></>}
      </svg>
    </motion.button>
    {failed && <span className="absolute text-[#7d1717] bg-[#fff4e0] right-[4%] bottom-[15%] px-[9px] py-[5px] rounded-[8px] font-[Georgia,serif] text-[14px]" role="status">{labels.musicError}</span>}
  </>
}

export function Celebrations({ onExplore, nextId, audioSrc = music, className = '' }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const tl = useRef<gsap.core.Timeline | null>(null)
  const inView = useInView(root, { amount: .32 })
  const [active, setActive] = useState(true)
  const [ready, setReady] = useState(false)
  const [reduce, setReduce] = useState(() => typeof window !== 'undefined' && window.matchMedia(reduceQuery).matches)
  const clock = useMotionValue(reduce ? duration : 0)
  const lineOpacity = useTransform(clock, [1.62, 2.54], [0, 1])
  const lineY = useTransform(clock, [1.62, 2.54], ['0.93%', '0%'])
  const cueOpacity = useTransform(clock, [4.02, 4.90], [0, 1])
  const cueY = useTransform(clock, [4.02, 4.9], ['1.15%', '0%'])
  useEffect(() => {
    let keep = true
    const media = window.matchMedia(reduceQuery)
    function change() { setReduce(media.matches) }
    function visible() { setActive(!document.hidden) }
    change(); visible()
    media.addEventListener('change', change)
    document.addEventListener('visibilitychange', visible)
    const images = Array.from(root.current!.querySelectorAll('img'))
    Promise.allSettled([loadType(), ...images.map(image => image.decode())]).then(() => { if (keep) setReady(true) })
    return () => {
      keep = false
      media.removeEventListener('change', change)
      document.removeEventListener('visibilitychange', visible)
    }
  }, [])
  useLayoutEffect(() => {
    if (reduce) { clock.set(duration); return }
    clock.set(0)
    const ctx = gsap.context(() => {
      tl.current = makeTimeline(root.current!, clock)
      tl.current.pause(0)
    }, root)
    return () => { tl.current = null; ctx.revert() }
  }, [reduce, clock])
  useLayoutEffect(() => {
    tl.current?.paused(!inView || !active || !ready)
  }, [ready, active, inView, reduce])
  function replay() {
    if (!ready || reduce) return
    clock.set(0)
    tl.current?.restart()
  }
  function explore() {
    if (onExplore) { onExplore(); return }
    const target = nextId ? document.getElementById(nextId) : root.current?.parentElement?.nextElementSibling
    if (target instanceof HTMLElement) {
      target.focus({ preventScroll: true })
      target.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth', block: 'start' })
    }
  }
  const frame = (n: number): CSSProperties => ({ top: spread(n), height: cw(H) })
  return <section id="celebrations" tabIndex={-1} aria-labelledby="celebrations-heading"
    className={'w-full h-screen [@supports(height:100dvh)]:h-dvh grid grid-rows-[minmax(0,1fr)] grid-cols-[minmax(0,1fr)] p-0 m-0 overflow-hidden bg-[radial-gradient(ellipse_at_center,#fff4e9,transparent_74%),linear-gradient(104deg,#f6cdc7,#fce1df_48%,#f3c6bd)] relative isolate place-items-center outline-none ' + className}>
    <div
      className="[container-type:inline-size] font-['EB_Garamond',Georgia,'Times_New_Roman',serif] [font-kerning:normal] [font-variant-ligatures:common-ligatures] h-full w-[min(100%,56.2799043vh)] [@supports(width:56.2799043dvh)]:w-[min(100%,56.2799043dvh)] bg-[radial-gradient(ellipse_at_50%_35%,#ffe7e2,transparent_72%),#fcdfdc] [-webkit-tap-highlight-color:transparent] [@media(min-aspect-ratio:3/5)]:shadow-[0_0_8vh_#94473220] relative isolate overflow-hidden"
      ref={root} data-ready={ready} data-reduced={reduce}>
      <div className="absolute inset-0" style={{ visibility: ready || reduce ? 'visible' : 'hidden' }}>
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Bell side="left" /><Bell side="right" />
        </div>
        <h2 id="celebrations-heading"
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 m-0 leading-none text-center font-normal font-['Great_Vibes',cursive] text-[#900413] w-[69%] text-[13.1cqw]"
          style={{ top: 'calc(' + cw(255) + ' + ' + spread(.165) + ')' }}>
          <span className="block" data-heading=""><FitText>{celebrations.title}</FitText></span>
        </h2>
        <motion.div className="pointer-events-none absolute inset-x-0" style={{ ...frame(.216), opacity: lineOpacity, y: lineY }}>
          <p className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 m-0 leading-none text-center font-normal text-[#623518] italic w-[78%] text-[5.8cqw] pointer-events-auto" style={{ top: py(355) }}>
            <FitText>{celebrations.subtitle}</FitText>
          </p>
        </motion.div>
        <p className="sr-only">{labels.portrait}</p>
        <div className="pointer-events-none absolute inset-x-0" style={frame(.465)}>
          <Portrait effects />
          {!reduce && <button aria-label={labels.replayCelebrations} onClick={replay} type="button"
            className="pointer-events-auto absolute rounded-full cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#8c2421] focus-visible:outline-offset-2" style={box('seal')} />}
        </div>
        <div className="pointer-events-none absolute inset-x-0" style={frame(.805)} aria-hidden="true">
          <Piece name="petal-left" /><Piece name="petal-right" />
        </div>
        <motion.div className="pointer-events-none absolute inset-x-0" style={{ ...frame(.805), opacity: cueOpacity, y: cueY }}>
          <Piece name="leaf" /><Piece name="chevron" />
          <motion.button type="button" onClick={explore} whileTap={{ scale: .96 }}
            className="pointer-events-auto absolute rounded-lg cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#8c2421] focus-visible:outline-offset-2 text-[#623518] italic leading-none p-0 text-[5.65cqw]"
            style={{ left: px(272), top: py(1438), width: px(404), height: py(172) }}>
            <FitText>{celebrations.explore}</FitText>
          </motion.button>
        </motion.div>
        {audioSrc && <MusicButton track={audioSrc} />}
      </div>
    </div>
  </section>
}
