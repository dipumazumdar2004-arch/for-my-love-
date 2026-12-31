/**
 * Romantic background music controller using the user's attached song
 * at 40% volume, paired with gentle Web Audio UI chimes & clinks.
 * Never autoplays before explicit user interaction.
 */

export const BACKGROUND_TRACK_URL =
  '/assets/aistudio/WhatsApp_Audio_2026-12-31_at_13.15.47_d2918753.mpeg';
export const DEFAULT_MUSIC_VOLUME = 0.4; // 40% volume

class RomanticAudioEngine {
  private audioEl: HTMLAudioElement | null = null;
  private ctx: AudioContext | null = null;
  private sfxGain: GainNode | null = null;
  private isPlaying = false;
  private isMuted = false;

  private ensureAudioElement(): HTMLAudioElement | null {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') return null;
    if (!this.audioEl) {
      const el = new Audio(BACKGROUND_TRACK_URL);
      el.loop = true;
      el.preload = 'auto';
      el.volume = DEFAULT_MUSIC_VOLUME;
      el.muted = this.isMuted;
      this.audioEl = el;
    }
    return this.audioEl;
  }

  private ensureSfxContext(): boolean {
    if (typeof window === 'undefined') return false;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.25;
      this.sfxGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return true;
  }

  public start(): boolean {
    const el = this.ensureAudioElement();
    this.ensureSfxContext();
    if (!el) return false;

    el.volume = DEFAULT_MUSIC_VOLUME;
    el.muted = false;
    this.isMuted = false;
    this.isPlaying = true;

    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Browser may require another user gesture before allowing audio playback
      });
    }
    return true;
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (this.audioEl) {
      this.audioEl.muted = muted;
      this.audioEl.volume = DEFAULT_MUSIC_VOLUME;
      if (!muted && this.isPlaying && this.audioEl.paused) {
        void this.audioEl.play().catch(() => {});
      }
    }
  }

  public toggle(): { playing: boolean; muted: boolean } {
    if (!this.isPlaying) {
      const ok = this.start();
      return { playing: ok, muted: !ok };
    }
    const nextMuted = !this.isMuted;
    this.setMuted(nextMuted);
    return { playing: this.isPlaying, muted: nextMuted };
  }

  public getState(): { playing: boolean; muted: boolean; volume: number } {
    return {
      playing: this.isPlaying,
      muted: this.isMuted,
      volume: this.audioEl ? this.audioEl.volume : DEFAULT_MUSIC_VOLUME,
    };
  }

  public playChime(pitch = 659.25): void {
    if (!this.isPlaying || this.isMuted || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    [pitch, pitch * 1.25].forEach((freq, idx) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.06, now + idx * 0.08 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.9);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.95);
    });
  }

  public playGlassClink(): void {
    if (!this.isPlaying || this.isMuted || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    [2240, 3160, 4080].forEach((freq, idx) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(idx === 0 ? 0.14 : 0.06, now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.7);
    });
  }

  public playSoftBurst(): void {
    if (!this.isPlaying || this.isMuted || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    [523.25, 783.99].forEach((freq, idx) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.04);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.04);
      gain.gain.exponentialRampToValueAtTime(0.055, now + idx * 0.04 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.04 + 0.45);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now + idx * 0.04);
      osc.stop(now + idx * 0.04 + 0.5);
    });
  }

  public dispose(): void {
    this.isPlaying = false;
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl.src = '';
      this.audioEl = null;
    }
    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
      this.sfxGain = null;
    }
  }
}

export const romanticAudio = new RomanticAudioEngine();
