/**
 * Romantic Background Music Engine
 * - Uses HTML5 Audio when `weddingConfig.music.url` is provided.
 * - Falls back to a gentle Web Audio API ambient piano/harp waltz arpeggio
 *   only when no audio URL is configured or the audio source fails to load.
 */

const WALTZ_NOTES_HZ = [
  261.63, // C4
  329.63, // E4
  392.0,  // G4
  493.88, // B4
  392.0,  // G4
  329.63, // E4
  293.66, // D4
  349.23, // F4
  440.0,  // A4
  523.25, // C5
  440.0,  // A4
  349.23, // F4
  246.94, // B3
  293.66, // D4
  392.0,  // G4
  493.88, // B4
  392.0,  // G4
  293.66, // D4
];

export class WeddingMusicEngine {
  private audioEl: HTMLAudioElement | null = null;
  private audioCtx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private intervalId: number | null = null;
  private noteIndex = 0;
  private usingUrl = false;
  private urlLoadFailed = false;
  private volume = 0.5;
  private muted = false;
  private playing = false;
  private onStateChange?: (playing: boolean) => void;

  constructor(musicUrl: string, onStateChange?: (playing: boolean) => void) {
    this.onStateChange = onStateChange;

    if (musicUrl && musicUrl.trim().length > 0 && typeof Audio !== 'undefined') {
      this.usingUrl = true;
      const audio = new Audio(musicUrl.trim());
      audio.preload = 'auto';
      audio.loop = true;
      audio.volume = this.volume;
      audio.setAttribute('playsinline', '');
      audio.setAttribute('webkit-playsinline', '');

      audio.addEventListener('playing', () => {
        this.playing = true;
        this.onStateChange?.(true);
      });
      audio.addEventListener('pause', () => {
        this.playing = false;
        this.onStateChange?.(false);
      });
      audio.addEventListener('ended', () => {
        if (!audio.loop) {
          this.playing = false;
          this.onStateChange?.(false);
        }
      });
      audio.addEventListener('error', () => {
        this.urlLoadFailed = true;
        this.playing = false;
        this.onStateChange?.(false);
      });

      this.audioEl = audio;
    }
  }

  private ensureSynthContext() {
    if (!this.audioCtx && typeof window !== 'undefined') {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.audioCtx = new AudioCtx();
        this.masterGain = this.audioCtx.createGain();
        this.masterGain.gain.value = this.muted ? 0 : this.volume * 0.14;
        this.masterGain.connect(this.audioCtx.destination);
      }
    }
  }

  private playSoftNote() {
    if (!this.audioCtx || !this.masterGain || this.audioCtx.state !== 'running') return;

    const now = this.audioCtx.currentTime;
    const freq = WALTZ_NOTES_HZ[this.noteIndex % WALTZ_NOTES_HZ.length];
    this.noteIndex += 1;

    const osc = this.audioCtx.createOscillator();
    const noteGain = this.audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(0.45, now + 0.08);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);

    osc.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 2.3);
  }

  async start(): Promise<boolean> {
    if (this.playing) return true;

    if (this.usingUrl && this.audioEl && !this.urlLoadFailed) {
      try {
        this.audioEl.muted = this.muted;
        this.audioEl.volume = this.muted ? 0 : this.volume;
        if (this.audioEl.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
          this.audioEl.load();
        }
        await this.audioEl.play();
        this.playing = true;
        this.onStateChange?.(true);
        return true;
      } catch (err) {
        const name = err instanceof Error ? err.name : '';
        // Only fall back to synth if the media URL actually errored/unsupported;
        // keep usingUrl intact on autoplay/gesture rejections so Play button retries the MP3.
        if (name !== 'NotSupportedError' && !this.audioEl.error) {
          this.playing = false;
          this.onStateChange?.(false);
          return false;
        }
        this.urlLoadFailed = true;
      }
    }

    try {
      this.ensureSynthContext();
      if (this.audioCtx && this.audioCtx.state === 'suspended') {
        await this.audioCtx.resume();
      }
      if (!this.audioCtx) return false;

      this.playing = true;
      this.onStateChange?.(true);
      this.playSoftNote();
      this.intervalId = window.setInterval(() => {
        this.playSoftNote();
      }, 780);
      return true;
    } catch {
      this.playing = false;
      this.onStateChange?.(false);
      return false;
    }
  }

  pause() {
    this.playing = false;
    if (this.audioEl) {
      this.audioEl.pause();
    }
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.onStateChange?.(false);
  }

  setVolume(nextVolume: number) {
    this.volume = Math.max(0, Math.min(1, nextVolume));
    this.muted = this.volume === 0;
    this.syncGain();
  }

  setMuted(mute: boolean) {
    this.muted = mute;
    this.syncGain();
  }

  private syncGain() {
    const effective = this.muted ? 0 : this.volume;
    if (this.audioEl) {
      this.audioEl.muted = this.muted;
      this.audioEl.volume = effective;
    }
    if (this.masterGain && this.audioCtx) {
      this.masterGain.gain.setTargetAtTime(effective * 0.14, this.audioCtx.currentTime, 0.05);
    }
  }

  destroy() {
    this.pause();
    if (this.audioEl) {
      this.audioEl.src = '';
      this.audioEl = null;
    }
    if (this.audioCtx && this.audioCtx.state !== 'closed') {
      this.audioCtx.close().catch(() => {});
    }
  }
}
