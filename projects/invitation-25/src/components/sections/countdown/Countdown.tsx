import { useEffect, useId, useState, type CSSProperties, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useClock, parts } from './clock'
import { copy, wedding, ceremonyDate } from './content'
import { Sound, Blessing } from './Controls'
import { useScene } from './motion'
import paper from '../../../assets/countdown/paper.webp'
import jasmine from '../../../assets/countdown/jasmine.webp'
import chain from '../../../assets/countdown/chain.webp'
import bell from '../../../assets/countdown/temple-bell.webp'
import day from '../../../assets/countdown/days.webp'
import hour from '../../../assets/countdown/hours.webp'
import minute from '../../../assets/countdown/minutes.webp'
import second from '../../../assets/countdown/seconds.webp'
import pink from '../../../assets/countdown/pink-tassel.webp'
import gold from '../../../assets/countdown/gold-tassel.webp'
import topPetal from '../../../assets/countdown/top-petal.webp'
import leftPetal from '../../../assets/countdown/side-petal.webp'
import rightPetal from '../../../assets/countdown/right-petal.webp'
import instruments from '../../../assets/countdown/thavil-nadaswaram.webp'

// The composition uses an 848-unit-wide artboard. Only the open spaces change
// with the viewport. The floral frame, chains, digits and tassels stay together.
const u = (n: number) => n * 100 / 848 + 'cqw'
function position(short: number, full: number): CSSProperties {
  const fraction = (full - short) / (1854 - 1508)
  return { top: 'calc(' + u(short) + ' + (100% - ' + u(1508) + ') * ' + fraction + ')' }
}
const frames = [
  { img: day, center: 125, pivot: 541, x: 25, y: 665, w: 196, tassels: [62, 126, 189] },
  { img: hour, center: 324, pivot: 593, x: 226, y: 681, w: 196, tassels: [262, 326, 390] },
  { img: minute, center: 528, pivot: 593, x: 430, y: 680, w: 195, tassels: [465, 529, 594] },
  { img: second, center: 727, pivot: 541, x: 629, y: 665, w: 195, tassels: [667, 730, 792] },
]
const bells = [[75, 514, 60], [425, 545, 63], [775, 514, 60]]
const petals = [[topPetal, 98, 56, 52], [leftPetal, 33, 170, 47], [rightPetal, 766, 278, 42]] as const
const art = { alt: '', draggable: false, 'aria-hidden': true } as const
const imgLock = 'pointer-events-none block select-none [-webkit-user-drag:none] max-w-none'
const glintStyle =
  "fc-glint block aspect-square opacity-0 bg-[radial-gradient(circle,#fff_8%,#fff5be9c_26%,#ffc35a00_69%)] before:content-[''] before:absolute before:inset-0 before:bg-[#fffde7] before:[clip-path:polygon(50%_0,56%_42%,92%_50%,56%_57%,50%_100%,43%_57%,8%_50%,43%_42%)]"

function NumberWheel({ value, animate }: { value: string; animate: boolean }) {
  return <div className="fc-value h-[1.08em] flex justify-center text-[#8c0b20] [font-variant-numeric:lining-nums_tabular-nums] leading-[1.08]" style={{ fontSize: u(value.length <= 2 ? 87 : value.length === 3 ? 75 : 58) }}>
    {value.split('').map((digit, i) => <span className="block w-[0.505em] h-[1.1em] relative overflow-hidden" key={value.length - i}>
      {animate ? <AnimatePresence initial={false}>
        <motion.span className="absolute inset-0" key={digit}
          initial={{ y: '78%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-78%', opacity: 0 }}
          transition={{ duration: .305, ease: [.22, .68, .23, 1] }}>{digit}</motion.span>
      </AnimatePresence> : <span className="absolute inset-0">{digit}</span>}
    </span>)}
  </div>
}

