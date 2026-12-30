import { describe, expect, it } from 'vitest';
import { addGlass, keep, localDay, todayCount, undoGlass } from '@/features/water/domain.ts';

describe('glasses of water drunk today', () => {
  it('adds one and undoes one, never below zero', () => {
    expect(addGlass(0)).toBe(1);
    expect(addGlass(4)).toBe(5);
    expect(undoGlass(3)).toBe(2);
    expect(undoGlass(1)).toBe(0);
    expect(undoGlass(0)).toBe(0);
  });

  it('keeps the count for the same day and starts again from zero the next day', () => {
    const kept = keep('2026-12-30', 3);
    expect(todayCount(kept, '2026-12-30')).toBe(3);
    expect(todayCount(kept, '2026-12-31')).toBe(0);
  });

  it('starts from zero when nothing or something broken was kept', () => {
    for (const kept of [null, '', 'nonsense', '{"day":"2026-12-30","count":-2}', '{"day":"2026-12-30","count":"x"}'])
      expect(todayCount(kept, '2026-12-30')).toBe(0);
  });

  it('reads the local day, not the UTC one', () => {
    expect(localDay(new Date(2026, 11, 31, 0, 30))).toBe('2026-12-31');
    expect(localDay(new Date(2027, 0, 1, 23, 59))).toBe('2027-01-01');
  });
});
