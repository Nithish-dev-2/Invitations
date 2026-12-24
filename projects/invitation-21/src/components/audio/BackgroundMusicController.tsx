import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Music2, Pause, Play } from 'lucide-react';

export interface BackgroundMusicHandle {
  unlockAndPlay: () => void;
}

interface BackgroundMusicControllerProps {
  audioUrl: string;
  isOpened?: boolean;
}

/**
 * Floating minimalist background music toggle matching invitation 13's refined aesthetic:
 * - Preloads looping soundtrack silently and unlocks cleanly on first wax-seal tap or user gesture
 * - Gently swells volume from 0 -> 0.5 on playback start
 * - Automatically pauses when switching away or closing the tab
 */
export const BackgroundMusicController = forwardRef<
  BackgroundMusicHandle,
  BackgroundMusicControllerProps
>(({ audioUrl, isOpened = false }, ref) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeFrameRef = useRef<number | null>(null);

  const cancelFade = () => {
    if (fadeFrameRef.current !== null) {
      cancelAnimationFrame(fadeFrameRef.current);
      fadeFrameRef.current = null;
    }
  };

  const fadeVolumeIn = (audio: HTMLAudioElement, target = 0.5, durationMs = 900) => {
    cancelFade();
    const start = performance.now();
    audio.volume = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      audio.volume = target * progress;
      if (progress < 1) {
        fadeFrameRef.current = requestAnimationFrame(tick);
      } else {
        fadeFrameRef.current = null;
      }
    };
    fadeFrameRef.current = requestAnimationFrame(tick);
  };

  // Fallback user-gesture autoplay once opened (if browser blocked initial play)
  useEffect(() => {
    if (!isOpened) return;
    if (audioRef.current && !audioRef.current.paused) {
      setIsPlaying(true);
      return;
    }

    const attemptPlay = () => {
      const audio = audioRef.current;
      if (!document.hidden && audio && audio.paused) {
        audio
          .play()
          .then(() => {
            fadeVolumeIn(audio);
            setIsPlaying(true);
            cleanupListeners();
          })
          .catch(() => {
            setIsPlaying(false);
          });
      }
    };

    const cleanupListeners = () => {
      document.removeEventListener('pointerdown', attemptPlay);
      document.removeEventListener('keydown', attemptPlay);
    };

    attemptPlay();
    document.addEventListener('pointerdown', attemptPlay);
    document.addEventListener('keydown', attemptPlay);

    return () => cleanupListeners();
  }, [isOpened]);

  // Pause automatically when visitor switches tabs or leaves page
  useEffect(() => {
    const stopMusic = () => {
      cancelFade();
      audioRef.current?.pause();
      setIsPlaying(false);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) stopMusic();
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', stopMusic);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', stopMusic);
    };
  }, []);

  useImperativeHandle(ref, () => ({
    unlockAndPlay: () => {
      const audio = audioRef.current;
      if (!audio || !audio.paused) return;
      audio
        .play()
        .then(() => {
          fadeVolumeIn(audio);
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    },
  }));

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      cancelFade();
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => {
          fadeVolumeIn(audio);
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={audioUrl}
        loop
        preload="auto"
        playsInline
        className="hidden"
      />
      {isOpened && (
        <div className="fixed top-3 right-3 z-50 flex items-center sm:top-4 sm:right-4">
          <button
            type="button"
            onClick={togglePlay}
            className="group relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#d7b66e]/95 bg-[#B60D4D] text-[#fff8e8] shadow-[0_5px_16px_rgba(39,7,18,0.38),inset_0_0_0_2px_rgba(255,247,220,0.12)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#9e0a40] active:translate-y-0 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dfc17d] sm:h-11 sm:w-11"
            aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
            title={isPlaying ? 'Pause Music' : 'Play Music'}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[3px] rounded-full border border-[#f0d99a]/55"
            />
            <Music2 className="h-[18px] w-[18px] stroke-[#fff8e8] stroke-[1.9]" />
            <span
              aria-hidden="true"
              className="absolute right-[3px] bottom-[3px] flex h-[15px] w-[15px] items-center justify-center rounded-full border border-[#fff1c8] bg-[#f7e5b7] text-[#7b1734] shadow-sm"
            >
              {isPlaying ? (
                <Pause className="h-[8px] w-[8px] fill-current stroke-current stroke-[2]" />
              ) : (
                <Play className="ml-px h-[8px] w-[8px] fill-current stroke-current stroke-[2]" />
              )}
            </span>
          </button>
        </div>
      )}
    </>
  );
});

BackgroundMusicController.displayName = 'BackgroundMusicController';
