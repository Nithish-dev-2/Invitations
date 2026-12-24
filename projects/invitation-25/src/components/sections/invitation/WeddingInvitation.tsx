import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { motion, useInView, useMotionValue } from 'framer-motion'
import { gsap } from 'gsap'
import { box, url, offset, vertical, runningTime, type Layer } from './artwork'
import { bells, glints, createSequence } from './choreography'
import { Lettering } from './Lettering'
import { invitation, labels } from '../../../config/content'
import { loadType } from '../../common/FitText'

const arch = 'M450 54 C437 74 397 62 375 100 Q295 55 253 133 Q157 121 142 211 Q40 223 56 329 Q-3 366 29 470 Q7 492 22 643'
const lotus = 'M450 818 Q413 838 390 800 Q400 795 419 797 L413 775 Q431 780 438 788 Q442 774 450 765'
const foil = new Set(['ganesha', 'lotus-divider'])
type Props = { id?: string; className?: string }

function Piece({ id }: { id: Layer }) {
  const flower = id === 'lotus-left' || id === 'lotus-right'
  const style = { ...box(id), '--base': id === 'lotus-left' ? '100%' : '0%' } as CSSProperties
  return <span aria-hidden="true" data-part={id} data-flower={flower ? '' : undefined}
    className={'absolute pointer-events-none' + (flower ? ' [--reach:116%] [mask-image:radial-gradient(ellipse_farthest-corner_at_var(--base)_100%,black_calc(var(--reach)-14%),transparent_var(--reach))]' : '')}
    style={style}>
    <img src={url(id)} alt="" draggable={false} className="w-full h-full pointer-events-none select-none" />
    {foil.has(id) && <span className="absolute pointer-events-none inset-0 overflow-hidden [mask-size:100%_100%] [mask-repeat:no-repeat]" style={{ maskImage: 'url("' + url(id) + '")' }}>
      <i className="block absolute inset-0 bg-[linear-gradient(109deg,transparent_28%,#ffe6a599_44%,#fffdf3_48%,#ffe68d99_54%,transparent_65%)] -translate-x-full" />
    </span>}
  </span>
}

function Highlights() {
  const trace = (name: 'arch' | 'lotus', d: string, weight: number) => (
    <svg viewBox="0 0 900 1600" className="absolute left-0 w-full" fill="none"
      style={{ top: vertical(0, weight), height: '177.77777778cqw' }}>
      {['', 'translate(900 0) scale(-1 1)'].map(t => (
        <path key={t} transform={t} strokeLinecap="round" data-trace={name} d={d}
          stroke={name === 'arch' ? '#fffce0' : '#fff7bd'} strokeWidth={name === 'arch' ? 3.2 : 2.2} opacity="0" />
      ))}
    </svg>
  )
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0">
    {trace('arch', arch, 0)}
    {trace('lotus', lotus, offset['lotus-divider'])}
    {glints.map(([x, y, , weight], i) => <i data-spark="" key={i}
      className="absolute w-[4.9%] aspect-square opacity-0 pointer-events-none bg-[radial-gradient(circle,white_0_6%,#fffbd2c4_10%,#ffcd5966_32%,transparent_68%)] before:absolute before:inset-[6%] before:content-[''] before:bg-[#fffce2] before:[clip-path:polygon(50%_0,56%_40%,100%_50%,56%_56%,50%_100%,44%_56%,0_50%,44%_42%)]"
      style={{ left: x / 9 + '%', top: vertical(y, weight) }} />)}
  </div>
}

