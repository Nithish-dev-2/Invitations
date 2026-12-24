import { useRef, useState } from 'react'
import { words } from './content'
import note from '../../../assets/rsvp/music.svg'
import pause from '../../../assets/rsvp/pause.svg'
import theme from '../../../assets/audio/wedding-theme.mp3'

export function Music() {
  const ref = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)
  async function toggle() {
    const audio = ref.current!
    if (!audio.paused) return audio.pause()
    setError(false)
    audio.volume = .45
    try { await audio.play() } catch { setError(true) }
  }
  return <>
    <audio src={theme} ref={ref} loop preload="none" onPlaying={() => setPlaying(true)}
      onPause={() => setPlaying(false)} onError={() => setError(true)} />
    <button
      className="grid place-items-center relative appearance-none font-['KK_Serif',Georgia,serif] cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#861529] focus-visible:outline-offset-[3px] !absolute bottom-[max(2.63cqh,env(safe-area-inset-bottom))] right-[5.63cqw] w-[9.85cqw] [@media(max-height:520px)]:w-[8.9cqw] [@media(max-height:520px)]:bottom-[2.5cqh] [@media(max-height:520px)]:right-[4cqw] aspect-square rounded-full border border-[#fffbed] bg-[radial-gradient(circle_at_31%_15%,#fffaef,#ffe8c3)] shadow-[0_0.54cqw_1.19cqw_#9b511f42,0_0.22cqw_0.12cqw_#b88744] after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-full after:h-[max(100%,44px)] after:min-w-[44px] [@media(max-height:520px)]:after:h-[max(100%,8cqh)] [@media(max-height:520px)]:after:min-w-[8cqh]"
      type="button" onClick={toggle}
      aria-pressed={playing} aria-label={playing ? words.pause : words.play}>
      <img className="w-[52%] block select-none pointer-events-none" alt="" src={playing ? pause : note} />
    </button>
    {error && <span className="absolute right-[20%] bottom-[4%]" role="status">{words.errors.music}</span>}
  </>
}
