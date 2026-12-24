import { createContext, useContext, useRef, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { labels } from '../../config/content';
import defaultMusic from '../../assets/audio/wedding-theme.mp3';

type Player = { toggle: () => void; playing: boolean; failed: boolean };
const MusicContext = createContext<Player | null>(null);

/** Optional scoped audio provider for standalone section previews. */
export function WeddingMusic({
  children,
  track = defaultMusic,
}: {
  children: ReactNode;
  track?: string | false;
}) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  async function toggle() {
    const player = audio.current;
    if (!player) return;
    setFailed(false);
    if (!player.paused) {
      player.pause();
      return;
    }
    player.volume = 0.5;
    try {
      await player.play();
    } catch {
      setFailed(true);
    }
  }

  return (
    <MusicContext.Provider value={{ playing, failed, toggle }}>
      {track && (
        <audio
          ref={audio}
          src={track}
          loop
          preload="none"
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setFailed(true)}
        />
      )}
      {track ? children : <div className="kk-muted-host">{children}</div>}
    </MusicContext.Provider>
  );
}

/** Floating circular toggle bound to `WeddingMusic`. */
export function MusicButton({ track }: { track?: string }) {
  const player = useContext(MusicContext);
  if (!player) {
    return (
      <WeddingMusic track={track}>
        <MusicButton />
      </WeddingMusic>
    );
  }
  return (
    <>
      <motion.button
        type="button"
        className="absolute grid place-items-center rounded-full cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#8c2421] focus-visible:outline-offset-2 text-[#870e17] right-[max(5.5%,env(safe-area-inset-right))] bottom-[max(4.2%,env(safe-area-inset-bottom))] w-[clamp(40px,11.2cqw,72px)] [@media(max-height:500px)]:w-[32px] [@media(max-height:500px)]:right-[2.8%] aspect-square border border-[#fffaea] bg-[radial-gradient(circle_at_40%_20%,#fff5dc,#ffe4bc)] shadow-[0_0.64cqw_1.16cqw_#96462e55,inset_0_0_0_1px_#ffefcf] [.kk-muted-host_&]:hidden"
        aria-label={player.playing ? labels.pauseMusic : labels.playMusic}
        aria-pressed={player.playing}
        onClick={player.toggle}
        whileTap={{ scale: 0.95 }}
      >
        <svg
          viewBox="0 0 32 32"
          className="w-[47%]"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.2"
        >
          {player.playing ? (
            <path d="M11 7v18M21 7v18" strokeWidth="4" />
          ) : (
            <>
              <path d="M11 24V7L26 3v17" />
              <ellipse cx="7.5" cy="24" rx="3.5" ry="3.2" />
              <ellipse cx="22.5" cy="20" rx="3.5" ry="3.2" />
            </>
          )}
        </svg>
      </motion.button>
      {player.failed && (
        <span
          className="absolute text-[#7d1717] bg-[#fff4e0] right-[4%] bottom-[15%] px-[9px] py-[5px] rounded-[8px] font-[Georgia,serif] text-[14px]"
          role="status"
        >
          {labels.musicError}
        </span>
      )}
    </>
  );
}
