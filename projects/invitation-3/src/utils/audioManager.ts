import { useState, useEffect } from 'react';

class AudioManager {
  private audio: HTMLAudioElement | null = null;
  private listeners: Set<(playing: boolean) => void> = new Set();
  public isPlaying: boolean = false;

  init() {
    if (!this.audio && typeof window !== 'undefined') {
      this.audio = new Audio('/invitation-3/music.mp3');
      this.audio.loop = true;
      this.audio.preload = 'auto';
      this.audio.volume = 0.75;
      this.audio.addEventListener('ended', () => {
        this.isPlaying = false;
        this.notify();
      });
      this.audio.addEventListener('pause', () => {
        this.isPlaying = false;
        this.notify();
      });
      this.audio.addEventListener('play', () => {
        this.isPlaying = true;
        this.notify();
      });
    }
  }

  play() {
    this.init();
    if (this.audio) {
      this.audio
        .play()
        .then(() => {
          this.isPlaying = true;
          this.notify();
        })
        .catch((err) => console.log('Autoplay deferred:', err));
    }
  }

  pause() {
    if (this.audio) {
      this.audio.pause();
      this.isPlaying = false;
      this.notify();
    }
  }

  toggle() {
    this.init();
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  subscribe(listener: (playing: boolean) => void) {
    this.listeners.add(listener);
    listener(this.isPlaying);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach((cb) => cb(this.isPlaying));
  }
}

export const audioManager = new AudioManager();

export function useAudio() {
  const [isPlaying, setIsPlaying] = useState(audioManager.isPlaying);

  useEffect(() => {
    return audioManager.subscribe(setIsPlaying);
  }, []);

  return {
    isPlaying,
    toggle: () => audioManager.toggle(),
    play: () => audioManager.play(),
    pause: () => audioManager.pause(),
  };
}