function Plaque({ index, value, animate }: { index: number; value: string; animate: boolean }) {
  const card = frames[index]
  const y = card.pivot
  const offset = (x: number, top: number, w: number): CSSProperties => ({
    position: 'absolute', left: u(x - card.center + 100), top: u(top - y), width: u(w),
  })
  return <div className="fc-hanging absolute" style={{
    left: u(card.center - 100), top: u(y - 408),
    width: u(200), height: u(1086 - y),
  }}>
    <div className="fc-pendulum absolute inset-0 origin-top">
      <img {...art} className={`fc-chain origin-top ${imgLock}`} src={chain} style={{ ...offset(card.center - 8, y, 16), height: u(card.y + 10 - y) }} />
      <div className="fc-drop absolute inset-0">
        <img {...art} className={`drop-shadow-[0.12cqw_0.48cqw_0.7cqw_#7b3a1845] ${imgLock}`} src={card.img} style={offset(card.x, card.y, card.w)} />
        <span className={`fc-jewel ${glintStyle}`} style={offset(card.center - 16, card.y + 3, 32)} />
        {card.tassels.map((x, j) => <img {...art} key={x} className={`fc-fringe origin-top drop-shadow-[0_0.4cqw_0.42cqw_#9d431d40] ${imgLock}`}
          src={j === 1 ? gold : pink} style={offset(x - (j === 1 ? 34 : 31), 978, j === 1 ? 68 : 63)} />)}
        <div className="absolute w-full left-0" style={{ top: u(796 - y) }}>
          <NumberWheel value={value} animate={animate} />
          <div className="fc-unit text-[3cqw] leading-[1.28] tracking-[0.052em] indent-[0.052em] text-[#60351e] font-semibold uppercase">{copy.units[index]}</div>
        </div>
      </div>
    </div>
  </div>
}

function Lotus() {
  return <svg viewBox="0 0 280 44" className="fc-lotus w-[33.02%] overflow-visible" fill="none" stroke="currentColor"
    strokeWidth="2.25" aria-hidden="true" strokeLinecap="round">
    <line className="[transform-box:fill-box] origin-right" x1="0" x2="92" y1="22" y2="22" />
    <line className="[transform-box:fill-box] origin-left" x1="188" x2="280" y1="22" y2="22" />
    <circle cx="101" cy="22" r="3" fill="currentColor" /><circle cx="179" cy="22" r="3" fill="currentColor" />
    <path pathLength={1} d="M140 39C122 25 130 11 140 3C151 14 157 25 140 39Z" />
    <path pathLength={1} d="M140 39Q118 40 113 17Q130 16 140 39Z" />
    <path pathLength={1} d="M140 39Q162 40 167 17Q150 16 140 39Z" />
  </svg>
}

export type CountdownProps = {
  ceremony?: string
  /** Hook the existing RSVP or blessing form into the button. */
  onBlessing?: () => void
  /** Supply the invitation's shared music control, or null to hide the player. */
  musicControl?: ReactNode
  id?: string
}

