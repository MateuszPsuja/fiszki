import { TestBed } from '@angular/core/testing';
import { Router, ActivatedRoute } from '@angular/router';
import SummaryComponent from './summary.component';
import { UserService } from '../../core/services/user.service';
import { SoundService } from '../../core/services/sound.service';

/**
 * The summary screen is the celebration moment: it must fire the finish fanfare
 * exactly once on creation, on top of rendering the handed-over quiz result.
 */
describe('SummaryComponent', () => {
  const navigate = vi.fn();
  const playFinish = vi.fn(() => Promise.resolve());

  beforeEach(() => {
    navigate.mockClear();
    playFinish.mockClear();
    history.replaceState(null, '');
    TestBed.resetTestingModule();

    TestBed.configureTestingModule({
      imports: [SummaryComponent],
      providers: [
        { provide: Router, useValue: { navigate } },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: { paramMap: { get: () => 'u1' } },
          },
        },
        { provide: UserService, useValue: { getUserStats: () => ({ history: [] }) } },
        { provide: SoundService, useValue: { playFinish } },
      ],
    });
  });

  it('plays the finish fanfare 1 s after creation', () => {
    vi.useFakeTimers();
    try {
      TestBed.createComponent(SummaryComponent);
      expect(playFinish).not.toHaveBeenCalled();

      vi.advanceTimersByTime(1000);
      expect(playFinish).toHaveBeenCalledTimes(1);
    } finally {
      vi.useRealTimers();
    }
  });

  it('cancels the pending fanfare when destroyed before it fires', () => {
    vi.useFakeTimers();
    try {
      const fixture = TestBed.createComponent(SummaryComponent);
      fixture.destroy();

      vi.advanceTimersByTime(1000);
      expect(playFinish).not.toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
    }
  });

  it('falls back to zeros when there is no navigation state or history', () => {
    const fixture = TestBed.createComponent(SummaryComponent);
    expect(fixture.componentInstance.score()).toBe(0);
    expect(fixture.componentInstance.time()).toBe('00:00');
    expect(fixture.componentInstance.mistakes()).toBe(0);
  });
});