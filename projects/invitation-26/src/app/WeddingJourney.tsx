import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { motion, useReducedMotion } from 'framer-motion'
import WeddingOpening from '../scenes/01-opening/WeddingOpening'
import Families from '../scenes/03-families/Families'
import LanternWelcome from '../scenes/04-welcome/LanternWelcome'
import EveningSections from '../scenes/05-evening/EveningSections'
import SaveTheDateDoves from '../scenes/06-royal/SaveTheDateDoves'
import SendLoveBalcony from '../scenes/06-royal/SendLoveBalcony'
import FarewellDrive from '../scenes/07-farewell/FarewellDrive'
import { coupleConfig, familyCopy, farewellCopy, type FamiliesCopy, type EveningStep, type LoveNote, type StoredLoveNote } from '../config/wedding'
import { journeyMotion } from '../lib/journeyMotion'

type Props = {
  first?: string; second?: string; families?: FamiliesCopy
  onOpened?: () => void; onFamilies?: () => void; onRevealed?: () => void
  onSendLove?: (note: LoveNote) => Promise<void>
  wishes?: StoredLoveNote[]
}
const scenes = ['hero', 'families', 'welcome'] as const
const eveningScenes = ['save-the-date', 'venue', 'dress'] as const
const moveLabels = ['Meet our families', 'Continue to our welcome']

