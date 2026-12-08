import { Injectable } from '@angular/core';

/** How long to wait between the end of speech and the feedback sound. */
export const FEEDBACK_SOUND_DELAY_MS = 500;

/** One scheduled note: frequency in Hz, start offset in s, length in s, peak volume. */
interface Note {
  freq: number;
  at: number;
  len: number;
  gain?: number;
}

/** Optional pitch glide for a single note (used for the "awoo" error bend). */
interface Glide {
  from: number;
  to: number;
}

/**
 * Short synthesized feedback tones, played with the Web Audio API.
 *
 * No audio files are shipped with the app - both cues are generated on the fly,
 * so they work offline and add nothing to the bundle. The context is created
 * lazily inside a user gesture (the answer check) because browsers keep a fresh
 * AudioContext suspended until the page has been interacted with.
 */
@Injectable({ providedIn: 'root' })
export class SoundService {
  private ctx: AudioContext | null = null;

  /** Lazily create (or resume) the shared audio context. Null when unsupported. */
  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;

    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null; // e.g. jsdom in unit tests

    this.ctx ??= new Ctor();
    if (this.ctx.state === 'suspended') void this.ctx.resume();
    return this.ctx;
  }

  /**
   * Schedule a single note with an attack/hold/release envelope.
   *
   * The gain never ramps to exactly zero - exponentialRampToValueAtTime() throws
   * on a target of 0 - so we ramp down to a tiny value and stop the oscillator
   * right after, which keeps the tail click-free without sounding abrupt.
   */
  private tone(
    ctx: AudioContext,
    note: Note,
    type: OscillatorType,
    glide?: Glide,
    filterHz?: number,
  ): void {
    const start = ctx.currentTime + note.at;
    const end = start + note.len;

    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    oscillator.type = type;
    if (glide) {
      // Bend the pitch across the whole note instead of stepping to it.
      oscillator.frequency.setValueAtTime(glide.from, start);
      oscillator.frequency.exponentialRampToValueAtTime(glide.to, end);
    } else {
      oscillator.frequency.setValueAtTime(note.freq, start);
    }

    const peak = note.gain ?? 0.16;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + Math.min(0.02, note.len / 3));
    // Hold briefly, then release - keeps notes distinct instead of one smear.
    gain.gain.setValueAtTime(peak, end - Math.min(0.06, note.len / 2));
    gain.gain.exponentialRampToValueAtTime(0.0001, end);

    if (filterHz) {
      // Tames the waveform's harsh upper harmonics; friendlier for kids' ears.
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(filterHz, start);
      oscillator.connect(gain).connect(filter).connect(ctx.destination);
    } else {
      oscillator.connect(gain).connect(ctx.destination);
    }

    oscillator.start(start);
    oscillator.stop(end + 0.02);
  }

  /** Total length of a cue, so callers know when it is safe to resolve/advance. */
  private totalLength(notes: Note[]): number {
    return notes.reduce((max, n) => Math.max(max, n.at + n.len), 0);
  }

  /**
   * Play the "wrong answer" cue: a soft descending minor third with a pitch bend -
   * the classic sympathetic "awoo". Clearly negative, but rounded and warm rather
   * than a harsh buzz.
   *
   * Resolves once the sound has finished so callers can sequence audio safely.
   */
  playWrong(): Promise<void> {
    const ctx = this.getContext();
    if (!ctx) return Promise.resolve();

    // E4 -> C4 (a minor third down): sympathetic, not punishing.
    const notes: Note[] = [
      { freq: 329.63, at: 0, len: 0.26, gain: 0.15 },
      { freq: 261.63, at: 0.24, len: 0.34, gain: 0.15 },
    ];

    notes.forEach((note, index) => {
      // The second note bends downwards for the "awoo" effect; the first stays put.
      this.tone(
        ctx,
        note,
        'triangle',
        index === 1 ? { from: note.freq * 1.06, to: note.freq } : undefined,
        1800,
      );
    });

    return new Promise(resolve => setTimeout(resolve, this.totalLength(notes) * 1000 + 40));
  }

  /**
   * Play the "correct answer" cue: a bright ascending C-major arpeggio (C5-E5-G5-C6)
   * with a soft sparkle on top. Unmistakably happy.
   */
  playCorrect(): Promise<void> {
    const ctx = this.getContext();
    if (!ctx) return Promise.resolve();

    const step = 0.09;
    const notes: Note[] = [523.25, 659.25, 783.99, 1046.5].map((freq, index) => ({
      freq,
      at: index * step,
      len: 0.22,
      gain: 0.14,
    }));

    notes.forEach(note => this.tone(ctx, note, 'sine'));
    // Sparkle: a quiet high octave doubling the last note.
    this.tone(ctx, { freq: 2093, at: 3 * step + 0.04, len: 0.18, gain: 0.05 }, 'sine');

    return new Promise(resolve => setTimeout(resolve, this.totalLength(notes) * 1000 + 60));
  }

  /**
   * Play the "quiz finished" fanfare: a bouncy two-part melody ("ta-da-da-daaah,
   * ta-da-daaah!") that resolves into a long sustained C-major chord with a
   * sprinkle of high sparkles - the triumphant celebration on the summary screen.
   *
   * Resolves once the sound has finished so callers can sequence audio safely.
   */
  playFinish(): Promise<void> {
    const ctx = this.getContext();
    if (!ctx) return Promise.resolve();

    // Part 1: rising C-major run into the top note - the first "ta-da".
    // Part 2: G5 -> C6 echo a beat later - the answering "ta-da-daaah".
    // Finale: the full chord rings out underneath, quiet but wide.
    const notes: Note[] = [
      { freq: 523.25, at: 0, len: 0.12, gain: 0.15 }, // C5
      { freq: 659.25, at: 0.1, len: 0.12, gain: 0.15 }, // E5
      { freq: 783.99, at: 0.2, len: 0.12, gain: 0.15 }, // G5
      { freq: 1046.5, at: 0.3, len: 0.35, gain: 0.16 }, // C6 - the landing note
      { freq: 783.99, at: 0.75, len: 0.12, gain: 0.14 }, // G5 echo
      { freq: 1046.5, at: 0.85, len: 0.45, gain: 0.15 }, // C6 echo
      // Finale chord: the whole arpeggio struck together, sustained.
      { freq: 523.25, at: 1.45, len: 1.0, gain: 0.08 },
      { freq: 659.25, at: 1.45, len: 1.0, gain: 0.08 },
      { freq: 783.99, at: 1.45, len: 1.0, gain: 0.08 },
      { freq: 1046.5, at: 1.45, len: 1.0, gain: 0.07 },
      // Sparkles: quiet high tones sprinkled over the chord's attack.
      { freq: 2093, at: 1.5, len: 0.3, gain: 0.04 },
      { freq: 2637, at: 1.62, len: 0.3, gain: 0.035 },
      { freq: 3136, at: 1.76, len: 0.35, gain: 0.03 },
    ];

    notes.forEach(note => this.tone(ctx, note, 'sine'));

    return new Promise(resolve => setTimeout(resolve, this.totalLength(notes) * 1000 + 80));
  }

  /** Release the audio context (used when a component is destroyed). */
  dispose(): void {
    void this.ctx?.close();
    this.ctx = null;
  }
}