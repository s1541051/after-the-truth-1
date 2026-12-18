import { SoundSettings } from '../types/game';

class SoundManager {
  private ctx: AudioContext | null = null;
  private settings: SoundSettings = { enabled: true, volume: 0.45 };

  public setSettings(settings: SoundSettings) {
    this.settings = settings;
  }

  private getContext(): AudioContext | null {
    if (!this.settings.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(freq: number, duration: number, type: OscillatorType = 'sine', gainScale = 0.14, delay = 0) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const peak = Math.max(0.001, this.settings.volume * gainScale);

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playClick() {
    this.playTone(520, 0.06, 'sine', 0.08);
  }

  public playAdvance() {
    this.playTone(440, 0.07, 'triangle', 0.07);
    this.playTone(587.33, 0.08, 'sine', 0.05, 0.03);
  }

  public playPositive() {
    this.playTone(523.25, 0.14, 'sine', 0.11, 0);
    this.playTone(659.25, 0.16, 'sine', 0.11, 0.07);
    this.playTone(783.99, 0.24, 'sine', 0.10, 0.14);
  }

  public playReflect() {
    this.playTone(349.23, 0.16, 'triangle', 0.10, 0);
    this.playTone(311.13, 0.22, 'triangle', 0.09, 0.08);
  }

  public playUnlock() {
    this.playTone(587.33, 0.14, 'sine', 0.11, 0);
    this.playTone(880, 0.26, 'sine', 0.10, 0.08);
  }

  public playMessagePing() {
    this.playTone(740, 0.10, 'sine', 0.08, 0);
    this.playTone(987.77, 0.16, 'sine', 0.07, 0.06);
  }
}

export const soundFx = new SoundManager();
