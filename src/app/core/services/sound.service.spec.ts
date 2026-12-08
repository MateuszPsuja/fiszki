import { SoundService } from './sound.service';

/**
 * jsdom implements no AudioContext, so `getContext()` returns null and every
 * cue must settle its promise instead of throwing - the contract the app relies
 * on when audio is unavailable.
 */
describe('SoundService', () => {
  let service: SoundService;

  beforeEach(() => {
    service = new SoundService();
  });

  it('resolves playCorrect() when AudioContext is unavailable', async () => {
    await expect(service.playCorrect()).resolves.toBeUndefined();
  });

  it('resolves playWrong() when AudioContext is unavailable', async () => {
    await expect(service.playWrong()).resolves.toBeUndefined();
  });

  it('resolves playFinish() when AudioContext is unavailable', async () => {
    await expect(service.playFinish()).resolves.toBeUndefined();
  });

  it('dispose() is safe to call without a context', () => {
    expect(() => service.dispose()).not.toThrow();
  });
});