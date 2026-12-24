import { useEffect, useRef, useState } from 'react';

// Browsers only allow sound after the guest's first tap, so playback is attempted on load and
// again on every early interaction (the "Click to Open" tap included). It pauses whenever the
// tab/app is hidden or closed and resumes when the guest returns, unless they muted it.
const GESTURES = ['pointerup', 'touchend', 'click', 'keydown'] as const;

export function BackgroundMusicController({ audioUrl }: { audioUrl: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const muted = useRef(false);
  const requestPlay = useRef<() => void>(() => {});
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const audio = audioRef.current!;
    audio.volume = 0.45;
    let focused = document.hasFocus();
    let suspended = false;
    let disposed = false;
    const allowed = () => !disposed && !suspended && focused && !document.hidden && !muted.current;
    const pause = () => audio.pause();
    const play = () => {
      if (!allowed() || !audio.paused) return;
      void audio.play().then(() => {
        // A play request can resolve after the guest has already left the tab.
        if (!allowed()) audio.pause();
      }).catch(() => {});
    };
    requestPlay.current = play;
    const visibility = () => { focused = document.hasFocus(); if (document.hidden) pause(); else play(); };
    const blur = () => { focused = false; pause(); };
    const focus = () => { focused = true; play(); };
    const hide = () => { suspended = true; pause(); };
    const show = () => { suspended = false; focused = document.hasFocus(); play(); };
    const gesture = (e: Event) => { if ((e.target as HTMLElement)?.closest?.('.music-toggle')) return; play(); };
    play();
    for (const g of GESTURES) document.addEventListener(g, gesture, { capture: true, passive: true });
    document.addEventListener('visibilitychange', visibility);
    window.addEventListener('invitation-open', play);
    window.addEventListener('blur', blur);
    window.addEventListener('focus', focus);
    window.addEventListener('pagehide', hide);
    window.addEventListener('pageshow', show);
    document.addEventListener('freeze', hide);
    document.addEventListener('resume', show);
    return () => {
      disposed = true;
      requestPlay.current = () => {};
      pause();
      for (const g of GESTURES) document.removeEventListener(g, gesture, { capture: true });
      document.removeEventListener('visibilitychange', visibility);
      window.removeEventListener('invitation-open', play);
      window.removeEventListener('blur', blur);
      window.removeEventListener('focus', focus);
      window.removeEventListener('pagehide', hide);
      window.removeEventListener('pageshow', show);
      document.removeEventListener('freeze', hide);
      document.removeEventListener('resume', show);
    };
  }, [audioUrl]);
  const toggle = () => { const audio = audioRef.current!; muted.current = !audio.paused; if (muted.current) audio.pause(); else requestPlay.current(); };
  return <>
    <audio ref={audioRef} src={audioUrl} loop preload="auto" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
    <button className="music-toggle" aria-label={playing ? 'Pause music' : 'Play music'} aria-pressed={playing} onClick={toggle}>
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 17.5V5.5l10-2v11.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><circle cx="6.5" cy="17.5" r="2.6" fill="currentColor" /><circle cx="16.5" cy="15" r="2.6" fill="currentColor" />{!playing && <path d="M3.5 3.5l17 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />}</svg>
    </button>
  </>;
}
