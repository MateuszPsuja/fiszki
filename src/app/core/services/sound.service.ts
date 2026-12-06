import { Injectable } from '@angular/core';

/**
 * Short synthesized feedback tones, played with the Web Audio API.
 *
 * No audio files are shipped with the app - the "wrong answer" buzz is generated
 * on the fly, so it works offline and adds nothing to the bundle. The context is
 * created lazily inside a user gesture (the answer check) because browsers keep
 * a fresh AudioContext suspended until the page has been interacted with.
 */
@Injectable({ providedIn: 'root' })
export class SoundService {
  private ctx: AudioContext | null = null;

  /** Lazily create (or resume) the shared audio context. Null when unsupported. */
  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;

    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null; // e.g. jsdom in unit tests

    this.ctx ??= new Ctor();
    if (this.ctx.state === 'suspended') void this.ctx.resume();
    return this.ctx;
  }

  /**
   * Play a short descending two-note "wrong" buzz.
   * Resolves once the sound has finished so callers can sequence audio safely.
   */
  playWrong(): Promise<void> {
    const ctx = this.getContext();
    if (!ctx) return Promise.resolve();

    const now = ctx.currentTime;
    const duration = 0.18;

    // Two low square-wave notes (A3 -> G3): clearly negative, but not harsh for kids.
    [220, 196].forEach((frequency, index) => {
      const start = now + index * duration;
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();

      oscillator.type = 'square';
      oscillator.frequency.setValueAtTime(frequency, start);

      // Quick attack + exponential release avoids a click at the end of each note.
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.18, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration - 0.02);

      oscillator.connect(gain).connect(ctx.destination);
      oscillator.start(start);
      oscillator.stop(start + duration);
    });

    return new Promise(resolve => setTimeout(resolve, duration * 2 * 1000));
  }

  /** Play a short ascending "correct" chime. */
  playCorrect(): Promise<void> {
    const ctx = this.getContext();
    if (!ctx) return Promise.resolve();

    const now = ctx.currentTime;
    const duration = 0.12;

    [523.25, 659.25, 783.99].forEach((frequency, index) => {
      const start = now + index * duration;
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();

      oscillator.type = 'triangle';
      oscillator.frequency.setValueAtTime(frequency, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.15, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration - 0.02);

      oscillator.connect(gain).connect(ctx.destination);
      oscillator.start(start);
      oscillator.stop(start + duration);
    });

    return new Promise(resolve => setTimeout(resolve, duration * 3 * 1000));
  }

  /** Release the audio context (used when a component is destroyed). */
  dispose(): void {
    void this.ctx?.close();
    this.ctx = null;
  }
}