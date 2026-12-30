import { describe, expect, it } from 'vitest';
import { addGlass, keep, localDay, todayCount, undoGlass } from '@/features/water/domain.ts';
import { createKeeper } from '@/features/water/keeper.ts';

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

describe('when the browser refuses to keep data', () => {
  const day = '2026-12-30';
  const refused = () => {
    throw new Error('SecurityError');
  };

  it('still counts up and down until the page is closed', () => {
    const keeper = createKeeper(refused, 'water-glasses');
    expect(keeper.read(day)).toBe(0);
    keeper.write(day, addGlass(keeper.read(day)));
    keeper.write(day, addGlass(keeper.read(day)));
    expect(keeper.read(day)).toBe(2);
    keeper.write(day, undoGlass(keeper.read(day)));
    expect(keeper.read(day)).toBe(1);
    expect(keeper.read('2026-12-31')).toBe(0);
  });

  it('keeps counting in memory when writing fails but reading works (storage full)', () => {
    const items = new Map([['water-glasses', keep(day, 5)]]);
    const full = {
      getItem: (k: string) => items.get(k) ?? null,
      setItem: () => {
        throw new Error('QuotaExceededError');
      },
    };
    const keeper = createKeeper(() => full, 'water-glasses');
    expect(keeper.read(day)).toBe(5);
    keeper.write(day, addGlass(keeper.read(day)));
    expect(keeper.read(day)).toBe(6);
  });

  it('uses the browser storage when it works', () => {
    const items = new Map<string, string>();
    const shelf = { getItem: (k: string) => items.get(k) ?? null, setItem: (k: string, v: string) => void items.set(k, v) };
    createKeeper(() => shelf, 'water-glasses').write(day, 3);
    expect(createKeeper(() => shelf, 'water-glasses').read(day)).toBe(3);
  });
});
