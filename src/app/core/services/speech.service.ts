import { Injectable } from '@angular/core';

/**
 * Wraps the Web Speech API for text-to-speech with kid-friendly settings.
 * Coordinates with LipSyncService from angular-avatar-player for synchronized
 * mouth animation during speech.
 */
/** Upper bound for how long we wait for an utterance to finish before giving up. */
const SPEECH_SAFETY_TIMEOUT_MS = 15000;

@Injectable({ providedIn: 'root' })
export class SpeechService {
  private synth = window.speechSynthesis;
  private voicesReady = false;

  constructor() {
    // Voices load asynchronously in most browsers
    if (this.synth.onvoiceschanged !== undefined) {
      this.synth.onvoiceschanged = () => { this.voicesReady = true; };
    }
    // Trigger initial voice load
    this.synth.getVoices();
  }

  /**
   * Speak text with appropriate language and kid-friendly rate/pitch.
   * Returns a promise that resolves when speech ends or is cancelled.
   */
  speak(text: string, lang: 'en-US' | 'pl-PL' = 'en-US'): Promise<void> {
    return new Promise((resolve) => {
      this.synth.cancel(); // Stop any ongoing speech

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = 0.85;  // Slightly slower for kids
      utterance.pitch = 1.1;  // Slightly higher, friendlier voice

      // Prefer local voices for lower latency
      const voices = this.synth.getVoices();
      const langPrefix = lang.split('-')[0];
      const preferred = voices.find(v => v.lang === lang && v.localService)
                     ?? voices.find(v => v.lang.startsWith(langPrefix));
      if (preferred) utterance.voice = preferred;

      // Callers chain feedback sounds off this promise, so it must always settle:
      // Chrome does not reliably fire onend for long or cancelled utterances.
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        clearTimeout(safety);
        resolve();
      };

      const safety = setTimeout(finish, SPEECH_SAFETY_TIMEOUT_MS);

      utterance.onend = finish;
      utterance.onerror = finish; // Resolve even on error to not block UI

      this.synth.speak(utterance);
    });
  }

  /** Cancel any ongoing speech */
  cancel(): void {
    this.synth.cancel();
  }

  /** Check if currently speaking */
  get isSpeaking(): boolean {
    return this.synth.speaking;
  }

  /** Get available voices for a language (useful for debugging) */
  getVoicesForLang(lang: string): SpeechSynthesisVoice[] {
    return this.synth.getVoices().filter(v => v.lang.startsWith(lang));
  }
}