export default function WeddingJourney({
  first = coupleConfig.first, second = coupleConfig.second, families = familyCopy,
  onOpened, onFamilies, onRevealed, onSendLove, wishes
}: Props) {
  const root = useRef<HTMLDivElement>(null)
  const [parked, setParked] = useState(false)
  const [opened, setOpened] = useState(false)
  const [step, setStep] = useState(0)
  const [moving, setMoving] = useState(false)
  const [lit, setLit] = useState(false)
  const [welcomed, setWelcomed] = useState(false)
  const [dateOpen, setDateOpen] = useState(false)
  const [eveningStep, setEveningStep] = useState<EveningStep>(0)
  const [loveOpen, setLoveOpen] = useState(false)
  const [thankYou, setThankYou] = useState(false)
  const [sentGuest, setSentGuest] = useState<string | null>(null)
  const [envelopeTucked, setEnvelopeTucked] = useState(false)

  const audioRef = useRef<HTMLAudioElement>(null)
  const volumeTween = useRef<gsap.core.Tween | null>(null)
  const userMutedRef = useRef(false)
  const startedRef = useRef(false)
  const [musicStarted, setMusicStarted] = useState(false)
  const [playing, setPlaying] = useState(false)

  const position = useRef(0)
  const busy = useRef(false)
  const welcomedRef = useRef(false)
  const dateOpenRef = useRef(false)
  const eveningRef = useRef<EveningStep>(0)
  const loveOpenRef = useRef(false)
  const thankYouRef = useRef(false)
  welcomedRef.current = welcomed
  dateOpenRef.current = dateOpen
  eveningRef.current = eveningStep
  loveOpenRef.current = loveOpen
  thankYouRef.current = thankYou

  const reduce = useReducedMotion()
  const ready = parked && opened
  const timelines = useRef<ReturnType<typeof journeyMotion> | null>(null)
  const once = useRef(false)
  const onFamilyRef = useRef(onFamilies)
  onFamilyRef.current = onFamilies

  useLayoutEffect(() => {
    if (!ready) return
    const el = root.current!
    const ctx = gsap.context(() => { timelines.current = journeyMotion(el) }, el)
    return () => { timelines.current = null; ctx.revert() }
  }, [ready])

  const startMusic = useCallback(() => {
    const audio = audioRef.current
    if (!audio || startedRef.current) return
    startedRef.current = true
    setMusicStarted(true)
    userMutedRef.current = false
    volumeTween.current?.kill()
    audio.volume = 0
    void audio.play().then(() => {
      setPlaying(true)
      volumeTween.current = gsap.to(audio, { volume: .55, duration: 1.8, ease: 'sine.out' })
    }).catch(() => setPlaying(false))
  }, [])

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    volumeTween.current?.kill()
    if (audio.paused) {
      userMutedRef.current = false
      audio.volume = 0
      void audio.play().then(() => {
        setPlaying(true)
        volumeTween.current = gsap.to(audio, { volume: .55, duration: .6, ease: 'sine.out' })
      }).catch(() => setPlaying(false))
    } else {
      userMutedRef.current = true
      audio.pause()
      setPlaying(false)
    }
  }, [])

  useEffect(() => {
    const onVisibility = () => {
      const audio = audioRef.current
      if (!audio || !startedRef.current) return
      if (document.hidden) {
        if (!audio.paused) { audio.pause(); setPlaying(false) }
      } else if (!userMutedRef.current && audio.paused) {
        void audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
      }
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      volumeTween.current?.kill()
      audioRef.current?.pause()
    }
  }, [])

  const isEveningMoving = useCallback(() =>
    root.current?.querySelector('.ev-frame')?.getAttribute('data-settled') === 'moving', [])
  const isLoveMoving = useCallback(() =>
    root.current?.querySelector('.ak-love-wrap')?.getAttribute('data-moving') === 'true', [])
  const isFarewellPlaying = useCallback(() =>
    root.current?.querySelector('.fd-stage')?.getAttribute('data-state') === 'playing', [])

  const openSaveTheDate = useCallback(() => {
    if (position.current !== 2 || busy.current || dateOpenRef.current || !welcomedRef.current) return
    setEveningStep(0)
    setDateOpen(true)
  }, [])

  const openLove = useCallback(() => {
    if (isEveningMoving() || isFarewellPlaying()) return
    setLoveOpen(true)
  }, [isEveningMoving, isFarewellPlaying])

  const advance = useCallback((dir: 1 | -1) => {
    if (thankYouRef.current) {
      if (dir === -1) setThankYou(false)
      return
    }
    if (loveOpenRef.current) {
      if (isLoveMoving() || isFarewellPlaying()) return
      if (dir === -1) setLoveOpen(false)
      return
    }
    if (dateOpenRef.current) {
      const ev = eveningRef.current
      if (isEveningMoving() || isFarewellPlaying()) return
      if (dir === 1) {
        if (ev < 2) setEveningStep((ev + 1) as EveningStep)
        else openLove()
      } else {
        if (ev > 0) setEveningStep((ev - 1) as EveningStep)
        else setDateOpen(false)
      }
      return
    }
    const list = timelines.current
    const current = position.current
    if (current === 2 && dir === 1) {
      openSaveTheDate()
      return
    }
    const next = current + dir
    if (!list || busy.current || next < 0 || next > 2) return
    const animation = list[Math.min(current, next)]
    busy.current = true
    setMoving(true)
    const finish = () => {
      animation.eventCallback('onComplete', null)
      animation.eventCallback('onReverseComplete', null)
      position.current = next
      busy.current = false
      setStep(next)
      setMoving(false)
      if (next === 1 && !once.current) { once.current = true; onFamilyRef.current?.() }
    }
    if (reduce || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      animation.progress(dir === 1 ? 1 : 0).pause()
      finish()
    } else {
      animation.eventCallback(dir === 1 ? 'onComplete' : 'onReverseComplete', finish)
      animation.timeScale(dir === 1 ? 1 : 1.25)
      if (dir === 1) animation.play()
      else animation.reverse()
    }
  }, [reduce, openSaveTheDate, openLove, isEveningMoving, isLoveMoving, isFarewellPlaying])

  useLayoutEffect(() => {
    if (!ready || moving || dateOpen || loveOpen || thankYou) return
    const node = root.current!
    const target = ['.ra-hero', '.fm-screen', lit ? '.lw-note' : '.lw-touch'][step]
    if (step !== 2 || !lit) node.querySelector<HTMLElement>(target)?.focus({ preventScroll: true })
  }, [step, ready, moving, lit, dateOpen, loveOpen, thankYou])

  useLayoutEffect(() => {
    const node = root.current!
    let start: { x: number; y: number; atTop: boolean } | null = null
    let wheelLast = -Infinity
    function down(e: TouchEvent) {
      const target = e.target instanceof Element ? e.target : null
      if (target?.closest('input, textarea, select, [data-wishes-modal]')) { start = null; return }
      const t = e.touches[0]
      start = !busy.current && e.touches.length === 1
        ? { x: t.clientX, y: t.clientY, atTop: Math.abs(node.getBoundingClientRect().top) < 3 }
        : null
    }
    function up(e: TouchEvent) {
      if (!start || !e.changedTouches.length) return
      const t = e.changedTouches[0]
      const dy = start.y - t.clientY
      if (start.atTop && Math.abs(dy) > Math.max(39, Math.abs(t.clientX - start.x) * 1.45)) {
        if (dy > 0) advance(1)
        else advance(-1)
      }
      start = null
    }
    function cancel() { start = null }
    function wheel(e: WheelEvent) {
      const target = e.target instanceof Element ? e.target : null
      if (target?.closest('input, textarea, select, [data-wishes-modal]')) return
      if (e.ctrlKey || !e.deltaY || Math.abs(node.getBoundingClientRect().top) > 3) return
      if (thankYouRef.current && e.deltaY > 0) return
      if (loveOpenRef.current && e.deltaY > 0) return
      if (position.current === 2 && !dateOpenRef.current && !welcomedRef.current && e.deltaY > 0 && !busy.current) return
      if (e.cancelable) e.preventDefault()
      const now = performance.now()
      if (now - wheelLast > 250 && Math.abs(e.deltaY) > 3) advance(e.deltaY > 0 ? 1 : -1)
      wheelLast = now
    }
    node.addEventListener('touchstart', down, { passive: true })
    node.addEventListener('touchend', up, { passive: true })
    node.addEventListener('touchcancel', cancel)
    node.addEventListener('wheel', wheel, { passive: false })
    return () => {
      node.removeEventListener('touchstart', down)
      node.removeEventListener('touchend', up)
      node.removeEventListener('touchcancel', cancel)
      node.removeEventListener('wheel', wheel)
    }
  }, [advance])

  const activeScene = thankYou
    ? 'thank-you'
    : loveOpen
      ? 'love'
      : dateOpen
        ? eveningScenes[eveningStep]
        : scenes[step]

  const inOverlay = dateOpen || loveOpen || thankYou

  return <div className="wj-stage relative mx-auto w-full max-w-[620px] isolate overflow-hidden bg-[#0c1834]" data-scene={activeScene} data-moving={moving}
    data-ready={ready} ref={root}
    onKeyDown={e => {
      if (e.altKey || e.metaKey || e.ctrlKey) return
      const inField = e.target instanceof Element && !!e.target.closest('input, textarea, select, [data-wishes-modal]')
      if (inField) {
        if (e.key === 'Escape') (e.target as HTMLElement).blur()
        return
      }
      if (inOverlay && (e.key === 'ArrowUp' || e.key === 'PageUp' || e.key === 'Escape')) {
        e.preventDefault()
        if (!e.repeat) advance(-1)
        return
      }
      const direction = e.key === 'ArrowUp' || e.key === 'PageUp' ? -1 : e.key === 'ArrowDown' || e.key === 'PageDown' ? 1 : 0
      if (!direction || (thankYou && direction === 1) || (loveOpen && direction === 1) || Math.abs(e.currentTarget.getBoundingClientRect().top) > 3) return
      e.preventDefault()
      if (!e.repeat) advance(direction)
    }}>
    <audio ref={audioRef} src={import.meta.env.BASE_URL + coupleConfig.audioUrl} loop preload="auto" />
    <div className="wj-prior absolute inset-0" inert={moving || step !== 0 || inOverlay}>
      <WeddingOpening first={first} second={second}
        onStart={startMusic}
        onOpened={() => { setOpened(true); onOpened?.() }} onArrived={() => setParked(true)} />
    </div>
    <img className="wj-flower pointer-events-none absolute top-0 right-0 w-[20%] opacity-0" alt="" draggable={false} src={import.meta.env.BASE_URL + 'scenes/03-welcome/branch.webp'} />
    <div className="wj-family pointer-events-none absolute inset-0" inert={moving || step !== 1 || inOverlay}>
      <Families first={first} second={second} copy={families} />
    </div>
    <FarewellDrive
      active={thankYou}
      tucked={envelopeTucked}
      guestName={sentGuest}
      copy={{ ...farewellCopy, names: first + ' & ' + second }}>
      <EveningSections
        step={dateOpen ? eveningStep : 0}
        onNavigate={dateOpen && !loveOpen && !thankYou ? n => {
          if (isEveningMoving() || isFarewellPlaying()) return
          setEveningStep(n)
        } : undefined}
        onEnd={dateOpen && !loveOpen && !thankYou ? openLove : undefined}>
        <div className={step === 2 && !inOverlay ? 'wj-next invisible absolute inset-0 opacity-0' : 'wj-next invisible pointer-events-none absolute inset-0 opacity-0'}
          aria-hidden={inOverlay} inert={moving || step !== 2 || inOverlay}>
          <LanternWelcome first={first} second={second}
            onLight={() => setLit(true)}
            onRevealed={() => { setWelcomed(true); onRevealed?.() }}
            onNext={openSaveTheDate} />
        </div>
        <SaveTheDateDoves
          active={dateOpen}
          interactive={dateOpen && !loveOpen && !thankYou && eveningStep === 0}
          first={first}
          second={second}
          onNext={() => { if (!isEveningMoving() && !isFarewellPlaying()) setEveningStep(1) }}
        />
      </EveningSections>
      <SendLoveBalcony
        active={loveOpen && !thankYou}
        first={first}
        second={second}
        wishes={wishes}
        preview={!onSendLove}
        onSend={onSendLove}
        onContinue={guest => {
          if (isFarewellPlaying()) return
          setSentGuest(guest)
          setEnvelopeTucked(guest !== null)
          setThankYou(true)
        }}
      />
    </FarewellDrive>
    {ready && !moving && step < 2 && !inOverlay && <motion.button type="button" key={step} className="wj-down absolute left-1/2 grid h-12 w-[58px] -translate-x-1/2 cursor-pointer place-items-center border-0 bg-transparent p-0 text-[#ffefd0] touch-manipulation [-webkit-tap-highlight-color:transparent] focus-visible:outline-1 focus-visible:outline-[#ffdc99]"
      aria-label={moveLabels[step]} onClick={() => advance(1)} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      transition={{ duration: reduce ? 0 : .32 }}>
      <svg viewBox="0 0 36 18" fill="none" aria-hidden="true" className="w-[23px] [filter:drop-shadow(0_1px_3px_#160900)]">
        <path d="M2 2L18 16 34 2" stroke="currentColor" strokeWidth="2.2" />
      </svg>
    </motion.button>}
    {musicStarted && <button type="button" className="wj-audio absolute z-20 grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-[#e7c0848c] bg-[#0a18329e] p-0 text-[#ffefd0] shadow-[0_3px_10px_#060f2266] touch-manipulation [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fff0d0]"
      data-playing={playing} aria-pressed={playing}
      aria-label={playing ? 'Mute music' : 'Play music'}
      onClick={toggleMusic}>
      {playing ? (
        <span className="wj-bars inline-flex h-[13px] items-end gap-[2.5px]" aria-hidden="true"><i className="block h-[5px] w-[2px] rounded-[1px] bg-current" /><i className="block h-3 w-[2px] rounded-[1px] bg-current" /><i className="block h-2 w-[2px] rounded-[1px] bg-current" /></span>
      ) : (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 18V6l10-2v12" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="16" cy="16" r="3" />
          <path d="M3 3l18 18" />
        </svg>
      )}
    </button>}
  </div>
}
