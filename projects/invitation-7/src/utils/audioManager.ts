// Audio Manager for Daniel & Grace's Wedding Invitation

export interface TrackInfo {
  id: string;
  title: string;
  artist: string;
  src: string;
}

export const CURRENT_TRACK: TrackInfo = {
  id: 'a-thousand-years',
  title: 'A Thousand Years',
  artist: 'Christina Perri (Piano Cover with Strings)',
  src: `${import.meta.env.BASE_URL}music.mp3`,
};

class AudioManager {
  private audio: HTMLAudioElement | null = null;
  private listeners: Set<(playing: boolean, track: TrackInfo) => void> = new Set();

  constructor() {
    if (typeof window !== 'undefined') {
      this.initAudio();
    }
  }

  private initAudio() {
    if (!this.audio && typeof window !== 'undefined') {
      this.audio = new Audio();
      this.audio.loop = true;
      this.audio.preload = 'none'; // don't let the 6.7MB track compete with the opening images
      this.audio.src = CURRENT_TRACK.src;
      this.audio.volume = 0.55;

      // Turn audio off when the tab is switched, minimised or closed
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) this.pause();
      });
      window.addEventListener('pagehide', () => this.pause());
    }
  }

  public subscribe(callback: (playing: boolean, track: TrackInfo) => void) {
    this.listeners.add(callback);
    callback(this.isPlaying(), this.getCurrentTrack());
    return () => {
      this.listeners.delete(callback);
    };
  }

  private notify() {
    const playing = this.isPlaying();
    const track = this.getCurrentTrack();
    this.listeners.forEach((cb) => cb(playing, track));
  }

  public getCurrentTrack(): TrackInfo {
    return CURRENT_TRACK;
  }

  public isPlaying(): boolean {
    return this.audio ? !this.audio.paused && !this.audio.ended : false;
  }

  public async play(): Promise<boolean> {
    this.initAudio();
    if (!this.audio) return false;
    try {
      await this.audio.play();
      this.notify();
      return true;
    } catch {
      // Browsers may restrict autoplay until user gestures
      return false;
    }
  }

  public pause() {
    if (this.audio) {
      this.audio.pause();
      this.notify();
    }
  }

  public toggle(): boolean {
    if (this.isPlaying()) {
      this.pause();
      return false;
    } else {
      this.play();
      return true;
    }
  }
}

export const audioManager = new AudioManager();
