import { StrictMode, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import { InvitationEntrance } from './InvitationEntrance'
import { Welcome } from './Welcome'

const eventsOnly = document.documentElement.hasAttribute('data-events-only') ||
  new URLSearchParams(location.search).has('events')

function WeddingInvitation() {
  const audio = useRef<HTMLAudioElement>(null)
  const [active, setActive] = useState(false)
  const [playing, setPlaying] = useState(false)

  function play() {
    const player = audio.current
    if (!player) return
    // Preserve the user's tap for browsers that gate audio on a gesture.
    player.play().catch(() => setPlaying(false))
  }

  return (
    <MotionConfig reducedMotion="user">
      <audio ref={audio} preload="metadata" loop src={`${import.meta.env.BASE_URL}audio/dawn.mp3?v=2`}
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setPlaying(false)} />
      {eventsOnly ? (
        <main className="grid h-[100dvh] place-items-center bg-[#210f08]">
          <div className="relative isolate h-full w-full max-w-[60dvh] overflow-hidden [container-type:inline-size]">
            <Welcome eventsOnly active playing={playing} toggleMusic={() => playing ? audio.current?.pause() : play()} />
          </div>
        </main>
      ) : <InvitationEntrance onOpenStart={() => { setActive(true); play() }}
        onOpened={() => requestAnimationFrame(() => document.getElementById('welcome')?.focus({ preventScroll: true }))}>
        <Welcome active={active} playing={playing} toggleMusic={() => playing ? audio.current?.pause() : play()} />
      </InvitationEntrance>}
    </MotionConfig>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode><WeddingInvitation /></StrictMode>,
)