export function WeddingInvitation({ id = 'invitation', className = '' }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const animation = useRef<gsap.core.Timeline | null>(null)
  const inView = useInView(root, { amount: 0.18 })
  const time = useMotionValue(0)
  const [ready, setReady] = useState(false)
  const [reduce, setReduce] = useState(() => typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const change = () => setReduce(media.matches)
    const visibility = () => setVisible(!document.hidden)
    media.addEventListener('change', change)
    document.addEventListener('visibilitychange', visibility)
    change()
    visibility()
    return () => {
      media.removeEventListener('change', change)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [])

  useEffect(() => {
    let active = true
    const images = Array.from(root.current!.querySelectorAll('img'))
    Promise.allSettled([loadType(), ...images.map(img => img.decode())]).then(() => {
      if (active) setReady(true)
    })
    return () => { active = false }
  }, [])

  useLayoutEffect(() => {
    if (reduce) {
      time.set(runningTime)
      return
    }
    time.set(0)
    const context = gsap.context(() => {
      animation.current = createSequence(root.current!, time)
      animation.current.pause(0)
    }, root)
    return () => {
      animation.current = null
      context.revert()
    }
  }, [reduce, time])

  useLayoutEffect(() => {
    animation.current?.paused(!ready || !inView || !visible)
  }, [ready, inView, visible, reduce])

  useEffect(() => {
    function finish() {
      animation.current?.progress(1).pause()
      time.set(runningTime)
    }
    window.addEventListener('beforeprint', finish)
    return () => window.removeEventListener('beforeprint', finish)
  }, [time])

  function replay() {
    if (!animation.current || !ready || reduce || !visible) return
    time.set(0)
    animation.current.restart()
  }

  return <section id={id} tabIndex={-1} aria-label={labels.invitation}
    className={'w-full h-screen [@supports(height:100dvh)]:h-dvh m-0 p-0 grid grid-rows-[minmax(0,1fr)] grid-cols-[minmax(0,1fr)] relative isolate outline-none place-items-center bg-[radial-gradient(ellipse_at_50%_25%,#fff4e6,transparent_68%),linear-gradient(115deg,#efbab1,#fbdfd4_48%,#edb1a9)] ' + className}>
    <div ref={root}
      className="[container-type:inline-size] h-full w-[min(100%,56.25vh)] [@supports(width:56.25dvh)]:w-[min(100%,56.25dvh)] bg-[#ffeddc] [-webkit-tap-highlight-color:transparent] [@media(min-aspect-ratio:3/5)]:shadow-[0_0_7vh_#8f3b3329] print:shadow-none relative isolate overflow-hidden"
      data-invitation="" data-ready={ready} data-motion={reduce ? 'still' : 'animated'}>
      <img className="absolute w-px h-px opacity-0 pointer-events-none select-none" src={url('paper')} draggable={false} fetchPriority="high" alt="" />
      <div className="box-border border-solid border-transparent [border-width:80.08658cqw_0_19.48052cqw] [border-image-slice:740_0_180_0_fill] [border-image-repeat:stretch] absolute inset-0 pointer-events-none" aria-hidden="true"
        style={{ borderImageSource: 'url("' + url('paper') + '")' }} />
      <div className="bg-[linear-gradient(to_top,#f6bcb1ed,#fac4baf5_1.4%,#fac4ba77_2.45%,transparent_4.7%),radial-gradient(ellipse_22%_16%_at_bottom_left,#f6b9b0_20%,transparent_86%),radial-gradient(ellipse_22%_16%_at_bottom_right,#f6b9b0_20%,transparent_86%)] pointer-events-none absolute inset-0" />
      <div className="absolute inset-0" style={{ visibility: ready || reduce ? 'visible' : 'hidden' }}>
        {bells.map(([bellId]) => <Piece id={bellId} key={bellId} />)}
        <Piece id="ganesha" />
        <Piece id="monogram" />
        <Piece id="lotus-left" /><Piece id="lotus-right" /><Piece id="lotus-center" />
        <Piece id="lotus-divider" />
        <Lettering text={invitation} time={time} />
        <Highlights />
        {!reduce && <motion.button type="button" aria-label={labels.replayInvitation}
          onClick={replay} whileTap={{ scale: .93 }} whileHover={{ backgroundColor: 'rgba(255,221,145,0.11)' }}
          className="focus-visible:outline-2 focus-visible:outline-[#9c482f] focus-visible:outline-offset-2 absolute cursor-pointer rounded-full"
          style={box('monogram')} />}
      </div>
    </div>
  </section>
}
