import { type FormEvent, type ReactNode, useRef, useId, useState, useLayoutEffect } from 'react'
import { motion } from 'framer-motion'
import { words as t } from './content'
import { type SaveReply, type Reply } from './submit'
import { useEntrance } from './useEntrance'
import { Music } from './Music'
import scene from '../../../assets/rsvp/mandapam.webp'
import sprig from '../../../assets/rsvp/bougainvillea.webp'
import divider from '../../../assets/rsvp/kolam.svg'
import back from '../../../assets/rsvp/back.svg'
import check from '../../../assets/rsvp/check.svg'
import petalLeft from '../../../assets/celebrations/petal-left.webp'
import petalRight from '../../../assets/celebrations/petal-right.webp'
import topPetal from '../../../assets/countdown/top-petal.webp'
import rightPetal from '../../../assets/countdown/right-petal.webp'

const PETAL_TEXTURES = [petalLeft, petalRight, topPetal, rightPetal] as const

type BurstPetal = {
  kind: 'petal' | 'blossom'
  texture: string
  fx: number
  fy: number
  rotate: number
  scale: number
  sizeCqw: number
  delay: number
  duration: number
  layer: 'back' | 'front'
}

type BurstGlitter = {
  fx: number
  fy: number
  sizeCqw: number
  delay: number
  duration: number
  kind: 'star' | 'dot'
  tone: 'gold' | 'ivory' | 'rose'
  rotate: number
  layer: 'back' | 'front'
}

// Radial burst normalized to container fractions (fx, fy) so motion transforms animate pure numeric px at 60fps
const FLORAL_BURST: readonly BurstPetal[] = Array.from({ length: 30 }, (_, idx) => {
  const angle = (idx / 30) * Math.PI * 2 + (idx % 3 === 0 ? 0.16 : -0.1)
  const layer = idx % 3 === 0 ? 'front' : 'back'
  const rx = (layer === 'front' ? 0.28 : 0.18) + (idx % 4) * 0.065
  const ry = (layer === 'front' ? 0.23 : 0.15) + (idx % 5) * 0.048
  return {
    kind: idx % 5 === 0 ? 'blossom' : 'petal',
    texture: PETAL_TEXTURES[idx % PETAL_TEXTURES.length],
    fx: Number((Math.cos(angle) * rx).toFixed(3)),
    fy: Number((Math.sin(angle) * ry).toFixed(3)),
    rotate: (idx % 2 === 0 ? 1 : -1) * (135 + (idx % 5) * 40),
    scale: 0.85 + (idx % 3) * 0.22,
    sizeCqw: Number((idx % 5 === 0 ? 6.4 : 5.6 + (idx % 3) * 1.4).toFixed(1)),
    delay: (idx % 6) * 0.04,
    duration: 1.9 + (idx % 4) * 0.3,
    layer,
  }
})

const GLITTER_BURST: readonly BurstGlitter[] = Array.from({ length: 38 }, (_, idx) => {
  const angle = (idx / 38) * Math.PI * 2 + (idx % 2 === 0 ? 0.09 : -0.11)
  const layer = idx % 4 === 0 ? 'front' : 'back'
  const rx = (layer === 'front' ? 0.26 : 0.14) + (idx % 5) * 0.064
  const ry = (layer === 'front' ? 0.22 : 0.12) + (idx % 5) * 0.048
  const tones = ['gold', 'ivory', 'rose'] as const
  return {
    fx: Number((Math.cos(angle) * rx).toFixed(3)),
    fy: Number((Math.sin(angle) * ry).toFixed(3)),
    sizeCqw: Number((idx % 2 === 0 ? 3.2 + (idx % 3) * 1.1 : 1.4 + (idx % 3) * 0.55).toFixed(2)),
    delay: (idx % 7) * 0.032,
    duration: 1.4 + (idx % 4) * 0.28,
    kind: idx % 2 === 0 ? 'star' : 'dot',
    tone: tones[idx % tones.length],
    rotate: (idx * 37) % 180,
    layer,
  }
})