export function Countdown({ ceremony = wedding.ceremony, onBlessing, musicControl, id = 'countdown' }: CountdownProps) {
  const { root, active, reduced, ready, replay } = useScene()
  const left = useClock(ceremony, active)
  const values = parts(left)
  const heading = useId()
  const [interactions, setInteractions] = useState(false)
  useEffect(() => {
    if (active && ready) {
      const t = window.setTimeout(() => setInteractions(true), 450)
      return () => window.clearTimeout(t)
    }
    setInteractions(false)
  }, [active, ready])
  const animate = interactions && !reduced && active
  const spoken = left === 0 ? copy.arrived : values.map((n, i) => Number(n) + ' ' + copy.units[i]).join(', ')
  return <section id={id}
    className="relative isolate grid w-full place-items-center outline-none h-screen [@supports(height:100dvh)]:h-dvh m-0 p-0 grid-rows-[minmax(0,1fr)] grid-cols-[minmax(0,1fr)] text-[#542e20] bg-[radial-gradient(ellipse_at_50%_40%,#fff0dc_10%,#fedfdb_52%,#f5c4c2_100%)]"
    tabIndex={-1} aria-labelledby={heading}>
    <div ref={root}
      className="relative overflow-hidden w-[min(100%,56.25vh)] [@supports(width:56.25dvh)]:w-[min(100%,56.25dvh)] h-full [container-type:size] bg-[#ffe7db] text-center [--wine:#8c0b20] [--brass:#b77c25] font-['FC_Garamond',Georgia,serif] text-[16px] leading-none [font-kerning:normal] [-webkit-tap-highlight-color:transparent] [@media(min-aspect-ratio:3/5)]:shadow-[0_0_8vh_#92391e20]"
      data-ready={ready}>
      <img {...art} src={paper} className={`absolute inset-0 w-full h-full ${imgLock}`} />
      {/* Subtle bottom paper-to-silk feather so Countdown blends cleanly into Thank You */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[5cqh] bg-[linear-gradient(to_right,#fabcb6_0%,#fbd0bd_22%,#fce2c5_50%,#fbd0bd_78%,#fabcb6_100%)] [mask-image:linear-gradient(to_top,black_0%,rgba(0,0,0,0.6)_42%,transparent_100%)]"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_58%_24%_at_50%_7%,#ffeed933,transparent),linear-gradient(#ff8c9540,transparent_9%,transparent_94%)] [&_h2]:m-0 [&_h2]:[font:inherit]"
        style={{ visibility: ready || reduced ? 'visible' : 'hidden' }}>
        {petals.map(([src, x, y, w]) => <img {...art} key={src} className={`fc-petal absolute ${imgLock}`}
          src={src} style={{ ...position(y * .7, y), left: u(x), width: u(w) }} />)}
        <h2 id={heading}>
          <span className="fc-preamble absolute left-0 w-full text-[6.49cqw] italic leading-[1.25]" style={position(37, 106)}>{copy.intro} </span>
          <span className="fc-forever absolute left-0 w-full text-[#8c0b20] font-['FC_Script',cursive] text-[19.81cqw] leading-[1.2] [-webkit-text-stroke:0.07cqw]" style={position(119, 197)}>{copy.title}</span>
        </h2>
        <div className="absolute left-0 w-full grid place-items-center text-[#b08230] z-[3]" style={position(280, 393)}>
          <Lotus />
          {!reduced && <button type="button"
            className="absolute w-[40%] h-[max(44px,6cqw)] rounded-full cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#8c0b20] focus-visible:outline-offset-[3px]"
            onClick={replay} aria-label={copy.replay} />}
        </div>
        <div className="absolute left-0 w-full h-[81cqw] pointer-events-none" style={position(267, 408)} role="timer" aria-live="off" aria-label={copy.timer}>
          <span className="sr-only">{spoken}</span>
          <div aria-hidden="true" className="absolute inset-0">
            {values.map((value, i) => <Plaque key={i} index={i} value={value} animate={animate} />)}
            <div className="fc-garland absolute inset-0">
              {bells.map(([x, y, w]) => <div className="fc-chime absolute origin-top" key={x}
                style={{ left: u(x - w / 2), top: u(y - 408), width: u(w) }}>
                <img {...art} className={`fc-bell origin-top w-full drop-shadow-[0_0.4cqw_0.45cqw_#8f49213b] ${imgLock}`} src={bell} />
              </div>)}
              <img {...art} className={`fc-garland-art absolute top-0 left-0 w-full ${imgLock}`} src={jasmine} />
              {[[111, 105], [251, 193], [423, 132], [602, 194], [738, 104]].map(([x, y]) =>
                <i key={x} className={`fc-dew absolute w-[3.06cqw] ${glintStyle}`} style={{ left: u(x - 13), top: u(y - 13) }} />)}
            </div>
          </div>
        </div>
        <time dateTime={ceremony} className="fc-date absolute left-0 w-full leading-[1.25] uppercase text-[5.31cqw] font-semibold tracking-[0.132em] indent-[0.132em] [font-variant-numeric:lining-nums] whitespace-nowrap" style={position(990, 1171)}>{ceremonyDate(ceremony)}</time>
        <div className="absolute left-0 w-full z-[3] flex justify-center" style={position(1073, 1304)}>
          <Blessing onBlessing={onBlessing} reduced={reduced} />
        </div>
        <div className="fc-footer absolute bottom-0 left-1/2 -translate-x-1/2 w-[min(100cqw,47cqh)] pointer-events-none" aria-hidden="true">
          <img {...art} src={instruments} className={`w-full drop-shadow-[0.3cqw_1cqw_1.15cqw_#8b331b38] ${imgLock}`} />
          <span className={`fc-horn-light absolute w-[6%] left-[72%] top-[63%] ${glintStyle}`} />
        </div>
        {musicControl === undefined ? <Sound reduced={reduced} /> : musicControl}
      </div>
    </div>
  </section>
}
