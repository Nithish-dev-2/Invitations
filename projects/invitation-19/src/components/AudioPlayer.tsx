import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface AudioPlayerProps {
  isOpen: boolean;
}

const AUDIO_SRC = '/invitation-19/assets/hk/music.mp3';

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ isOpen }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(AUDIO_SRC);
    audio.loop = true;
    audio.volume = 0.5;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  // Autoplay upon opening or first guest gesture
  useEffect(() => {
    if (!isOpen) return;
    const events = ['pointerdown', 'touchstart', 'keydown'] as const;
    const remove = () => events.forEach((ev) => window.removeEventListener(ev, start));

    function start(e?: Event) {
      if ((e?.target as Element | null)?.closest?.('[data-audio-toggle]')) return;
      const audio = audioRef.current;
      if (!audio || !audio.paused) return remove();
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          remove();
        })
        .catch(() => {});
    }

    start();
    events.forEach((ev) => window.addEventListener(ev, start, { passive: true }));
    return remove;
  }, [isOpen]);

  // Pause automatically when switching away from tab
  useEffect(() => {
    const onVis = () => {
      if (document.hidden && audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
        setIsPlaying(false);
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  if (!isOpen) return null;

  return (
    <motion.button
      type="button"
      data-audio-toggle
      onClick={toggle}
      initial={{ opacity: 0, scale: 0.86 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      whileTap={{ scale: 0.92 }}
      aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
      title={isPlaying ? 'Pause music' : 'Play music'}
      className="fixed right-[max(0.75rem,calc(50vw-18.25rem))] top-3.5 z-40 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E2BA68]/60 bg-[#3B140C]/65 text-[#FAE7B4] shadow-[0_4px_14px_rgba(24,8,4,0.3)] backdrop-blur-md transition-colors hover:bg-[#4A1A10]/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2BA68]"
    >
      {isPlaying ? (
        /* Clean minimalist animated equalizer bars + pause cue */
        <span className="flex h-3.5 items-end gap-[2.5px]" aria-hidden="true">
          <span className="h-[55%] w-[2px] animate-[pulse_0.85s_ease-in-out_infinite] rounded-full bg-[#FAE7B4]" />
          <span className="h-full w-[2px] animate-[pulse_0.85s_ease-in-out_0.2s_infinite] rounded-full bg-[#E5B85C]" />
          <span className="h-[72%] w-[2px] animate-[pulse_0.85s_ease-in-out_0.45s_infinite] rounded-full bg-[#FAE7B4]" />
        </span>
      ) : (
        /* Clean minimal Play triangle */
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="ml-[1.5px] h-3.5 w-3.5 fill-current text-[#FAE7B4]"
        >
          <path d="M4.2 2.8a.6.6 0 0 1 .92-.5l8.1 5.2a.6.6 0 0 1 0 1l-8.1 5.2a.6.6 0 0 1-.92-.5V2.8z" />
        </svg>
      )}
    </motion.button>
  );
};