const BOUQUET_SPARKS: readonly [string, string, number][] = [
  ['16%', '18%', 0],
  ['84%', '16%', 0.25],
  ['10%', '64%', 0.5],
  ['88%', '68%', 0.15],
  ['48%', '4%', 0.4],
  ['32%', '86%', 0.65],
]

function BlossomVector() {
  return (
    <svg viewBox="0 0 32 32" className="h-full w-full" aria-hidden="true">
      <g fill="#f7789d" stroke="#c9426c" strokeWidth="0.6">
        <ellipse cx="16" cy="7.5" rx="4.2" ry="6.2" />
        <ellipse cx="24" cy="13.5" rx="4.2" ry="6.2" transform="rotate(72 24 13.5)" />
        <ellipse cx="21" cy="23" rx="4.2" ry="6.2" transform="rotate(144 21 23)" />
        <ellipse cx="11" cy="23" rx="4.2" ry="6.2" transform="rotate(216 11 23)" />
        <ellipse cx="8" cy="13.5" rx="4.2" ry="6.2" transform="rotate(288 8 13.5)" />
      </g>
      <circle cx="16" cy="16" r="3.4" fill="#ffe17d" stroke="#c6891f" strokeWidth="0.6" />
    </svg>
  )
}

function CelebrationBurstLayer({
  layer,
  reduced,
  width,
  height,
}: {
  layer: 'back' | 'front'
  reduced: boolean
  width: number
  height: number
}) {
  if (reduced) {
    if (layer === 'front') return null
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-[5]">
        {FLORAL_BURST.slice(0, 10).map((p, i) => (
          <div
            key={`static-p-${i}`}
            className="absolute left-1/2 top-[43%] select-none opacity-80"
            style={{
              width: `${p.sizeCqw}cqw`,
              transform: `translate(calc(-50% + ${Math.round(p.fx * width)}px), calc(-50% + ${Math.round(p.fy * height)}px)) rotate(${p.rotate}deg)`,
            }}
          >
            {p.kind === 'blossom' ? (
              <div className="aspect-square w-full">
                <BlossomVector />
              </div>
            ) : (
              <img src={p.texture} alt="" draggable={false} className="block h-auto w-full select-none" />
            )}
          </div>
        ))}
      </div>
    )
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${layer === 'front' ? 'z-20' : 'z-[5]'}`}
    >
      {layer === 'back' && (
        <motion.div
          initial={{ scale: 0.25, opacity: 0.85 }}
          animate={{ scale: 1.55, opacity: 0 }}
          transition={{ duration: 1.15, ease: [0.16, 0.84, 0.32, 1] }}
          className="absolute left-1/2 top-[43%] aspect-square w-[82cqw] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255,244,188,0.75) 0%, rgba(255,198,86,0.3) 44%, transparent 72%)',
          }}
        />
      )}

      {FLORAL_BURST.filter((p) => p.layer === layer).map((p, idx) => {
        const tx = Math.round(p.fx * width)
        const ty = Math.round(p.fy * height)
        const fall = Math.round(height * 0.08)

        return (
          <motion.div
            key={`petal-${layer}-${idx}`}
            initial={{ x: 0, y: 0, scale: 0.22, rotate: 0, opacity: 0 }}
            animate={{
              x: tx,
              y: [0, Math.round(ty * 0.72), ty + fall],
              scale: [0.22, p.scale, p.scale * 0.85],
              rotate: p.rotate,
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              times: [0, 0.14, 0.72, 1],
              ease: [0.18, 0.85, 0.32, 1],
            }}
            className="absolute left-1/2 top-[43%] -translate-x-1/2 -translate-y-1/2 select-none drop-shadow-[0_0.6cqw_1.1cqw_rgba(92,16,28,0.2)]"
            style={{ width: `${p.sizeCqw}cqw` }}
          >
            {p.kind === 'blossom' ? (
              <div className="aspect-square w-full">
                <BlossomVector />
              </div>
            ) : (
              <img src={p.texture} alt="" draggable={false} className="block h-auto w-full select-none" />
            )}
          </motion.div>
        )
      })}

      {GLITTER_BURST.filter((g) => g.layer === layer).map((g, idx) => {
        const tx = Math.round(g.fx * width)
        const ty = Math.round(g.fy * height)
        const glitterTone =
          g.tone === 'ivory'
            ? 'bg-[#fff9dc] shadow-[0_0_8px_rgba(255,246,204,0.95)]'
            : g.tone === 'rose'
              ? 'bg-[#ffd3dd] shadow-[0_0_8px_rgba(255,182,202,0.9)]'
              : 'bg-[#f8cf65] shadow-[0_0_9px_rgba(248,200,76,0.95)]'

        return (
          <motion.span
            key={`glitter-${layer}-${idx}`}
            initial={{ x: 0, y: 0, scale: 0, rotate: 0, opacity: 0 }}
            animate={{
              x: tx,
              y: ty,
              scale: [0, 1.3, 0.72, 1.08, 0],
              rotate: g.rotate + 90,
              opacity: [0, 1, 0.96, 0.82, 0],
            }}
            transition={{
              duration: g.duration,
              delay: g.delay,
              ease: [0.16, 0.82, 0.3, 1],
            }}
            className={`absolute left-1/2 top-[43%] -translate-x-1/2 -translate-y-1/2 ${glitterTone} ${
              g.kind === 'star'
                ? '[clip-path:polygon(50%_0,58%_42%,100%_50%,58%_58%,50%_100%,42%_58%,0_50%,42%_42%)]'
                : 'rounded-full'
            }`}
            style={{ width: `${g.sizeCqw}cqw`, height: `${g.sizeCqw}cqw` }}
          />
        )
      })}
    </div>
  )
}

export type RSVPProps = {
  id?: string
  onReply?: SaveReply
  musicControl?: ReactNode
  maxGuests?: number
}

type Status = 'editing' | 'pending' | 'preview' | 'saved'
type Problem = 'name' | 'phone' | 'reply' | 'send' | null

const sparkClass =
  "kr-spark absolute w-[4.7cqw] aspect-square opacity-0 pointer-events-none bg-[radial-gradient(circle,#fff_5%,#ffe58782_33%,transparent_71%)] after:content-[''] after:absolute after:inset-0 after:bg-[#fffde9] after:[clip-path:polygon(50%_0,57%_42%,92%_50%,57%_56%,50%_100%,43%_56%,8%_50%,43%_42%)]"

const labelClass =
  'block h-[2.434cqh] pl-[0.54cqw] leading-[2.235cqh] whitespace-nowrap uppercase tracking-[0.12em] text-[#751924] text-[3.68cqw] font-semibold [@media(max-height:520px)]:text-[min(3.68cqw,2.73cqh)] [@media(max-height:520px)]:tracking-[0.095em]'

const controlBase =
  "appearance-none font-['KK_Serif',Georgia,serif] not-italic [font-variant-numeric:lining-nums] w-full border-[max(1px,0.22cqw)] border-solid focus-visible:outline-2 focus-visible:outline-[#861529] focus-visible:outline-offset-[2px]"

const fieldSurface =
  'rounded-[1.6cqw] border-[#c49448]/85 text-[#4f2318] bg-[linear-gradient(180deg,rgba(255,253,247,0.9)_0%,rgba(255,244,226,0.76)_100%)] shadow-[inset_0_1px_2px_rgba(128,74,24,0.08),inset_0_0_0_1px_rgba(255,251,238,0.68),0_1.5px_4px_rgba(122,42,32,0.06)] transition-[border-color,box-shadow,background-color] duration-200 hover:border-[#ad7a2a] focus:border-[#8c1328] focus:bg-[#fffdf8] focus:shadow-[0_0_0_2px_rgba(212,162,67,0.22),inset_0_1px_2px_rgba(128,74,24,0.05)] focus:outline-none placeholder:text-[#885b47]/80 placeholder:opacity-100 aria-[invalid=true]:border-[#a40f29] aria-[invalid=true]:shadow-[0_0_0_1px_#a40f29]'

const fieldClass =
  `${controlBase} ${fieldSurface} block h-[max(34px,4.87cqh)] px-[3.6cqw] text-[max(16px,4.546cqw)] leading-[1.1] mt-[0.645cqh] [scroll-margin-block:16vh] [@media(max-height:520px)]:h-[6.18cqh] [@media(max-height:520px)]:text-[min(16px,3.7cqh)]`

const hitTargetAfter =
  "after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-full after:h-[max(100%,44px)] after:min-w-[44px] [@media(max-height:520px)]:after:h-[max(100%,8cqh)] [@media(max-height:520px)]:after:min-w-[8cqh]"

const choiceBase =
  `${controlBase} ${hitTargetAfter} rounded-[1.6cqw] relative flex-1 h-[max(34px,4.87cqh)] [@media(max-height:520px)]:h-[6.18cqh] text-[4.27cqw] leading-none p-0 font-medium whitespace-nowrap flex items-center justify-center touch-manipulation cursor-pointer disabled:cursor-default transition-[border-color,box-shadow,background-color] duration-200`

const choiceNormal =
  'border-[#c49448]/85 text-[#771327] bg-[linear-gradient(180deg,rgba(255,253,247,0.9)_0%,rgba(255,244,226,0.76)_100%)] shadow-[inset_0_0_0_1px_rgba(255,251,238,0.68),0_1.5px_4px_rgba(122,42,32,0.06)] hover:border-[#ad7a2a]'

const choiceAccent =
  'border-[#920f24] text-[#fff5e4] bg-[linear-gradient(169deg,#a5132d,#840c22)] shadow-[inset_0_0_0_max(1px,0.22cqw)_rgba(255,235,174,0.65),0_4px_10px_rgba(128,40,30,0.18)]'

export function RSVP({ id = 'rsvp', onReply, musicControl, maxGuests }: RSVPProps) {
  const key = useId()
  const { root, ready, reduced, finish } = useEntrance()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [answer, setAnswer] = useState<boolean | null>(null)
  const [guests, setGuests] = useState(1)
  const [status, setStatus] = useState<Status>('editing')
  const [problem, setProblem] = useState<Problem>(null)
  const [burstKey, setBurstKey] = useState(0)
  const [burstBounds, setBurstBounds] = useState({ width: 390, height: 700 })
  const nameRef = useRef<HTMLInputElement>(null)
  const phoneRef = useRef<HTMLInputElement>(null)
  const yesRef = useRef<HTMLButtonElement>(null)
  const groupRef = useRef<HTMLDivElement>(null)
  const receiptRef = useRef<HTMLDivElement>(null)
  const sendRef = useRef<HTMLButtonElement>(null)
  const busy = useRef(false)
  const pending = status === 'pending'
  const complete = status === 'preview' || status === 'saved'
  const limit = maxGuests && Number.isSafeInteger(maxGuests) && maxGuests > 0 ? maxGuests : Number.MAX_SAFE_INTEGER
  const count = Math.min(guests, limit)
  const instant = reduced ? 0 : .31
  const press = reduced ? undefined : { scale: .965 }
  const awaitingFocus = useRef<'count' | 'choice' | 'send' | null>(null)

  useLayoutEffect(() => {
    if (complete) receiptRef.current?.focus({ preventScroll: true })
    else if (awaitingFocus.current === 'count') groupRef.current?.focus({ preventScroll: true })
    else if (awaitingFocus.current === 'choice') yesRef.current?.focus({ preventScroll: true })
    else if (awaitingFocus.current === 'send') sendRef.current?.focus({ preventScroll: true })
    awaitingFocus.current = null
  }, [complete, answer])

  function choose(value: boolean | null) {
    if (value === true) awaitingFocus.current = 'count'
    if (value === null) awaitingFocus.current = 'choice'
    setProblem(null)
    setAnswer(value)
  }
  function invalid(reason: Problem) {
    setProblem(reason)
    const field = reason === 'name' ? nameRef.current : reason === 'phone' ? phoneRef.current : yesRef.current
    field?.focus()
  }
  async function submit(e: FormEvent) {
    e.preventDefault()
    if (busy.current || complete) return
    if (!name.trim()) return invalid('name')
    const entered = phone.trim()
    const digits = entered.replace(/\D/g, '')
    if (!/^\+?[\d ().-]+$/.test(entered) || digits.length < 7 || digits.length > 15) return invalid('phone')
    if (answer === null) return invalid('reply')
    const reply: Reply = {
      name: name.trim(), phone: entered, attending: answer,
      guests: answer ? count : 0, message: message.trim(),
    }
    setProblem(null)
    const triggerBurst = () => {
      const width = root.current?.clientWidth || 390
      const height = root.current?.clientHeight || 700
      setBurstBounds({ width, height })
      setBurstKey((k) => k + 1)
    }
    if (!onReply) {
      triggerBurst()
      setStatus('preview')
      return
    }
    busy.current = true
    setStatus('pending')
    try {
      await onReply(reply)
      triggerBurst()
      setStatus('saved')
    } catch {
      setStatus('editing')
      setProblem('send')
    } finally { busy.current = false }
  }

  return <section
    className="relative isolate grid w-full place-items-center h-screen [@supports(height:100dvh)]:h-dvh outline-0 m-0 p-0 grid-rows-[minmax(0,1fr)] grid-cols-[minmax(0,1fr)] bg-[radial-gradient(ellipse_at_50%_48%,#fff3da,#ffded6_66%,#f6c1c1)] [@media(hover:none)_and_(max-width:600px)]:focus-within:min-h-[min(100svh,218vw)]"
    id={id} aria-labelledby={key + 'title'} tabIndex={-1}>
    <div ref={root}
      className="relative isolate overflow-hidden h-full w-[min(100%,56.25vh)] [@supports(width:56.25dvh)]:w-[min(100%,56.25dvh)] [@media(max-height:520px)]:w-[min(100%,77dvh)] [container-type:size] bg-[#ffead9] text-[#791b25] font-['KK_Serif',Georgia,serif] text-[16px] leading-none [font-variant-numeric:lining-nums] [--wine:#891125] [-webkit-tap-highlight-color:transparent] [@media(min-aspect-ratio:3/5)]:shadow-[0_0_7vh_#92391e26]"
      data-ready={ready}
      onPointerDownCapture={finish} onFocusCapture={finish}>
      <img className="pointer-events-none block select-none absolute inset-0 w-full h-full" src={scene} draggable={false} alt="" />
      <div className="kr-wash pointer-events-none absolute inset-0 w-full h-full bg-[#ffe4d7] opacity-0" aria-hidden="true" />
      <div className="absolute inset-0" style={{ visibility: ready || reduced ? 'visible' : 'hidden' }}>
        <i className={`${sparkClass} left-[4%] top-[16%]`} />
        <i className={`${sparkClass} left-[47.65%] top-[4.5%]`} />
        <i className={`${sparkClass} right-[4%] top-[16%]`} />
        <h2
          className="kr-title absolute top-[17.089%] w-full m-0 text-center font-['KK_Calligraphy',cursive] font-normal text-[12.66cqw] leading-[1.12] text-[#860e22] [-webkit-text-stroke:0.059cqw] [@media(max-height:520px)]:top-[16.2%] [@media(max-height:520px)]:text-[min(12.66cqw,8.9cqh)]"
          id={key + 'title'}>{t.title}</h2>
        <img
          className="kr-mark pointer-events-none block select-none absolute top-[24.84%] w-[35.93%] left-[32.035%] [@media(max-height:520px)]:top-[25.3%] [@media(max-height:520px)]:w-[29%] [@media(max-height:520px)]:left-[35.5%]"
          src={divider} alt="" />
        <form noValidate className="absolute top-[31.05%] left-[13.203%] w-[73.594%] m-0 text-left [&[hidden]]:hidden" hidden={complete} onSubmit={submit} aria-busy={pending}>
          <div className="kr-block h-[10.73cqh] relative">
            <label className={labelClass} htmlFor={key + 'name'}>{t.name}</label>
            <input ref={nameRef} id={key + 'name'} className={fieldClass} name="name" required
              autoComplete="name" placeholder={t.fullName} value={name} readOnly={pending}
              aria-invalid={problem === 'name'} aria-describedby={problem === 'name' ? key + 'error' : undefined}
              onChange={e => { setName(e.target.value); setProblem(null) }} />
          </div>
          <div className="kr-block h-[10.73cqh] relative">
            <label className={labelClass} htmlFor={key + 'phone'}>{t.contact}</label>
            <input ref={phoneRef} id={key + 'phone'} className={fieldClass} name="phone" type="tel"
              autoComplete="tel" inputMode="tel" required placeholder={t.phoneHint} value={phone} readOnly={pending}
              aria-invalid={problem === 'phone'} aria-describedby={problem === 'phone' ? key + 'error' : undefined}
              onChange={e => { setPhone(e.target.value); setProblem(null) }} />
          </div>

          {/* Always exactly one row. Remount only its contents, never the other fields. */}
          <div
            className="kr-block h-[10.73cqh] relative focus:outline-0 aria-[describedby]:[&_button]:border-[#a40f29] aria-[describedby]:[&_button]:shadow-[0_0_0_1px_#a40f29]"
            role="group" ref={groupRef} tabIndex={-1}
            aria-labelledby={key + 'question'} aria-describedby={problem === 'reply' ? key + 'error' : undefined}>
            <motion.div key={answer === true ? 'counter' : 'choices'}
              initial={reduced ? false : { opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: instant, ease: [.22, .75, .22, 1] }}>
              <span className={labelClass} id={key + 'question'}>{answer === true ? t.count : t.question}</span>
              {answer === true ? <div className="flex gap-[2.38cqw] justify-between mt-[0.645cqh]">
                <div className="appearance-none font-['KK_Serif',Georgia,serif] flex items-center justify-between w-[max(35.93cqw,120px)] [@media(max-height:520px)]:w-[39cqw] h-[max(34px,4.87cqh)] [@media(max-height:520px)]:h-[6.18cqh] rounded-[1.6cqw] border-[max(1px,0.22cqw)] border-solid border-[#c49448]/85 text-[#761628] text-[5.08cqw] font-medium shadow-[inset_0_1px_2px_rgba(128,74,24,0.08),inset_0_0_0_1px_rgba(255,251,238,0.68),0_1.5px_4px_rgba(122,42,32,0.06)] bg-[linear-gradient(180deg,rgba(255,253,247,0.9)_0%,rgba(255,244,226,0.76)_100%)]">
                  <button type="button"
                    className={`relative h-full w-[33%] grid place-items-center flex-none touch-manipulation cursor-pointer disabled:cursor-default focus-visible:outline-2 focus-visible:outline-[#861529] focus-visible:outline-offset-[3px] ${hitTargetAfter}`}
                    disabled={count <= 1 || pending} aria-label={t.subtract}
                    onClick={() => setGuests(Math.max(1, count - 1))}><i className="block w-[3cqw] h-[max(1.25px,0.35cqw)] bg-[#8e1924] relative" aria-hidden="true" /></button>
                  <output className="block text-[4.76cqw] text-[#522817] text-center" aria-live="polite" aria-label={t.count}>
                    <motion.span className="block" key={count} initial={reduced ? false : { opacity: .4, y: 3 }}
                      animate={{ opacity: 1, y: 0 }} transition={{ duration: instant * .6 }}>{count}</motion.span>
                  </output>
                  <button type="button"
                    className={`relative h-full w-[33%] grid place-items-center flex-none touch-manipulation cursor-pointer disabled:cursor-default focus-visible:outline-2 focus-visible:outline-[#861529] focus-visible:outline-offset-[3px] ${hitTargetAfter}`}
                    disabled={count >= limit || pending} aria-label={t.add}
                    onClick={() => setGuests(Math.min(limit, count + 1))}><i className="block w-[3cqw] h-[max(1.25px,0.35cqw)] bg-[#8e1924] relative after:content-[''] after:absolute after:bg-[#8e1924] after:inset-0 after:rotate-90" aria-hidden="true" /></button>
                </div>
                <button type="button"
                  className={`relative appearance-none font-['KK_Serif',Georgia,serif] not-italic [font-variant-numeric:lining-nums] flex items-center gap-[1.29cqw] text-[3.895cqw] font-medium text-[#7f1a2a] mr-[0.54cqw] touch-manipulation cursor-pointer disabled:cursor-default focus-visible:outline-2 focus-visible:outline-[#861529] focus-visible:outline-offset-[3px] ${hitTargetAfter}`}
                  disabled={pending} onClick={() => choose(null)}>
                  <img className="block select-none pointer-events-none w-[3.68cqw]" alt="" src={back} /><span className="leading-[1.12] border-b border-[#ad7152]">{t.change}</span>
                </button>
              </div> : <div className="flex gap-[2.38cqw] justify-between mt-[0.645cqh]">
                <motion.button ref={yesRef} type="button"
                  className={`${choiceBase} ${choiceNormal}`}
                  disabled={pending} whileTap={press} aria-pressed={false} onClick={() => choose(true)}>{t.yes}</motion.button>
                <motion.button type="button"
                  className={`${choiceBase} ${answer === false ? choiceAccent : choiceNormal}`}
                  disabled={pending} whileTap={press} aria-pressed={answer === false} onClick={() => choose(false)}>
                  {answer === false && <img className="block select-none pointer-events-none w-[3.4cqw] mr-[1.3cqw]" src={check} alt="" />}{t.no}
                </motion.button>
              </div>}
            </motion.div>
          </div>

          <div className="kr-block h-[13.61cqh] relative">
            <label className={labelClass} htmlFor={key + 'message'}>{t.message}</label>
            <textarea id={key + 'message'} name="message"
              className={`${controlBase} ${fieldSurface} block px-[3.6cqw] pt-[1.15cqh] pb-[0.99cqh] text-[max(16px,4.546cqw)] mt-[0.645cqh] [scroll-margin-block:16vh] [@media(max-height:520px)]:text-[min(16px,3.7cqh)] h-[10.53cqh] resize-none leading-[1.3]`}
              rows={3} readOnly={pending}
              placeholder={t.wishes} value={message} onChange={e => setMessage(e.target.value)} />
          </div>
          <div className="kr-send-area mt-[3.576cqh] text-center">
            <motion.button ref={sendRef} type="submit"
              className={`appearance-none font-['KK_Serif',Georgia,serif] not-italic [font-variant-numeric:lining-nums] block relative overflow-hidden w-[82.06%] h-[max(39px,5.613cqh)] [@media(max-height:520px)]:h-[6.8cqh] mx-auto text-[4.545cqw] [@media(max-height:520px)]:text-[4.15cqw] font-semibold uppercase tracking-[0.164em] indent-[0.164em] border-[max(1px,0.28cqw)] border-solid border-[#920f24] rounded-[1.8cqw] text-[#fff5e4] bg-[linear-gradient(169deg,#a5132d,#840c22)] shadow-[inset_0_0_0_max(1px,0.28cqw)_#ffebae,0_0.86cqw_1.73cqw_#80382730] touch-manipulation cursor-pointer disabled:cursor-default focus-visible:outline-2 focus-visible:outline-[#861529] focus-visible:outline-offset-[3px] [&>span]:relative`}
              disabled={pending}
              whileHover={reduced ? undefined : { scale: 1.018 }} whileTap={press}>
              <i className="kr-sheen absolute inset-0 opacity-0 bg-[linear-gradient(110deg,transparent_32%,#ffddad55_47%,transparent_63%)]" aria-hidden="true" /><span>{pending ? t.busy : t.send}</span>
            </motion.button>
          </div>
          <div className="text-[#830c21] text-center text-[max(13px,3.5cqw)] [@media(max-height:520px)]:text-[3.08cqh] leading-[1.05] mt-[1.2cqh] text-balance" id={key + 'error'} role="alert">{problem && t.errors[problem]}</div>
        </form>

        {complete && (
          <>
            <CelebrationBurstLayer key={`back-${burstKey}`} layer="back" reduced={reduced} width={burstBounds.width} height={burstBounds.height} />
            <motion.div
              role="status"
              tabIndex={-1}
              ref={receiptRef}
              className="absolute top-[30%] left-[13%] w-[74%] z-10 outline-0 text-center"
              initial={reduced ? false : { opacity: 0, scale: 0.9, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: instant * 1.45, ease: [0.22, 0.75, 0.22, 1] }}
            >
              <div className="relative mx-auto w-[61%] [@media(max-height:520px)]:w-[46%]">
                <img className="block select-none pointer-events-none w-full" alt="" src={sprig} />
                {!reduced &&
                  BOUQUET_SPARKS.map(([left, top, delay], idx) => (
                    <motion.span
                      key={idx}
                      aria-hidden="true"
                      initial={{ opacity: 0, scale: 0.4 }}
                      animate={{
                        opacity: [0.15, 1, 0.25],
                        scale: [0.65, 1.25, 0.65],
                        rotate: [0, 45, 90],
                      }}
                      transition={{
                        duration: 1.9,
                        delay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="pointer-events-none absolute w-[3.2cqw] aspect-square -translate-x-1/2 -translate-y-1/2 bg-[#f8cf65] shadow-[0_0_8px_rgba(248,200,76,0.95)] [clip-path:polygon(50%_0,58%_42%,100%_50%,58%_58%,50%_100%,42%_58%,0_50%,42%_42%)]"
                      style={{ left, top }}
                    />
                  ))}
              </div>
              <h3 className="font-['KK_Calligraphy',cursive] font-normal text-[10cqw] [@media(max-height:520px)]:text-[8.7cqw] leading-[1.1] my-[1cqh] text-[#891125]">{t.success}</h3>
              <p className="text-[#592c1d] text-[5cqw] [@media(max-height:520px)]:text-[4.72cqw] leading-[1.32] my-[1.7cqh] text-balance">{answer ? t.yesThanks : t.noThanks}</p>
              {status === 'preview' && <button type="button"
                className="appearance-none font-['KK_Serif',Georgia,serif] px-[7cqw] py-[2.4cqw] border border-[#c49448]/85 rounded-[1.6cqw] bg-[linear-gradient(180deg,rgba(255,253,247,0.9)_0%,rgba(255,244,226,0.76)_100%)] text-[#771327] shadow-[inset_0_0_0_1px_rgba(255,251,238,0.68),0_1.5px_4px_rgba(122,42,32,0.06)] hover:border-[#ad7a2a] transition-[border-color,box-shadow,background-color] duration-200 text-[4.8cqw] cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#861529] focus-visible:outline-offset-[3px]"
                onClick={() => {
                  awaitingFocus.current = 'send'; setStatus('editing')
                }}>{t.edit}</button>}
            </motion.div>
            <CelebrationBurstLayer key={`front-${burstKey}`} layer="front" reduced={reduced} width={burstBounds.width} height={burstBounds.height} />
          </>
        )}
        {musicControl === undefined ? <Music /> : musicControl}
      </div>
    </div>
  </section>
}
